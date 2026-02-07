
import React, { useState } from 'react';
import { Star, Send, User, CheckCircle } from 'lucide-react';
import { Review } from '../types';

interface ReviewSystemProps {
  targetId: string;
  initialReviews: Review[];
}

const ReviewSystem: React.FC<ReviewSystemProps> = ({ targetId, initialReviews }) => {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const averageRating = reviews.length 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const review: Review = {
      id: Date.now().toString(),
      targetId,
      author: 'Guest Traveler',
      rating: newRating,
      comment: newComment,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    setReviews([review, ...reviews]);
    setNewComment('');
    setNewRating(5);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="mt-8 pt-8 border-t border-gray-100">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h4 className="text-2xl font-black text-blue-900 leading-tight">Traveler Feed</h4>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Real experiences shared by users</p>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex items-center bg-orange-500 text-white px-4 py-2 rounded-2xl shadow-lg shadow-orange-500/20">
            <Star className="w-5 h-5 fill-current mr-2" />
            <span className="font-black text-lg">{averageRating}</span>
          </div>
          <span className="text-[10px] text-slate-400 font-bold uppercase mt-2 tracking-tighter">{reviews.length} reviews</span>
        </div>
      </div>

      {/* Add Review Form */}
      <form onSubmit={handleSubmit} className="mb-12 relative group">
        <div className="bg-slate-50 p-8 rounded-[2rem] border border-slate-100 focus-within:border-orange-200 transition-all duration-300">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Rate your visit</span>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="focus:outline-none transition-transform hover:scale-125"
                >
                  <Star 
                    className={`w-7 h-7 transition-all duration-300 ${(hoverRating || newRating) >= star ? 'text-orange-500 fill-current' : 'text-slate-200'}`} 
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="relative">
            <textarea
              placeholder="Tell us about the atmosphere, the views, or the local food..."
              className="w-full bg-white p-6 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none min-h-[120px] text-sm md:text-base font-medium transition-all"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button
              type="submit"
              disabled={isSubmitted}
              className={`absolute bottom-4 right-4 p-4 rounded-xl transition-all duration-300 flex items-center justify-center ${
                isSubmitted ? 'bg-emerald-500 text-white' : 'bg-blue-900 text-white hover:bg-blue-950 active:scale-90'
              }`}
            >
              {isSubmitted ? <CheckCircle className="w-5 h-5" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </form>

      {/* Reviews List */}
      <div className="space-y-8">
        {reviews.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 rounded-[2rem] border-2 border-dashed border-slate-200">
            <p className="text-slate-400 font-bold text-sm">No reviews yet. Be the first to share!</p>
          </div>
        ) : (
          reviews.map((rev) => (
            <div key={rev.id} className="animate-in fade-in slide-in-from-top-4 duration-500 group">
              <div className="flex items-start space-x-5">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300 border border-blue-200">
                  <User className="w-6 h-6 text-blue-900" />
                </div>
                <div className="flex-1 pb-8 border-b border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-black text-slate-900 text-lg tracking-tight">{rev.author}</span>
                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{rev.date}</span>
                  </div>
                  <div className="flex mb-4">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className={`w-3.5 h-3.5 transition-colors ${rev.rating >= s ? 'text-orange-500 fill-current' : 'text-slate-200'}`} />
                    ))}
                  </div>
                  <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">{rev.comment}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ReviewSystem;
