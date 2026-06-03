import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import PostCard from '../components/PostCard';
import toast from 'react-hot-toast';

export default function Profile() {
  const { id } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await axios.get(`/api/users/${id}`);
        setProfile(data.user);
        setPosts(data.posts);
        setIsFollowing(data.user.followers.includes(user._id));
      } catch { toast.error('Error loading profile'); }
    };
    fetch();
  }, [id]);

  const handleFollow = async () => {
    try {
      const { data } = await axios.put(`/api/users/follow/${id}`);
      setIsFollowing(data.following);
      setProfile(prev => ({
        ...prev,
        followers: data.following
          ? [...prev.followers, user._id]
          : prev.followers.filter(f => f !== user._id)
      }));
    } catch { toast.error('Error'); }
  };

  const handleDelete = async (postId) => {
    await axios.delete(`/api/posts/${postId}`);
    setPosts(prev => prev.filter(p => p._id !== postId));
    toast.success('Post deleted');
  };

  if (!profile) return <div className="loader">Loading...</div>;

  return (
    <div className="profile-page">
      <div className="profile-header">
        <img src={profile.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username}`}
          alt="" className="profile-avatar" />
        <div className="profile-info">
          <h2>{profile.username}</h2>
          <p className="bio">{profile.bio || 'No bio yet'}</p>
          <div className="stats">
            <span><strong>{posts.length}</strong> Posts</span>
            <span><strong>{profile.followers.length}</strong> Followers</span>
            <span><strong>{profile.following.length}</strong> Following</span>
          </div>
          {profile._id !== user._id && (
            <button className={`follow-btn ${isFollowing ? 'following' : ''}`} onClick={handleFollow}>
              {isFollowing ? 'Unfollow' : 'Follow'}
            </button>
          )}
        </div>
      </div>
      <div className="profile-posts">
        {posts.map(post => <PostCard key={post._id} post={post} onDelete={handleDelete} />)}
      </div>
    </div>
  );
}
