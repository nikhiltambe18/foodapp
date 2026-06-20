import api from './axiosConfig';

export const getProfile = () => api.get('/users/profile');
export const getAddresses = () => api.get('/users/addresses');
export const addAddress = (addressData) => api.post('/users/addresses', addressData);
export const deleteAddress = (id) => api.delete(`/users/addresses/${id}`);
export const setDefaultAddress = (id) => api.put(`/users/addresses/${id}/default`);
