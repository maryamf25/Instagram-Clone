import React from 'react';
import './css/StoryBar.css';

const dummyUsers = [
  { username: 'maryam', avatar: 'https://i.pravatar.cc/150?u=maryam' },
  { username: 'ahmed', avatar: 'https://i.pravatar.cc/150?u=ahmed' },
  { username: 'sana', avatar: 'https://i.pravatar.cc/150?u=sana' },
  { username: 'usman', avatar: 'https://i.pravatar.cc/150?u=usman' },
  { username: 'fatima', avatar: 'https://i.pravatar.cc/150?u=fatima' },
  { username: 'ali', avatar: 'https://i.pravatar.cc/150?u=ali' },
];

export default function StoryBar() {
  return (
    <div className="story-bar">
      {dummyUsers.map((user, index) => (
        <div className="story" key={index}>
          <img src={user.avatar} alt={user.username} />
          <span>{user.username}</span>
        </div>
      ))}
    </div>
  );
}
