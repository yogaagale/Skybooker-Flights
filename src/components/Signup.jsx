import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './Auth.css';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:8080/api/auth/signup', {
                username,
                email,
                password
            });

            if (response.data === "User registered successfully!") {
                alert("Registration Successful! Please Login.");
                navigate('/login');
            } else {
                alert(response.data); // "Email already exists!"
            }
        } catch (error) {
            alert("Error registering user");
        }
    };

    // passwords validation

    const [passwordCriteria, setPasswordCriteria] = useState({
        length: false,
        uppercase: false,
        lowercase: false,
        number: false,
        special: false
    });

    // 🛑 Declare the formData state so React knows what it is!
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    // 2. The Validation Engine (Runs every time the user types)
    const handlePasswordChange = (e) => {
        const newPassword = e.target.value;
        
        // Update your main form state here (assuming it's called formData)
        setPassword(newPassword);

        // Check all criteria using Regex!
        setPasswordCriteria({
            length: newPassword.length >= 8,
            uppercase: /[A-Z]/.test(newPassword),
            lowercase: /[a-z]/.test(newPassword),
            number: /[0-9]/.test(newPassword),
            special: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+/.test(newPassword)
        });
    };

    // 3. Helper variable: Is the password 100% strong?
    const isPasswordValid = Object.values(passwordCriteria).every(Boolean);

    return (
        <div className="auth-container" style={{marginTop:'80px'}}>
            <div className="auth-box">
                <h2>Create an Account</h2>
                <form onSubmit={handleSignup}>
                    <div className="input-group">
                        <label>Username</label>
                        <input type="text" value={username} placeholder="Enter your username" onChange={(e) => setUsername(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Email</label>
                        <input type="email" value={email} placeholder="Enter your email" onChange={(e) => setEmail(e.target.value)} required />
                    </div>
                   {/* --- UPGRADED PASSWORD FIELD --- */}

                    <div style={{ marginBottom: '20px', textAlign: 'left' }}>

                         <div className="input-group">
                        <label>Password </label>
                        
                        <input 
                            type="password" 
                            name="password" 
                            placeholder="Create a strong password" 
                            value={password} 
                            onChange={handlePasswordChange} // 🛑 Uses our new validation function!
                            required 
                            style={{ width: '100%', padding: '16px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', boxSizing: 'border-box' }}
                        />
                        <h1 style={{ fontSize: '14px', color: '#64748b', marginTop: '8px' }}>Password Requirements : At least 8 characters, one uppercase, one lowercase, one number, and one special character</h1>

                            {/* 🔴 Live Password Checklist */}
                            {formData.password.length > 0 && (
                                <div style={{ marginTop: '10px', fontSize: '12px', color: '#64748b', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                                    <div style={{ color: passwordCriteria.length ? '#10b981' : '#ef4444' }}>
                                        {passwordCriteria.length ? '✅' : '❌'} At least 8 characters
                                    </div>
                                    <div style={{ color: passwordCriteria.uppercase ? '#10b981' : '#ef4444' }}>
                                        {passwordCriteria.uppercase ? '✅' : '❌'} One uppercase letter
                                    </div>
                                    <div style={{ color: passwordCriteria.lowercase ? '#10b981' : '#ef4444' }}>
                                        {passwordCriteria.lowercase ? '✅' : '❌'} One lowercase letter
                                    </div>
                                    <div style={{ color: passwordCriteria.number ? '#10b981' : '#ef4444' }}>
                                        {passwordCriteria.number ? '✅' : '❌'} One number
                                    </div>
                                    <div style={{ color: passwordCriteria.special ? '#10b981' : '#ef4444' }}>
                                        {passwordCriteria.special ? '✅' : '❌'} One special character
                                    </div>
                                </div>
                            )}
                        </div>
                        </div>
                                    <button 
                        type="submit" 
                        disabled={!isPasswordValid} // 🛑 Locks the button if password is weak!
                        style={{ 
                            width: '100%', 
                            padding: '18px', 
                            background: isPasswordValid ? '#ec5b24' : '#cbd5e1', // Grey out if invalid
                            color: 'white', 
                            border: 'none', 
                            borderRadius: '8px', 
                            fontSize: '18px', 
                            fontWeight: 'bold', 
                            cursor: isPasswordValid ? 'pointer' : 'not-allowed', 
                            transition: '0.3s' 
                        }}
                    >
                        SignUp
                    </button>
                </form>
                <p>Already have an account? <Link to="/login">Log in</Link></p>
            </div>
        </div>
    );
};

export default Signup;