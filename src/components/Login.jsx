import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom'; 
import axios from 'axios';
import './Auth.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = useNavigate();
    const location = useLocation(); 

    // --- NEW: Auto-Redirect if already logged in ---
    useEffect(() => {
        const userEmail = localStorage.getItem('loggedInEmail');
        if (userEmail) {
            // If they are already logged in, kick them straight to the dashboard!
            navigate('/dashboard'); 
        }
    }, [navigate]);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', {
                email,
                password
            });

            if (response.data === "Login Successful!") {
                // Save the email to memory
                localStorage.setItem('loggedInEmail', email); 
                
                // --- REDIRECT LOGIC ---
                if (location.state && location.state.returnToBook && location.state.flight) {
                    // Force redirect back to checkout
                    window.location.href = '/book'; 
                } else {
                    // Force redirect to Dashboard (Matches your URL structure!)
                    window.location.href = '/dashboard'; 
                }
                
            } else {
                alert("Invalid Credentials");
            }
        } catch (error) {
            console.error(error);
            alert("Login Failed");
        }
    };

    return (
        <div className="auth-container" style={{marginTop:'80px'}}>
            <div className="auth-box">
                <h2>Log In to SkyBooker</h2>
                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    
                    <button type="submit" className="auth-btn">Log In</button>
                    {/* <div style={{textAlign: 'right', marginTop: '10px'}}>
                        <Link to="/forgot-password" style={{fontSize: '14px', color: '#ec5b24', textDecoration: 'none'}}>Forgot Password?</Link>
                    </div> */}
                </form>
                <p><Link to="/forgot-password" style={{fontSize: '14px', color: '#ec5b24', textDecoration: 'none'}}>Forgot Password?</Link></p>
            </div>
        </div>
    );
};

export default Login;