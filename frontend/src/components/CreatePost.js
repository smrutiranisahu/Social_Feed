import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function CreatePost({ onPost }) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setLoading(true);
    try {
      const form = new FormData();
      form.append('content', content);
      if (image) form.append('image', image);
      const { data } = await axios.post('/api/posts', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onPost(data);
      setContent(''); setImage(null);
      toast.success('Post created!');
    } catch { toast.error('Error creating post'); }
    setLoading(false);
  };

  return (
    <div className="create-post">
      <img src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`} alt="" />
      <form onSubmit={handleSubmit}>
        <textarea
          value={content} onChange={e => setContent(e.target.value)}
          placeholder="What's on your mind?"
          rows={3}
        />
        <div className="post-footer">
          <label className="file-label">
            📷 Photo
            <input type="file" accept="image/*" onChange={e => setImage(e.target.files[0])} hidden />
          </label>
          {image && <span className="file-name">{image.name}</span>}
          <button type="submit" disabled={loading} className="post-btn">
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
}
