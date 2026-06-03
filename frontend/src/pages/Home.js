import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSocket } from '../context/SocketContext';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import toast from 'react-hot-toast';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { socket } = useSocket();

  const fetchFeed = async () => {
    try {
      const { data } = await axios.get('/api/posts/feed');
      setPosts(data);
    } catch { toast.error('Error loading feed'); }
    setLoading(false);
  };

  useEffect(() => { fetchFeed(); }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on('new_post', (post) => {
      setPosts(prev => [post, ...prev]);
    });
    return () => socket.off('new_post');
  }, [socket]);

  const handleNewPost = (post) => setPosts(prev => [post, ...prev]);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/posts/${id}`);
      setPosts(prev => prev.filter(p => p._id !== id));
      toast.success('Post deleted');
    } catch { toast.error('Error deleting post'); }
  };

  return (
    <div className="feed-page">
      <div className="feed-container">
        <CreatePost onPost={handleNewPost} />
        {loading ? <div className="loader">Loading feed...</div> :
          posts.length === 0 ? <div className="empty-feed">No posts yet. Follow some users!</div> :
          posts.map(post => <PostCard key={post._id} post={post} onDelete={handleDelete} />)
        }
      </div>
    </div>
  );
}
