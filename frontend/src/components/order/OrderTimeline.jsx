import React from 'react';
import { CheckCircle2, Clock, Package, Utensils, Bike, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const OrderTimeline = ({ currentStatus }) => {
  const statuses = [
    { id: 'PLACED', label: 'Order Placed', icon: <Clock size={20} />, desc: 'We have received your order' },
    { id: 'CONFIRMED', label: 'Confirmed', icon: <CheckCircle2 size={20} />, desc: 'Restaurant has accepted your order' },
    { id: 'PREPARING', label: 'Preparing', icon: <Utensils size={20} />, desc: 'Chef is preparing your delicious meal' },
    { id: 'READY', label: 'Ready', icon: <Package size={20} />, desc: 'Your food is ready for pickup' },
    { id: 'PICKED_UP', label: 'Out for Delivery', icon: <Bike size={20} />, desc: 'Our partner is on the way to you' },
    { id: 'DELIVERED', label: 'Delivered', icon: <CheckCircle size={20} />, desc: 'Enjoy your meal!' },
  ];

  const getStatusIndex = (status) => statuses.findIndex(s => s.id === status);
  const currentIndex = getStatusIndex(currentStatus);

  if (currentStatus === 'CANCELLED') {
    return (
      <div className="bg-red-50 border border-red-100 p-6 rounded-2xl text-center">
        <h3 className="text-red-600 font-bold text-lg mb-1">Order Cancelled</h3>
        <p className="text-red-400 text-sm">This order was cancelled and will not be delivered.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {statuses.map((status, index) => {
        const isCompleted = index < currentIndex;
        const isActive = index === currentIndex;
        const isPending = index > currentIndex;

        return (
          <div key={status.id} className="relative flex gap-4 pb-8 last:pb-0">
            {/* Vertical Line */}
            {index !== statuses.length - 1 && (
              <div 
                className={`absolute left-5 top-10 w-0.5 h-[calc(100%-1.5rem)] transition-colors duration-500 ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-200'
                }`}
              />
            )}

            {/* Icon Circle */}
            <motion.div
              animate={isActive ? { scale: [1, 1.2, 1] } : {}}
              transition={isActive ? { repeat: Infinity, duration: 2 } : {}}
              className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-500 ${
                isCompleted ? 'bg-green-500 text-white' : 
                isActive ? 'bg-primary text-white shadow-lg shadow-orange-200' : 
                'bg-gray-100 text-gray-400'
              }`}
            >
              {isCompleted ? <CheckCircle2 size={20} /> : status.icon}
            </motion.div>

            {/* Label & Description */}
            <div className="flex-1 pt-1">
              <h4 className={`font-bold text-sm transition-colors duration-500 ${
                isCompleted || isActive ? 'text-gray-900' : 'text-gray-400'
              }`}>
                {status.label}
              </h4>
              <p className={`text-xs mt-0.5 transition-colors duration-500 ${
                isActive ? 'text-primary font-medium' : 'text-gray-400'
              }`}>
                {status.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default OrderTimeline;
