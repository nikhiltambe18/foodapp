import React, { useState, useEffect } from 'react';
import { MapPin, Plus, CheckCircle2, Home, Briefcase, Map as MapIcon } from 'lucide-react';
import { getAddresses, addAddress } from '../../api/userApi';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Modal from '../ui/Modal';
import { toast } from 'react-hot-toast';

const AddressSelector = ({ selectedAddressId, onSelect }) => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: 'HOME',
    street: '',
    city: 'Pune',
    state: 'Maharashtra',
    pincode: '',
    landmark: ''
  });

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await getAddresses();
      setAddresses(res.data);
      if (res.data.length > 0 && !selectedAddressId) {
        onSelect(res.data.find(a => a.isDefault)?.id || res.data[0].id);
      }
    } catch (err) {
      toast.error('Failed to load addresses');
    } finally {
      setLoading(false);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const res = await addAddress(newAddress);
      toast.success('Address added');
      setAddresses([...addresses, res.data]);
      onSelect(res.data.id);
      setShowAddModal(false);
    } catch (err) {
      toast.error('Failed to add address');
    }
  };

  const getLabelIcon = (label) => {
    switch (label) {
      case 'HOME': return <Home size={18} />;
      case 'WORK': return <Briefcase size={18} />;
      default: return <MapIcon size={18} />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <MapPin size={22} className="text-primary" />
          Delivery Address
        </h3>
        <button 
          onClick={() => setShowAddModal(true)}
          className="text-primary font-bold text-sm flex items-center gap-1 hover:underline"
        >
          <Plus size={16} />
          Add New
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div 
            key={addr.id}
            onClick={() => onSelect(addr.id)}
            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative group ${
              selectedAddressId === addr.id 
                ? 'border-primary bg-orange-50 shadow-md' 
                : 'border-gray-100 hover:border-gray-200 bg-white'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${selectedAddressId === addr.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-500'}`}>
                {getLabelIcon(addr.label)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900">{addr.label}</span>
                  {addr.isDefault && <span className="text-[10px] bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded font-bold uppercase">Default</span>}
                </div>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                  {addr.street}, {addr.landmark && `${addr.landmark}, `} {addr.city}, {addr.pincode}
                </p>
              </div>
              {selectedAddressId === addr.id && (
                <CheckCircle2 size={20} className="text-primary flex-shrink-0" />
              )}
            </div>
          </div>
        ))}

        {addresses.length === 0 && !loading && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="p-8 rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all group"
          >
            <Plus size={32} className="mb-2 group-hover:scale-110 transition-transform" />
            <span className="font-bold text-sm">Add your first address</span>
          </button>
        )}
      </div>

      {/* Add Address Modal */}
      <Modal 
        isOpen={showAddModal} 
        onClose={() => setShowAddModal(false)}
        title="Add Delivery Address"
      >
        <form onSubmit={handleAddAddress} className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {['HOME', 'WORK', 'OTHER'].map(l => (
              <button
                key={l}
                type="button"
                onClick={() => setNewAddress({ ...newAddress, label: l })}
                className={`py-2 rounded-lg text-xs font-bold border-2 transition-all ${
                  newAddress.label === l ? 'border-primary bg-orange-50 text-primary' : 'border-gray-100 text-gray-500'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <Input 
            label="Street Address" 
            placeholder="House No, Building, Street" 
            required
            value={newAddress.street}
            onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
          />
          <Input 
            label="Landmark (Optional)" 
            placeholder="e.g. Near Apollo Hospital" 
            value={newAddress.landmark}
            onChange={(e) => setNewAddress({ ...newAddress, landmark: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="City" 
              value={newAddress.city}
              onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
            />
            <Input 
              label="Pincode" 
              placeholder="560001" 
              required
              value={newAddress.pincode}
              onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
            />
          </div>
          <Button type="submit" className="w-full mt-4 py-3 rounded-xl">Save Address</Button>
        </form>
      </Modal>
    </div>
  );
};

export default AddressSelector;
