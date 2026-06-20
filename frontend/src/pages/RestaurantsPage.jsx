import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, SlidersHorizontal, ChevronDown, Star, MapPin } from 'lucide-react';
import { getRestaurants } from '../api/restaurantApi';
import { setRestaurants, setLoading, setError } from '../store/slices/restaurantSlice';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { RestaurantCardSkeleton } from '../components/ui/Skeleton';
import EmptyState from '../components/ui/EmptyState';
import { motion, AnimatePresence } from 'framer-motion';

const RestaurantsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.restaurants);
  
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    city: searchParams.get('city') || 'Pune',
    minRating: searchParams.get('minRating') || '',
    maxDeliveryTime: searchParams.get('maxDeliveryTime') || '',
  });
  const [searchInput, setSearchInput] = useState(searchParams.get('search') || '');

  const cuisines = ['North Indian', 'South Indian', 'Chinese', 'Italian', 'Fast Food', 'Desserts', 'Biryani'];

  // Sync searchParams with internal state
  useEffect(() => {
    const search = searchParams.get('search') || '';
    const city = searchParams.get('city') || 'Pune';
    const minRating = searchParams.get('minRating') || '';
    const maxDeliveryTime = searchParams.get('maxDeliveryTime') || '';
    
    setFilters({ search, city, minRating, maxDeliveryTime });
    setSearchInput(search);
  }, [searchParams]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== filters.search) {
        handleFilterChange('search', searchInput);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const fetchRestaurants = async () => {
      dispatch(setLoading(true));
      try {
        const response = await getRestaurants({
          ...filters,
          page: 0,
          size: 20
        });
        
        const data = response?.data || response;
        const content = data?.content || (Array.isArray(data) ? data : []);
        
        dispatch(setRestaurants(content));
      } catch (err) {
        console.error("Failed to fetch restaurants:", err);
        dispatch(setError(err?.toString() || "Failed to load restaurants"));
      } finally {
        dispatch(setLoading(false));
      }
    };
    fetchRestaurants();
  }, [dispatch, filters]);

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = {};
    Object.entries(newFilters).forEach(([k, v]) => {
      if (v) params[k] = v;
    });
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <div className="bg-white border-b border-gray-100 py-6 sticky top-0 md:top-16 z-40">
        <div className="container-custom">
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col md:flex-row gap-4 items-center"
          >
            <div className="relative flex-1 w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
              <input
                type="text"
                placeholder="Search for restaurants or cuisines"
                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-[12px] focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-gray-400 text-[15px]"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:flex-none">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-[#ff7e8b]" size={18} />
                <select 
                  className="w-full pl-10 pr-8 py-3 bg-white border border-gray-200 rounded-[12px] focus:ring-4 focus:ring-primary/5 outline-none text-[14px] font-medium appearance-none cursor-pointer"
                  value={filters.city}
                  onChange={(e) => handleFilterChange('city', e.target.value)}
                >
                  <option value="Pune">Pune</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="container-custom mt-10">
        <div className="flex flex-col lg:flex-row gap-12">
          <aside className="lg:w-64 flex-shrink-0 hidden lg:block">
            <div className="sticky top-44 space-y-10">
              <div className="flex items-center gap-2 mb-4">
                <SlidersHorizontal size={20} className="text-[#1c1c1c]" />
                <h3 className="font-semibold text-[20px] text-[#1c1c1c]">Filters</h3>
              </div>

              <div className="space-y-10">
                <div>
                  <h4 className="font-semibold text-[14px] mb-5 uppercase tracking-[1px] text-gray-400">Rating</h4>
                  <div className="space-y-4">
                    {[4.5, 4.0, 3.5, 3.0].map(rating => (
                      <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input 
                            type="radio" 
                            name="rating" 
                            className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded-full checked:border-primary transition-all cursor-pointer"
                            checked={parseFloat(filters.minRating) === rating}
                            onChange={() => handleFilterChange('minRating', rating)}
                          />
                          <div className="absolute w-2.5 h-2.5 bg-primary rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                        </div>
                        <span className="text-[15px] text-gray-700 group-hover:text-primary transition-colors flex items-center gap-1">
                          {rating}+ <Star size={14} className="text-yellow-400" fill="currentColor" />
                        </span>
                      </label>
                    ))}
                    <button 
                      onClick={() => handleFilterChange('minRating', '')}
                      className="text-[13px] text-primary font-semibold hover:underline"
                    >
                      Clear rating
                    </button>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[14px] mb-5 uppercase tracking-[1px] text-gray-400">Popular Cuisines</h4>
                  <div className="space-y-1">
                    {cuisines.map(c => (
                      <button
                        key={c}
                        onClick={() => handleFilterChange('search', c)}
                        className={`block w-full text-left px-3 py-2.5 rounded-lg text-[15px] transition-all ${
                          filters.search === c 
                            ? 'bg-primary/5 text-primary font-semibold' 
                            : 'text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h1 className="text-[28px] md:text-[32px] font-medium text-[#1c1c1c] leading-tight">
                  {filters?.search ? `Best "${filters.search}" places` : `Best Food in ${filters?.city || 'Pune'}`}
                </h1>
                <p className="text-gray-500 text-[16px] mt-1">
                  Explore {list?.length || 0} handpicked restaurants
                </p>
              </div>
            </div>

            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-10"
            >
              <AnimatePresence mode="popLayout">
                {loading ? (
                  [...Array(6)].map((_, i) => (
                    <motion.div 
                      key={`skeleton-${i}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <RestaurantCardSkeleton />
                    </motion.div>
                  ))
                ) : (
                  (Array.isArray(list) ? list : []).map((res, idx) => (
                    <motion.div
                      key={res?.id || idx}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <RestaurantCard restaurant={res} />
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </motion.div>

            {!loading && list.length === 0 && (
              <EmptyState 
                icon="🔍"
                title="No restaurants found"
                description="We couldn't find any restaurants matching your filters. Try widening your search!"
                actionLabel="Reset all filters"
                onAction={() => setFilters({ search: '', city: 'Pune', minRating: '', maxDeliveryTime: '' })}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantsPage;
