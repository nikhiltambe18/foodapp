import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { CreditCard, Wallet, Banknote, ShieldCheck, ChevronLeft, ReceiptText } from 'lucide-react';
import { placeOrder } from '../api/orderApi';
import { clearCart } from '../store/slices/cartSlice';
import Button from '../components/ui/Button';
import AddressSelector from '../components/user/AddressSelector';

const CheckoutPage = () => {
  const { items, subtotal, restaurantId, restaurantName } = useSelector((state) => state.cart);
  const { currentRestaurant } = useSelector((state) => state.restaurants);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [loading, setLoading] = useState(false);

  // Constants
  const deliveryFee = currentRestaurant?.deliveryFee || 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + deliveryFee + taxes;

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast.error('Please select a delivery address');
      return;
    }

    setLoading(true);
    try {
      const orderData = {
        restaurantId,
        items: items.map(item => ({ menuItemId: item.id, quantity: item.quantity })),
        deliveryAddressId: selectedAddressId,
        paymentMethod,
        specialInstructions
      };

      const res = await placeOrder(orderData);
      toast.success('Order placed successfully!');
      dispatch(clearCart());
      navigate(`/orders/${res.data.id}`);
    } catch (err) {
      toast.error(err || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <Button className="mt-4" onClick={() => navigate('/')}>Go Home</Button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container-custom py-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-500 hover:text-primary font-bold mb-6 transition-colors"
        >
          <ChevronLeft size={20} />
          Back to Menu
        </button>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Secure Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Address & Payment */}
          <div className="lg:col-span-2 space-y-8">
            {/* Address Selection */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <AddressSelector 
                selectedAddressId={selectedAddressId}
                onSelect={setSelectedAddressId}
              />
            </section>

            {/* Payment Method */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
                <Wallet size={22} className="text-primary" />
                Payment Method
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'UPI', label: 'UPI / PhonePe', icon: <Wallet className="text-purple-600" /> },
                  { id: 'CARD', label: 'Credit / Debit Card', icon: <CreditCard className="text-blue-600" /> },
                  { id: 'CASH', label: 'Cash on Delivery', icon: <Banknote className="text-green-600" /> },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setPaymentMethod(m.id)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                      paymentMethod === m.id 
                        ? 'border-primary bg-orange-50' 
                        : 'border-gray-100 hover:border-gray-200'
                    }`}
                  >
                    <div className="p-2 bg-white rounded-lg shadow-sm">{m.icon}</div>
                    <span className="font-bold text-sm text-gray-800">{m.label}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Special Instructions */}
            <section className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-4">
                <ReceiptText size={22} className="text-primary" />
                Special Instructions
              </h3>
              <textarea
                placeholder="e.g. Please don't ring the bell, keep it at the gate."
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary outline-none transition-all resize-none h-32"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
              />
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sticky top-32">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h3>
              <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-4">From {restaurantName}</p>
              
              <div className="space-y-4 mb-8 max-h-60 overflow-y-auto pr-2 no-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex-1">
                      <span className="font-bold text-gray-800">{item.quantity} x </span>
                      <span className="text-gray-600">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-6 border-t border-gray-100">
                <div className="flex justify-between text-sm text-gray-500 font-medium">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 font-medium">
                  <span>Delivery Fee</span>
                  <span>₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-500 font-medium">
                  <span>Taxes (GST 5%)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="flex justify-between text-xl font-extrabold text-gray-900 pt-3 border-t border-gray-100">
                  <span>Total Amount</span>
                  <span className="text-primary">₹{total}</span>
                </div>
              </div>

              <Button 
                className="w-full mt-8 py-4 rounded-2xl text-lg font-bold"
                onClick={handlePlaceOrder}
                disabled={loading}
              >
                {loading ? 'Processing...' : 'Place Order'}
              </Button>

              <div className="mt-6 flex items-center justify-center gap-2 text-green-600 text-[10px] font-bold uppercase tracking-widest">
                <ShieldCheck size={16} />
                Secure Checkout Enabled
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
