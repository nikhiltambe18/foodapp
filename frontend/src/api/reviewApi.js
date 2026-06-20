import api from './axiosConfig';

export const createReview = (reviewData) => api.post('/reviews', reviewData);
export const getRestaurantReviews = (restaurantId) => api.get(`/reviews/restaurant/${restaurantId}`);
export const checkReviewStatus = (orderId) => api.get(`/reviews/check/${orderId}`);
