import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus, Minus, Star } from 'lucide-react';
import { addToCart, removeFromCart } from '../../store/slices/cartSlice';
import { motion } from 'framer-motion';

const MenuItem = ({ item, restaurantId, restaurantName, onShowModal }) => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);
  
  const cartItem = cart.items.find((i) => i.id === item.id);
  const quantity = cartItem ? cartItem.quantity : 0;
  
  const isAvailable = item.available !== undefined ? item.available : item.isAvailable;
  const isVeg = item.veg !== undefined ? item.veg : item.isVeg;

  const handleAdd = () => {
    if (cart.restaurantId && cart.restaurantId !== restaurantId) {
      onShowModal(item);
      return;
    }
    dispatch(addToCart({ item, restaurantId, restaurantName }));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex gap-6 py-10 border-b border-gray-100 last:border-0 group"
    >
      <div className="flex-1">
        <div className="mb-2">
          {isVeg ? (
            <div className="w-4 h-4 border-2 border-green-600 p-0.5 rounded-[2px] flex items-center justify-center">
              <div className="w-2 h-2 bg-green-600 rounded-full" />
            </div>
          ) : (
            <div className="w-4 h-4 border-2 border-[#e23744] p-0.5 rounded-[2px] flex items-center justify-center">
              <div className="w-2 h-2 bg-[#e23744] rounded-full" />
            </div>
          )}
        </div>
        <h3 className="text-[18px] md:text-[20px] font-semibold text-[#1c1c1c] mb-1 group-hover:text-primary transition-colors">
          {item.name}
        </h3>
        <div className="flex items-center gap-3 mb-3">
          <span className="font-medium text-[16px] text-[#363636]">₹{item.price}</span>
          {item.rating > 0 && (
            <div className="flex items-center gap-1.5 bg-[#fef4e9] text-[#ca8a04] px-1.5 py-0.5 rounded-md text-[12px] font-bold">
              <Star size={12} fill="currentColor" />
              <span>{item.rating}</span>
            </div>
          )}
        </div>
        <p className="text-[#696969] text-[14px] leading-relaxed line-clamp-2 max-w-lg mb-4">
          {item.description}
        </p>
      </div>

      <div className="relative flex-shrink-0">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden shadow-sm group-hover:shadow-lg transition-all duration-500">
           <img
            src={item.imageUrl || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'}
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        </div>
        
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[100px] md:w-[120px]">
          {quantity > 0 ? (
            <div className="flex items-center justify-between bg-white border border-gray-200 text-primary rounded-lg shadow-xl font-bold px-2 py-2">
              <button onClick={handleRemove} className="hover:bg-gray-50 p-1 rounded-md transition-colors text-[#1c1c1c]">
                <Minus size={18} strokeWidth={2} />
              </button>
              <span className="text-[15px]">{quantity}</span>
              <button onClick={handleAdd} className="hover:bg-gray-50 p-1 rounded-md transition-colors">
                <Plus size={18} strokeWidth={2} />
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              disabled={!isAvailable}
              className="w-full bg-[#fef4f4] border border-[#ff7e8b]/20 text-primary hover:bg-white hover:border-primary rounded-lg shadow-md font-bold py-2.5 transition-all uppercase text-[13px] tracking-wide"
            >
              {isAvailable ? 'Add' : 'Out'}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MenuItem;
