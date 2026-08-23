import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import FlightManagement from './FlightManagement'; 
import UserList from './UserList';                 
import ManageOffers from './ManageOffers'; 
import PopularRoutes from './PopularRoutes'; 
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const AdminDashboard = () => {
    const navigate = useNavigate();
    
    // UI State
    const [activeTab, setActiveTab] = useState('analytics');

    // Data States
    const [bookings, setBookings] = useState([]);
    const [totalFlights, setTotalFlights] = useState(0);
    const [totalUsers, setTotalUsers] = useState(0);
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const bookingsRes = await axios.get('http://localhost:8080/api/bookings/all');
                setBookings(bookingsRes.data);

                const flightsRes = await axios.get('http://localhost:8080/api/flights/all');
                setTotalFlights(flightsRes.data.length);

                const usersRes = await axios.get('http://localhost:8080/api/users/all');
                setTotalUsers(usersRes.data.length);
            } catch (error) {
                console.error("Error fetching admin data", error);
            }
        };
        fetchDashboardData();
    }, []);

// --- QUICK STATS CALCULATIONS ---
    const totalBookings = bookings.length;
    
    // 🛑 FIXED: Forces JavaScript to treat amounts as Numbers, preventing string concatenation!
    const totalRevenue = bookings.reduce((sum, b) => {
        const amount = Number(b.amountPaid) || (b.flight ? Number(b.flight.price) : 0) || 0;
        return sum + amount;
    }, 0);


    
   // --- 📊 ANALYTICS DATA PROCESSING ---
    
    // 1. Data for Bar Chart: Bookings per Day (🛑 FOOLPROOF FIX)
    const bookingsByDate = bookings.reduce((acc, booking) => {
        if (!booking.bookingTime) return acc;

        let dateObj;
        
        // Sometimes Spring Boot sends dates as an array like [2026, 3, 2, 19, 14]
        if (Array.isArray(booking.bookingTime)) {
            // Arrays are [Year, Month (1-12), Day]. JS months are 0-11, so we subtract 1!
            dateObj = new Date(booking.bookingTime[0], booking.bookingTime[1] - 1, booking.bookingTime[2]);
        } else {
            // If it's a normal string
            dateObj = new Date(booking.bookingTime);
        }

        // Skip anything invalid or from 1970
        if (isNaN(dateObj.getTime()) || dateObj.getFullYear() <= 1970) {
            return acc;
        }

        // 🛑 Force a STRICT format like "Mar 02, 2026" so they always group perfectly!
        const dateStr = dateObj.toLocaleDateString('en-US', { 
            month: 'short', 
            day: '2-digit', 
            year: 'numeric' 
        });

        acc[dateStr] = (acc[dateStr] || 0) + 1;
        return acc;
    }, {});
    
    const barChartData = Object.keys(bookingsByDate).map(date => ({
        date: date,
        Bookings: bookingsByDate[date]
    })).slice(-7); // Only show the last 7 active days!

    // 2. Data for Pie Chart: Revenue by Airline (🛑 FIXED: Forces number addition)
    const revenueByAirline = bookings.reduce((acc, booking) => {
        if (booking.flight && booking.flight.airlineName) {
            const airline = booking.flight.airlineName;
            
            // Force JS to do math instead of text joining
            const amount = Number(booking.amountPaid) || Number(booking.flight.price) || 0;
            
            acc[airline] = (acc[airline] || 0) + amount;
        }
        return acc;
    }, {});

    const pieChartData = Object.keys(revenueByAirline).map(airline => ({
        name: airline,
        value: revenueByAirline[airline]
    }));

    // Beautiful colors for the Pie Chart slices
    const COLORS = ['#ec5b24', '#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ef4444'];
    // ------------------------------------
    const handleLogout = () => {
        navigate('/login');
    };

    // --- INLINE CSS FOR HOVER EFFECTS & ANIMATIONS ---
    const customStyles = `
        .sidebar-item {
            padding: 14px 24px;
            margin: 8px 16px;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            display: flex;
            align-items: center;
            gap: 12px;
            font-weight: 500;
        }
        .sidebar-item:hover {
            background: rgba(236, 91, 36, 0.15);
            transform: translateX(5px);
        }
        .sidebar-item.active {
            background: linear-gradient(135deg, #ec5b24 0%, #d84a1b 100%);
            color: white !important;
            box-shadow: 0 4px 12px rgba(236, 91, 36, 0.3);
            font-weight: 600;
        }
        .stat-card {
            background: white;
            border-radius: 20px;
            padding: 24px;
            flex: 1 1 220px;
            box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            position: relative;
            overflow: hidden;
        }
        .stat-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
        }
        .stat-card::before {
            content: '';
            position: absolute;
            top: 0; left: 0; width: 100%; height: 4px;
        }
        .card-revenue::before { background: linear-gradient(90deg, #10b981, #34d399); }
        .card-bookings::before { background: linear-gradient(90deg, #3b82f6, #60a5fa); }
        .card-flights::before { background: linear-gradient(90deg, #ec5b24, #fb923c); }
        .card-users::before { background: linear-gradient(90deg, #8b5cf6, #a78bfa); }
        
        .status-pill {
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: 600;
            display: inline-block;
        }
        .status-success { background: #d1fae5; color: #065f46; }
        .status-danger { background: #fee2e2; color: #991b1b; }
        
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: #f1f5f9; }
        ::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }

        .slide-in {
            animation: slideIn 0.4s ease-out forwards;
        }
        @keyframes slideIn {
            from { opacity: 0; transform: translateY(15px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;

    const fetchMessages = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/support/all');
            setMessages(response.data);
        } catch (error) {
            console.error("Error fetching messages", error);
        }
    };

    // Make sure to call fetchMessages() inside your main useEffect!
    useEffect(() => {
        // ... your other fetch calls (fetchFlights, etc.)
        fetchMessages();
    }, []);

    // Function to delete a resolved message
    const handleDeleteMessage = async (id) => {
        if (window.confirm("Mark this message as resolved and delete it?")) {
            try {
                await axios.delete(`http://localhost:8080/api/support/${id}`);
                fetchMessages(); // Refresh the list
            } catch (error) {
                console.error("Error deleting message", error);
            }
        }
    };

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', fontFamily: "'Inter', 'Segoe UI', sans-serif" }}>
            <style>{customStyles}</style>
            
            {/* --- BOLTED FIXED SIDEBAR --- */}
            {/* Added position: fixed so it never moves, scrolls, or shrinks */}
            <div style={{ width: '280px', position: 'fixed', top: 0, left: 0, bottom: 0, background: '#0f172a', color: '#94a3b8', display: 'flex', flexDirection: 'column', boxShadow: '4px 0 24px rgba(0,0,0,0.06)', zIndex: 100 }}>
                <div style={{ padding: '30px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ background: '#ec5b24', width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '20px', boxShadow: '0 4px 10px rgba(236,91,36,0.4)' }}>
                        S
                    </div>
                    <h2 style={{ margin: 0, color: 'white', fontSize: '22px', letterSpacing: '0.5px' }}>
                        SkyBooker <span style={{ color: '#ec5b24', fontSize: '24px' }}>.</span>
                    </h2>
                </div>
                
                <p style={{ padding: '0 24px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px', color: '#475569', fontWeight: '700', marginTop: '10px' }}>Admin Controls</p>
                
                <div style={{ flex: 1, marginTop: '10px', overflowY: 'auto' }}>
                    <div className={`sidebar-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
                        <span style={{ fontSize: '18px' }}>📊</span> Dashboard
                    </div>
                    <div className={`sidebar-item ${activeTab === 'flight-management' ? 'active' : ''}`} onClick={() => setActiveTab('flight-management')}>
                        <span style={{ fontSize: '18px' }}>✈️</span> Flights
                    </div>
                    <div className={`sidebar-item ${activeTab === 'user-list' ? 'active' : ''}`} onClick={() => setActiveTab('user-list')}>
                        <span style={{ fontSize: '18px' }}>👥</span> Passengers
                    </div>
                    <div className={`sidebar-item ${activeTab === 'manage-offers' ? 'active' : ''}`} onClick={() => setActiveTab('manage-offers')}>
                        <span style={{ fontSize: '18px' }}>🎟️</span> Promo Codes
                    </div>
                    <div className={`sidebar-item ${activeTab === 'popular-routes' ? 'active' : ''}`} onClick={() => setActiveTab('popular-routes')}>
                        <span style={{ fontSize: '18px' }}>🗺️</span> Trending Routes
                    </div>
                    <div className={`sidebar-item ${activeTab === 'messages' ? 'active' : ''}`} onClick={() => setActiveTab('messages')}>
                        <span style={{ fontSize: '18px' }}>✉️</span> Support
                    </div>
                    
                </div>

                <div style={{ padding: '24px' }}>
                    <button 
                        onClick={handleLogout}
                        style={{ width: '100%', padding: '12px', background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', borderRadius: '10px', cursor: 'pointer', fontWeight: '600', transition: '0.2s' }}
                        onMouseOver={(e) => { e.target.style.background = '#ef4444'; e.target.style.color = 'white'; }}
                        onMouseOut={(e) => { e.target.style.background = 'transparent'; e.target.style.color = '#ef4444'; }}
                    >
                        Log Out
                    </button>
                </div>
            </div>

            {/* --- MAIN CONTENT CONTAINER --- */}
            {/* Added margin-left: 280px so it perfectly avoids the fixed sidebar */}
            <div style={{ marginLeft: '280px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                
                {/* STICKY TOP NAVBAR */}
                {/* Added position: sticky so the header floats as you scroll down */}
                <div style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', height: '80px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', borderBottom: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)' }}>
                    <h1 style={{ margin: 0, color: '#0f172a', fontSize: '24px', fontWeight: '700' }}>
                        {activeTab === 'analytics' && "Platform Overview"}
                        {activeTab === 'flight-management' && "Flight Operations"}
                        {activeTab === 'user-list' && "Passenger Database"}
                        {activeTab === 'manage-offers' && "Marketing & Offers"}
                        {activeTab === 'popular-routes' && "Route Analytics"}
                    </h1>
                    <div style={{ color: '#64748b', fontSize: '14px', fontWeight: '500' }}>
                        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </div>

                {/* SCROLLABLE WORKSPACE */}
                <div style={{ padding: '40px' }}>
                    
                    {activeTab === 'analytics' && (
                        <div className="slide-in">
                            <div style={{ display: 'flex', gap: '24px', marginBottom: '40px', flexWrap: 'wrap' }}>
                                <div className="stat-card card-revenue">
                                    <p style={{ color: '#64748b', margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600' }}>TOTAL REVENUE</p>
                                    <h2 style={{ color: '#0f172a', margin: 0, fontSize: '36px', fontWeight: '800' }}>₹{totalRevenue.toLocaleString()}</h2>
                                </div>
                                <div className="stat-card card-bookings">
                                    <p style={{ color: '#64748b', margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600' }}>TOTAL BOOKINGS</p>
                                    <h2 style={{ color: '#0f172a', margin: 0, fontSize: '36px', fontWeight: '800' }}>{bookings.length}</h2>
                                </div>
                                <div className="stat-card card-flights">
                                    <p style={{ color: '#64748b', margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600' }}>ACTIVE FLIGHTS</p>
                                    <h2 style={{ color: '#0f172a', margin: 0, fontSize: '36px', fontWeight: '800' }}>{totalFlights}</h2>
                                </div>

                                                                    {/* --- 📊 BEAUTIFUL ANALYTICS CHARTS --- */}
                                    <div style={{ display: 'flex', gap: '20px', marginTop: '30px', flexWrap: 'wrap' }}>
                                        
                                        {/* Bar Chart: Bookings Over Time */}
                                        <div style={{ flex: '2 1 400px', background: 'white', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                            <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontSize: '18px' }}>📈 Bookings Over Time</h3>
                                            <div style={{ width: '100%', height: '300px' }}>
                                                <ResponsiveContainer>
                                                    <BarChart data={barChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                                        <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                                        <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                                        <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                                                        <Bar dataKey="Bookings" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>

                                        {/* Pie Chart: Revenue by Airline */}
                                        <div style={{ flex: '1 1 300px', background: 'white', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                            <h3 style={{ margin: '0 0 20px 0', color: '#0f172a', fontSize: '18px' }}>💰 Revenue by Airline</h3>
                                            <div style={{ width: '100%', height: '300px' }}>
                                                {pieChartData.length > 0 ? (
                                                    <ResponsiveContainer>
                                                        <PieChart>
                                                            <Pie
                                                                data={pieChartData}
                                                                cx="50%"
                                                                cy="50%"
                                                                innerRadius={70}
                                                                outerRadius={100}
                                                                paddingAngle={5}
                                                                dataKey="value"
                                                            >
                                                                {pieChartData.map((entry, index) => (
                                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                                ))}
                                                            </Pie>
                                                            <Tooltip formatter={(value) => `₹${value}`} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
                                                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                                        </PieChart>
                                                    </ResponsiveContainer>
                                                ) : (
                                                    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: '#94a3b8' }}>No revenue data yet.</div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    {/* -------------------------------------- */}

                                <div className="stat-card card-users">
                                    <p style={{ color: '#64748b', margin: '0 0 8px 0', fontSize: '14px', fontWeight: '600' }}>REGISTERED USERS</p>
                                    <h2 style={{ color: '#0f172a', margin: 0, fontSize: '36px', fontWeight: '800' }}>{totalUsers}</h2>
                                </div>
                            </div>

                            <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
                                <h3 style={{ color: '#0f172a', margin: '0 0 24px 0', fontSize: '20px', fontWeight: '700' }}>Recent Transactions</h3>
                                <div style={{ overflowX: 'auto' }}>
                                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', textAlign: 'left', minWidth: '700px' }}>
                                        <thead>
                                            <tr>
                                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', borderBottom: '2px solid #f1f5f9' }}>Booking ID</th>
                                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', borderBottom: '2px solid #f1f5f9' }}>Passenger</th>
                                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', borderBottom: '2px solid #f1f5f9' }}>Flight Details</th>
                                                <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', borderBottom: '2px solid #f1f5f9' }}>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                                {bookings.slice().reverse().map((booking) => {
                                                    // 1. Determine the status
                                                    // If your backend defaults to null or 'ACTIVE' when a ticket is bought, treat it as Confirmed!
                                                    const isCancelled = booking.status === 'CANCELLED';
                                                    const displayStatus = isCancelled ? 'Cancelled' : 'Confirmed';

                                                    // 2. Dynamic Badge Colors
                                                    const badgeBg = isCancelled ? '#fee2e2' : '#d1fae5';
                                                    const badgeText = isCancelled ? '#dc2626' : '#059669';

                                                    return (
                                                        <tr key={booking.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                                                            <td style={{ padding: '15px', color: '#64748b', fontWeight: 'bold' }}>
                                                                #{booking.id}
                                                            </td>
                                                            <td style={{ padding: '15px', color: '#0f172a' }}>
                                                                {booking.passengerName}
                                                            </td>
                                                            <td style={{ padding: '15px', color: '#64748b' }}>
                                                                {booking.flight ? `${booking.flight.source} ⟶ ${booking.flight.destination}` : 'N/A'}
                                                            </td>
                                                            <td style={{ padding: '15px' }}>
                                                                {/* 🛑 DYNAMIC STATUS BADGE */}
                                                                <span style={{ 
                                                                    background: badgeBg, 
                                                                    color: badgeText, 
                                                                    padding: '6px 12px', 
                                                                    borderRadius: '20px', 
                                                                    fontSize: '13px', 
                                                                    fontWeight: 'bold',
                                                                    display: 'inline-block'
                                                                }}>
                                                                    {displayStatus}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* RENDERING THE OTHER TABS */}
                    {activeTab === 'flight-management' && <div className="slide-in"><FlightManagement /></div>}
                    {activeTab === 'user-list' && <div className="slide-in"><UserList /></div>}
                    {activeTab === 'manage-offers' && <div className="slide-in"><ManageOffers /></div>}
                    {activeTab === 'popular-routes' && <div className="slide-in"><PopularRoutes /></div>}

                                            {/* --- CUSTOMER SUPPORT MESSAGES TAB --- */}
                        {activeTab === 'messages' && (
                            <div className="slide-in" style={{ animation: 'fadeIn 0.4s ease-out' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                                    <div>
                                        <h2 style={{ color: '#0f172a', margin: '0 0 5px 0', fontSize: '24px' }}>✉️ Customer Support Tickets</h2>
                                        <p style={{ color: '#64748b', margin: 0, fontSize: '14px' }}>Read and resolve messages from your passengers.</p>
                                    </div>
                                </div>

                                {messages.length === 0 ? (
                                    <div style={{ background: 'white', padding: '60px', borderRadius: '16px', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                                        <div style={{ fontSize: '48px', marginBottom: '15px' }}>🎉</div>
                                        <h3 style={{ margin: '0 0 10px 0', color: '#0f172a' }}>Inbox Zero!</h3>
                                        <p style={{ color: '#64748b', margin: 0 }}>You have no pending customer support tickets.</p>
                                    </div>
                                ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                        {/* Reversing the array so the newest messages show up at the top! */}
                                        {messages.slice().reverse().map(msg => (
                                            <div key={msg.id} style={{ background: 'white', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', borderLeft: '6px solid #3b82f6' }}>
                                                
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                                                    <div>
                                                        <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '18px' }}>{msg.subject}</h3>
                                                        <p style={{ margin: 0, color: '#64748b', fontSize: '14px', fontWeight: 'bold' }}>From: <span style={{ color: '#ec5b24' }}>{msg.name}</span> ({msg.email})</p>
                                                    </div>
                                                    <div style={{ textAlign: 'right' }}>
                                                        <span style={{ color: '#94a3b8', fontSize: '12px', display: 'block', marginBottom: '10px' }}>
                                                            {new Date(msg.submittedAt).toLocaleString()}
                                                        </span>
                                                        <button onClick={() => handleDeleteMessage(msg.id)} style={{ background: '#ecfdf5', color: '#10b981', border: '1px solid #10b981', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>
                                                            ✔ Mark as Resolved
                                                        </button>
                                                    </div>
                                                </div>

                                                <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '12px', color: '#334155', fontSize: '15px', lineHeight: '1.6', border: '1px solid #e2e8f0' }}>
                                                    {msg.message}
                                                </div>
                                                
                                                <div style={{ marginTop: '15px' }}>
                                                    <a href={`mailto:${msg.email}?subject=Re: ${msg.subject}`} style={{ textDecoration: 'none', color: '#3b82f6', fontWeight: 'bold', fontSize: '14px' }}>
                                                        ↩ Reply via Email
                                                    </a>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;