import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'timeago.js';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function PostCard({ post, onDelete }) {
  const { user } = useAuth();
  const [likes, setLikes] = useState(post.likes);
  const [comments, setComments] = useState(post.comments);
  const [comment, setComment] = useState('');
  const [showComments, setShowComments] = useState(false);
  const isLiked = likes.includes(user._id);

  const handleLike = async () => {
    try {
      const { data } = await axios.put(`/api/posts/${post._id}/like`);
      setLikes(data.likes);
    } catch { toast.error('Error liking post'); }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      const { data } = await axios.post(`/api/posts/${post._id}/comment`, { text: comment });
      setComments(data); setComment('');
    } catch { toast.error('Error commenting'); }
  };

  return (
    <div className="post-card">
      <div className="post-header">
        <Link to={`/profile/${post.user._id}`} className="post-author">
          <img src={post.user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${post.user.username}`} alt="" />
          <div>
            <strong>{post.user.username}</strong>
            <small>{format(post.createdAt)}</small>
          </div>
        </Link>
        {user._id === post.user._id && (
          <button className="delete-btn" onClick={() => onDelete(post._id)}>✕</button>
        )}
      </div>

      <p className="post-content">{post.content}</p>
      {post.image && <img src={`http://localhost:5000${post.image}`} alt="post" className="post-image" />}

      <div className="post-actions">
        <button className={`like-btn ${isLiked ? 'liked' : ''}`} onClick={handleLike}>
          {isLiked ? '❤️' : '🤍'} {likes.length}
        </button>
        <button className="comment-toggle" onClick={() => setShowComments(!showComments)}>
          💬 {comments.length}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          {comments.map((c, i) => (
            <div key={i} className="comment">
              <img src={c.user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${c.user.username}`} alt="" />
              <div><strong>{c.user.username}</strong><p>{c.text}</p></div>
            </div>
          ))}
          <form onSubmit={handleComment} className="comment-form">
            <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a comment..." />
            <button type="submit">Post</button>
          </form>
        </div>
      )}
    </div>
  );
}
