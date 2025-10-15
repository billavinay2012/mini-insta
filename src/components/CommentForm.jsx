import { useState } from 'react';

export default function CommentForm({ postId, setPosts, me = 'you' }) {
  const [text, setText] = useState('');

  function onSubmit(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;

    setPosts(prev =>
      prev.map(p => {
        if (p.id !== postId) return p;

        const newComment = { 
          id: crypto.randomUUID(), // Unique ID for the new comment
          author: me, 
          text: t 
        };

        // Ensure p.comments is an array before spreading
        const currentComments = p.comments ?? [];
        
        // Return a NEW post object with a NEW comments array
        return {
          ...p,
          comments: [...currentComments, newComment]
        };
      })
    );

    setText(''); // Reset the input
  }

  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', gap: 6, marginTop: 8 }}>
      <input
        aria-label="Add a comment"
        value={text} 
        onChange={e => setText(e.target.value)}
        placeholder="Add a comment..."
        style={{ flex: 1 }}
      />
      <button type="submit">Post</button>
    </form>
  );
}