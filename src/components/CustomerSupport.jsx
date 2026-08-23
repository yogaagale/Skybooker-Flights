import React, { useState } from 'react';
import axios from 'axios';
const CustomerSupport = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        try {
            // Send the form data to your Spring Boot database!
            const response = await axios.post('http://localhost:8080/api/support/send', formData);
            
            if (response.data) {
                // Show success UI
                setSubmitted(true);
                // Clear the form fields
                setFormData({ name: '', email: '', subject: '', message: '' });
                
                // Hide the success message after 4 seconds
                setTimeout(() => setSubmitted(false), 4000);
            }
        } catch (error) {
            console.error("Error sending message:", error);
            alert("Failed to send message. Please try again later.");
        }
    };

    // Mock FAQ Data
    const faqs = [
        { q: "How do I cancel my flight?", a: "You can cancel your flight by going to 'My Profile' -> 'My Trips' and clicking the red Cancel button next to your booking." },
        { q: "How much baggage am I allowed?", a: "Standard economy tickets include 15kg of checked baggage and 7kg of cabin baggage. Extra baggage can be purchased at the airport." },
        { q: "How can I download my E-Ticket?", a: "Log into your account, navigate to 'My Trips', and click the dark 'Download E-Ticket' button to get a PDF with your QR code." },
        { q: "How do I track if my flight is delayed?", a: "Click on 'Track Flight' in the top navigation bar and enter your Flight Number to see real-time status updates." }
    ];

    return (
        <div style={{ backgroundColor: '#f8fafc', minHeight: '85vh', padding: '60px 20px', fontFamily: "'Inter', sans-serif", marginTop:'40px'}}>
            <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
                
                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                    <h1 style={{ color: '#0f172a', fontSize: '40px', margin: '0 0 10px 0', fontWeight: '900' }}>Hello. How can we help?</h1>
                    <p style={{ color: '#64748b', fontSize: '18px', margin: 0 }}>Our support team is here for you 24/7.</p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
                    
                    {/* LEFT COLUMN: Contact Form */}
                    <div style={{ flex: '1 1 500px', background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
                        <h2 style={{ color: '#0f172a', margin: '0 0 25px 0', fontSize: '24px' }}>✉️ Send us a Message</h2>
                        
                        {submitted ? (
                            <div style={{ background: '#d1fae5', color: '#065f46', padding: '20px', borderRadius: '12px', textAlign: 'center', border: '1px solid #34d399' }}>
                                <h3 style={{ margin: '0 0 10px 0' }}>Message Sent Successfully! 🎉</h3>
                                <p style={{ margin: 0 }}>One of our agents will get back to you within 2-4 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', gap: '20px' }}>
                                    <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required style={{ flex: 1, padding: '16px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }} />
                                    <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required style={{ flex: 1, padding: '16px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }} />
                                </div>
                                <input type="text" name="subject" placeholder="Subject (e.g., Refund Request)" value={formData.subject} onChange={handleChange} required style={{ padding: '16px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none' }} />
                                <textarea name="message" placeholder="How can we assist you?" value={formData.message} onChange={handleChange} required rows="5" style={{ padding: '16px', borderRadius: '8px', border: '2px solid #e2e8f0', fontSize: '16px', outline: 'none', resize: 'vertical' }}></textarea>
                                
                                <button type="submit" style={{ background: '#ec5b24', color: 'white', border: 'none', padding: '18px', borderRadius: '8px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s', marginTop: '10px' }}>
                                    Send Message
                                </button>
                            </form>
                        )}
                    </div>

                    {/* RIGHT COLUMN: Contact Info & FAQs */}
                    <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '30px' }}>
                        
                        {/* Direct Contact Cards */}
                        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                            <div style={{ flex: 1, background: '#0f172a', color: 'white', padding: '30px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}>
                                <div style={{ fontSize: '30px', marginBottom: '10px' }}>📞</div>
                                <h3 style={{ margin: '0 0 5px 0', fontSize: '18px' }}>Call Us</h3>
                                <p style={{ margin: 0, color: '#94a3b8', fontSize: '14px', marginBottom: '10px' }}>24/7 Priority Support</p>
                                <strong style={{ fontSize: '18px', color: '#ec5b24' }}>+91 1800-SKY-BOOK</strong>
                            </div>
                            <div style={{ flex: 1, background: 'white', border: '2px solid #e2e8f0', padding: '30px', borderRadius: '16px' }}>
                                <div style={{ fontSize: '30px', marginBottom: '10px' }}>💬</div>
                                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '18px' }}>Live Chat</h3>
                                <p style={{ margin: 0, color: '#64748b', fontSize: '14px', marginBottom: '10px' }}>Available 9 AM - 9 PM</p>
                                <strong style={{ fontSize: '16px', color: '#10b981', cursor: 'pointer' }}>Start Chat ⟶</strong>
                            </div>
                        </div>

                        {/* FAQ Section */}
                        <div style={{ background: 'white', padding: '40px', borderRadius: '16px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
                            <h2 style={{ color: '#0f172a', margin: '0 0 25px 0', fontSize: '24px' }}>📌 Frequently Asked Questions</h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {faqs.map((faq, index) => (
                                    <div key={index} style={{ borderBottom: index === faqs.length - 1 ? 'none' : '1px solid #e2e8f0', paddingBottom: index === faqs.length - 1 ? '0' : '20px' }}>
                                        <h4 style={{ margin: '0 0 8px 0', color: '#0f172a', fontSize: '16px' }}>{faq.q}</h4>
                                        <p style={{ margin: 0, color: '#64748b', fontSize: '14px', lineHeight: '1.6' }}>{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerSupport;