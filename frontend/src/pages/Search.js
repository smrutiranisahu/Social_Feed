import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function Search() {
  const [params] = useSearchParams();
  const [results, setResults] = useState([]);
  const q = params.get('q');

  useEffect(() => {
    if (!q) return;
    axios.get(`/api/users/search?q=${q}`).then(({ data }) => setResults(data));
  }, [q]);

  return (
    <div className="search-page">
      <h2>Results for "{q}"</h2>
      {results.length === 0 && <p>No users found.</p>}
      {results.map(u => (
        <Link to={`/profile/${u._id}`} key={u._id} className="user-result">
          <img src={u.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.username}`} alt="" />
          <div>
            <strong>{u.username}</strong>
            <p>{u.bio || 'No bio'}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
