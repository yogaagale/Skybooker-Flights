import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FlightManagement = () => {
    const [flights, setFlights] = useState([]);
    
    // State for the new flight form
    const [newFlight, setNewFlight] = useState({
        airlineName: '',
        flightNumber: '',
        source: '',
        destination: '',
        departureTime: '',
        arrivalTime: '',
        price: ''
    });

    // Load all flights when the component opens
    useEffect(() => {
        loadFlights();
    }, []);

    const loadFlights = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/flights/all');
            setFlights(response.data);
        } catch (error) {
            console.error("Error loading flights", error);
        }
    };

    // Handle form input changes
    const handleInputChange = (e) => {
        setNewFlight({ ...newFlight, [e.target.name]: e.target.value });
    };

    // Submit new flight to backend
    const handleAddFlight = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/flights/add', newFlight);
            alert("Flight Added Successfully!");
            loadFlights(); // Refresh the table
            // Clear the form
            setNewFlight({ airlineName: '', flightNumber: '', source: '', destination: '', departureTime: '', arrivalTime: '', price: '' });
        } catch (error) {
            console.error("Error adding flight", error);
            alert("Failed to add flight.");
        }
    };

    // Delete a flight
    const handleDeleteFlight = async (id) => {
        if (window.confirm("Are you sure you want to delete this flight?")) {
            try {
                await axios.delete(`http://localhost:8080/api/flights/${id}`);
                alert("Flight deleted!");
                loadFlights(); // Refresh the table
            } catch (error) {
                console.error("Error deleting flight", error);
            }
        }
    };

    return (
        <div>
            <h2 style={{ color: '#1e2a47', marginBottom: '20px' }}>Flight Management</h2>

            {/* --- ADD NEW FLIGHT FORM --- */}
            <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                <h3 style={{ color: '#ec5b24', marginTop: '0', marginBottom: '15px' }}>Add New Flight</h3>
                
                <form onSubmit={handleAddFlight} style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                    <input type="text" name="airlineName" value={newFlight.airlineName} onChange={handleInputChange} placeholder="Airline (e.g., Indigo)" required style={{ flex: '1 1 30%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                    <input type="text" name="flightNumber" value={newFlight.flightNumber} onChange={handleInputChange} placeholder="Flight Number (e.g., 6E-123)" required style={{ flex: '1 1 30%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                    <input type="number" name="price" value={newFlight.price} onChange={handleInputChange} placeholder="Price (₹)" required style={{ flex: '1 1 30%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                    
                    <input type="text" name="source" value={newFlight.source} onChange={handleInputChange} placeholder="Source City" required style={{ flex: '1 1 45%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                    <input type="text" name="destination" value={newFlight.destination} onChange={handleInputChange} placeholder="Destination City" required style={{ flex: '1 1 45%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
                    
                    <div style={{ flex: '1 1 45%' }}>
                        <label style={{ fontSize: '12px', color: '#666' }}>Departure Time</label>
                        <input type="datetime-local" name="departureTime" value={newFlight.departureTime} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ flex: '1 1 45%' }}>
                        <label style={{ fontSize: '12px', color: '#666' }}>Arrival Time</label>
                        <input type="datetime-local" name="arrivalTime" value={newFlight.arrivalTime} onChange={handleInputChange} required style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', boxSizing: 'border-box' }} />
                    </div>

                    <button type="submit" style={{ width: '100%', padding: '12px', background: '#1e2a47', color: 'white', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', marginTop: '10px' }}>
                        ➕ Add Flight to Database
                    </button>
                </form>
            </div>

            {/* --- ACTIVE FLIGHTS TABLE --- */}
            <div style={{ background: 'white', padding: '25px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
                <h3 style={{ color: '#1e2a47', marginTop: '0', marginBottom: '15px' }}>Active Flights</h3>
                
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #eee' }}>
                            <th style={{ padding: '12px 0', color: '#666' }}>Airline</th>
                            <th style={{ padding: '12px 0', color: '#666' }}>Route</th>
                            <th style={{ padding: '12px 0', color: '#666' }}>Departure</th>
                            <th style={{ padding: '12px 0', color: '#666' }}>Price</th>
                            <th style={{ padding: '12px 0', color: '#666' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {flights.length > 0 ? (
                            flights.map(flight => (
                                <tr key={flight.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '15px 0' }}><strong>{flight.airlineName}</strong> <br/><span style={{fontSize: '12px', color: '#888'}}>{flight.flightNumber}</span></td>
                                    <td style={{ padding: '15px 0' }}>{flight.source} ➝ {flight.destination}</td>
                                    <td style={{ padding: '15px 0' }}>{new Date(flight.departureTime).toLocaleString()}</td>
                                    <td style={{ padding: '15px 0', fontWeight: 'bold', color: '#ec5b24' }}>₹{flight.price}</td>
                                    <td style={{ padding: '15px 0' }}>
                                        <button 
                                            onClick={() => handleDeleteFlight(flight.id)}
                                            style={{ background: '#d32f2f', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px' }}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No active flights found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default FlightManagement;