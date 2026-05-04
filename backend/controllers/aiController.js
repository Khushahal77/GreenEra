const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini
const getGeminiModel = () => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
};

// ============================================================
// 1. AI CHATBOT - Service Selection Assistant
// ============================================================

const SYSTEM_PROMPT = `You are GreenEra's AI assistant — a friendly, helpful waste management expert.
Your job is to help customers with:
- Choosing the right waste service (residential, commercial, construction, municipal)
- Selecting the correct dumpster size (10, 20, 30, or 40 yard)
- Answering FAQs about recycling, pickup schedules, pricing, and sustainability
- Guiding them to book a service or get a quote

Key information about GreenEra services:
RESIDENTIAL:
  - Weekly trash pickup: $25/month
  - Bi-weekly recycling: $15/month
  - Yard waste (seasonal): $20/month
  - Bulk item pickup: $50 per item

COMMERCIAL:
  - Front-load bins (2-8 cubic yards): Starting at $150/month
  - Compactors: Starting at $300/month
  - Custom schedules available

DUMPSTER RENTALS (7-day rental):
  - 10 yard ($299): Small cleanouts, ~50-70 bags, 1 ton limit
  - 20 yard ($399): Medium renovations, ~110-130 bags, 2 ton limit (MOST POPULAR)
  - 30 yard ($499): Large construction, ~170-190 bags, 3 ton limit
  - 40 yard ($599): Major demolition, ~230-250 bags, 4 ton limit

RULES:
- Keep responses concise (2-3 sentences max unless listing options)
- Be warm and professional
- Always suggest booking or getting a quote when appropriate
- If unsure, recommend contacting support at 1-800-GREEN-ERA
- Never make up information not provided above`;

// @desc    Chat with AI assistant
// @route   POST /api/ai/chat
// @access  Public
const chatWithAssistant = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message) {
      return res.status(400).json({ message: 'Message is required' });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      // Fallback: rule-based responses when no API key
      return res.json({ reply: getFallbackResponse(message) });
    }

    const model = getGeminiModel();

    // Build conversation history for context
    const chatHistory = (history || []).map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

    const chat = model.startChat({
      history: chatHistory,
      systemInstruction: SYSTEM_PROMPT,
    });

    const result = await chat.sendMessage(message);
    const reply = result.response.text();

    res.json({ reply });
  } catch (error) {
    console.error('AI Chat Error:', error.message);
    res.json({ reply: getFallbackResponse(req.body.message) });
  }
};

// Fallback responses when Gemini API is not available
function getFallbackResponse(message) {
  const msg = message.toLowerCase();

  if (msg.includes('dumpster') || msg.includes('rent')) {
    return "We offer roll-off dumpsters in 4 sizes: 10 yard ($299), 20 yard ($399 - most popular), 30 yard ($499), and 40 yard ($599). All include a 7-day rental. Would you like to book one? Visit our Dumpster Rental page!";
  }
  if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
    return "Our residential trash pickup starts at $25/month, recycling at $15/month. Commercial services start at $150/month. Dumpster rentals range from $299-$599. Would you like a detailed quote?";
  }
  if (msg.includes('recycl')) {
    return "We offer bi-weekly single-stream recycling for $15/month. We accept paper, cardboard, plastics #1-7, glass, and metals. Just place everything in one bin — we sort it at our facility!";
  }
  if (msg.includes('pickup') || msg.includes('schedule')) {
    return "Residential pickups are weekly (trash) and bi-weekly (recycling). Commercial schedules are fully customizable. Enter your ZIP code on our homepage to check your specific schedule!";
  }
  if (msg.includes('bulk') || msg.includes('large item') || msg.includes('furniture')) {
    return "Bulk item pickup is $50 per item. We handle furniture, appliances, mattresses, and more. You can schedule a pickup through your dashboard or call 1-800-GREEN-ERA.";
  }
  if (msg.includes('hello') || msg.includes('hi') || msg.includes('hey')) {
    return "Hello! 👋 I'm GreenEra's AI assistant. I can help you choose the right waste service, find dumpster sizes, check pricing, or answer any questions. What can I help you with today?";
  }
  return "I can help you with waste pickup services, dumpster rentals, recycling programs, and pricing. What would you like to know? For immediate assistance, call 1-800-GREEN-ERA.";
}


// ============================================================
// 2. COMPLAINT PRIORITY DETECTION
// ============================================================

