import { useState, useEffect, useCallback } from 'react';
import { getCafeInfo } from '../api/cafeInfoApi';

/**
 * Fetch café information (address, hours, story, etc.)
 */
export function useCafeInfo() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCafeInfo = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const info = await getCafeInfo();
      setData(info);
    } catch (err) {
      setError(err.message || 'Failed to load café info');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCafeInfo();
  }, [fetchCafeInfo]);

  return { data, loading, error, refetch: fetchCafeInfo };
}
