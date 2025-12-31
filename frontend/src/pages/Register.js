import React from 'react'
import './css/Register.css';
import logo from '../assets/logo.png';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const [username, setUsername] = useState('');
    const [fullname, setFullname] = useState('');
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
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, fullname, email, password }),
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Registration successful:', data);
                toast.success('Registration successful! Please log in.');
                setUsername('');
                setFullname('');
                setEmail('');
                setPassword('');
                navigate('/login');  
            } else {
                const errorData = await response.json();
                console.error('Registration failed:', errorData);
                setError(errorData.error || 'Registration failed');
                toast.error(error || 'Registration failed');
            }
        } catch (err) {
            console.error('An error occurred:', err);
            setError(err.message || 'Something went wrong. Please try again.');
            toast.error(error || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false); // Always stop loading
        }
    };

    return (
        <div className="register">
            <div className="register-container">
                <img src={logo} alt="Logo" className="register-logo" />
                <p className="register-text">Create a new account to join our <br />community!</p>
                <form onSubmit={handleSubmit}>
                    <div>
                        <input type="text" 
                            id="username" 
                            name="username" 
                            placeholder='Username' 
                             value={username} 
                            onChange={(e) => setUsername(e.target.value)} />
                    </div>
                    <div>
                        <input type="text" 
                            id="fullname" 
                            name="fullname" 
                            placeholder='Full Name' 
                             value={fullname} 
                            onChange={(e) => setFullname(e.target.value)} />
                    </div>
                    <div>
                        <input type="email" 
                            id="email" 
                            name="email" 
                            placeholder='Email' 
                             value={email} 
                            onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div>
                        <input type="password" 
                            id="password" 
                            name="password" 
                            placeholder='Password' 
                             value={password} 
                            onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <p className="register-text">By signing up, you agree to our Terms <br />of Service and Privacy Policy.</p>

                    <button type="submit" disabled={loading}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </form>
                <Link to="/login" className="login-link">
                    <p>Already have an account? <span>Login</span></p>
                </Link>
            </div>
            <div className="register-footer">
                <p>© 2025 Instagram. All rights reserved.</p>
            </div>
        </div>
    )
}
