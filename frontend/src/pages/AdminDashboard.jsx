import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Users, 
  Store, 
  ShoppingBag, 
  DollarSign, 
  Settings, 
  ShieldCheck, 
  AlertTriangle 
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const globalStats = [
    { label: 'Total Users', value: '12,482', icon: <Users />, trend: '+12%', color: 'text-blue-600' },
    { label: 'Restaurants', value: '458', icon: <Store />, trend: '+4%', color: 'text-purple-600' },
    { label: 'Total Orders', value: '84,293', icon: <ShoppingBag />, trend: '+18%', color: 'text-orange-600' },
    { label: 'Total Revenue', value: '₹14.2M', icon: <DollarSign />, trend: '+22%', color: 'text-green-600' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col">
        <div className="p-8 border-b border-white/5">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="bg-primary text-white p-1 rounded-lg text-sm">FD</span>
            Admin
          </h2>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: 'overview', label: 'Global Overview', icon: <BarChart3 size={20} /> },
            { id: 'users', label: 'User Management', icon: <Users size={20} /> },
            { id: 'restaurants', label: 'Restaurants', icon: <Store size={20} /> },
            { id: 'security', label: 'Platform Security', icon: <ShieldCheck size={20} /> },
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all font-medium ${
                activeTab === item.id ? 'bg-primary text-white shadow-lg shadow-orange-500/20' : 'text-gray-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="p-8 flex justify-between items-center border-b border-white/5">
          <h1 className="text-3xl font-extrabold capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
             <div className="px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-xs font-bold flex items-center gap-2">
               <AlertTriangle size={14} />
               3 Issues Pending
             </div>
             <div className="w-10 h-10 bg-gray-800 rounded-full border border-white/10" />
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {globalStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md"
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 bg-white/5 ${stat.color}`}>
                  {stat.icon}
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                    <p className="text-3xl font-extrabold mt-1">{stat.value}</p>
                  </div>
                  <span className="text-xs font-bold text-green-500">{stat.trend}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Charts Placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl h-80 flex items-center justify-center text-gray-500 italic">
               Revenue Growth Chart Placeholder
            </div>
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl h-80 flex items-center justify-center text-gray-500 italic">
               User Activity Heatmap Placeholder
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
