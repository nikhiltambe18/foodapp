import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ShoppingCart, User, LogOut, MapPin, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { logout } from '../../store/slices/authSlice';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { items } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const cartCount = (items || []).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 h-16 md:h-20 flex items-center">
      <div className="container-custom w-full">
        <div className="flex justify-between items-center gap-8">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-[26px] md:text-[32px] font-black tracking-tighter text-[#1c1c1c] flex items-center italic">
              FoodDash
              <span className="w-1.5 h-1.5 bg-primary rounded-full ml-0.5 mt-4 not-italic" />
            </Link>
          </div>

          {/* Navigation Links & Search (Desktop) */}
          <div className="hidden lg:flex flex-1 items-center justify-end gap-10">
            <Link to="/restaurants" className="text-[17px] font-medium text-gray-500 hover:text-primary transition-colors">
              Restaurants
            </Link>
            <Link to="/orders" className="text-[17px] font-medium text-gray-500 hover:text-primary transition-colors">
              Orders
            </Link>
            
            <div className="h-6 w-px bg-gray-200" />

            {isAuthenticated ? (
              <div className="flex items-center gap-8">
                <Link to="/profile" className="flex items-center gap-3 text-gray-700 hover:text-primary group transition-all">
                  <div className="w-9 h-9 bg-primary/5 rounded-full flex items-center justify-center text-primary border border-primary/10 group-hover:bg-primary group-hover:text-white transition-all">
                    <User size={18} />
                  </div>
                  <span className="font-semibold text-[16px]">{user?.name?.split(' ')[0]}</span>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-gray-400 hover:text-primary transition-colors"
                  title="Logout"
                >
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-8">
                <Link to="/login" className="text-[17px] font-medium text-gray-500 hover:text-primary transition-colors">Log in</Link>
                <Link to="/register" className="text-[17px] font-medium text-gray-500 hover:text-primary transition-colors">Sign up</Link>
              </div>
            )}

            <Link to="/cart" className="relative group p-2">
              <ShoppingCart size={26} className="text-gray-700 group-hover:text-primary transition-colors" />
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-primary text-white text-[11px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm"
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-5">
            <Link to="/cart" className="relative p-1">
              <ShoppingCart size={24} className="text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <Link to="/profile">
                <div className="w-8 h-8 bg-primary/5 rounded-full flex items-center justify-center text-primary border border-primary/10">
                  <User size={18} />
                </div>
              </Link>
            ) : (
              <Link to="/login" className="text-sm font-bold text-primary">Log in</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
