import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [filter, setFilter] = useState('All'); // For the sorting tabs
    const navigate = useNavigate();
    const loggedInEmail = localStorage.getItem('loggedInEmail');

    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [profileData, setProfileData] = useState({ username: '', phone: '' });

    useEffect(() => {
        if (!loggedInEmail) {
            navigate('/login');
            return;
        }
        fetchMyBookings();
        fetchUserProfile();
    }, [loggedInEmail, navigate]);

    const fetchMyBookings = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/bookings/user/${loggedInEmail}`);
            setBookings(response.data);
        } catch (error) {
            console.error("Error fetching bookings", error);
        }
    };

    const fetchUserProfile = async () => {
        try {
            const response = await axios.get(`http://localhost:8080/api/users/${loggedInEmail}`);
            setProfileData({
                username: response.data.username || '',
                phone: response.data.phone || ''
            });
        } catch (error) {
            console.error("Error fetching profile", error);
        }
    };

    const handleSaveProfile = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/users/update/${loggedInEmail}`, profileData);
            setIsEditingProfile(false); // Close the edit box on success
            alert("✅ Profile updated successfully!");
        } catch (error) {
            console.error("Error updating profile", error);
            alert("❌ Failed to update profile.");
        }
    };

    const handleCancel = async (id) => {
        if (window.confirm("Are you sure you want to cancel this flight?")) {
            try {
                // Assuming your backend deletes it OR sets status to 'CANCELLED'
                await axios.delete(`http://localhost:8080/api/bookings/${id}`);
                fetchMyBookings(); // Refresh the list
            } catch (error) {
                console.error("Error cancelling booking", error);
            }
        }
    };

    // --- 🧠 THE TIME-TRAVEL LOGIC ---
    const getTicketStatus = (booking) => {
        // 1. If backend marks it as cancelled (Optional backend upgrade)
        if (booking.status === 'CANCELLED') return 'Cancelled'; 
        
        // 2. Compare Flight Time vs Current Time
        const flightDate = new Date(booking.flight.departureTime);
        const rightNow = new Date();

        if (flightDate < rightNow) {
            return 'Completed'; // The flight already happened!
        } else {
            return 'Pending'; // The flight is in the future!
        }
    };

    // Filter the bookings based on the clicked tab
    const filteredBookings = bookings.filter(booking => {
        if (filter === 'All') return true;
        return getTicketStatus(booking) === filter;
    });

    return (

        

        <div style={{ maxWidth: '900px', margin: '40px auto', padding: '20px', fontFamily: "'Inter', sans-serif" , marginTop: '80px'}}>

        
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h1 style={{ color: '#0f172a', margin: '0 0 5px 0' }}>My Trips</h1>
                    <p style={{ color: '#64748b', margin: 0 }}>Logged in as: <strong style={{ color: '#ec5b24' }}>{loggedInEmail}</strong></p>
                </div>
                <button onClick={() => { localStorage.removeItem('loggedInEmail'); navigate('/'); }} style={{ padding: '10px 20px', background: '#475569', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Log Out
                </button>
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '20px', marginBottom: '30px' }}>
                {!isEditingProfile ? (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '40px' }}>
                            <div>
                                <span style={{ display: 'block', fontSize: '12px', color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase' }}>Full Name</span>
                                <strong style={{ color: profileData.username ? '#0f172a' : '#ef4444' }}>{profileData.username || 'Not Set'}</strong>
                            </div>
                            <div>
                                <span style={{ display: 'block', fontSize: '12px', color: '#94a3b8', fontWeight: 'bold', textTransform: 'uppercase' }}>Phone Number</span>
                                <strong style={{ color: profileData.phone ? '#0f172a' : '#ef4444' }}>{profileData.phone || 'Not Set'}</strong>
                            </div>
                        </div>
                        <button 
                            onClick={() => setIsEditingProfile(true)}
                            style={{ padding: '8px 16px', background: 'white', color: '#0f172a', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '14px', transition: '0.2s' }}
                        >
                            ✏️ Edit
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSaveProfile} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end' }}>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 'bold', marginBottom: '5px' }}>Full Name</label>
                            <input 
                                type="text" 
                                value={profileData.username} 
                                onChange={(e) => setProfileData({...profileData, username: e.target.value})} 
                                placeholder="Enter your name" 
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                                required
                            />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={{ display: 'block', fontSize: '12px', color: '#64748b', fontWeight: 'bold', marginBottom: '5px' }}>Phone Number</label>
                            <input 
                                type="text" 
                                value={profileData.phone} 
                                onChange={(e) => setProfileData({...profileData, phone: e.target.value})} 
                                placeholder="Enter phone number" 
                                style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #cbd5e1', boxSizing: 'border-box' }}
                                required
                            />
                        </div>
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button type="submit" style={{ padding: '10px 20px', background: '#ec5b24', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Save</button>
                            <button type="button" onClick={() => setIsEditingProfile(false)} style={{ padding: '10px 20px', background: '#e2e8f0', color: '#475569', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Cancel</button>
                        </div>
                    </form>
                )}
            </div>

            {/* --- 🗂️ SORTING TABS --- */}
            <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', borderBottom: '2px solid #e2e8f0', paddingBottom: '15px' }}>
                {['All', 'Pending', 'Completed', 'Cancelled'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setFilter(tab)}
                        style={{
                            padding: '8px 20px',
                            background: filter === tab ? '#ec5b24' : 'transparent',
                            color: filter === tab ? 'white' : '#64748b',
                            border: filter === tab ? 'none' : '2px solid transparent',
                            borderRadius: '20px',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            transition: '0.2s'
                        }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* --- 🎫 TICKETS LIST --- */}
            {filteredBookings.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px', background: '#f8fafc', borderRadius: '16px', color: '#64748b' }}>
                    <div style={{ fontSize: '48px', marginBottom: '15px' }}>🧳</div>
                    <h3>No {filter !== 'All' ? filter : ''} trips found</h3>
                    <button onClick={() => navigate('/')} style={{ marginTop: '15px', padding: '10px 20px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>Book a Flight</button>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {/* Sort so the newest/upcoming flights are at the top */}
                    {filteredBookings.sort((a, b) => new Date(b.bookingTime) - new Date(a.bookingTime)).map(booking => {
                        
                        const status = getTicketStatus(booking);
                        
                        // Dynamic Colors based on Status!
                        let badgeBg = '#f1f5f9', badgeColor = '#64748b';
                        if (status === 'Pending') { badgeBg = '#dbeafe'; badgeColor = '#2563eb'; }
                        if (status === 'Completed') { badgeBg = '#d1fae5'; badgeColor = '#059669'; }
                        if (status === 'Cancelled') { badgeBg = '#fee2e2'; badgeColor = '#dc2626'; }

                        return (
                            <div key={booking.id} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '25px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 10px rgba(0,0,0,0.03)' }}>
                                
                                <div style={{ flex: 1 }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '10px' }}>
                                        <span style={{ fontSize: '20px', color: '#0f172a', fontWeight: '900' }}>{booking.flight.airlineName}</span>
                                        <span style={{ fontSize: '14px', color: '#64748b' }}>Flight {booking.flight.flightNumber}</span>
                                        
                                        {/* Status Badge */}
                                        <div style={{ background: badgeBg, color: badgeColor, padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                            {status === 'Pending' && '⏳'}
                                            {status === 'Completed' && '✅'}
                                            {status === 'Cancelled' && '❌'}
                                            {status}
                                        </div>
                                    </div>

                                    <h3 style={{ margin: '0 0 5px 0', fontSize: '18px', color: '#334155' }}>
                                        {booking.flight.source} ⟶ {booking.flight.destination}
                                    </h3>
                                    
                                    <p style={{ margin: 0, color: '#64748b', fontSize: '14px' }}>
                                        Departure: <strong>{new Date(booking.flight.departureTime).toLocaleString()}</strong>
                                    </p>
                                    <p style={{ margin: '5px 0 0 0', color: '#64748b', fontSize: '14px' }}>
                                        Seat: <strong>{booking.seatNumber}</strong> | Booking ID: #{booking.id}
                                    </p>
                                </div>

                                <div style={{ textAlign: 'right', marginLeft: '20px' }}>
                                    <h2 style={{ margin: '0 0 15px 0', color: '#ec5b24', fontSize: '24px' }}>₹{booking.amountPaid}</h2>
                                    
                                    {/* Only show Cancel button if the flight is Pending! */}
                                    {status === 'Pending' && (
                                        <button onClick={() => handleCancel(booking.id)} style={{ padding: '10px 20px', background: 'transparent', color: '#ef4444', border: '2px solid #ef4444', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: '0.2s' }}>
                                            Cancel Ticket
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;