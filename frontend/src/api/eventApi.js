import api from './axiosConfig';

export const getEvents = async (page = 0, size = 6, search = '') => {
  const response = await api.get('/events', { params: { page, size, search } });
  return response.data;
};

export const createEvent = async (eventData) => {
  const response = await api.post('/events', eventData);
  return response.data.data;
};

export const registerForEvent = async (eventId, userEmail) => {
  const response = await api.put(`/events/${eventId}/register`, null, {
    params: { email: userEmail }
  });
  return response.data.data;
};
