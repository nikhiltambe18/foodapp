import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingBag, ChevronRight, Star, Clock, CheckCircle2 } from 'lucide-react';
import { getMyOrders } from '../api/orderApi';
import { setOrderHistory, setLoading, setError } from '../store/slices/orderSlice';
import Button from '../components/ui/Button';
import ReviewModal from '../components/user/ReviewModal';
import { checkReviewStatus } from '../api/reviewApi';

import EmptyState from '../components/ui/EmptyState';
import { OrderSkeleton } from '../components/ui/Skeleton';

const OrderHistoryPage = () => {
  const dispatch = useDispatch();
  const { orderHistory: orders, loading } = useSelector((state) => state.orders);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewedOrders, setReviewedOrders] = useState(new Set());

  useEffect(() => {
    const fetchOrders = async () => {
      dispatch(setLoading(true));
      try {
        const res = await getMyOrders();
        dispatch(setOrderHistory(res.data));
      } catch (err) {
        dispatch(setError(err));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchOrders();
  }, [dispatch]);

  const handleRateOrder = (order) => {
    setSelectedOrder(order);
    setIsReviewModalOpen(true);
  };

  const handleReviewSubmitted = (orderId) => {
    setReviewedOrders(prev => new Set([...prev, orderId]));
  };

  if (loading && orders.length === 0) return (
    <div className="container-custom py-12">
      <h1 className="text-[28px] md:text-[32px] font-semibold text-[#1c1c1c] mb-8">My Orders</h1>
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => <OrderSkeleton key={i} />)}
      </div>
    </div>
  );

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="container-custom py-12">
        <h1 className="text-[28px] md:text-[32px] font-semibold text-[#1c1c1c] mb-10">My Orders</h1>

        {orders.length === 0 ? (
          <EmptyState 
            icon="🛍️"
            title="No orders yet"
            description="You haven't placed any orders yet. Start exploring the best restaurants around you!"
            actionLabel="Browse Restaurants"
            onAction={() => window.location.href = '/restaurants'}
          />
        ) : (
          <div className="space-y-8">
            {orders.map((order, idx) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all group"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Restaurant Image */}
                  <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden shadow-inner">
                    <img 
                      src={order.restaurantImage || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'} 
                      alt={order.restaurantName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Order Details */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-[20px] font-semibold text-[#1c1c1c] group-hover:text-primary transition-colors">{order.restaurantName}</h3>
                        <p className="text-[14px] text-gray-500 mt-0.5">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-md text-[13px] font-bold tracking-tight ${
                          order.status === 'DELIVERED' ? 'bg-[#24963f15] text-[#24963f]' :
                          order.status === 'CANCELLED' ? 'bg-[#ff7e8b15] text-primary' :
                          'bg-primary/5 text-primary'
                        }`}>
                          {order.status.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-[14px] text-gray-600 font-medium pb-4 border-b border-gray-50 mb-4">
                      <div className="flex items-center gap-1.5">
                        <ShoppingBag size={16} className="text-gray-400" />
                        <span>{order.items.length} Items</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-bold text-[#1c1c1c]">
                        <span>₹{order.totalAmount}</span>
                      </div>
                    </div>

                    <p className="text-[13px] text-gray-400 line-clamp-1 italic">
                      {(order.items || []).map(i => `${i.quantity}x ${i.name}`).join(', ')}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto self-center">
                    <Link to={`/orders/${order.id}`}>
                      <button className="w-full md:w-40 py-2.5 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-all shadow-lg shadow-primary/10">
                        Track Order
                      </button>
                    </Link>
                    {order.status === 'DELIVERED' && !reviewedOrders.has(order.id) && (
                      <button 
                        onClick={() => handleRateOrder(order)}
                        className="w-full md:w-40 py-2.5 bg-white border border-gray-200 text-[#1c1c1c] hover:border-[#1c1c1c] font-bold rounded-lg transition-all"
                      >
                        Rate Order
                      </button>
                    )}
                    {reviewedOrders.has(order.id) && (
                      <div className="flex items-center justify-center gap-1.5 py-2.5 text-[#24963f] font-bold text-[14px]">
                        <CheckCircle2 size={16} />
                        <span>Reviewed</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {selectedOrder && (
        <ReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          order={selectedOrder}
          onReviewSubmitted={handleReviewSubmitted}
        />
      )}
    </div>
  );
};

export default OrderHistoryPage;
