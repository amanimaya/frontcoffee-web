import { useState, useEffect, useCallback } from 'react';
import { getContacts } from '../api/contactApi';

/**
 * Fetch contact messages (admin)
 */
export function useContacts() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchContacts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const items = await getContacts();
      setData(items);
    } catch (err) {
      setError(err.message || 'Failed to load contacts');
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  return { data, loading, error, refetch: fetchContacts };
}
