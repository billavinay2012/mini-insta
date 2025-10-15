import { useState } from 'react';

// Receives the global state setter to add a new post
export default function Composer({ setPosts, me = 'you' }) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');

  function submit(e) {
    e.preventDefault();
    const url = imageUrl.trim();

    if (!url) return; // Validation: Image URL is required

    // 1. Construct the new post object
    const newPost = {
      id: crypto.randomUUID(),
      author: me,
      avatar: 'https://i.pravatar.cc/100?u=' + me, // Use a unique avatar based on the author name
      imageUrl: url,
      caption: caption.trim(),
      likedByMe: false, 
      likeCount: 0, 
      comments: [] // Initialize comments as an empty array
    };

    // 2. Prepend the new post to the posts array (new post goes to the top)
    setPosts(prev => [newPost, ...prev]); 

    // 3. Reset the form inputs
    setImageUrl('');
    setCaption('');
  }

  return (
    <form onSubmit={submit} 
      style={{ 
        border: '1px solid #ddd', 
        borderRadius: 8, 
        padding: 8, 
        margin: '12px 0' 
      }}>
      <h3>Create Post</h3>
      <input 
        placeholder="Image URL" 
        value={imageUrl} 
        onChange={e => setImageUrl(e.target.value)} 
        style={{ width: '100%', marginBottom: 6 }}
        aria-label="Image URL" // Accessibility
      />
      <input 
        placeholder="Caption (optional)" 
        value={caption} 
        onChange={e => setCaption(e.target.value)} 
        style={{ width: '100%' }}
        aria-label="Caption" // Accessibility
      />
      <div style={{ marginTop: 8 }}>
        {/* Disable button if URL is empty, as required for accessibility in Polish section  */}
        <button type="submit" disabled={!imageUrl.trim()}>Share</button>
      </div>
    </form>
  );
}