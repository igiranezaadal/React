import { useState, useCallback, useRef } from 'react';

/**
 * @typedef {Object} Post
 * @property {number} userId
 * @property {number} id
 * @property {string} title
 * @property {string} body
 */

export function useFetchApi() {
  /** @type {[Post[], Function]} */
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const lastUrlRef = useRef('');

  const refetch = useCallback(async (targetUrl) => {
    const urlToFetch =
      typeof targetUrl === 'string' ? targetUrl.trim() : lastUrlRef.current;

    if (!urlToFetch) {
      setError('Please enter a valid URL.');
      return;
    }

    lastUrlRef.current = urlToFetch;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(urlToFetch);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Expected an array of posts from the API.');
      }

      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { posts, refetch, loading, error };
}