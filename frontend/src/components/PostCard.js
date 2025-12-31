import React, { useState, useRef, useEffect } from 'react';
import './css/PostCard.css';
import { FaHeart, FaRegHeart, FaRegComment, FaRegPaperPlane, FaSmile } from 'react-icons/fa';
import EmojiPicker from 'emoji-picker-react';
import PostDetailsModal from '../components/PostDetailsModal';
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState(0); // default likes
    const [comment, setComment] = useState('');
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const [comments, setComments] = useState(post.comments);
    const [showDetails, setshowDetails] = useState(false);
    const [postState, setPostState] = useState(post);

    useEffect(() => {
        if (post.comments) {
            setComments(post.comments);
        }
    }, [post.comments]);


    const handleLike = async () => {
        try {
            const res = await fetch(`/api/post/${post._id}/like`, {
                method: 'POST',
                credentials: 'include',
            });
            const data = await res.json();
            if (res.ok) {
                setLiked(data.liked);
                setLikes(data.totalLikes);
            }
        } catch (err) {
            console.error('Failed to like post', err);
        }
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
            setPostState(updatedPost);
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

    return (
        <div className="post-card">
            {/* Header */}
            <div className="post-header">
                <img src={post.postedBy.profilePicture} alt="avatar" className="avatar" />
                <Link to={`/profile/${post.postedBy._id}`}>
                    <span className="username">{post.postedBy.username}</span>
                </Link>
            </div>

            {/* Image */}
            <img src={post.content} alt="post" className="post-image" />

            {/* Actions */}
            <div className="post-actions">
                <span onClick={handleLike} className="icon">{liked ? <FaHeart color="red" /> : <FaRegHeart />}</span>
                <span className="icon"><FaRegComment /></span>
                <span className="icon"><FaRegPaperPlane /></span>
            </div>

            {/* Likes */}
            {likes > 0 && <div className="post-likes">{likes} likes</div>}

            {/* Caption */}
            <div className="post-caption">
                <span className="username">{post.username}</span> {post.caption}
            </div>
            {comments?.length > 0 && (
                <div className="view-comments" onClick={() => setshowDetails(true)}>
                    View all {comments.length} comments
                </div>
            )}
            {/* <div className="post-comments">
                {post.comments?.map((c, index) => (
                    <div key={index}><strong>{post.username}</strong> {c}</div>
                ))}
            </div> */}

            {/* Comment Input */}
            <form className="comment-form" onSubmit={handleCommentSubmit}>
                <div className="emoji-wrapper">
                    <span className="emoji-icon" onClick={() => setShowEmojiPicker(!showEmojiPicker)}><FaSmile /></span>
                    {showEmojiPicker ? (
                        <div className="emoji-picker" ref={emojiPickerRef}>
                            <EmojiPicker onEmojiClick={handleEmojiClick} />
                        </div>
                    ) : null}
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
            {showDetails && (
                <PostDetailsModal
                    post={postState}
                    onClose={() => setshowDetails(null)}
                />
            )}
        </div>

    );
}
