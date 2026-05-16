import api from './axiosConfig';

export const getAnnouncements = async () => {
  const response = await api.get('/announcements');
  return response.data;
};

export const createAnnouncement = async (content) => {
  const response = await api.post('/announcements', { content });
  return response.data;
};
