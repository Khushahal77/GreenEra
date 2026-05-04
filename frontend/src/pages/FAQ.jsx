import { useState } from 'react';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const faqData = [
  { category: 'Residential Services', questions: [
    { q: 'What day is my trash picked up?', a: 'Pickup days vary by location. Enter your ZIP code on our homepage to check your specific pickup schedule. Most residential areas have weekly trash collection.' },
    { q: 'What items can I put in my recycling bin?', a: 'We accept paper, cardboard, plastics #1-7, glass bottles, aluminum cans, and metal containers. Please rinse all containers and flatten cardboard boxes. No plastic bags, styrofoam, or food-contaminated items.' },
    { q: 'What do I do about a missed pickup?', a: 'If your pickup was missed, please submit a support ticket or contact us at 1-800-GREEN-ERA within 24 hours. We\'ll schedule a make-up pickup within 1-2 business days.' },
    { q: 'How do I request a new trash or recycling bin?', a: 'You can request a bin replacement through your dashboard or by calling customer service. Standard bins are provided free of charge. Delivery takes 3-5 business days.' },
    { q: 'Can I put yard waste in my regular trash bin?', a: 'No, yard waste should be placed in brown paper bags or your yard waste bin. Our seasonal yard waste service ($20/month) covers weekly collection of leaves, branches, and grass clippings.' },
  ]},
  { category: 'Dumpster Rental', questions: [
    { q: 'What size dumpster do I need?', a: '10 yard: small cleanouts (1 ton). 20 yard: medium renovations, most popular (2 tons). 30 yard: large construction (3 tons). 40 yard: major demolition (4 tons). Our AI Waste Classifier can help you choose!' },
    { q: 'How long can I keep the dumpster?', a: 'Standard rental is 7 days. Extensions are available at $50/day. Contact us to extend your rental period before it expires to avoid additional fees.' },
    { q: 'Where will the dumpster be placed?', a: 'Dumpsters are typically placed on your driveway or street. We need a minimum clearance of 12 feet wide and 23 feet long. A permit may be required for street placement.' },
    { q: 'What can\'t go in a dumpster?', a: 'Hazardous materials (paint, chemicals, batteries), tires, appliances with freon, medical waste, and contaminated soil are prohibited. Contact us for special disposal options.' },
  ]},
  { category: 'Billing & Account', questions: [
    { q: 'How do I pay my bill?', a: 'You can pay online through your dashboard, set up AutoPay for 5% savings, or pay by phone at 1-800-GREEN-ERA. We accept all major credit cards, debit cards, and bank transfers.' },
    { q: 'Can I change my service plan?', a: 'Yes! You can upgrade, downgrade, or modify your service plan at any time through your dashboard. Changes take effect at the start of your next billing cycle.' },
    { q: 'Do you offer any discounts?', a: 'Yes! We offer: AutoPay discount (5%), Senior citizen discount (10%), Military discount (10%), and bundle discounts when combining multiple services.' },
  ]},
  { category: 'AI Features', questions: [
    { q: 'How does the AI Waste Classifier work?', a: 'Upload a photo of your waste and our AI (powered by Google Gemini) will identify the type, tell you if it\'s recyclable, and recommend the correct disposal service. It works with recyclable, organic, hazardous, bulk, and construction waste.' },
    { q: 'What is the Green Score in the Carbon Calculator?', a: 'Your Green Score (0-100) measures your waste diversion rate — how much of your waste goes to recycling/composting vs. landfill. A higher score earns eco badges like Eco Starter, Green Leader, or Eco Champion!' },
    { q: 'How accurate is the AI chatbot?', a: 'Our chatbot is powered by Google Gemini and trained on GreenEra\'s service data. It can answer most questions about pricing, services, and scheduling. For complex issues, it will redirect you to our support team.' },
    { q: 'Is my data safe with the AI features?', a: 'Yes. Images uploaded to the Waste Classifier are analyzed in real-time and immediately deleted. Chat conversations are not stored permanently. We follow strict data privacy policies.' },
  ]},
  { category: 'Sustainability', questions: [
    { q: 'What happens to my recycling?', a: 'Your recyclables go to our Material Recovery Facility (MRF) where they are sorted, cleaned, and baled. Materials are then sold to manufacturers who turn them into new products, completing the recycling loop.' },
    { q: 'How much waste does GreenEra divert from landfills?', a: 'We currently divert over 40% of collected waste from landfills through recycling, composting, and waste-to-energy programs. Our goal is to reach 60% by 2030.' },
    { q: 'Do you use electric trucks?', a: 'We are transitioning to a CNG (compressed natural gas) fleet and have pilot programs for electric collection trucks. This has already reduced our fleet emissions by 30%.' },
  ]},
];

const FAQ = () => {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [openIndex, setOpenIndex] = useState(null);

  const allQuestions = faqData.flatMap(cat =>
    cat.questions.map(q => ({ ...q, category: cat.category }))
  );

  const filtered = search.trim()
    ? allQuestions.filter(item =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  const toggle = (key) => setOpenIndex(openIndex === key ? null : key);

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-green-700 to-teal-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">{t('faq.title')}</h1>
          <p className="text-xl text-green-100 mb-8">{t('faq.subtitle')}</p>
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={t('faq.searchPlaceholder')}
              className="w-full pl-12 pr-4 py-3 rounded-xl text-gray-900 border-0 shadow-lg focus:ring-2 focus:ring-green-300 text-lg"
            />
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search Results */}
        {filtered !== null ? (
          filtered.length > 0 ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-500 mb-4">{filtered.length} result(s) found</p>
              {filtered.map((item, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <button onClick={() => toggle(`s-${i}`)} className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition">
                    <div>
                      <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded mr-2">{item.category}</span>
                      <span className="font-medium text-gray-800">{item.q}</span>
                    </div>
                    {openIndex === `s-${i}` ? <ChevronUp className="h-5 w-5 text-gray-400" /> : <ChevronDown className="h-5 w-5 text-gray-400" />}
                  </button>
                  {openIndex === `s-${i}` && <div className="px-6 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">{item.a}</div>}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p className="text-lg">{t('faq.noResults')}</p>
            </div>
          )
        ) : (
          /* Category View */
          <div className="space-y-8">
            {faqData.map((cat, ci) => (
              <div key={ci}>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-green-500 rounded-full"></span>
                  {cat.category}
                </h2>
                <div className="space-y-2">
                  {cat.questions.map((item, qi) => {
                    const key = `${ci}-${qi}`;
                    return (
                      <div key={key} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <button onClick={() => toggle(key)} className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-gray-50 transition">
                          <span className="font-medium text-gray-800 text-sm">{item.q}</span>
                          {openIndex === key ? <ChevronUp className="h-4 w-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0" />}
                        </button>
                        {openIndex === key && <div className="px-5 pb-4 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-3">{item.a}</div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FAQ;
