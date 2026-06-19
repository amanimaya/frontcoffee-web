import { useState, useEffect, useCallback } from 'react';
import { getGallery } from '../api/galleryApi';

/**
 * Fetch gallery images
 */
export function useGallery() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGallery = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const items = await getGallery();
      setData(items);
    } catch (err) {
      setError(err.message || 'Failed to load gallery');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGallery();
  }, [fetchGallery]);

  return { data, loading, error, refetch: fetchGallery };
}
