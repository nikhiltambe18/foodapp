import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronRight, Star } from 'lucide-react';
import { getFeaturedRestaurants, getRestaurants } from '../api/restaurantApi';
import { setFeatured, setRestaurants, setLoading, setError } from '../store/slices/restaurantSlice';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { RestaurantCardSkeleton } from '../components/ui/Skeleton';

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { featured, list, loading } = useSelector((state) => state.restaurants);
  const [searchQuery, setSearchQuery] = useState('');

  const collections = [
    { title: 'Newly Opened', count: '12 Places', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800' },
    { title: 'Best of Pune', count: '24 Places', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800' },
    { title: 'Trending This Week', count: '18 Places', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800' },
    { title: 'Great Buffets', count: '10 Places', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800' },
  ];

  const categories = [
    { name: 'Biryani', icon: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=300&fit=crop' },
    { name: 'Pizza', icon: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=300&h=300&fit=crop' },
    { name: 'Burger', icon: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=300&fit=crop' },
    { name: 'Thali', icon: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300&h=300&fit=crop' },
    { name: 'Sandwich', icon: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300&h=300&fit=crop' },
    { name: 'Desserts', icon: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&h=300&fit=crop' },
    { name: 'Noodles', icon: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&h=300&fit=crop' },
  ];

  useEffect(() => {
    const fetchData = async () => {
      dispatch(setLoading(true));
      try {
        const [featuredRes, allRes] = await Promise.all([
          getFeaturedRestaurants(),
          getRestaurants({ size: 12 })
        ]);

        const featuredData = featuredRes?.data || featuredRes || [];
        const allData = allRes?.data || allRes;
        const allContent = allData?.content || (Array.isArray(allData) ? allData : []);

        dispatch(setFeatured(featuredData));
        dispatch(setRestaurants(allContent));
      } catch (err) {
        console.error("Failed to fetch homepage data:", err);
        dispatch(setError(err?.toString() || "Failed to load homepage data"));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchData();
  }, [dispatch]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="pb-20 bg-white min-h-screen font-sans">
      {/* Hero Section */}
      <section className="relative h-[480px] md:h-[550px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1600&q=80"
            alt="Hero Background"
            className="w-full h-full object-cover brightness-[0.45]"
          />
        </div>

        <div className="relative z-10 w-full max-w-4xl px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-[32px] md:text-[56px] font-bold mb-8 leading-tight tracking-tight">
              Discover the best food & drinks in <span className="font-extrabold underline decoration-primary/40">Pune</span>
            </h1>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim()) {
                navigate(`/restaurants?search=${encodeURIComponent(searchQuery)}`);
              }
            }}
            className="flex flex-col md:flex-row bg-white rounded-[12px] overflow-hidden shadow-2xl p-1.5 md:p-2 gap-0"
          >
            <div className="flex items-center px-4 py-3 bg-white md:w-1/3 text-gray-700 border-b md:border-b-0 md:border-r border-gray-200">
              <MapPin size={22} className="text-[#ff7e8b] mr-3" />
              <input
                type="text"
                placeholder="Koregaon Park, Pune"
                className="bg-transparent border-none focus:ring-0 w-full text-[15px] font-normal placeholder-gray-400"
              />
            </div>
            <div className="flex items-center px-4 py-3 flex-1 text-gray-700 bg-white">
              <Search size={22} className="text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Search for restaurant, cuisine or a dish"
                className="bg-transparent border-none focus:ring-0 w-full text-[15px] placeholder-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </motion.form>
        </div>
      </section>

      {/* Categories / Inspiration */}
      <section className="container-custom py-12 md:py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <h2 className="text-[26px] md:text-[32px] font-medium text-[#1c1c1c] mb-8">Inspiration for your first order</h2>
          <div className="flex overflow-x-auto pb-6 gap-8 md:gap-12 no-scrollbar">
            {categories.map((cat) => (
              <motion.button
                key={cat.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate(`/restaurants?search=${encodeURIComponent(cat.name)}`)}
                className="flex flex-col items-center flex-shrink-0 group"
              >
                <div className="w-24 h-24 md:w-36 md:h-36 rounded-full overflow-hidden mb-3 shadow-md hover:shadow-xl transition-all duration-300">
                  <img src={cat.icon} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <span className="font-medium text-[16px] md:text-[18px] text-[#363636] group-hover:text-primary">{cat.name}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Collections Section */}
      <section className="bg-[#f8f8f8] py-16">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
            <div>
              <h2 className="text-[28px] md:text-[36px] font-medium text-[#1c1c1c] mb-2">Collections</h2>
              <p className="text-gray-500 text-[16px] md:text-[18px]">Explore curated lists of top restaurants, cafes, pubs, and bars in Pune, based on trends</p>
            </div>
            <button className="text-primary font-medium flex items-center hover:underline mt-4 md:mt-0 text-[15px]">
              All collections in Pune <ChevronRight size={18} className="ml-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {collections.map((col, idx) => (
              <motion.div
                key={col.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="relative h-[320px] rounded-[6px] overflow-hidden cursor-pointer shadow-lg group"
              >
                <img src={col.image} alt={col.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-[18px] font-medium leading-tight mb-1">{col.title}</h3>
                  <p className="text-[14px] flex items-center opacity-90">
                    {col.count} <ChevronRight size={14} className="ml-0.5" />
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / Popular Sections */}
      <section className="container-custom py-16">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-[28px] md:text-[32px] font-medium text-[#1c1c1c]">Popular localities in and around <span className="font-bold">Pune</span></h2>
        </div>

        {/* Simplified Locality Grid (Mock) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          {['Koregaon Park', 'Kalyani Nagar', 'Viman Nagar', 'Baner', 'Hinjewadi', 'Kothrud'].map(loc => (
            <div key={loc} className="p-4 border border-gray-200 rounded-lg flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer bg-white group">
              <div>
                <h4 className="text-[18px] text-[#363636] group-hover:text-primary transition-colors">{loc}</h4>
                <p className="text-gray-400 text-[14px]">350+ places</p>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </div>
          ))}
          <div className="p-4 border border-gray-200 rounded-lg flex items-center justify-center hover:shadow-md transition-shadow cursor-pointer bg-white">
            <span className="text-[18px] text-[#363636]">See more</span>
            <ChevronRight size={18} className="ml-1 mt-0.5" />
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-[28px] md:text-[32px] font-medium text-[#1c1c1c] mb-2">Order food online in Pune</h2>
          <p className="text-gray-500">The best restaurants in Pune delivering to your doorstep</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [...Array(6)].map((_, i) => <RestaurantCardSkeleton key={i} />)
          ) : (
            list.map(res => <RestaurantCard key={res.id} restaurant={res} />)
          )}
        </div>
      </section>

      {/* Mobile App Section (Zomato style) */}
      <section className="bg-[#fffbf7] py-20 overflow-hidden">
        <div className="container-custom flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800" alt="App" className="w-full max-w-[500px] mx-auto md:ml-0 rounded-2xl shadow-2xl" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-[32px] md:text-[44px] font-medium mb-6">Get the FoodApp app</h2>
            <p className="text-gray-500 text-[16px] md:text-[18px] mb-10 leading-relaxed">
              We will send you a link, open it on your phone to download the app.
              Experience the fastest delivery and real-time tracking at your fingertips.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-black text-white px-8 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" className="h-10" alt="playstore" />
                <div className="text-left">
                  <p className="text-[10px] uppercase opacity-70">Get it on</p>
                  <p className="text-[15px] font-bold">Google Play</p>
                </div>
              </button>
              <button className="bg-black text-white px-8 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-800 transition-colors">
                <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" className="h-10" alt="appstore" />
                <div className="text-left">
                  <p className="text-[10px] uppercase opacity-70">Download on the</p>
                  <p className="text-[15px] font-bold">App Store</p>
                </div>
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
