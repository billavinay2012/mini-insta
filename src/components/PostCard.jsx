import { useCallback } from "react";
import { Link } from "react-router-dom"; // For routing 
import CommentList from "./CommentList"; 
import CommentForm from "./CommentForm"; 

export default function PostCard({ post, setPosts }) {

  // Toggle like logic (Part 3)
  const toggleLike = useCallback(() => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== post.id) return p;

        const likedByMe = !p.likedByMe;
        const likeCount = p.likeCount + (likedByMe ? 1 : -1);

        // Immutable update
        return { ...p, likedByMe, likeCount };
      })
    );
  }, [post.id, setPosts]);

  return (
    <article
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        overflow: "hidden",
        margin: "12px 0",
        background: "white",
      }}
      aria-label={`post by @${post.author}`}
    >
      
      {/* Header with Avatar and Author */}
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: 8,
        }}
      >
        <img
          src={post.avatar}
          alt={`${post.author} avatar`}
          width="36"
          height="36"
          style={{ borderRadius: "50%" }}
        />
        <strong>
          {/* Link component for profile navigation (Part 6) */}
          <Link
            to={`/u/${post.author}`} 
            style={{ textDecoration: "none", color: "inherit" }}
            aria-label={`View @${post.author}'s profile`}
          >
            @{post.author}
          </Link>
        </strong>
      </header>
      
      {/* Photo */}
      <img
        src={post.imageUrl}
        alt={post.caption || `Photo by @${post.author}`}
        style={{ width: "100%", display: "block" }}
      />
      
      {/* Body with Likes, Caption, and Comments */}
      <div style={{ padding: 8 }}>
        
        {/* Like row (Part 3) */}
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <button
            onClick={toggleLike}
            aria-pressed={post.likedByMe}
            aria-label={post.likedByMe ? "Unlike" : "Like"}
            title={post.likedByMe ? "Unlike" : "Like"}
          >
            {post.likedByMe ? "♥" : "X"} Like
          </button>
          <span>{post.likeCount} likes</span>
        </div>

        {/* Caption */}
        {post.caption && (
          <p style={{ marginTop: 8 }}>
            <strong>@{post.author}</strong> {post.caption}
          </p>
        )}
        
        {/* Comments List (Part 4) */}
        <CommentList comments={post.comments ?? []} /> 
        
        {/* Comment Form (Part 4) */}
        <CommentForm postId={post.id} setPosts={setPosts} />
      </div>
    </article>
  );
}
