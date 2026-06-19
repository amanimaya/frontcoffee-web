import { useState, useEffect, useCallback } from 'react';
import { getMenus, getMenusByCategory } from '../api/menuApi';

/**
 * Fetch menu items, optionally filtered by category
 */
export function useMenu(category = 'All') {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMenus = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const items =
        category === 'All'
          ? await getMenus()
          : await getMenusByCategory(category);
      setData(items);
    } catch (err) {
      setError(err.message || 'Failed to load menu');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchMenus();
  }, [fetchMenus]);

  return { data, loading, error, refetch: fetchMenus };
}
