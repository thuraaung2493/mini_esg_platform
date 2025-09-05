const API_URL = 'http://localhost:3001/api';

const get = async (endpoint, options = {}) => {
  const response = await fetch(`${API_URL}/${endpoint}`, options);
  if (!response.ok) {
    throw new Error(`Failed to fetch ${endpoint}`);
  }
  return response.json();
};

const post = async (endpoint, data) => {
  const response = await fetch(`${API_URL}/${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`Failed to post to ${endpoint}`);
  }
  return response.json();
};

export const getTransactions = async (filters = {}) => {
  try {
    const query = new URLSearchParams(filters).toString();
    return await get(`transactions?${query}`);
  } catch (error) {
    console.error('Error in getTransactions:', error);
    return [];
  }
};

export const addTransaction = async (transaction) => {
  return await post(`transactions`, transaction);
};
export const generateSummary = async (transactions) => {
  const data = await post(`summary`, { transactions });
  return data.summary;
};

export const fetchFiltersFromBackend = async (query) => {
  try {
    return await post(`filter`, { query });
  } catch (error) {
    console.error('Error in fetchFiltersFromBackend:', error);
    return {};
  }
};
