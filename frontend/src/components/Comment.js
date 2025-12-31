import React from 'react';
import './css/Comment.css';

export default function Comment({ comment }) {

  const formattedDate = new Date(comment.createdAt).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="comment">
      <img
        src={comment.user.profilePicture}
        alt={comment.user.username}
        className="comment-avatar"
      />
      <div className="comment-content">
        <div className="comment-header">
          <strong className="comment-username">{comment.user.username}</strong>
          <span className="comment-date">{formattedDate}</span>
        </div>
        <p className="comment-text">{comment.text}</p>
      </div>
    </div>
  );
}
