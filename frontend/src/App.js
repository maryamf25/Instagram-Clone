import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { useEffect, useState } from 'react';
import axios from 'axios';

import { AuthProvider, useAuth } from './context/authContext';
import Navbar from './components/Navbar';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Home from './pages/Home';
import NewPost from './pages/NewPost';
import Explore from './pages/Explore';
import Notifications from './pages/Notifications'
import PostDetailsModal from './components/PostDetailsModal';
import Sidebar from './components/Sidebar';

function AppContent() {
  const { user } = useAuth();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        const res = await axios.get('/api/user/suggestions');
        setSuggestions(res.data);
      } catch (err) {
        console.error('Failed to load suggestions:', err);
      }
    };

    if (user) {
      fetchSuggestions();
    }
  }, [user]);

  console.log("sugssss, ", suggestions)
  return (
  <div className="App">
    {/* <Navbar /> */}
    <div className="main-layout">
      <div className="sidebar-container">
            {user && <Sidebar />}

      </div>

      <div className="routes-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/profile/:userId" element={<Profile />} />
          <Route path="/NewPost" element={<NewPost />} />
          <Route path="/Explore" element={<Explore />} />
          <Route path="/PostDetails" element={<PostDetailsModal />} />
          <Route path="/notifications" element={<Notifications />} />

        </Routes>
      </div>

    </div>
  </div>
);


}

function App() {
  return (
    <AuthProvider>
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar={false} theme='dark' />
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
