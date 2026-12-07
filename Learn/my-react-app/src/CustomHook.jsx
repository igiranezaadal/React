import { useState } from 'react';
import { useFetchApi } from './useFetchAPi';
import { FetchedApi } from './Components/FetchedApi';

function CustomHook() {
  const [url, setUrl] = useState('');
  const { posts, refetch, loading, error } = useFetchApi();

  const handleFetch = (e) => {
    e.preventDefault();
    refetch(url);
  };

  const handleRetry = () => {
    refetch(url || undefined);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '4px' }}>Post Fetcher</h1>
      <span style={{ color: '#6b7280' }}>Enter a URL to fetch and display posts</span>
      <p>https://jsonplaceholder.typicode.com/posts</p>

      <form
        onSubmit={handleFetch}
        style={{
          marginTop: '20px',
          marginBottom: '30px',
          border: '1px solid #e5e7eb',
          padding: '20px',
          borderRadius: '12px',
          gap: '16px',
          display: 'flex',
          flexDirection: 'column',
          background: '#fff',
        }}
      >
        <section>
          <h3 style={{ margin: '0 0 4px 0' }}>Fetch Posts</h3>
          <p style={{ margin: 0, color: '#6b7280', fontSize: '14px' }}>
            Enter the API endpoint URL to fetch posts from
          </p>
        </section>

        <section
          style={{display: 'flex', gap: '10px', alignItems: 'center',width: '100%',}}>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://jsonplaceholder.typicode.com/posts"
            style={{
              flex: 1,
              padding: '10px 12px',
              borderRadius: '8px',
              border: '1px solid #d1d5db'
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100px',
              height: '40px',
              background: '#000',
              color: '#fff',
              borderRadius: '8px',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 500,
            }}
          >
            {loading ? 'Fetching...' : 'Fetch'}
          </button>

          <button
            type="button"
            onClick={handleRetry}
            disabled={loading}
            style={{
              width: '100px',
              height: '40px',
              background: '#fff',
              color: '#111827',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 500,
            }}
          >
            Retry
          </button>
        </section>
      </form>

      <FetchedApi posts={posts} loading={loading} error={error} />
    </div>
  );
}

export default CustomHook;