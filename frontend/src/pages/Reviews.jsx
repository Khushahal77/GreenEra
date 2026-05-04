import { useState } from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const mockReviews = [
  { id: 1, name: 'Rajesh Kumar', rating: 5, date: '2025-04-20', text: 'Excellent service! The pickup was always on time and the drivers are very professional. Highly recommend GreenEra!', service: 'Residential Pickup' },
  { id: 2, name: 'Priya Sharma', rating: 4, date: '2025-04-18', text: 'Great recycling program. The AI waste classifier helped me sort my waste correctly. Very innovative!', service: 'Recycling' },
  { id: 3, name: 'Amit Patel', rating: 5, date: '2025-04-15', text: 'Used the 20-yard dumpster for my home renovation. Delivery and pickup were smooth. Will use again.', service: 'Dumpster Rental' },
  { id: 4, name: 'Sunita Gupta', rating: 3, date: '2025-04-12', text: 'Good service overall but had one missed pickup. Customer support resolved it quickly though.', service: 'Residential Pickup' },
  { id: 5, name: 'Michael Wilson', rating: 5, date: '2025-04-10', text: 'The carbon calculator feature is amazing! Now I can track my environmental impact. Love the green score badges.', service: 'Sustainability Tools' },
  { id: 6, name: 'Neha Singh', rating: 4, date: '2025-04-08', text: 'Commercial dumpster service for our restaurant has been reliable. The team is responsive and helpful.', service: 'Commercial' },
];

const StarRating = ({ rating, onRate, interactive = false }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map(star => (
      <Star
        key={star}
        className={`h-5 w-5 ${star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} ${interactive ? 'cursor-pointer hover:text-yellow-400' : ''}`}
        onClick={() => interactive && onRate?.(star)}
      />
    ))}
  </div>
);

const Reviews = () => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState(mockReviews);
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newText, setNewText] = useState('');
  const [newName, setNewName] = useState('');
  const [filter, setFilter] = useState('all');

  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const ratingCounts = [5, 4, 3, 2, 1].map(r => ({ stars: r, count: reviews.filter(rev => rev.rating === r).length }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newRating || !newText.trim() || !newName.trim()) return;
    setReviews(prev => [{ id: Date.now(), name: newName, rating: newRating, date: new Date().toISOString().split('T')[0], text: newText, service: 'General' }, ...prev]);
    setNewRating(0); setNewText(''); setNewName(''); setShowForm(false);
  };

  const filtered = filter === 'all' ? reviews : reviews.filter(r => r.rating === parseInt(filter));

  return (
    <div className="w-full">
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">{t('reviews.title')}</h1>
          <p className="text-xl text-green-100">{t('reviews.subtitle')}</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Summary */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8 flex flex-col md:flex-row items-center gap-8">
          <div className="text-center">
            <p className="text-5xl font-black text-gray-900">{avgRating}</p>
            <StarRating rating={Math.round(avgRating)} />
            <p className="text-sm text-gray-500 mt-1">{reviews.length} reviews</p>
          </div>
          <div className="flex-1 w-full space-y-2">
            {ratingCounts.map(({ stars, count }) => (
              <div key={stars} className="flex items-center gap-2">
                <span className="text-sm font-medium w-6">{stars}★</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                  <div className="bg-yellow-400 h-2.5 rounded-full" style={{ width: `${(count / reviews.length) * 100}%` }}></div>
                </div>
                <span className="text-sm text-gray-500 w-8">{count}</span>
              </div>
            ))}
          </div>
          <button onClick={() => setShowForm(!showForm)} className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition">
            {t('reviews.writeReview')}
          </button>
        </div>

        {/* Write Review Form */}
        {showForm && (
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-md border border-gray-200 p-6 mb-8 space-y-4">
            <h3 className="text-lg font-bold">{t('reviews.writeReview')}</h3>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" required value={newName} onChange={e => setNewName(e.target.value)} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-green-500 focus:border-green-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('reviews.yourRating')}</label>
              <StarRating rating={newRating} onRate={setNewRating} interactive />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">{t('reviews.yourReview')}</label>
              <textarea rows="3" required value={newText} onChange={e => setNewText(e.target.value)} placeholder={t('reviews.reviewPlaceholder')} className="w-full border border-gray-300 rounded-md px-4 py-2 focus:ring-green-500 focus:border-green-500" />
            </div>
            <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-medium px-6 py-2 rounded-md transition">{t('reviews.submit')}</button>
          </form>
        )}

        {/* Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all', '5', '4', '3', '2', '1'].map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${filter === f ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:border-green-300'}`}>
              {f === 'all' ? 'All' : `${f} ★`}
            </button>
          ))}
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {filtered.map(review => (
            <div key={review.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold text-sm">{review.name.charAt(0)}</div>
                    <div>
                      <p className="font-bold text-sm">{review.name}</p>
                      <p className="text-xs text-gray-400">{t('reviews.verifiedCustomer')}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <StarRating rating={review.rating} />
                  <p className="text-xs text-gray-400 mt-1">{review.date}</p>
                </div>
              </div>
              <p className="text-gray-700 text-sm">{review.text}</p>
              <span className="inline-block mt-2 bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{review.service}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
