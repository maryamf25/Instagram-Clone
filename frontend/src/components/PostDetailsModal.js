import React, { useState, useRef, useEffect } from 'react';
import './css/PostDetailsModal.css';
import { FaHeart, FaTimes, FaSmile, FaRegHeart } from 'react-icons/fa';
import EmojiPicker from 'emoji-picker-react';
import Comment from './Comment';

export default function PostDetailsModal({ post, onClose }) {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(120); // default likes
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState(post.comments);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (comment.trim() === '') return;
    try {
      const res = await fetch(`/api/post/${post._id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ comment })
      });

      const updatedPost = await res.json();
      setComments(updatedPost.comments);

      setComment('');
      setShowEmojiPicker(false);
    } catch (err) {
      console.error("Failed to post comment", err);
    }
  };

  const handleEmojiClick = (emojiData) => {
    setComment((prev) => prev + emojiData.emoji);
  };

  const emojiPickerRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        emojiPickerRef.current &&
        !emojiPickerRef.current.contains(event.target)
      ) {
        setShowEmojiPicker(false);
      }
    };

    if (showEmojiPicker) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showEmojiPicker]);
  if (!post) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}><FaTimes /></button>
        <div className="modal-body">
          <div className="modal-image">
            <img src={post.content} alt="Post" />
          </div>
          <div className="modal-details">
            <div className="modal-header">
              <img src={post.postedBy.profilePicture} className="modal-avatar" alt="avatar" />
              <div className="modal-user-caption">
                <strong className="modal-username">{post.postedBy.username}</strong>
                <span className="modal-caption"> {post.caption}</span>
              </div>
            </div>

            <div className="modal-comments">
              {comments.length > 0 ? (
                [...comments].reverse().map((comment, index) => (
                  <Comment key={index} comment={comment} />
                ))
              ) : (
                <p className="no-comments">No comments yet.</p>
              )}
            </div>
            <form className="comment-form" onSubmit={handleCommentSubmit}>
              <div className="modal-actions emoji-and-like">
                <span onClick={handleLike} className="icon like-icon">
                  {liked ? <FaHeart color="red" /> : <FaRegHeart />}
                </span>

                <div className="emoji-wrapper">
                  <span className="icon" onClick={() => setShowEmojiPicker(!showEmojiPicker)}>
                    <FaSmile />
                  </span>

                  {showEmojiPicker && (
                    <div className="emoji-picker-detail" ref={emojiPickerRef}>
                      <EmojiPicker onEmojiClick={handleEmojiClick} />
                    </div>
                  )}
                </div>

              </div>

              <input
                type="text"
                placeholder="Add a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
              <button type="submit">Post</button>
            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
