import React from 'react';
import { useNavigate } from 'react-router-dom';
import './style/FlightCard.css';

const FlightCard = ({ flight }) => {
    const navigate = useNavigate();

    // Helper to format the long database date into a clean 00:00 AM/PM time
    const formatTime = (dateString) => {
        if (!dateString) return "--:--";
        const date = new Date(dateString);
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const handleBookClick = () => {
        const userEmail = localStorage.getItem('loggedInEmail');
        
        if (!userEmail) {
            alert("Please log in to book a flight!");
            navigate('/login', { state: { returnToBook: true, flight: flight } });
            return;
        }

        navigate('/books', { state: { flight } });
    };

    return (
        <div className="flight-card" style={{
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            background: 'white', 
            padding: '20px 30px', 
            borderRadius: '12px', 
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            marginBottom: '20px',
            border: '1px solid #eee'
        }}>
            
            {/* Left Section: Airline Info */}
            <div className="airline-info" style={{ width: '150px' }}>
                <div style={{fontWeight: 'bold', fontSize: '18px', color: '#1e2a47'}}>{flight.airlineName}</div>
                <div style={{fontSize: '13px', color: '#777', marginTop: '4px'}}>{flight.flightNumber}</div>
            </div>

            {/* Middle Section: Times & Flight Path (Replaces the redundant text) */}
            <div className="route-info" style={{flexGrow: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '40px'}}>
                
                {/* Departure Time */}
                <div style={{textAlign: 'right'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold', color: '#1e2a47'}}>{formatTime(flight.departureTime)}</div>
                    <div style={{fontSize: '14px', color: '#777', textTransform: 'capitalize', marginTop: '2px'}}>{flight.source}</div>
                </div>
                
                {/* Icon & Line */}
                <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                    <span style={{fontSize: '20px', color: '#ec5b24'}}>✈️</span>
                    <div style={{width: '80px', height: '2px', background: '#ddd', marginTop: '5px', borderRadius: '2px'}}></div>
                </div>

                {/* Arrival Time */}
                <div style={{textAlign: 'left'}}>
                    <div style={{fontSize: '24px', fontWeight: 'bold', color: '#1e2a47'}}>{formatTime(flight.arrivalTime)}</div>
                    <div style={{fontSize: '14px', color: '#777', textTransform: 'capitalize', marginTop: '2px'}}>{flight.destination}</div>
                </div>

            </div>

            {/* Right Section: Price & Button */}
            <div className="price-action" style={{textAlign: 'right', width: '150px'}}>
                <div style={{fontSize: '26px', fontWeight: '900', color: '#ec5b24', marginBottom: '10px'}}>
                    ₹{flight.price}
                </div>
                <button 
                    onClick={handleBookClick}
                    style={{
                        backgroundColor: '#ec5b24', 
                        color: 'white', 
                        border: 'none', 
                        padding: '12px 35px', 
                        borderRadius: '30px', 
                        fontSize: '15px',
                        fontWeight: 'bold', 
                        cursor: 'pointer',
                        boxShadow: '0 4px 10px rgba(236, 91, 36, 0.2)',
                        transition: '0.2s'
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                >
                    BOOK
                </button>
            </div>
            
        </div>
    );
};

export default FlightCard;