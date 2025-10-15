import PostCard from './PostCard';

// Feed receives the posts array and the state setter (setPosts) as props
export default function Feed({ posts, setPosts }) {
  return (
    <section aria-label="feed">
      {/* Map over the posts array, rendering PostCard for each. */}
      {/* A stable key is MANDATORY. */}
      {posts.map(p => (
        <PostCard 
          key={p.id} 
          post={p} 
          setPosts={setPosts} 
        />
      ))}
    </section>
  );
}