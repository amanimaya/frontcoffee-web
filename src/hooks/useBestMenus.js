import { useState, useEffect, useCallback } from 'react';
import { getBestMenus } from '../api/menuApi';

/**
 * Fetch best-selling / featured menu items
 */
export function useBestMenus() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBest = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const items = await getBestMenus();
      setData(items);
    } catch (err) {
      setError(err.message || 'Failed to load best sellers');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBest();
  }, [fetchBest]);

  return { data, loading, error, refetch: fetchBest };
}
