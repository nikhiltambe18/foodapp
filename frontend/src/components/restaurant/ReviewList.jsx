import React from 'react';
import { Star, User } from 'lucide-react';
import { motion } from 'framer-motion';

const ReviewList = ({ reviews, loading }) => {
  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse flex gap-4">
            <div className="w-12 h-12 bg-gray-200 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4" />
              <div className="h-3 bg-gray-200 rounded w-full" />
              <div className="h-3 bg-gray-200 rounded w-5/6" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!reviews || reviews.length === 0) {
    return (
      <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        <div className="text-4xl mb-4">⭐</div>
        <h3 className="text-[18px] font-semibold text-gray-700">No reviews yet</h3>
        <p className="text-gray-500">Be the first one to review this restaurant!</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {reviews.map((review, idx) => (
        <motion.div 
          key={review.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="pb-10 border-b border-gray-100 last:border-0"
        >
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
              <User size={24} />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-bold text-[#1c1c1c] text-[17px]">{review.customerName}</h4>
                <span className="text-[13px] text-gray-400">
                  {new Date(review.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1 bg-[#24963f] text-white px-1.5 py-0.5 rounded text-[12px] font-bold">
                  <span>{review.rating}</span>
                  <Star size={10} fill="white" />
                </div>
                <div className="flex items-center gap-3 text-[13px] text-gray-500">
                  <span className="flex items-center gap-1">Food: <span className="font-semibold text-gray-700">{review.foodRating}</span></span>
                  <span className="flex items-center gap-1">Delivery: <span className="font-semibold text-gray-700">{review.deliveryRating}</span></span>
                </div>
              </div>

              <p className="text-gray-600 leading-relaxed text-[15px]">
                {review.comment}
              </p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default ReviewList;
