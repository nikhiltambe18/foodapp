import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Info, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const RestaurantCard = ({ restaurant }) => {
  const {
    id,
    name,
    cuisineType,
    rating,
    avgDeliveryTime,
    minOrderAmount,
    deliveryFee,
    imageUrl,
    isOpen,
  } = restaurant;

  const cuisines = typeof cuisineType === 'string' 
    ? cuisineType.split(',').map(c => c.trim()) 
    : (cuisineType || []);

  const isCurrentlyOpen = restaurant.open !== undefined ? restaurant.open : isOpen;

  return (
    <motion.div
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-[15px] overflow-hidden hover:shadow-[0_8px_20px_rgb(0,0,0,0.12)] transition-all duration-300 border border-transparent hover:border-gray-100 group cursor-pointer"
    >
      <Link to={`/restaurants/${id}`}>
        {/* Image Container */}
        <div className="relative h-[200px] overflow-hidden m-2 rounded-xl">
          <img
            src={imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800'}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Status Badges */}
          <div className="absolute top-3 left-3">
            {!isCurrentlyOpen && (
              <span className="bg-gray-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded">
                CLOSED
              </span>
            )}
          </div>

          <div className="absolute bottom-3 right-3">
             <div className="bg-white/90 backdrop-blur-md text-gray-800 text-[11px] font-bold px-2 py-1 rounded shadow-sm">
                {avgDeliveryTime} min
             </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 pt-1">
          <div className="flex justify-between items-center mb-1">
            <h3 className="font-semibold text-[18px] text-[#1c1c1c] line-clamp-1 group-hover:text-primary transition-colors">
              {name}
            </h3>
            <div className="flex items-center gap-1 bg-[#24963f] text-white px-1.5 py-0.5 rounded-md text-[13px] font-bold">
              <span>{(rating || 0).toFixed(1)}</span>
              <Star size={12} fill="white" stroke="white" />
            </div>
          </div>

          <div className="flex justify-between items-center text-[14px] text-gray-500 mb-2">
            <p className="line-clamp-1 flex-1">
              {cuisines.slice(0, 3).join(', ')}
            </p>
            <p className="ml-2">₹{minOrderAmount} for one</p>
          </div>

          <div className="pt-3 border-t border-dashed border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[12px] text-gray-400">
               <ShieldCheck size={14} className="text-blue-500" />
               <span>Follows all Max Safety measures</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RestaurantCard;
