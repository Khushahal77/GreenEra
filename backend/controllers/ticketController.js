const Ticket = require('../models/Ticket');

// Helper: classify priority using AI endpoint internally
async function autoClassifyPriority(subject, message) {
  try {
    const { GoogleGenerativeAI } = require('@google/generative-ai');

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_GEMINI_API_KEY_HERE') {
      return classifyPriorityFallback(subject, message);
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Classify this support ticket priority as exactly one word: urgent, high, medium, or low.
Subject: ${subject}
Message: ${message}`;

    const result = await model.generateContent(prompt);
    const raw = result.response.text().trim().toLowerCase();
    const valid = ['urgent', 'high', 'medium', 'low'];
    return valid.includes(raw) ? raw : 'medium';
  } catch (err) {
    console.error('AI classify error:', err.message);
    return classifyPriorityFallback(subject, message);
  }
}

function classifyPriorityFallback(subject, message) {
  const text = `${subject} ${message}`.toLowerCase();
  const urgentKw = ['hazardous', 'spill', 'toxic', 'chemical', 'fire', 'emergency', 'danger', 'medical waste'];
  const highKw = ['overflowing', 'missed pickup', 'weeks', 'overcharge', 'billing error', 'no service', 'broken'];
  const lowKw = ['question', 'info', 'feedback', 'update', 'change address', 'thank'];

  if (urgentKw.some(kw => text.includes(kw))) return 'urgent';
  if (highKw.some(kw => text.includes(kw))) return 'high';
  if (lowKw.some(kw => text.includes(kw))) return 'low';
  return 'medium';
}

// @desc    Create new ticket (with AI priority)
// @route   POST /api/tickets
// @access  Private
const createTicket = async (req, res) => {
  try {
    const { subject, message, priority, imageUrl } = req.body;

    if (!subject || !message) {
      return res.status(400).json({ message: 'Please provide subject and message' });
    }

    // Auto-classify priority with AI if user didn't set it
    const aiPriority = priority || await autoClassifyPriority(subject, message);

    const ticket = new Ticket({
      userId: req.user._id,
      subject,
      message,
      priority: aiPriority,
      imageUrl
    });

    const createdTicket = await ticket.save();

    // If urgent, emit socket event for real-time admin notification
    if (aiPriority === 'urgent' && req.io) {
      req.io.emit('urgent_ticket', {
        id: createdTicket._id,
        subject,
        message: message.substring(0, 100),
        priority: aiPriority
      });
    }

    res.status(201).json({
      ...createdTicket.toObject(),
      aiClassified: !priority, // Let frontend know if AI set the priority
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user tickets
// @route   GET /api/tickets/my
// @access  Private
const getMyTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createTicket, getMyTickets };
