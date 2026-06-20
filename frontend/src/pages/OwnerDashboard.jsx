import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  UtensilsCrossed, 
  TrendingUp, 
  Settings, 
  Bell, 
  Plus, 
  CheckCircle, 
  Clock, 
  XCircle,
  MoreVertical,
  Check
} from 'lucide-react';
import Button from '../components/ui/Button';
import { getOwnerOrders, updateOrderStatus } from '../api/ownerApi';
import { toast } from 'react-hot-toast';

const OwnerDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 15000); // Poll every 15s
    return () => clearInterval(interval);
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await getOwnerOrders();
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PLACED': return 'bg-blue-100 text-blue-600';
      case 'CONFIRMED': return 'bg-indigo-100 text-indigo-600';
      case 'PREPARING': return 'bg-orange-100 text-primary';
      case 'READY': return 'bg-yellow-100 text-yellow-700';
      case 'OUT_FOR_DELIVERY': return 'bg-purple-100 text-purple-600';
      case 'DELIVERED': return 'bg-green-100 text-green-600';
      case 'CANCELLED': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getNextStatus = (status) => {
    switch (status) {
      case 'PLACED': return 'CONFIRMED';
      case 'CONFIRMED': return 'PREPARING';
      case 'PREPARING': return 'READY';
      case 'READY': return 'DELIVERED';
      default: return null;
    }
  };

  const stats = [
    { label: 'Today\'s Orders', value: orders.length, icon: <ShoppingBag />, color: 'bg-blue-50 text-blue-600' },
    { label: 'Revenue', value: `₹${orders.reduce((sum, o) => sum + o.totalAmount, 0).toLocaleString()}`, icon: <TrendingUp />, color: 'bg-green-50 text-green-600' },
    { label: 'Active Orders', value: orders.filter(o => !['DELIVERED', 'CANCELLED'].includes(o.status)).length, icon: <Clock />, color: 'bg-orange-50 text-primary' },
    { label: 'Completed', value: orders.filter(o => o.status === 'DELIVERED').length, icon: <CheckCircle />, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-secondary text-white hidden lg:flex flex-col sticky top-0 h-screen">
        <div className="p-8 border-b border-white/10">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="bg-primary text-white p-1 rounded-lg text-sm">FD</span>
            Owner
          </h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
            { id: 'orders', label: 'All Orders', icon: <ShoppingBag size={20} /> },
            { id: 'menu', label: 'Menu', icon: <UtensilsCrossed size={20} /> },
            { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all font-medium ${
                activeTab === item.id ? 'bg-primary text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="flex-1">
        <header className="bg-white border-b border-gray-100 p-6 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-extrabold text-gray-900 capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            <button className="p-2 bg-gray-50 rounded-full text-gray-400 hover:text-primary transition-colors relative">
              <Bell size={20} />
              {orders.some(o => o.status === 'PLACED') && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
              )}
            </button>
            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-primary font-bold">
              OP
            </div>
          </div>
        </header>

        <div className="p-8">
          {(activeTab === 'overview' || activeTab === 'orders') && (
            <div className="space-y-8">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${stat.color}`}>
                        {stat.icon}
                      </div>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                      <p className="text-3xl font-extrabold text-gray-900 mt-1">{stat.value}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                  <h3 className="text-xl font-bold text-gray-900">
                    {activeTab === 'overview' ? 'Recent Orders' : 'All Orders'}
                  </h3>
                  <Button variant="ghost" size="sm" className="text-primary" onClick={fetchOrders}>Refresh</Button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead className="bg-gray-50 text-xs font-bold text-gray-400 uppercase tracking-widest">
                      <tr>
                        <th className="px-6 py-4 text-center">Order ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Items</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {loading ? (
                         <tr><td colSpan="6" className="p-10 text-center text-gray-400">Loading orders...</td></tr>
                      ) : orders.length === 0 ? (
                         <tr><td colSpan="6" className="p-10 text-center text-gray-400">No orders yet</td></tr>
                      ) : (
                        (activeTab === 'overview' ? orders.slice(0, 5) : orders).map(order => (
                          <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                            <td className="px-6 py-4 font-bold text-sm text-center">#{order.id.split('-')[0].toUpperCase()}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 text-xs font-bold">
                                  {order.customerName ? order.customerName.charAt(0) : 'U'}
                                </div>
                                <div>
                                  <span className="text-sm font-medium block">{order.customerName || 'User'}</span>
                                  <span className="text-[10px] text-gray-400">{new Date(order.createdAt).toLocaleTimeString()}</span>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                               {order.items.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                            </td>
                            <td className="px-6 py-4 font-bold text-sm text-gray-900">₹{order.totalAmount}</td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 text-[10px] font-bold uppercase rounded-full ${getStatusColor(order.status)}`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                {getNextStatus(order.status) && (
                                  <button 
                                    onClick={() => handleStatusUpdate(order.id, getNextStatus(order.status))}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary-dark transition-all"
                                  >
                                    <Check size={14} />
                                    {getNextStatus(order.status)}
                                  </button>
                                )}
                                {order.status === 'PLACED' && (
                                  <button 
                                    onClick={() => handleStatusUpdate(order.id, 'CANCELLED')}
                                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                  >
                                    <XCircle size={18} />
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default OwnerDashboard;
