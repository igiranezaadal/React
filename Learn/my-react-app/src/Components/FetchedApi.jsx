// import {routes,route,} from 'react'
// import { useFetchAPi } from './useFetchAPi';
import { useFetchAPi } from '../useFetchAPi';

export function FetchedApi() {
    const { data: posts, loading, error } = useFetchAPi(
        'https://jsonplaceholder.typicode.com/posts'
    );

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p style={{ color: 'red' }}>Error: {error}</p>;
    }
    return (
        <>
            <div>
            {posts && posts.map((post) => (
                <p key={post.id} style={{ marginBottom: '16px' }}>
                <h3>{post.title}</h3>
                <p>Post ID: {post.id} | User ID: {post.userId}</p>
                <p>{post.body}</p>
                </p>
                ))} 
            </div>
        </>
    )
}