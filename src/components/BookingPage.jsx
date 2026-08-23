import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import axios from 'axios';

const BookingPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const flight = location.state?.flight; 

    // --- MULTI-PASSENGER STATES ---
    const [selectedSeats, setSelectedSeats] = useState([]); // Array of selected seats
    const [passengers, setPassengers] = useState([
        { passengerName: '', passengerEmail: '', passengerPhone: '' } // Starts with 1 passenger
    ]);
    const [bookedSeats, setBookedSeats] = useState([]); 

    // --- PROMO CODE STATES ---
    const [promoInput, setPromoInput] = useState('');
    const [discountPerTicket, setDiscountPerTicket] = useState(0); 
    const [promoMessage, setPromoMessage] = useState({ text: '', type: '' });

    // --- WEBSOCKET CONNECTION ---
    useEffect(() => {
        if (!flight) {
            navigate('/');
            return;
        }

        const fetchBookedSeats = async () => {
            try {
                const response = await axios.get(`http://localhost:8080/api/bookings/flight/${flight.id}/seats`);
                setBookedSeats(response.data); 
            } catch (error) {
                console.error("Error fetching booked seats", error);
            }
        };
        fetchBookedSeats();

        const stompClient = new Client({
            webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
            onConnect: () => {
                stompClient.subscribe(`/topic/flight/${flight.id}`, (message) => {
                    const newlyBookedSeat = message.body;
                    setBookedSeats((prevSeats) => [...prevSeats, newlyBookedSeat]);
                });
            },
        });

        stompClient.activate();
        return () => stompClient.deactivate();
    }, [flight, navigate]);

    // --- MATH LOGIC ---
    const basePricePerTicket = flight ? flight.price : 0;
    const finalPricePerTicket = basePricePerTicket - discountPerTicket;
    const grandTotal = finalPricePerTicket * passengers.length; // Multiply by total passengers!

    // --- PROMO CODE LOGIC ---
    const handleApplyPromo = async () => {
        if (!promoInput) return;
        try {
            const res = await axios.get(`http://localhost:8080/api/promos/validate/${promoInput}`);
            if (res.data && res.data.discountAmount) {
                const percentage = res.data.discountAmount;
                const calculatedDiscount = (basePricePerTicket * percentage) / 100;
                setDiscountPerTicket(calculatedDiscount);
                setPromoMessage({ text: `🎉 Success! ${percentage}% off applied per ticket.`, type: 'success' });
            } else {
                setDiscountPerTicket(0);
                setPromoMessage({ text: '❌ Invalid or expired promo code.', type: 'error' });
            }
        } catch (error) {
            setDiscountPerTicket(0);
            setPromoMessage({ text: '❌ Error applying code.', type: 'error' });
        }
    };

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    // --- SUBMIT MULTIPLE BOOKINGS ---
    const handleConfirmBooking = async (e) => {
        e.preventDefault();
        
        // Validation Check
        if (selectedSeats.length !== passengers.length) {
            alert(`Please select exactly ${passengers.length} seat(s) on the map for your passengers!`);
            return;
        }

        const res = await loadRazorpayScript();
        if (!res) { alert("Razorpay SDK failed to load. Are you online?"); return; }

        try {
            // Ask backend for order ID using the GRAND TOTAL
            const orderResponse = await axios.post('http://localhost:8080/api/payment/create-order', {
                amount: grandTotal 
            });
            const orderData = typeof orderResponse.data === 'string' ? JSON.parse(orderResponse.data) : orderResponse.data;

            const options = {
                key: "rzp_test_D7ANXcGhfhhYf1", 
                amount: orderData.amount, 
                currency: "INR",
                name: "SkyBooker FLIGHTS",
                description: `Booking for ${passengers.length} passenger(s)`,
                order_id: orderData.id,
                config: {
                    display: {
                        blocks: { upi: { name: "Pay via UPI ID", instruments: [{ method: "upi", flows: ["collect"] }] } },
                        sequence: ['block.upi', 'block.cards', 'block.banks', 'block.wallets']
                    }
                },
                                
                handler: async function (response) {
                    try {
                        // Create an array mapping passengers to their chosen seats
                        const batchBookings = passengers.map((p, index) => ({
                            flight: { id: flight.id },
                            passengerName: p.passengerName,
                            passengerEmail: p.passengerEmail,
                            passengerPhone: p.passengerPhone,
                            seatNumber: selectedSeats[index], // Map seat 1 to person 1
                            amountPaid: finalPricePerTicket // Individual ticket price
                        }));

                        // Hit the new BATCH endpoint
                        const bookingRes = await axios.post('http://localhost:8080/api/bookings/create-batch', batchBookings);

                        if (bookingRes.data) {
                            alert("Payment Successful! All tickets have been booked and emailed.");
                            navigate('/dashboard'); 
                        }
                    } catch (error) {
                        console.error("Booking error", error);
                        alert("Payment successful, but failed to save bookings. Please contact support.");
                    }
                },
                prefill: {
                    name: passengers[0].passengerName,
                    email: passengers[0].passengerEmail,
                    contact: passengers[0].passengerPhone
                },
                theme: { color: "#ec5b24" }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error("Payment initiation failed", error);
            alert("Could not initialize payment. Please try again.");
        }
    };

    // --- MULTI-SEAT TOGGLE LOGIC ---
    const handleSeatClick = (seatId) => {
        if (selectedSeats.includes(seatId)) {
            // Deselect seat
            setSelectedSeats(selectedSeats.filter(id => id !== seatId));
        } else {
            // Prevent selecting more seats than we have passengers
            if (selectedSeats.length >= passengers.length) {
                alert(`You only have ${passengers.length} passenger(s). Click "+ Add Passenger" first!`);
                return;
            }
            setSelectedSeats([...selectedSeats, seatId]);
        }
    };

    const renderSeat = (row, col) => {
        const seatId = `${row}${col}`;
        const isBooked = bookedSeats.includes(seatId); 
        const isSelected = selectedSeats.includes(seatId);
        const isPremium = row <= 2; 

        let seatBg = 'white', seatColor = '#64748b', seatBorder = '#cbd5e1';

        if (isBooked) {
            seatBg = '#ef4444'; seatColor = 'white'; seatBorder = '#dc2626';
        } else if (isSelected) {
            seatBg = '#0f172a'; seatColor = 'white'; seatBorder = '#0f172a';
        } else if (isPremium) {
            seatBg = '#fef3c7'; seatColor = '#d97706'; seatBorder = '#f59e0b';
        } else {
            seatBg = '#d1fae5'; seatColor = '#059669'; seatBorder = '#10b981'; 
        }

        return (
            <button
                key={seatId} type="button" disabled={isBooked}
                onClick={() => handleSeatClick(seatId)}
                style={{
                    width: '40px', height: '40px', borderRadius: '10px 10px 4px 4px', fontSize: '13px', fontWeight: 'bold', cursor: isBooked ? 'not-allowed' : 'pointer', transition: '0.2s',
                    background: seatBg, color: seatColor, border: `2px solid ${seatBorder}`
                }}
            >
                {col}
            </button>
        );
    };

    if (!flight) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</div>;

    return (
        <div style={{ maxWidth: '900px', margin: '80px auto 40px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ color: '#1e2a47', borderBottom: '2px solid #ec5b24', paddingBottom: '10px' }}>
                Complete Your Booking
            </h2>

            <div style={{ display: 'flex', gap: '30px', marginTop: '30px', flexWrap: 'wrap' }}>
                
                {/* LEFT COLUMN */}
                <div style={{ flex: '1 1 500px' }}>
                    
                    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginBottom: '25px' }}>
                        <h3 style={{ color: '#1e2a47', marginTop: 0 }}>✈️ {flight.airlineName} ({flight.flightNumber})</h3>
                        <p style={{ fontSize: '18px', margin: '10px 0' }}><strong>{flight.source}</strong> ➝ <strong>{flight.destination}</strong></p>
                        <p style={{ color: '#666', fontSize: '14px' }}>Departure: {new Date(flight.departureTime).toLocaleString()}</p>
                    </div>

                    {/* MULTI-PASSENGER FORM */}
                    <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <h3 style={{ color: '#1e2a47', margin: 0 }}>Passenger Details</h3>
                            <button 
                                type="button"
                                onClick={() => setPassengers([...passengers, { passengerName: '', passengerEmail: '', passengerPhone: '' }])}
                                style={{ padding: '8px 15px', background: '#ec5b24', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                + Add Passenger
                            </button>
                        </div>

                        {passengers.map((passenger, index) => (
                            <div key={index} style={{ paddingBottom: '20px', marginBottom: '20px', borderBottom: index < passengers.length - 1 ? '1px dashed #cbd5e1' : 'none' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                                    <h4 style={{ margin: 0, color: '#64748b' }}>Passenger {index + 1}</h4>
                                    {index > 0 && (
                                        <button type="button" onClick={() => setPassengers(passengers.filter((_, i) => i !== index))} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>
                                            ✖ Remove
                                        </button>
                                    )}
                                </div>
                                
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                    <input 
                                        type="text" placeholder="Full Name" required value={passenger.passengerName}
                                        onChange={(e) => {
                                            const newArray = [...passengers];
                                            newArray[index].passengerName = e.target.value;
                                            setPassengers(newArray);
                                        }}
                                        style={{ padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
                                    />
                                    <input 
                                        type="email" placeholder="Email Address (For E-Ticket)" required value={passenger.passengerEmail}
                                        onChange={(e) => {
                                            const newArray = [...passengers];
                                            newArray[index].passengerEmail = e.target.value;
                                            setPassengers(newArray);
                                        }}
                                        style={{ padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
                                    />
                                    <input 
                                        type="tel" placeholder="Phone Number" required value={passenger.passengerPhone}
                                        onChange={(e) => {
                                            const newArray = [...passengers];
                                            newArray[index].passengerPhone = e.target.value;
                                            setPassengers(newArray);
                                        }}
                                        style={{ padding: '12px', borderRadius: '4px', border: '1px solid #ccc' }}
                                    />
                                </div>
                            </div>
                        ))}

                        {/* Interactive Seat Map */}
                        <div style={{ marginTop: '20px', borderTop: '2px solid #f1f5f9', paddingTop: '30px' }}>
                            <label style={{ fontSize: '18px', fontWeight: 'bold', color: '#0f172a', marginBottom: '10px', display: 'block', textAlign: 'center' }}>
                                Select {passengers.length} Seat(s) 
                            </label>
                            <p style={{ textAlign: 'center', color: '#ec5b24', fontSize: '14px', marginTop: 0, marginBottom: '20px' }}>
                                {selectedSeats.length > 0 ? `Selected: ${selectedSeats.join(', ')}` : '(Required)'}
                            </p>

                            <div style={{ background: '#f8fafc', padding: '40px 20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                
                                <div style={{ width: '100%', maxWidth: '340px', background: 'white', padding: '40px 25px', borderRadius: '80px 80px 20px 20px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', border: '4px solid #cbd5e1' }}>
                                    <div style={{ textAlign: 'center', marginBottom: '40px', color: '#94a3b8', fontWeight: 'bold', fontSize: '14px', letterSpacing: '3px', textTransform: 'uppercase' }}>Pilot Cockpit</div>

                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(row => (
                                        <div key={row} style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px', gap: '30px' }}>
                                            <div style={{ display: 'flex', gap: '10px' }}>{['A', 'B', 'C'].map(col => renderSeat(row, col))}</div>
                                            <div style={{ width: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: '16px', fontWeight: 'bold' }}>{row}</div>
                                            <div style={{ display: 'flex', gap: '10px' }}>{['D', 'E', 'F'].map(col => renderSeat(row, col))}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div style={{ flex: '1 1 300px' }}>
                    <div style={{ position: 'sticky', top: '100px', background: '#f8f9fa', padding: '25px', borderRadius: '8px', border: '1px solid #ddd' }}>
                        <h3 style={{ marginTop: 0, color: '#1e2a47' }}>Price Summary</h3>
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span style={{ color: '#666' }}>Tickets</span>
                            <strong>{passengers.length} x ₹{basePricePerTicket}</strong>
                        </div>

                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px', marginBottom: '10px' }}>
                            <input 
                                type="text" placeholder="PROMO CODE" value={promoInput} 
                                onChange={(e) => setPromoInput(e.target.value.toUpperCase())} 
                                style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc', textTransform: 'uppercase' }}
                            />
                            <button 
                                type="button" onClick={handleApplyPromo}
                                style={{ padding: '10px 15px', background: '#1e2a47', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                Apply
                            </button>
                        </div>

                        {promoMessage.text && (
                            <div style={{ fontSize: '13px', marginBottom: '15px', color: promoMessage.type === 'success' ? '#2e7d32' : '#d32f2f', fontWeight: 'bold' }}>{promoMessage.text}</div>
                        )}

                        {discountPerTicket > 0 && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', color: '#2e7d32' }}>
                                <span>Discount</span>
                                <strong>- ₹{discountPerTicket * passengers.length}</strong>
                            </div>
                        )}

                        <hr style={{ border: 'none', borderTop: '1px dashed #ccc', margin: '20px 0' }} />
                        
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '22px', marginBottom: '25px' }}>
                            <strong style={{ color: '#1e2a47' }}>Total to Pay</strong>
                            <strong style={{ color: '#ec5b24' }}>₹{grandTotal}</strong>
                        </div>

                        <button 
                            onClick={handleConfirmBooking}
                            style={{ width: '100%', padding: '15px', background: '#ec5b24', color: 'white', border: 'none', borderRadius: '6px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 6px rgba(236, 91, 36, 0.3)' }}
                        >
                            Confirm & Pay Securely
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;