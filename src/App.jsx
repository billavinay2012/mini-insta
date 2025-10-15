import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { seedPosts } from './data/posts';
import Feed from './components/Feed';
import Navbar from './components/Navbar';
import Composer from './components/Composer';
import Profile from './components/Profile'; 

// Key for localStorage 
const STORAGE_KEY = 'mini-insta-posts';

export default function App() {
  const [posts, setPosts] = useState(seedPosts);

  // 1. Persistence: Hydrate on Mount (Load data from localStorage)
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPosts(JSON.parse(saved));
    }
  }, []); 

  // 2. Persistence: Save on State Change (Save data to localStorage)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }, [posts]); 

  return (
    <>
      <Navbar />
      {/* Container class for centering and max-width */}
      <main className="container"> 
        
        <Routes> 
          {/* Home Route: Shows Composer and full Feed */}
          <Route
            path="/"
            element={
              <>
                <Composer setPosts={setPosts} /> 
                <Feed posts={posts} setPosts={setPosts} />
              </>
            }
          />
          
          {/* Profile Route: Dynamic path /u/:handle  */}
          <Route
            path="/u/:handle"
            element={<Profile posts={posts} setPosts={setPosts} />}
          />
          
          {/* Catch-all Not Found Route */}
          <Route path="*" element={<p>Not found</p>} />
          
        </Routes>
      </main>
    </>
  );
}
