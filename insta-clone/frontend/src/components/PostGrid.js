// src/components/PostGrid.jsx
import React from 'react';
import './css/PostGrid.css';
import noPostImg from '../assets/no-posts-bg.png';
import PostDetailsModal from './PostDetailsModal';

export default function PostGrid({ posts, selectedPost, setSelectedPost }) {
  return (
    <>
      {posts.length > 0 ? (
        <div className="post-grid">
          {posts.map((post, idx) => (
            <img
              key={idx}
              src={post.content}
              alt={`Post ${idx}`}
              className="grid-image"
              onClick={() => setSelectedPost(post)}
            />
          ))}
        </div>
      ) : (
        <div className="no-posts">
          <img src={noPostImg} alt="No posts" />
        </div>
      )}

      {selectedPost && (
        <PostDetailsModal
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </>
  );
}
