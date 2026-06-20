import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bike, 
  MapPin, 
  Phone, 
  Navigation, 
  CheckCircle, 
  Clock, 
  Package, 
  AlertCircle 
} from 'lucide-react';
import Button from '../components/ui/Button';

const DeliveryPage = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [activeDelivery, setActiveDelivery] = useState(null); // Set to true to mock an active order

  const mockAvailableOrders = [
    { id: '1', restaurant: 'Spice Garden', address: '123 MG Road', distance: '2.4 km', earnings: '₹45' },
    { id: '2', restaurant: 'Pizza Paradise', address: '45 Indiranagar', distance: '1.8 km', earnings: '₹38' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container-custom py-8">
        {/* Status Bar */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isOnline ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
              <Bike size={24} />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-gray-900">{isOnline ? 'You are Online' : 'You are Offline'}</h2>
              <p className="text-sm text-gray-500 font-medium">Ready for new deliveries</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOnline(!isOnline)}
            className={`px-6 py-2.5 rounded-xl font-bold transition-all ${
              isOnline ? 'bg-red-50 text-red-500 hover:bg-red-100' : 'bg-green-600 text-white hover:bg-green-700'
            }`}
          >
            {isOnline ? 'Go Offline' : 'Go Online'}
          </button>
        </div>

        {activeDelivery ? (
          /* Active Delivery View */
          <div className="space-y-8">
            <div className="bg-primary text-white p-8 rounded-3xl shadow-xl shadow-orange-200">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest opacity-80">Active Delivery</span>
                  <h3 className="text-3xl font-extrabold mt-1">Order #FD-9231</h3>
                </div>
                <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
                  <Navigation size={24} />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Store size={20} />
                    </div>
                    <div>
                      <p className="text-xs opacity-70 font-bold uppercase tracking-widest">Pickup from</p>
                      <p className="font-bold text-lg">Spice Garden</p>
                      <p className="text-sm opacity-80">123 MG Road, Pune</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs opacity-70 font-bold uppercase tracking-widest">Deliver to</p>
                      <p className="font-bold text-lg">Nikhil Customer</p>
                      <p className="text-sm opacity-80">45 HSR Layout, Sector 7</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-end gap-4">
                   <Button className="bg-white text-primary hover:bg-gray-100 py-4 rounded-2xl text-lg font-bold">
                     Complete Delivery
                   </Button>
                   <div className="flex gap-4">
                     <button className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                       <Phone size={18} /> Call Customer
                     </button>
                     <button className="flex-1 bg-white/10 hover:bg-white/20 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                       <AlertCircle size={18} /> Support
                     </button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Available Orders List */
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">Available Orders</h3>
              <span className="px-3 py-1 bg-orange-100 text-primary rounded-full text-xs font-bold uppercase">{mockAvailableOrders.length} New</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockAvailableOrders.map(order => (
                <motion.div
                  key={order.id}
                  whileHover={{ y: -5 }}
                  className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="text-xl font-bold text-gray-900">{order.restaurant}</h4>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                        <MapPin size={14} /> {order.address}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-extrabold text-green-600">{order.earnings}</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Earnings</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 mb-6 text-sm text-gray-600 font-medium">
                    <div className="flex items-center gap-1">
                      <Navigation size={16} className="text-blue-500" />
                      <span>{order.distance}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={16} className="text-gray-400" />
                      <span>Ready in 5m</span>
                    </div>
                  </div>

                  <Button 
                    className="w-full rounded-2xl py-3 font-bold"
                    onClick={() => setActiveDelivery(true)}
                  >
                    Accept Delivery
                  </Button>
                </motion.div>
              ))}
            </div>

            {!isOnline && (
              <div className="py-20 text-center opacity-30">
                <Bike size={64} className="mx-auto mb-4" />
                <h3 className="text-xl font-bold">Go online to see orders</h3>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryPage;
