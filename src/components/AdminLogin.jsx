import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        
        // 🛑 Hardcoded Admin Credentials for your Portfolio
        // In a real job, this would be checked against your MySQL database!
        if (email === 'admin@skybooker.com' && password === 'admin123') {
            
            // Give them the secret key and let them in!
            localStorage.setItem('isAdminAuth', 'true');
            navigate('/admin/dashboard');
            
        } else {
            setError('Invalid Admin Credentials! Access Denied.');
        }
    };

    return (
        <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif" }}>
            
            <div className="slide-in" style={{ background: 'white', padding: '50px', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                
                {/* Branding */}
                <div style={{ background: '#fff7ed', color: '#ec5b24', width: '60px', height: '60px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '30px', margin: '0 auto 20px auto' }}>
                    🔒
                </div>
                <h1 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '28px', fontWeight: '900' }}>Admin Portal</h1>
                <p style={{ margin: '0 0 30px 0', color: '#64748b', fontSize: '14px' }}>Authorized personnel only.</p>

                {/* Login Form */}
                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    <div style={{ textAlign: 'left' }}>
                        <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Admin Email</label>
                        <input 
                            type="email" 
                            placeholder="e.g. admin@skybooker.com" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', boxSizing: 'border-box', outline: 'none' }} 
                        />
                    </div>

                    <div style={{ textAlign: 'left' }}>
                        <label style={{ fontSize: '12px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                            style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', boxSizing: 'border-box', outline: 'none' }} 
                        />
                    </div>

                    {error && <div style={{ color: '#ef4444', fontSize: '14px', fontWeight: 'bold', background: '#fee2e2', padding: '10px', borderRadius: '8px' }}>{error}</div>}

                    <button type="submit" style={{ background: '#ec5b24', color: 'white', border: 'none', padding: '18px', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s', marginTop: '10px', boxShadow: '0 4px 15px rgba(236, 91, 36, 0.4)' }}>
                        Secure Login
                    </button>
                    
                </form>

                <p style={{ marginTop: '30px', color: '#94a3b8', fontSize: '12px' }}>
                    <span onClick={() => navigate('/')} style={{ cursor: 'pointer', textDecoration: 'underline' }}>← Back to Public Site</span>
                </p>

            </div>

            <style>{`
                .slide-in { animation: slideIn 0.4s ease-out forwards; }
                @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>

        </div>
    );
};

export default AdminLogin;