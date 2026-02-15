import api from './api';

export const authService = {
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', {
      name,
      email,
      password,
    });
    return response.data.data;
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data.data;
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },
};

export const analysisService = {
  analyze: async (data) => {
    const response = await api.post('/analysis/analyze', {
      text: data.text,
      url: data.type === 'url' ? data.text : undefined
    });
    // Backend returns data directly in axios response
    return response.data;
  },

  analyzeArticle: async (text, url) => {
    const response = await api.post('/analysis/analyze', {
      text: text || url,
      url: url ? url : undefined
    });
    return response.data;
  },

  getHistory: async (limit = 10, page = 1) => {
    const response = await api.get('/analysis/history', {
      params: { limit, page },
    });
    return response.data.articles || response.data.data;
  },

  deleteAnalysis: async (id) => {
    const response = await api.delete(`/analysis/history/${id}`);
    return response.data;
  },
};
