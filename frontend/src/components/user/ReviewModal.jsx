import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { createReview } from '../../api/reviewApi';
import { toast } from 'react-hot-toast';

const ReviewModal = ({ isOpen, onClose, order, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [foodRating, setFoodRating] = useState(5);
  const [deliveryRating, setDeliveryRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createReview({
        orderId: order.id,
        rating,
        foodRating,
        deliveryRating,
        comment
      });
      toast.success('Review submitted successfully!');
      onReviewSubmitted(order.id);
      onClose();
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  const StarRating = ({ value, onChange, label }) => (
    <div className="flex flex-col gap-2">
      <span className="text-[14px] font-medium text-gray-700">{label}</span>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            className="transition-transform active:scale-90"
          >
            <Star
              size={28}
              fill={star <= value ? "#ff7e8b" : "transparent"}
              className={star <= value ? "text-primary" : "text-gray-300"}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Rate your Order">
      <form onSubmit={handleSubmit} className="p-4 space-y-8">
        <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
           <img src={order.restaurantImage} alt="" className="w-16 h-16 rounded-lg object-cover shadow-sm" />
           <div>
              <h4 className="font-bold text-[#1c1c1c]">{order.restaurantName}</h4>
              <p className="text-[13px] text-gray-500">Order from {new Date(order.createdAt).toLocaleDateString()}</p>
           </div>
        </div>

        <div className="space-y-6">
          <StarRating label="Overall Experience" value={rating} onChange={setRating} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <StarRating label="Food Quality" value={foodRating} onChange={setFoodRating} />
            <StarRating label="Delivery Service" value={deliveryRating} onChange={setDeliveryRating} />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[14px] font-medium text-gray-700">Write a review (Optional)</label>
          <textarea
            className="w-full p-4 bg-white border border-gray-200 rounded-xl focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all min-h-[120px] text-[15px]"
            placeholder="Tell others about your experience..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <div className="flex gap-4 pt-4">
          <Button variant="outline" className="flex-1" onClick={onClose} type="button">Cancel</Button>
          <Button className="flex-1" loading={loading} type="submit">Submit Review</Button>
        </div>
      </form>
    </Modal>
  );
};

export default ReviewModal;
