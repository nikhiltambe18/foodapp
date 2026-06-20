import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Star, Clock, Info, Search, Heart, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getRestaurantById, getRestaurantMenu } from '../api/restaurantApi';
import { getRestaurantReviews } from '../api/reviewApi';
import { setCurrentRestaurant, setMenu, setLoading, setError } from '../store/slices/restaurantSlice';
import { clearCart, addToCart } from '../store/slices/cartSlice';
import MenuItem from '../components/restaurant/MenuItem';
import CartPanel from '../components/restaurant/CartPanel';
import ReviewList from '../components/restaurant/ReviewList';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Skeleton, { MenuSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';

const RestaurantDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentRestaurant: restaurant, menu, loading, error } = useSelector((state) => state.restaurants);
  const [activeTab, setActiveTab] = useState('Order Online');
  const [activeCategory, setActiveCategory] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(false);
  const [showClearCartModal, setShowClearCartModal] = useState(false);
  const [pendingItem, setPendingItem] = useState(null);
  const categoryRefs = useRef({});

  useEffect(() => {
    const fetchData = async () => {
      dispatch(setLoading(true));
      try {
        const [restaurantRes, menuRes] = await Promise.all([
          getRestaurantById(id),
          getRestaurantMenu(id)
        ]);

        let restaurantData = restaurantRes?.data || restaurantRes;
        const menuData = menuRes?.data || menuRes || [];

        // Defensive: ensure restaurantData is a valid object and not a string/null
        if (restaurantData && typeof restaurantData === 'object') {
          dispatch(setCurrentRestaurant(restaurantData));
          dispatch(setMenu(Array.isArray(menuData) ? menuData : []));
        } else {
          throw new Error("Invalid restaurant data received");
        }
        
        if (Array.isArray(menuData) && menuData.length > 0) {
          setActiveCategory(menuData[0].id);
        }
      } catch (err) {
        console.error("Failed to fetch restaurant details:", err);
        dispatch(setError(err?.toString() || "Failed to load restaurant details"));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchData();
  }, [id, dispatch]);

  useEffect(() => {
    if (activeTab === 'Reviews' && id) {
      const fetchReviews = async () => {
        setReviewsLoading(true);
        try {
          const res = await getRestaurantReviews(id);
          setReviews(res.data || []);
        } catch (err) {
          console.error("Failed to fetch reviews:", err);
        } finally {
          setReviewsLoading(false);
        }
      };
      fetchReviews();
    }
  }, [id, activeTab]);

  const scrollToCategory = (categoryId) => {
    setActiveCategory(categoryId);
    const element = categoryRefs.current[categoryId];
    if (element) {
      const offset = 160; // Account for sticky headers
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleShowClearCartModal = (item) => {
    setPendingItem(item);
    setShowClearCartModal(true);
  };

  const handleClearAndAdd = () => {
    dispatch(clearCart());
    dispatch(addToCart({ 
      item: pendingItem, 
      restaurantId: restaurant.id, 
      restaurantName: restaurant.name 
    }));
    setShowClearCartModal(false);
    setPendingItem(null);
  };

  // Handle cuisineType string/array
  const cuisines = typeof restaurant?.cuisineType === 'string'
    ? restaurant.cuisineType.split(',').map(c => c.trim())
    : (Array.isArray(restaurant?.cuisineType) ? restaurant.cuisineType : []);

  if ((loading || !restaurant) && !error) return (
    <div className="container-custom py-12">
       <Skeleton className="h-[400px] w-full rounded-2xl mb-8" />
       <div className="flex gap-12">
          <div className="flex-1">
             <MenuSkeleton />
          </div>
          <div className="w-80 hidden lg:block">
             <Skeleton className="h-[500px] w-full rounded-2xl" />
          </div>
       </div>
    </div>
  );

  if (!restaurant) return (
    <div className="container-custom py-20">
      <EmptyState 
        icon="🍕"
        title="Restaurant not found"
        description="We couldn't find the restaurant you're looking for."
        actionLabel="Back to Restaurants"
        onAction={() => window.location.href = '/restaurants'}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Banner & Header */}
      <div className="relative h-[250px] md:h-[400px] w-full">
        <img 
          src={restaurant.imageUrl || 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1600'} 
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      </div>

      <div className="container-custom">
        {/* Restaurant Info Header */}
        <div className="relative -mt-20 md:-mt-32 z-10 bg-white rounded-t-3xl p-6 md:p-8 shadow-sm border-x border-t border-gray-100">
           <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="flex-1">
                 <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-[32px] md:text-[44px] font-bold text-[#1c1c1c] leading-tight">{restaurant.name}</h1>
                    <div className="flex items-center gap-1.5 bg-[#24963f] text-white px-2 py-1 rounded-md text-[16px] font-bold">
                                               <span>{(restaurant?.rating || 0).toFixed(1)}</span>
                       <Star size={16} fill="white" />
                    </div>
                 </div>
                 <p className="text-[16px] text-gray-500 mb-4">{(cuisines || []).join(', ')}</p>
                 <div className="flex items-center gap-6 text-[15px] text-gray-500 font-medium">
                    <div className="flex items-center gap-2">
                       <Clock size={18} className="text-primary" />
                       <span>{restaurant.avgDeliveryTime} mins</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="text-gray-300">|</span>
                       <span>₹{restaurant.minOrderAmount} for one</span>
                    </div>
                 </div>
              </div>
              <div className="flex gap-4">
                 <button className="flex flex-col items-center gap-1 group">
                    <div className="p-3 border border-gray-200 rounded-full group-hover:bg-primary/5 group-hover:border-primary/30 transition-all">
                       <Heart size={20} className="text-gray-400 group-hover:text-primary" />
                    </div>
                    <span className="text-[12px] font-medium text-gray-500">Favorite</span>
                 </button>
                 <button className="flex flex-col items-center gap-1 group">
                    <div className="p-3 border border-gray-200 rounded-full group-hover:bg-primary/5 group-hover:border-primary/30 transition-all">
                       <Share2 size={20} className="text-gray-400 group-hover:text-primary" />
                    </div>
                    <span className="text-[12px] font-medium text-gray-500">Share</span>
                 </button>
              </div>
           </div>

           {/* Tabs Navigation (Zomato style) */}
           <div className="flex items-center gap-8 md:gap-12 mt-10 border-b border-gray-100 overflow-x-auto no-scrollbar">
              {['Order Online', 'Overview', 'Reviews', 'Photos', 'Menu'].map(tab => (
                 <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-[16px] md:text-[18px] whitespace-nowrap transition-all relative ${
                    tab === activeTab 
                    ? 'text-primary font-semibold' 
                    : 'text-gray-500 hover:text-gray-700'
                  }`}
                 >
                    {tab}
                    {tab === activeTab && (
                       <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-full" />
                    )}
                 </button>
              ))}
           </div>
        </div>

        {/* Content Layout */}
        <div className="flex flex-col lg:flex-row gap-12 mt-8">
          {/* Main Menu Section */}
          <div className="flex-1">
            {activeTab === 'Order Online' ? (
              <div className="flex flex-col md:flex-row gap-12">
                {/* Category Sidebar */}
                <aside className="w-full md:w-56 flex-shrink-0 hidden md:block">
                  <div className="sticky top-44 space-y-1">
                    {menu.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => scrollToCategory(cat.id)}
                        className={`w-full text-left px-4 py-3 rounded-r-lg text-[15px] transition-all border-l-4 ${
                          activeCategory === cat.id 
                            ? 'bg-primary/5 text-primary font-semibold border-primary' 
                            : 'text-gray-600 hover:bg-gray-50 border-transparent'
                        }`}
                      >
                        {cat.name} ({cat.menuItems?.length})
                      </button>
                    ))}
                  </div>
                </aside>

                {/* Menu Items */}
                <div className="flex-1 space-y-16">
                  {loading ? <MenuSkeleton /> : menu.map((cat) => (
                    <div 
                      key={cat.id} 
                      ref={el => categoryRefs.current[cat.id] = el}
                      className="scroll-mt-48"
                    >
                      <h2 className="text-[22px] md:text-[26px] font-semibold text-[#1c1c1c] mb-8 pb-2 border-b border-gray-100">
                        {cat.name}
                      </h2>
                      <div className="space-y-10">
                        {cat.menuItems?.map(item => (
                          <MenuItem 
                            key={item.id} 
                            item={item} 
                            restaurantId={restaurant.id}
                            restaurantName={restaurant.name}
                            onShowModal={handleShowClearCartModal}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                  {!loading && menu.length === 0 && (
                    <EmptyState 
                      title="No menu items available"
                      description="This restaurant hasn't uploaded their menu yet."
                    />
                  )}
                </div>
              </div>
            ) : activeTab === 'Reviews' ? (
              <div className="max-w-3xl">
                <h2 className="text-[24px] font-bold text-[#1c1c1c] mb-8">What people say about {restaurant.name}</h2>
                <ReviewList reviews={reviews} loading={reviewsLoading} />
              </div>
            ) : (
              <div className="py-20 text-center bg-gray-50 rounded-2xl">
                <p className="text-gray-500">The {activeTab} section is coming soon!</p>
              </div>
            )}
          </div>

          {/* Right Sidebar: Cart */}
          <aside className="w-full lg:w-[350px] flex-shrink-0">
            <div className="sticky top-44">
               <CartPanel />
            </div>
          </aside>
        </div>
      </div>

      {/* Clear Cart Modal */}
      <Modal
        isOpen={showClearCartModal}
        onClose={() => setShowClearCartModal(false)}
        title="Items already in cart"
      >
        <div className="text-center p-4">
          <p className="text-gray-600 mb-8 leading-relaxed">
            Your cart contains items from another restaurant. Do you want to discard your selection and start a new order?
          </p>
          <div className="flex gap-4">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => setShowClearCartModal(false)}
            >
              No, Keep Current
            </Button>
            <Button 
              className="flex-1"
              onClick={handleClearAndAdd}
            >
              Yes, Start Fresh
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default RestaurantDetailPage;
