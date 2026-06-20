import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronRight, Minus, Plus } from 'lucide-react';
import { addToCart, removeFromCart } from '../../store/slices/cartSlice';
import Button from '../ui/Button';

const CartPanel = () => {
  const { items, subtotal, restaurantName, restaurantId } = useSelector((state) => state.cart);
  const { currentRestaurant } = useSelector((state) => state.restaurants);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-50 rounded-full text-gray-300 mb-4">
          <ShoppingBag size={40} />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">Cart Empty</h3>
        <p className="text-gray-500 text-sm">
          Good food is always cooking! Go ahead, order some yummy items from the menu.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden flex flex-col h-[calc(100vh-250px)] sticky top-44">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-bold text-gray-900">Your Cart</h3>
        <p className="text-gray-500 text-xs mt-1 font-medium uppercase tracking-wider">
          From {restaurantName}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {(items || []).map((item) => (
          <div key={item.id} className="flex justify-between items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                {item.isVeg ? (
                  <span className="w-3 h-3 border border-green-600 p-0.5 rounded-sm flex items-center justify-center">
                    <span className="w-full h-full bg-green-600 rounded-full" />
                  </span>
                ) : (
                  <span className="w-3 h-3 border border-red-600 p-0.5 rounded-sm flex items-center justify-center">
                    <span className="w-full h-full bg-red-600 rounded-full" />
                  </span>
                )}
                <span className="text-sm font-bold text-gray-800 truncate max-w-[120px]">
                  {item.name}
                </span>
              </div>
              <span className="text-xs font-bold text-gray-500">₹{item.price}</span>
            </div>

            <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1.5 border border-gray-100">
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                className="text-primary hover:bg-white rounded p-0.5 transition-colors"
              >
                <Minus size={14} strokeWidth={3} />
              </button>
              <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
              <button 
                onClick={() => dispatch(addToCart({ item, restaurantId, restaurantName }))}
                className="text-primary hover:bg-white rounded p-0.5 transition-colors"
              >
                <Plus size={14} strokeWidth={3} />
              </button>
            </div>

            <div className="text-right w-16">
              <span className="text-sm font-bold text-gray-900">₹{item.price * item.quantity}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-3">
        <div className="space-y-2 pb-2 border-b border-gray-200">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Subtotal</span>
            <span className="font-bold text-gray-700">₹{subtotal}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Delivery Fee</span>
            <span className="font-bold text-gray-700">₹{currentRestaurant?.deliveryFee || 0}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">Taxes (5%)</span>
            <span className="font-bold text-gray-700">₹{Math.round(subtotal * 0.05)}</span>
          </div>
        </div>
        <div className="flex justify-between items-center pt-1">
          <span className="text-gray-900 font-bold">Total Amount</span>
          <span className="text-xl font-black text-primary">₹{Math.round(subtotal + (currentRestaurant?.deliveryFee || 0) + (subtotal * 0.05))}</span>
        </div>
        <Button 
          className="w-full py-4 rounded-xl flex justify-between items-center px-6 group"
          onClick={() => navigate('/checkout')}
        >
          <span className="font-bold">Checkout</span>
          <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
};

export default CartPanel;
