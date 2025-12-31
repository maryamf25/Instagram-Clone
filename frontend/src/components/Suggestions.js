import React from 'react';
import { Link } from 'react-router-dom';
import './css/Suggestions.css';

export default function Suggestions({ user, suggestions }) {
  console.log("rendering suggestions")
  return (
    <div className="suggestions-section">
      {/* Profile box */}
      <div className="profile-box">
        <img src={user.profilePicture} alt="profile" className="avatar" />
        <div className="profile-user-info">
          <Link to={`/profile/${user._id}`}>
            <span className="profile-username">{user.username}</span>
          </Link>
          <span className="profile-fullname">{user.fullname}</span>
        </div>
      </div>

      {/* Suggestions */}
      <div className="suggestions">
        <p className="suggestions-title">Suggestions For You</p>
        {suggestions.map((sugg) => (
          <div className="suggestion" key={sugg._id}>
            <Link to={`/profile/${sugg._id}`}>
            <img
              src={sugg.profilePicture || 'https://i.pravatar.cc/150?img=10'}
              alt=""
            />
            </Link>
            <div className="sugg-user-info">
              <Link to={`/profile/${sugg._id}`}>
                <span className="sugg-username">{sugg.username}</span>
              </Link>
              <span className="sugg-fullname">{sugg.fullname}</span>
            </div>
            <button>Follow</button>
          </div>
        ))}
      </div>
    </div>
  );
}
