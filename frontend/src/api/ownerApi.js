import api from './axiosConfig';

export const getOwnerOrders = () => api.get('/owner/orders');
export const updateOrderStatus = (orderId, status) => api.put(`/owner/orders/${orderId}/status`, { status });
export const addCategory = (restaurantId, categoryData) => api.post(`/owner/restaurants/${restaurantId}/categories`, categoryData);
export const addMenuItem = (restaurantId, menuItemData) => api.post(`/owner/restaurants/${restaurantId}/menu`, menuItemData);
