import React from 'react'
import './css/Login.css';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext'; 

export default function Login() {
    const {setUser} = useAuth(); 
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);      // Start loading
        setError('');          // Clear previous errors

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Login successful:', data);
                toast.success('Login successful!');
                setUser(data.user); 
                setEmail('');
                setPassword('');
                navigate('/');
            } else {
                const errorData = await response.json();
                console.error('Login failed:', errorData);
                setError(errorData.error || 'Login failed');
                toast.error(error || 'Login failed');
            }
        } catch (err) {
            console.error('An error occurred:', err);
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false); // Always stop loading
        }
    };

    return (
        <div className="login">
            <div className="login-container">
                <img src={logo} alt="Logo" className="login-logo" />
                <p className="login-text">Welcome back! <br /> Please login to your account.</p>
                <form onSubmit={handleSubmit}>
                    <div>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder='Email'

                            value={email}
                            onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder='Password'

                            value={password}
                            onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <p className="login-text">By logging in, you agree to our Terms <br />of Service and Privacy Policy.</p>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>
                <Link to="/register" className="register-link">
                    <p>Don't have an account? <span>Register</span></p>
                </Link>
            </div>
            <div className="login-footer">
                <p>© 2025 Instagram. All rights reserved.</p>
            </div>
        </div>
    )
}

