import React, { useEffect, useState } from 'react';
import './css/Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
  const dummyData = [
    {
      _id: '1',
      sender: {
        username: 'john_doe',
        profilePic: 'https://www.google.com/imgres?q=pfp&imgurl=https%3A%2F%2Fcdn.wallpapersafari.com%2F81%2F41%2FmDOY7h.jpg&imgrefurl=https%3A%2F%2Fwallpapersafari.com%2Fcn-pfp-wallpapers%2F&docid=_d5MHciELZdV0M&tbnid=JWz6n6kAEyNk0M&vet=12ahUKEwiltpnR-O6OAxXITKQEHSCtLXwQM3oECB4QAA..i&w=736&h=735&hcb=2&ved=2ahUKEwiltpnR-O6OAxXITKQEHSCtLXwQM3oECB4QAA',
      },
      type: 'like',
      content: '',
      post: {
        content: 'https://www.google.com/imgres?q=pfp&imgurl=https%3A%2F%2Fcdn.wallpapersafari.com%2F81%2F41%2FmDOY7h.jpg&imgrefurl=https%3A%2F%2Fwallpapersafari.com%2Fcn-pfp-wallpapers%2F&docid=_d5MHciELZdV0M&tbnid=JWz6n6kAEyNk0M&vet=12ahUKEwiltpnR-O6OAxXITKQEHSCtLXwQM3oECB4QAA..i&w=736&h=735&hcb=2&ved=2ahUKEwiltpnR-O6OAxXITKQEHSCtLXwQM3oECB4QAA',
      },
    },
    {
      _id: '2',
      sender: {
        username: 'jane_smith',
        profilePic: 'https://randomuser.me/api/portraits/women/44.jpg',
      },
      type: 'comment',
      content: 'Amazing photo!',
      post: {
        content: 'https://images.unsplash.com/photo-2',
      },
    },
    {
      _id: '3',
      sender: {
        username: 'mike_ross',
        profilePic: 'https://randomuser.me/api/portraits/men/78.jpg',
      },
      type: 'follow',
      content: '',
    },
    {
      _id: '4',
      sender: {
        username: 'lisa_brown',
        profilePic: 'https://randomuser.me/api/portraits/women/65.jpg',
      },
      type: 'like',
      content: '',
      post: {
        content: 'https://images.unsplash.com/photo-3',
      },
    },
  ];

  setNotifications(dummyData);
}, []);

  // useEffect(() => {
  //   const fetchNotifs = async () => {
  //     try {
  //       const res = await fetch('/api/notification', {
  //         method: 'GET',
  //         credentials: 'include',
  //       });
  //       const data = await res.json();
  //       setNotifications(data);
  //     } catch (err) {
  //       console.error('Failed to load notifications');
  //     }
  //   };

  //   fetchNotifs();
  // }, []);

  const renderMessage = (notif) => {
    const sender = notif.sender?.username || 'Someone';
    if (notif.type === 'like') return `${sender} liked your post.`;
    if (notif.type === 'comment') return `${sender} commented on your post: "${notif.content}"`;
    if (notif.type === 'follow') return `${sender} started following you.`;
    return '';
  };

  return (
    <div className="notifications-container">
      <h2>Notifications</h2>
      {notifications.length === 0 ? (
        <p className="no-notifications">No notifications yet.</p>
      ) : (
        notifications.map((notif, idx) => (
          <div key={idx} className="notification-card">
            <img
              src={notif.sender?.profilePic || '/default-avatar.png'}
              alt="sender"
              className="notif-avatar"
            />
            <div className="notif-text">
              <p>{renderMessage(notif)}</p>
              {notif.post && (
                <img
                  src={notif.post.content}
                  alt="post"
                  className="notif-post-img"
                />
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Notifications;
