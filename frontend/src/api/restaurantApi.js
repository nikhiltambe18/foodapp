import api from './axiosConfig';

export const getRestaurants = (params) => api.get('/restaurants', { params });
export const getRestaurantById = (id) => api.get(`/restaurants/${id}`);
export const getRestaurantMenu = (id) => api.get(`/restaurants/${id}/menu`);
export const getFeaturedRestaurants = () => api.get('/restaurants/featured');
