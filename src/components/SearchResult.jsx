import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const SearchResult = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // 1. Catch the data passed from FlightSearch (or Home Page)
    const passedData = location.state || {};
    
    const [source, setSource] = useState(passedData.source || '');
    const [destination, setDestination] = useState(passedData.destination || '');
    const [travelDate, setTravelDate] = useState(passedData.date || '');
    
    const [allFlights, setAllFlights] = useState([]);
    const [loading, setLoading] = useState(true);

    // 2. Fetch all flights from Spring Boot
    useEffect(() => {
        const fetchFlights = async () => {
            try {
                const response = await axios.get('http://localhost:8080/api/flights/all');
                setAllFlights(response.data);
            } catch (error) {
                console.error("Error fetching flights", error);
            } finally {
                setLoading(false);
            }
        };
        fetchFlights();
    }, []);

    // 3. BULLETPROOF FILTER LOGIC
    const filteredFlights = allFlights.filter(flight => {
        const cleanSource = source ? source.trim().toLowerCase() : '';
        const cleanDest = destination ? destination.trim().toLowerCase() : '';
        
        const matchSource = cleanSource ? flight.source?.toLowerCase().includes(cleanSource) : true;
        const matchDest = cleanDest ? flight.destination?.toLowerCase().includes(cleanDest) : true;
        
        // Safe Date Check: Uses .includes() so it doesn't matter if Spring Boot sends a 'T' or a space!
        const matchDate = travelDate && flight.departureTime 
            ? flight.departureTime.includes(travelDate) 
            : true;

        return matchSource && matchDest && matchDate;
    });

    // 4. Formatting Helpers (Prevents white-screen crashes)
    const formatTime = (dateTimeString) => {
        if (!dateTimeString) return "Time TBD";
        return new Date(dateTimeString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (dateTimeString) => {
        if (!dateTimeString) return "Date TBD";
        return dateTimeString.split(/[T ]/)[0]; // Safely splits by either 'T' or a space
    };

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', paddingBottom: '60px', fontFamily: "'Inter', sans-serif", marginTop:'70px' }}>
            
            {/* Top Modifier Bar - Let users change search without going back */}
            <div style={{ background: '#0f172a', padding: '30px 20px' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    <input type="text" value={source} onChange={(e) => setSource(e.target.value)} placeholder="Leaving From" style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none' }} />
                    <input type="text" value={destination} onChange={(e) => setDestination(e.target.value)} placeholder="Going To" style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none' }} />
                    <input type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} style={{ flex: 1, padding: '12px', borderRadius: '8px', border: 'none' }} />
                </div>
            </div>

            {/* Results Area */}
            <div style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
                <h2 style={{ fontSize: '24px', color: '#0f172a', marginBottom: '20px' }}>
                    {filteredFlights.length} Flights Found for {source || 'Anywhere'} ➝ {destination || 'Anywhere'}
                </h2>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '60px', color: '#64748b' }}>⏳ Searching SkyBooker Database...</div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {filteredFlights.length > 0 ? (
                            filteredFlights.map(flight => (
                                <div key={flight.id} style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                                    
                                    <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
                                        <div style={{ textAlign: 'center' }}>
                                            <div style={{ background: '#fff7ed', color: '#ec5b24', width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', margin: '0 auto 8px auto' }}>✈️</div>
                                            <h4 style={{ margin: 0, color: '#0f172a' }}>{flight.airlineName}</h4>
                                        </div>

                                        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                            <div style={{ textAlign: 'right' }}>
                                                <h3 style={{ margin: 0, fontSize: '22px' }}>{formatTime(flight.departureTime)}</h3>
                                                <p style={{ margin: 0, color: '#64748b', fontWeight: 'bold' }}>{flight.source}</p>
                                                <p style={{ margin: 0, color: '#94a3b8', fontSize: '12px' }}>{formatDate(flight.departureTime)}</p>
                                            </div>
                                            
                                            <div style={{ color: '#cbd5e1' }}> ────────▶ </div>

                                            <div style={{ textAlign: 'left' }}>
                                                <h3 style={{ margin: 0, fontSize: '22px' }}>{formatTime(flight.arrivalTime)}</h3>
                                                <p style={{ margin: 0, color: '#64748b', fontWeight: 'bold' }}>{flight.destination}</p>
                                                <p style={{ margin: 0, color: '#94a3b8', fontSize: '12px' }}>{formatDate(flight.arrivalTime)}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ textAlign: 'right' }}>
                                        <h2 style={{ margin: '0 0 10px 0', color: '#ec5b24', fontSize: '28px', fontWeight: '800' }}>₹{flight.price}</h2>
                                        <button 
                                            onClick={() => navigate('/books', { state: { flight } })}
                                            style={{ background: '#ec5b24', color: 'white', border: 'none', padding: '12px 24px', borderRadius: '8px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div style={{ textAlign: 'center', padding: '60px', background: 'white', borderRadius: '16px' }}>
                                <h3>No flights found</h3>
                                <p>Try changing your source, destination, or date.</p>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchResult;