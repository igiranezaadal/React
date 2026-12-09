import { useState, useCallback ,useRef} from "react";

export function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const lastUrlRef = useRef("");

  const fetchPosts = useCallback(async (url) => {
    const trimmedUrl = url.trim();
    if (!trimmedUrl) {
      setError("Please enter a valid URL.");
      return;
    }

    lastUrlRef.current = trimmedUrl;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(trimmedUrl);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error("Expected an array of posts from the API.");
      }

      setPosts(data);
    } catch (err) {
      setPosts([]);
      setError(err instanceof Error ? err.message : "Failed to fetch posts.");
    } finally {
      setLoading(false);
    }
  }, []);

  const refetch = useCallback(async () => {
    await fetchPosts(lastUrlRef.current);
  }, [fetchPosts]);

  return {
    posts,
    loading,
    error,
    fetchPosts,
    refetch,
  };
}