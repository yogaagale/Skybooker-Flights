import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    
    const [otpSent, setOtpSent] = useState(false);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Step 1: Request OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await axios.post('http://localhost:8080/api/auth/forgot-password/send-otp', { email });
            
            if (response.data === "OTP Sent Successfully!") {
                alert("OTP has been sent to your email!");
                setOtpSent(true);
            } else {
                alert(response.data); // "Email not found!"
            }
        } catch (error) {
            alert("Error connecting to server");
        }
        setLoading(false);
    };

    // Step 2: Verify OTP and Reset Password
    const handleResetPassword = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/forgot-password/reset', {
                email,
                otp,
                newPassword
            });

            if (response.data === "Password reset successfully!") {
                alert("Password changed successfully! You can now log in.");
                navigate('/login');
            } else {
                alert(response.data); // "Invalid OTP!"
            }
        } catch (error) {
            alert("Error resetting password");
        }
    };

    return (
        <div className="auth-container" style={{marginTop:'80px'}}>
            <div className="auth-box">
                <h2>Reset Password</h2>
                
                {!otpSent ? (
                    <form onSubmit={handleSendOtp}>
                        <p style={{color: '#666', fontSize: '14px', marginBottom: '15px'}}>Enter the email address associated with your account and we'll send you a code to reset your password.</p>
                        <div className="input-group">
                            <label>Registered Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <button type="submit" className="auth-btn" disabled={loading}>
                            {loading ? "Sending..." : "Send Verification Code"}
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleResetPassword}>
                        <div className="input-group">
                            <label>Enter 6-Digit Code</label>
                            <input 
                                type="text" 
                                value={otp} 
                                onChange={(e) => setOtp(e.target.value)} 
                                required 
                                maxLength="6"
                                style={{ letterSpacing: '5px', textAlign: 'center', fontSize: '20px' }}
                            />
                        </div>
                        <div className="input-group">
                            <label>New Password</label>
                            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                        </div>
                        <button type="submit" className="auth-btn">Reset Password</button>
                    </form>
                )}

                <p style={{marginTop: '20px'}}><Link to="/login">Back to Login</Link></p>
            </div>
        </div>
    );
};

export default ForgotPassword;