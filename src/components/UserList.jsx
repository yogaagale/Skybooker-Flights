import React, { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/users/all');
                setUsers(response.data);
            } catch (error) {
                console.error("Error loading users", error);
            } finally {
                setLoading(false);
            }
        };
        loadUsers();
    }, []);

    return (
        <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <h3 style={{ color: '#0f172a', margin: 0, fontSize: '20px', fontWeight: '700' }}>Registered Users</h3>
            </div>
            
            {loading ? (
                <p style={{ color: '#64748b' }}>Loading user database...</p>
            ) : (
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', textAlign: 'left', minWidth: '700px' }}>
                        <thead>
                            <tr>
                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>User ID</th>
                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>Full Name</th>
                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>Email Address</th>
                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>Phone Number</th>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.isArray(users) && users.length > 0 ? (
                                users.map(user => (
                                    <tr key={user.id} style={{ transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#f8fafc'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                                        <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9', fontWeight: '600', color: '#64748b' }}>#{user.id}</td>
                                        <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9', fontWeight: '600', color: '#0f172a' }}>{user.name || 'N/A'}</td>
                                        <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9', color: '#0f172a' }}>{user.email}</td>
                                        <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9', color: '#64748b' }}>{user.phone || 'N/A'}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr><td colSpan="4" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>No users found.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default UserList;