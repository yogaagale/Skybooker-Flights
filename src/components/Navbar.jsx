import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation(); // This watches for URL changes!
    
    // Store the email in a React state so it triggers a visual update
    const [userEmail, setUserEmail] = useState(localStorage.getItem('loggedInEmail'));

    // Every time the user changes pages (e.g., from /login to /dashboard), re-check the memory
    useEffect(() => {
        setUserEmail(localStorage.getItem('loggedInEmail'));
    }, [location]);

    const handleLogout = () => {
        // Clear memory, update state, and send them back to login
        localStorage.removeItem('loggedInEmail');
        setUserEmail(null);
        navigate('/login');
    };

    return (
        <nav className="main-navbar">
            <div className="navbar-container">
                
                {/* 1. LOGO SECTION */}
                <Link to="/" className="navbar-brand">
                    <span className="brand-SkyBooker">SkyBooker</span>
                    <span className="brand-flights">FLIGHTS</span>
                </Link>

                {/* 2. MIDDLE NAVIGATION LINKS */}
                <ul className="navbar-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="support">Customer Service</Link></li>
                    <li><Link to="/status">Track Flight</Link></li>
                </ul>

                {/* 3. RIGHT SIDE: AUTHENTICATION / PROFILE */}
                <div className="navbar-auth">
                    {userEmail ? (
                        // If user IS logged in, show Profile and Logout
                        <>
                            <Link to="/dashboard" className="profile-link">
                                👤 My Profile
                            </Link>
                            <button onClick={handleLogout} className="nav-logout-btn">
                                Logout
                            </button>
                        </>
                    ) : (
                        // If user is NOT logged in, show Login and Signup
                        <>
                            <Link to="/login" className="nav-login-btn">Log In</Link>
                            <Link to="/signup" className="nav-signup-btn">Sign Up</Link>
                        </>
                    )}
                </div>

            </div>
        </nav>
    );
};

export default Navbar;