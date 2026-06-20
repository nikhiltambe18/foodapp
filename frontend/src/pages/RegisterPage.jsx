import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';
import { UserPlus, User, Store, Bike, ArrowRight } from 'lucide-react';
import { register as registerApi } from '../api/authApi';
import { setCredentials } from '../store/slices/authSlice';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'CUSTOMER'
  });
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await registerApi(formData);
      dispatch(setCredentials(response.data));
      toast.success('Account created successfully!');
      navigate('/');
    } catch (error) {
      toast.error(error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const roles = [
    { id: 'CUSTOMER', label: 'Customer', icon: <User size={20} />, desc: 'Order food' },
    { id: 'RESTAURANT_OWNER', label: 'Owner', icon: <Store size={20} />, desc: 'List restaurant' },
    { id: 'DELIVERY_AGENT', label: 'Agent', icon: <Bike size={20} />, desc: 'Deliver food' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-8 border border-gray-100"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-50 rounded-2xl text-primary mb-4">
            <UserPlus size={32} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">Join FoodDash</h1>
          <p className="text-gray-500 mt-2">Choose your role and start your journey</p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setFormData({ ...formData, role: r.id })}
              className={`flex flex-col items-center p-4 rounded-2xl border-2 transition-all ${
                formData.role === r.id 
                  ? 'border-primary bg-orange-50 text-primary' 
                  : 'border-gray-100 bg-white text-gray-500 hover:border-gray-200'
              }`}
            >
              <div className="mb-2">{r.icon}</div>
              <span className="font-bold text-sm">{r.label}</span>
              <span className="text-[10px] opacity-70">{r.desc}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Full Name"
            placeholder="John Doe"
            required
            className="md:col-span-2"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="john@example.com"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          <Input
            label="Phone Number"
            type="tel"
            placeholder="9876543210"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
          <Input
            label="Password"
            type="password"
            placeholder="••••••••"
            required
            className="md:col-span-2"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />

          <Button 
            type="submit" 
            className="md:col-span-2 py-4 rounded-2xl text-lg flex items-center justify-center gap-2 mt-2"
            disabled={loading}
          >
            {loading ? 'Creating account...' : 'Create Account'}
            <ArrowRight size={20} />
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-primary hover:underline">
            Sign in here
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
