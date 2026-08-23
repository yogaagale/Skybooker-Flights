import React, { useState } from 'react';
import axios from 'axios';

const FlightStatus = () => {
    // 🛑 Changed state to flightNumber instead of PNR
    const [flightNumber, setFlightNumber] = useState('');
    const [flightData, setFlightData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!flightNumber) return;

        setLoading(true);
        setError('');
        setFlightData(null);

        try {
            // 🛑 Calling our brand new Flight API endpoint!
            const response = await axios.get(`http://localhost:8080/api/flights/number/${flightNumber}`);
            if (response.data && response.data.id) {
                setFlightData(response.data);
            } else {
                setError("No flight found with this Flight Number.");
            }
        } catch (err) {
            console.error(err);
            setError("Invalid Flight Number or flight not found. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    // --- SMART TIMELINE LOGIC ---
    const getActiveStep = (departureTime) => {
        const now = new Date();
        const dep = new Date(departureTime);
        const hoursUntilFlight = (dep - now) / (1000 * 60 * 60);

        if (hoursUntilFlight < 0) return 4; 
        if (hoursUntilFlight <= 2) return 3; 
        if (hoursUntilFlight <= 24) return 2; 
        return 1; 
    };

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '85vh', padding: '60px 20px', fontFamily: "'Inter', sans-serif", marginTop:'80px' }}>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                
                {/* Search Section */}
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                    <h1 style={{ color: '#0f172a', fontSize: '36px', marginBottom: '10px' }}>Flight Status Tracker</h1>
                    <p style={{ color: '#64748b', fontSize: '16px' }}>Enter a Flight Number to check real-time departure and arrival updates.</p>
                </div>

                <div style={{ background: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                    <form onSubmit={handleSearch} style={{ display: 'flex', gap: '15px' }}>
                        <input 
                            type="text" // 🛑 Changed to text to allow letters!
                            placeholder="e.g., i-001 or V-222" 
                            value={flightNumber}
                            onChange={(e) => setFlightNumber(e.target.value)}
                            required
                            style={{ flex: 1, padding: '16px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '18px', outline: 'none', textTransform: 'uppercase' }}
                        />
                        <button 
                            type="submit" 
                            style={{ background: '#ec5b24', color: 'white', border: 'none', padding: '0 30px', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s' }}
                        >
                            {loading ? 'Searching...' : 'Track Flight'}
                        </button>
                    </form>
                    {error && <p style={{ color: '#ef4444', marginTop: '15px', fontWeight: 'bold' }}>⚠️ {error}</p>}
                </div>

                {/* Results Section */}
                {flightData && (
                    <div className="slide-in" style={{ background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
                        
                        {/* Header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #f1f5f9', paddingBottom: '20px', marginBottom: '30px' }}>
                            <div>
                                <h2 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '24px' }}>
                                    {flightData.airlineName} 
                                </h2>
                                <p style={{ margin: 0, color: '#64748b', fontWeight: 'bold' }}>Flight: {flightData.flightNumber}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ background: '#d1fae5', color: '#065f46', padding: '8px 16px', borderRadius: '20px', fontWeight: 'bold', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                    🟢 Active
                                </span>
                            </div>
                        </div>

                        {/* Route Info */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                            <div style={{ textAlign: 'center', flex: 1 }}>
                                <h1 style={{ margin: 0, fontSize: '32px', color: '#0f172a' }}>{flightData.source}</h1>
                                <p style={{ margin: 0, color: '#64748b' }}>Departure</p>
                                <h3 style={{ margin: '5px 0 0 0', color: '#ec5b24' }}>{new Date(flightData.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</h3>
                            </div>
                            
                            <div style={{ flex: 1, textAlign: 'center', color: '#cbd5e1', fontSize: '24px' }}>
                                ✈️ ──────── ✈️
                            </div>

                            <div style={{ textAlign: 'center', flex: 1 }}>
                                <h1 style={{ margin: 0, fontSize: '32px', color: '#0f172a' }}>{flightData.destination}</h1>
                                <p style={{ margin: 0, color: '#64748b' }}>Arrival</p>
                                <h3 style={{ margin: '5px 0 0 0', color: '#10b981' }}>{new Date(flightData.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</h3>
                            </div>
                        </div>

                        {/* --- DYNAMIC TIMELINE --- */}
                        <div style={{ position: 'relative', paddingTop: '20px' }}>
                            {/* Background Line */}
                            <div style={{ position: 'absolute', top: '35px', left: '10%', right: '10%', height: '4px', background: '#e2e8f0', zIndex: 1 }}></div>
                            
                            {/* Active Progress Line */}
                            <div style={{ 
                                position: 'absolute', top: '35px', left: '10%', height: '4px', background: '#ec5b24', zIndex: 2, transition: '1s ease',
                                width: `${(getActiveStep(flightData.departureTime) - 1) * 33.33}%` 
                            }}></div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', zIndex: 3 }}>
                                {[
                                    { step: 1, label: "Scheduled", icon: "🗓️" },
                                    { step: 2, label: "Check-in Open", icon: "🎫" },
                                    { step: 3, label: "Boarding", icon: "🚶" },
                                    { step: 4, label: "Departed", icon: "🛫" }
                                ].map((item) => {
                                    const isActive = getActiveStep(flightData.departureTime) >= item.step;
                                    const isCurrent = getActiveStep(flightData.departureTime) === item.step;
                                    
                                    return (
                                        <div key={item.step} style={{ textAlign: 'center', width: '80px' }}>
                                            <div style={{ 
                                                width: '40px', height: '40px', margin: '0 auto 10px auto', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', transition: '0.3s',
                                                background: isActive ? '#ec5b24' : 'white',
                                                border: isActive ? '2px solid #ec5b24' : '2px solid #cbd5e1',
                                                color: isActive ? 'white' : 'transparent',
                                                boxShadow: isCurrent ? '0 0 0 4px rgba(236, 91, 36, 0.2)' : 'none'
                                            }}>
                                                {isActive ? item.icon : ''}
                                            </div>
                                            <p style={{ margin: 0, fontSize: '12px', fontWeight: 'bold', color: isActive ? '#0f172a' : '#94a3b8' }}>
                                                {item.label}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
            
            <style>{`
                .slide-in { animation: slideIn 0.4s ease-out forwards; }
                @keyframes slideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
            `}</style>
        </div>
    );
};

export default FlightStatus;