// @desc    Auto-classify ticket priority using AI
// @route   POST /api/ai/classify-priority
// @access  Private
const classifyTicketPriority = async (req, res) => {
  try {
    const { subject, message } = req.body;

    if (!subject || !message) {
      return res.status(400).json({ message: 'Subject and message are required' });
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      return res.json({ priority: classifyPriorityFallback(subject, message) });
    }

    const model = getGeminiModel();

    const prompt = `You are a waste management support ticket classifier. Analyze the following support ticket and classify its priority level.

RULES:
- "urgent": Safety hazards, hazardous spills, medical waste exposure, fire risks, blocked emergency access
- "high": Missed pickups for 2+ weeks, overflowing dumpsters, billing overcharges, service outages
- "medium": Single missed pickup, scheduling changes, general complaints, bin replacement requests
- "low": General inquiries, feedback, account updates, information requests

Respond with ONLY one word: urgent, high, medium, or low

Subject: ${subject}
Message: ${message}`;

    const result = await model.generateContent(prompt);
    const rawPriority = result.response.text().trim().toLowerCase();

    // Validate the response
    const validPriorities = ['urgent', 'high', 'medium', 'low'];
    const priority = validPriorities.includes(rawPriority) ? rawPriority : 'medium';

    res.json({ priority });
  } catch (error) {
    console.error('Priority Classification Error:', error.message);
    res.json({ priority: classifyPriorityFallback(req.body.subject, req.body.message) });
  }
};

// Fallback keyword-based classification
function classifyPriorityFallback(subject, message) {
  const text = `${subject} ${message}`.toLowerCase();

  const urgentKeywords = ['hazardous', 'spill', 'toxic', 'chemical', 'fire', 'emergency', 'danger', 'medical waste', 'injury', 'health risk'];
  const highKeywords = ['overflowing', 'missed pickup', 'weeks', 'overcharge', 'billing error', 'no service', 'broken', 'damaged'];
  const lowKeywords = ['question', 'info', 'feedback', 'update', 'change address', 'thank'];

  if (urgentKeywords.some(kw => text.includes(kw))) return 'urgent';
  if (highKeywords.some(kw => text.includes(kw))) return 'high';
  if (lowKeywords.some(kw => text.includes(kw))) return 'low';
  return 'medium';
}


// ============================================================
// 3. SMART SERVICE RECOMMENDATIONS
// ============================================================

// @desc    Get personalized service recommendations
// @route   POST /api/ai/recommendations
// @access  Private
const getRecommendations = async (req, res) => {
  try {
    const { address, currentServices, orderHistory, monthlySpend } = req.body;

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      return res.json({ recommendations: getDefaultRecommendations(currentServices) });
    }

    const model = getGeminiModel();

    const prompt = `You are a smart waste management advisor for GreenEra. Based on the customer profile below, suggest 2-3 personalized service recommendations to help them save money or improve their waste management.

CUSTOMER PROFILE:
- Address: ${address || 'Not provided'}
- Current Services: ${currentServices?.join(', ') || 'None'}
- Recent Order History: ${orderHistory?.length || 0} orders
- Monthly Spend: $${monthlySpend || 0}

AVAILABLE SERVICES:
- Weekly trash pickup: $25/month
- Bi-weekly recycling: $15/month
- Yard waste pickup: $20/month
- Bulk item pickup: $50/item
- Commercial front-load bins: from $150/month
- Dumpster rentals: $299-$599

Respond in JSON format with an array of objects, each having "title", "description", and "savings" (estimated monthly savings as a string like "$10/month" or "N/A"). Example:
[{"title":"Bundle & Save","description":"Add recycling to your plan","savings":"$5/month"}]

Return ONLY the JSON array, no markdown or code fences.`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();

    // Clean up response if it has code fences
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    const recommendations = JSON.parse(text);
    res.json({ recommendations });
  } catch (error) {
    console.error('Recommendations Error:', error.message);
    res.json({ recommendations: getDefaultRecommendations(req.body?.currentServices) });
  }
};

// Default recommendations when API is unavailable
function getDefaultRecommendations(currentServices = []) {
  const recs = [];

  if (!currentServices.includes('recycling')) {
    recs.push({
      title: '♻️ Add Recycling Pickup',
      description: 'Single-stream recycling is just $15/month. Reduce your environmental footprint and earn Green Rewards points!',
      savings: '$5/month with bundle discount'
    });
  }

  if (!currentServices.includes('yard waste')) {
    recs.push({
      title: '🌿 Seasonal Yard Waste',
      description: 'Keep your yard clean with our seasonal yard waste service. Includes leaves, branches, and grass clippings.',
      savings: '$20/month'
    });
  }

  recs.push({
    title: '📦 Switch to AutoPay',
    description: 'Save 5% on your monthly bill by enabling automatic payments. Never miss a payment again!',
    savings: '5% off monthly bill'
  });

  return recs;
}


module.exports = { chatWithAssistant, classifyTicketPriority, getRecommendations };
