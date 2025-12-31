import React from 'react';
import './css/Home.css';
import PostCard from '../components/PostCard';
import StoryBar from '../components/StoryBar';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Suggestions from '../components/Suggestions';


export default function Home() {
  const { user, isAuthenticated, isLoading } = useAuth();
  console.log("User in Home:", user, "Authenticated:", isAuthenticated);
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

  const fetchSuggestions = async () => {
    try {
      const res = await fetch('/api/user/suggestions', {
        method: 'GET',
        credentials: 'include'
      });

      if (res.ok) {
        const data = await res.json();
        setSuggestions(data);
      }
    } catch (error) {
      console.error('Error fetching suggestions:', error);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await fetch('/api/post', {
        method: 'GET',
        credentials: 'include'
      });
      if (!res.ok) {
        throw new Error('Failed to fetch posts');
      }
      const posts = await res.json();
      console.log("Fetched posts:", posts);
      return posts;
    } catch (error) {
      console.error("Error fetching posts:", error);
      return [];
    }
  };

  useEffect(() => {
    if (!isAuthenticated && !isLoading) {
      console.log("User not authenticated, redirecting to login.");
      navigate('/login');
    }
  }, [isAuthenticated, isLoading, navigate]);

  useEffect(() => {
    fetchPosts().then(fetchedPosts => {
      setPosts(fetchedPosts);
      console.log("Fetched posts:", fetchedPosts);
    });
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchSuggestions();
    }
  }, [isAuthenticated]);

  if (isLoading || !isAuthenticated) return null;

  return (
    
    <div className="home-container">
      <div className="feed-section">
        <StoryBar />

        {posts.map((post, index) => (
          <PostCard
            key={index}
            post={post}
          />
        ))}
      </div>
      {user && <Suggestions user={user} suggestions={suggestions} />}

      {/* <div className="sidebar-section">
        <div className="profile-box">
          <img src={user.profilePicture} alt="profile" className="avatar" />

          <div className="profile-user-info">
            <Link to={`/profile/${user._id}`}>
              <span className="profile-username">{user.username}</span>
            </Link>
            <span className="profile-fullname">{user.fullname}</span>
          </div>
        </div>


        <div className="suggestions">
          <p className="suggestions-title">Suggestions For You</p>
          {suggestions.map((sugg) => (
            <div className="suggestion" key={sugg._id}>
              <img src={sugg.profilePicture || 'https://i.pravatar.cc/150?img=10'} alt="" />

              <div className="sugg-user-info">
                <Link to={`/profile/${sugg?._id}`}>
                  <span className="sugg-username">{sugg.username}</span>
                </Link>
                <span className="sugg-fullname">{sugg.fullname}</span>
              </div>

              <button>Follow</button>
            </div>
          ))}
        </div>


      </div> */}
    </div>
  );
}
