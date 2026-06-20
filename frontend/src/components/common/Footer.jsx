import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Info */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-bold text-white flex items-center gap-1 mb-4">
              <span className="bg-primary text-white p-1 rounded-lg">FD</span>
              FoodDash
            </Link>
            <p className="text-gray-400 text-sm">
              The best restaurants at your doorstep. Order fresh food, groceries, and more in minutes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><Link to="/restaurants" className="hover:text-primary">All Restaurants</Link></li>
              <li><Link to="/orders" className="hover:text-primary">Track Order</Link></li>
              <li><Link to="/profile" className="hover:text-primary">My Profile</Link></li>
              <li><Link to="/register?role=RESTAURANT_OWNER" className="hover:text-primary">Add Restaurant</Link></li>
            </ul>
          </div>

          {/* Cuisines */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Popular Cuisines</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button className="hover:text-primary">North Indian</button></li>
              <li><button className="hover:text-primary">South Indian</button></li>
              <li><button className="hover:text-primary">Chinese</button></li>
              <li><button className="hover:text-primary">Italian</button></li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-white">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">FB</a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">TW</a>
              <a href="#" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors">IG</a>
            </div>
            <p className="text-xs text-gray-500">© 2026 FoodDash Technologies. All rights reserved.</p>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
            <p>Made with ❤️ in India for food lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
