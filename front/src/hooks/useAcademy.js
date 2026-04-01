import { useState, useEffect } from 'react';

export const useAcademy = () => {
  const [data, setData] = useState({
    sections: null
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAcademyData = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
        const response = await fetch(`${API_URL}/api/content/academy-page`);
        if (!response.ok) {
          throw new Error('Failed to fetch academy data');
        }
        const json = await response.json();
        
        setData({
          sections: json.sections || {}
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAcademyData();
  }, []);

  return { ...data, loading, error };
};
