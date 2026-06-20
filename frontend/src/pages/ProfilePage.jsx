import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { User, MapPin, Settings, Shield, Bell, CreditCard, ChevronRight, LogOut, Edit2 } from 'lucide-react';
import { getAddresses } from '../api/userApi';
import { logout } from '../store/slices/authSlice';
import Button from '../components/ui/Button';
import AddressSelector from '../components/user/AddressSelector';

const ProfilePage = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState('profile');

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: <User size={20} /> },
    { id: 'addresses', label: 'Saved Addresses', icon: <MapPin size={20} /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard size={20} /> },
    { id: 'security', label: 'Security', icon: <Shield size={20} /> },
    { id: 'notifications', label: 'Notifications', icon: <Bell size={20} /> },
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="container-custom py-12">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Sidebar */}
          <aside className="lg:w-[320px]">
            <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
              {/* User Header */}
              <div className="p-8 text-center border-b border-gray-50 bg-[#f8f8f8]/50">
                <div className="w-24 h-24 bg-white rounded-full mx-auto mb-5 flex items-center justify-center text-primary relative group shadow-sm border border-gray-100">
                  <User size={48} strokeWidth={1.5} />
                  <button className="absolute -right-1 -bottom-1 bg-white p-2 rounded-full shadow-md border border-gray-100 opacity-0 group-hover:opacity-100 transition-all">
                    <Edit2 size={14} className="text-gray-600" />
                  </button>
                </div>
                <h2 className="text-[20px] font-semibold text-[#1c1c1c]">{user?.name}</h2>
                <p className="text-[#696969] text-[14px] mt-0.5">{user?.email}</p>
                <div className="mt-4">
                   <span className="px-2.5 py-0.5 bg-primary/5 text-primary rounded text-[11px] font-bold uppercase tracking-wider">
                    {user?.role}
                   </span>
                </div>
              </div>

              {/* Menu */}
              <div className="p-2 space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                      activeTab === item.id 
                        ? 'bg-primary/5 text-primary' 
                        : 'text-[#363636] hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`${activeTab === item.id ? 'text-primary' : 'text-gray-400'}`}>
                        {item.icon}
                      </div>
                      <span className="font-medium text-[15px]">{item.label}</span>
                    </div>
                    {activeTab === item.id && <ChevronRight size={18} />}
                  </button>
                ))}
                <div className="h-px bg-gray-50 my-4 mx-4" />
                <button 
                  onClick={() => dispatch(logout())}
                  className="w-full flex items-center gap-3 p-4 rounded-xl text-primary hover:bg-primary/5 transition-all"
                >
                  <LogOut size={20} />
                  <span className="font-bold text-[15px]">Sign Out</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Content Area */}
          <main className="flex-1">
            <div className="min-h-[500px]">
              <AnimatePresence mode="wait">
                {activeTab === 'profile' && (
                  <motion.div 
                    key="profile-tab"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-10"
                  >
                    <div className="flex items-center justify-between border-b border-gray-100 pb-6">
                      <h1 className="text-[28px] md:text-[32px] font-medium text-[#1c1c1c]">My Profile</h1>
                      <button className="flex items-center gap-2 text-primary font-bold hover:underline text-[15px]">
                        <Edit2 size={16} />
                        Edit Profile
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { label: 'Full Name', value: user?.name },
                        { label: 'Email Address', value: user?.email },
                        { label: 'Phone Number', value: user?.phone || 'Not provided' },
                        { label: 'Member Since', value: 'April 2026' }
                      ].map(field => (
                        <div key={field.label} className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm group hover:border-primary/20 transition-all">
                          <p className="text-[12px] text-gray-400 font-bold uppercase tracking-widest mb-2">{field.label}</p>
                          <p className="text-[18px] font-medium text-[#1c1c1c]">{field.value}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'addresses' && (
                  <motion.div 
                    key="address-tab"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-10"
                  >
                    <div className="border-b border-gray-100 pb-6">
                      <h1 className="text-[28px] md:text-[32px] font-medium text-[#1c1c1c]">Saved Addresses</h1>
                    </div>
                    <AddressSelector onSelect={() => {}} selectedAddressId={null} />
                  </motion.div>
                )}

                {['payments', 'security', 'notifications'].includes(activeTab) && (
                  <motion.div 
                    key="coming-soon"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-32 text-center"
                  >
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-6">
                      <Settings size={40} className="animate-spin-slow" />
                    </div>
                    <h3 className="text-[24px] font-bold text-[#1c1c1c]">Coming Soon</h3>
                    <p className="text-gray-500 mt-2 max-w-xs">We are working hard to bring this feature to you. Stay tuned!</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
