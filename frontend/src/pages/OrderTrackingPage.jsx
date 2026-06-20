import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ChevronLeft, Info, Receipt, Star, Clock, MapPin } from 'lucide-react';
import { getOrderById } from '../api/orderApi';
import { setCurrentOrder, setError } from '../store/slices/orderSlice';
import OrderTimeline from '../components/order/OrderTimeline';
import Button from '../components/ui/Button';

const OrderTrackingPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentOrder: order } = useSelector((state) => state.orders);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
    
    // Start polling every 10 seconds
    const interval = setInterval(() => {
      fetchOrder(false);
    }, 10000);

    return () => clearInterval(interval);
  }, [id]);

  const fetchOrder = async (showLoading = true) => {
    if (showLoading) setLoading(true);
    try {
      const res = await getOrderById(id);
      dispatch(setCurrentOrder(res.data));
    } catch (err) {
      dispatch(setError(err));
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  if (loading && !order) return (
    <div className="container-custom py-20 text-center">
      <h2 className="text-xl font-bold animate-pulse">Fetching order status...</h2>
    </div>
  );

  if (!order) return (
    <div className="container-custom py-20 text-center">
      <h2 className="text-xl font-bold">Order not found</h2>
      <Button className="mt-4" onClick={() => navigate('/orders')}>Back to Orders</Button>
    </div>
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container-custom py-8">
        <div className="flex items-center justify-between mb-8">
          <Link 
            to="/orders" 
            className="flex items-center gap-1 text-gray-500 hover:text-primary font-bold transition-colors"
          >
            <ChevronLeft size={20} />
            My Orders
          </Link>
          <div className="text-right">
            <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">Order ID</span>
            <p className="text-sm font-bold text-gray-900">#{order?.id?.split('-')[0]?.toUpperCase() || 'N/A'}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Status Timeline */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">Track Order</h2>
              <OrderTimeline currentStatus={order.status} />
              
              {order.status === 'DELIVERED' && (
                <div className="mt-8 pt-8 border-t border-gray-100">
                  <h3 className="font-bold text-lg mb-4">How was your meal?</h3>
                  <Button className="w-full rounded-xl flex items-center justify-center gap-2">
                    <Star size={18} fill="currentColor" />
                    Rate Order
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Order Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Delivery Info */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 justify-between">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-orange-50 text-primary rounded-2xl">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Estimated Arrival</h3>
                  <p className="text-2xl font-extrabold text-gray-900">
                    {order.status === 'DELIVERED' ? 'Delivered' : `${order.estimatedDeliveryTime} mins`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Delivering to</h3>
                  <p className="text-sm font-bold text-gray-900 line-clamp-2 max-w-[200px]">
                    {order.restaurantName}
                  </p>
                </div>
              </div>
            </div>

            {/* Items Summary */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Receipt size={22} className="text-primary" />
                  Order Summary
                </h3>
                <span className="text-sm font-bold text-gray-500">{order.items.length} Items</span>
              </div>
              
              <div className="p-8 space-y-6">
                {(order?.items || []).map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-xs font-bold text-gray-500">
                        {item.quantity}x
                      </div>
                      <span className="font-bold text-gray-800">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">₹{item.totalPrice}</span>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-gray-50 border-t border-gray-100">
                <div className="space-y-3 max-w-xs ml-auto">
                  <div className="flex justify-between text-sm text-gray-500 font-medium">
                    <span>Subtotal</span>
                    <span>₹{order.subtotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 font-medium">
                    <span>Delivery Fee</span>
                    <span>₹{order.deliveryFee}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 font-medium">
                    <span>Taxes</span>
                    <span>₹{order.taxes}</span>
                  </div>
                  <div className="flex justify-between text-lg font-extrabold text-gray-900 pt-3 border-t border-gray-200">
                    <span>Total Paid</span>
                    <span className="text-primary">₹{order.totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Section */}
            <div className="bg-orange-50 border border-orange-100 p-6 rounded-3xl flex items-center gap-4">
              <div className="p-2 bg-white rounded-full text-primary shadow-sm">
                <Info size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-sm text-gray-900">Need help with your order?</h4>
                <p className="text-xs text-gray-600">Our customer support is available 24/7 to assist you.</p>
              </div>
              <button className="text-sm font-bold text-primary hover:underline">Contact Support</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;
