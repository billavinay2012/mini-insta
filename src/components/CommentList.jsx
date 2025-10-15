export default function CommentList({ comments }) {
  // Defensive check: handle null/undefined comments or an empty array
  if (!comments || comments.length === 0) {
    return <p style={{ opacity: 0.7 }}>Be the first to comment.</p>;
  }

  return (
    <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
      {comments.map(c => (
        <li key={c.id}>
          <strong>@{c.author}</strong> {c.text}
        </li>
      ))}
    </ul>
  );
}