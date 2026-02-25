import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

export const analyzeDiagram = async (file) => {
  const formData = new FormData();
  formData.append('diagram', file);

  const response = await axios.post(`${API_BASE_URL}/api/analyze`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};
