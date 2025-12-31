import React, { useState, useEffect } from 'react';
import './css/Explore.css';
import PostGrid from '../components/PostGrid';
import { useAuth } from '../context/authContext';
import { FaSearch } from 'react-icons/fa'; 
const Explore = () => {
    const { isAuthenticated, isLoading } = useAuth();
    const [selectedPost, setSelectedPost] = useState(null);
    const [posts, setPosts] = useState([]);
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        if (!isLoading && isAuthenticated) {
            const fetchPosts = async () => {
                try {
                    const res = await fetch(`/api/post`, {
                        method: 'GET',
                        credentials: 'include',
                    });
                    const data = await res.json();
                    if (res.ok) {
                        setPosts(data || []);
                    } else {
                        console.error(data.error || 'Failed to load posts');
                    }
                } catch (err) {
                    console.error('Error fetching posts');
                }
            };

            fetchPosts();
        }
    }, [isAuthenticated, isLoading]);
    return (
  <div className="container">
<div className="search-bar">
  <FaSearch className="search-icon" />
  <input
  type="text"
  placeholder="Search posts by caption"
  className="search-input"
  value={searchText}
  onChange={(e) => setSearchText(e.target.value)}
/>

</div>

    <PostGrid
  posts={posts.filter(post =>
    post.caption?.toLowerCase().startsWith(searchText.toLowerCase())
  )}
  selectedPost={selectedPost}
  setSelectedPost={setSelectedPost}
/>

  </div>
);

}

export default Explore
