import { useEffect, useState } from 'react';

const POSTS_PER_PAGE = 2;

export function FetchedApi({ posts, loading, error }) {
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setCurrentPage(1);
  }, [posts]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }

  if (!posts || posts.length === 0) {
    return null;
  }

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const visiblePosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}
      >
        <h2>Posts ({posts.length})</h2>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            style={{
              padding: '8px 14px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              background: '#fff',
              cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
            }}
          >
            &lt; Previous
          </button>

          <span style={{ color: '#4b5563', fontSize: '14px' }}>
            Page {currentPage} of {totalPages}
          </span>

          <button
            type="button"
            onClick={() =>
              setCurrentPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currentPage === totalPages} 
            style={{padding: '8px 14px', borderRadius: '8px', border: '1px solid #d1d5db', background: '#fff', cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',}}>
            Next &gt;
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {visiblePosts.map((post) => (
          <div
            key={post.id}
            style={{ border: '1px solid #e5e7eb', borderRadius: '10px', padding: '18px', background: '#fff', }} >
            <h3 style={{ margin: '0 0 6px 0' }}>{post.title}</h3>
            <p style={{ margin: '0 0 12px 0', color: '#6b7280', fontSize: '14px' }}>
              Post ID: {post.id} | User ID: {post.userId}
            </p>
            <p style={{ margin: 0, color: '#4b5563' }}>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}