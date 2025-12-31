import React, { useState, useEffect } from 'react';
import './css/Profile.css';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { toast } from 'react-toastify';
import PostGrid from '../components/PostGrid';

export default function Profile() {
  const { user: currentUser, setUser: setCurrentUser, isAuthenticated, isLoading } = useAuth();
  // console.log("profile currentuser: ", currentUser)
  const { userId } = useParams();
  const [profileUser, setProfileUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [bio, setBio] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);
  const [preview, setPreview] = useState('');
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const isCurrentUser = profileUser?._id === currentUser?._id;

  useEffect(() => {
    if (currentUser && profileUser) {
      const following = profileUser.followers.includes(currentUser._id);
      setIsFollowing(following);
    }
  }, [currentUser, profileUser]);

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      const fetchProfile = async () => {
        try {
          const res = await fetch(`/api/user/${userId}`, {
            method: 'GET',
            credentials: 'include',
          });
          const data = await res.json();
          if (res.ok) {
            setProfileUser(data);
            setFullname(data.fullname);
            setEmail(data.email);
            setUsername(data.username);
            setBio(data.bio);
            setPreview(data.profilePicture);
          } else {
            toast.error(data.error || 'Failed to load profile');
          }
        } catch (err) {
          toast.error('Error loading profile');
        }
      };
      const fetchPosts = async () => {
        try {
          const res = await fetch(`/api/user/${userId}/posts`, {
            method: 'GET',
            credentials: 'include',
          });
          const data = await res.json();
          if (res.ok) {
            setPosts(data || []);
          } else {
            toast.error(data.error || 'Failed to load posts');
          }
        } catch (err) {
          toast.error('Error fetching posts');
        }
      };

      fetchProfile();
      fetchPosts();
    }
  }, [userId, isAuthenticated, isLoading]);


  // console.log("profile user: ", profileUser)
  const openForm = () => {
    setFullname(profileUser.fullname);
    setUsername(profileUser.username);
    setEmail(profileUser.email);
    setBio(profileUser.bio);
    setPreview(profileUser.profilePicture);
    setProfilePicture(null);
    setShowForm(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePicture(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('fullname', fullname);
    formData.append('username', username);
    formData.append('email', email);
    formData.append('bio', bio);
    if (profilePicture) {
      formData.append('profilePicture', profilePicture);
    }

    try {
      const res = await fetch('/api/user/editProfile', {
        method: 'PUT',
        body: formData,
        credentials: 'include',
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('Profile updated successfully!');
        setShowForm(false);
        setCurrentUser(data);
        setProfileUser(data);
      } else {
        toast.error(data.error || 'Update failed.');
      }
    } catch (err) {
      toast.error('Something went wrong.');
    }
  };

  const handleFollowToggle = async () => {
    try {
      const res = await fetch(`/api/user/${userId}/follow`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok) {
        setIsFollowing(data.following);

        // Immediately update followers array in state
        setProfileUser((prevUser) => {
          const updatedFollowers = data.following
            ? [...prevUser.followers, currentUser._id]
            : prevUser.followers.filter((id) => id !== currentUser._id);

          return {
            ...prevUser,
            followers: updatedFollowers,
          };
        });
      } else {
        toast.error(data.error || 'Follow action failed');
      }
    } catch (err) {
      toast.error('Something went wrong while following.');
    }
  };


  if (!profileUser) return <div>Loading...</div>;

  return (
    <div className="user-profile">
      <div className="profile-header">
        <img src={profileUser.profilePicture} alt="profile" className="profile-pic" />
        <div className="profile-info">
          <h2>{profileUser.username}</h2>
          <p>{profileUser.fullname}</p>
          <div className="stats">
            <span><strong>{posts.length}</strong> posts</span>
            <span><strong>{profileUser.followers.length}</strong> followers</span>
            <span><strong>{profileUser.following.length}</strong> following</span>
          </div>
          <div className="bio">
            <strong>{profileUser.name}</strong>
            <p>{profileUser.bio}</p>
          </div>

          {isCurrentUser ? (
            <button className="edit-btn" onClick={openForm}>Edit Profile</button>
          ) : (
            isFollowing ? (
              <button className="following-btn" onClick={handleFollowToggle}>
                Unfollow
              </button>
            ) : (
              <button className="follow-btn" onClick={handleFollowToggle}>
                Follow
              </button>
            )
          )}

        </div>
      </div>


      <PostGrid
        posts={posts}
        selectedPost={selectedPost}
        setSelectedPost={setSelectedPost}
      />
      {showForm && (
        <div className="edit-modal-overlay">
          <div className="edit-modal-content">
            <form className="edit-profile-form" onSubmit={handleSubmit}>
              <h3>Edit Profile</h3>
              {preview && (
                <img src={preview} alt="Preview" className="profile-pic-preview" />
              )}
              <input type="file" accept="image/*" onChange={handleImageChange} />
              <input
                type="text"
                placeholder="Full Name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
              />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <textarea
                placeholder="Your Bio"
                rows="3"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
              />
              <div className="edit-modal-buttons">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
