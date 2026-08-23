import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './BookingSuccess.css'; // We will add styling next

const BookingSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Retrieve the booking data and flight data passed from the BookingPage
    const { bookingDetails, flight } = location.state || {};

    // If someone tries to visit this page directly without booking, send them home
    if (!bookingDetails || !flight) {
        return (
            <div style={{textAlign: 'center', marginTop: '50px'}}>
                <h3>No booking data found.</h3>
                <button onClick={() => navigate('/')} style={{padding: '10px', marginTop:'10px'}}>Go to Home</button>
            </div>
        );
    }

    return (
        <div className="success-container">
            <div className="success-card">
                <div className="success-icon">✅</div>
                <h2>Booking Successful!</h2>
                <p className="success-subtitle">Your e-ticket has been sent to <strong>{bookingDetails.passengerEmail}</strong></p>

                <div className="ticket-details">
                    <div className="ticket-header">
                        <span>Booking ID: <strong>#{bookingDetails.id}</strong></span>
                        <span className="status">CONFIRMED</span>
                    </div>
                    
                    <div className="ticket-body">
                        <div className="detail-group">
                            <label>Passenger Name</label>
                            <p>{bookingDetails.passengerName}</p>
                        </div>
                        <div className="detail-group">
                            <label>Contact</label>
                            <p>{bookingDetails.passengerPhone}</p>
                        </div>
                        
                        <hr />
                        
                        <div className="detail-group flight-info-success">
                            <div>
                                <label>Airline</label>
                                <p><strong>{flight.airlineName}</strong> ({flight.flightNumber})</p>
                            </div>
                            <div style={{textAlign: 'right'}}>
                                <label>Amount Paid</label>
                                <p style={{color: '#2e7d32', fontWeight: 'bold', fontSize: '18px'}}>₹{flight.price}</p>
                            </div>
                        </div>

                        <div className="route-info-success">
                            <div className="city">
                                <h3>{flight.source}</h3>
                                <small>Departure</small>
                                <p>{new Date(flight.departureTime).toLocaleString()}</p>
                            </div>
                            <div className="flight-icon">✈️</div>
                            <div className="city">
                                <h3>{flight.destination}</h3>
                                <small>Arrival</small>
                                <p>{new Date(flight.arrivalTime).toLocaleString()}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="action-buttons">
                    <button className="dashboard-btn" onClick={() => navigate('/dashboard')}>Go to My Dashboard</button>
                    <button className="home-btn" onClick={() => navigate('/')}>Book Another Flight</button>
                </div>
            </div>
        </div>
    );
};

export default BookingSuccess;