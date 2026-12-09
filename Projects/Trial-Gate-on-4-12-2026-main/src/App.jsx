import { useState } from "react";
import { usePosts } from "./Usepost";

export function App() {
  const [url, setUrl] = useState("");
  const { posts, loading, error, fetchPosts, refetch } = usePosts();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetchPosts(url);
  };

  const handleRetry = async () => {
    await refetch();
  };

  return (
    <main>
      <h2>Post Fetcher</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Type URL manually (e.g. https://jsonplaceholder.typicode.com/posts)"
        />
        <button type="submit" disabled={loading}>
          {loading ? "Fetching..." : "Fetch"}
        </button>
        <button type="button" onClick={handleRetry} disabled={loading}>
          Retry
        </button>
      </form>

      {error && (
        <div role="alert">
          <p>Error: {error}</p>
          <button type="button" onClick={handleRetry} disabled={loading}>
            Retry
          </button>
        </div>
      )}

      {loading && <p>Fetching posts...</p>}

      {!loading && !error && posts.length > 0 && (
        <section>
          <h3>Posts ({posts.length})</h3>
          <ul>
            {posts.map((post) => (
              <li key={post.id}>
                <h4>{post.title}</h4>
                <p>
                  <strong>Post ID:</strong> {post.id} | <strong>User ID:</strong>{" "}
                  {post.userId}
                </p>
                <p>{post.body}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default App;