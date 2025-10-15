import { useParams, Link } from "react-router-dom"; // useParams to read the handle
import Feed from "./Feed";

export default function Profile({ posts, setPosts }) {
  // Get the 'handle' from the URL (e.g., /u/alice -> handle = 'alice') 
  const { handle } = useParams(); 

  // Filter posts based on the author handle 
  const filtered = posts.filter(
    p => p.author.toLowerCase() === String(handle).toLowerCase()
  );

  return (
    <section aria-label="profile feed">
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <h2>@{handle}</h2>
        <Link to="/" aria-label="Back to home"> Home</Link> {/* Link back to the main feed */}
      </header>
      
      {filtered.length ? (
        // Reuse the existing Feed component with the filtered data 
        <Feed posts={filtered} setPosts={setPosts} />
      ) : (
        <p style={{ opacity: 0.7 }}>No posts yet for @{handle}.</p>
      )}
    </section>
  );
}