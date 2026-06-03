import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotifications } from '../hooks/useNotifications';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { notifications, unreadCount, markAllRead } = useNotifications();
  const [showNotifs, setShowNotifs] = useState(false);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) { navigate(`/search?q=${search}`); setSearch(''); }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">📡 SocialFeed</Link>

      <form onSubmit={handleSearch} className="search-form">
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." />
        <button type="submit">🔍</button>
      </form>

      <div className="nav-actions">
        <div className="notif-wrap">
          <button className="notif-btn" onClick={() => { setShowNotifs(!showNotifs); markAllRead(); }}>
            🔔 {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </button>
          {showNotifs && (
            <div className="notif-dropdown">
              <h4>Notifications</h4>
              {notifications.length === 0 && <p className="empty">No notifications</p>}
              {notifications.map(n => (
                <div key={n._id} className={`notif-item ${n.read ? '' : 'unread'}`}>
                  <img src={n.sender?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${n.sender?.username}`} alt="" />
                  <span>{n.message}</span>
                </div>
              ))}
            </div>
          )}
        </div>
        <Link to={`/profile/${user?._id}`} className="avatar-link">
          <img src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.username}`} alt="avatar" />
          <span>{user?.username}</span>
        </Link>
        <button onClick={logout} className="logout-btn">Logout</button>
      </div>
    </nav>
  );
}
