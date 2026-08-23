import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
    // State to track which question is currently expanded
    const [activeIndex, setActiveIndex] = useState(null);

    // Array of your FAQs
    const faqs = [
        {
            question: "Why is flight ticket booking the cheapest on SkyBooker?",
            answer: "SkyBooker compares fares across multiple airlines and booking partners to bring you the best and cheapest flight tickets. You can also apply our special promo codes and bank offers for extra discounts."
        },
        {
            question: "How do I book cheap flight tickets?",
            answer: "To book cheap flight tickets, we recommend booking a few weeks in advance, keeping your travel dates flexible, and regularly checking our 'Best Offers' section before checkout."
        },
        {
            question: "What are the benefits of flight booking with SkyBooker?",
            answer: "Booking with us gives you access to seamless ticket booking, instant refunds, 24/7 customer support, and features like 'SkyBooker assured' for free cancellations."
        },
        {
            question: "Can I modify or cancel my booking?",
            answer: "Yes! You can easily modify or cancel your booking by going to your User Dashboard and clicking on 'My Trips'. Cancellation charges will depend on the airline's policy for your specific ticket."
        }
    ];

    const toggleFAQ = (index) => {
        // If the clicked FAQ is already open, close it (set to null). Otherwise, open it.
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="faq-section">
            <h2 className="faq-heading">Frequently Asked Questions</h2>
            <div className="faq-container">
                {faqs.map((faq, index) => (
                    <div 
                        key={index} 
                        className={`faq-item ${activeIndex === index ? 'active' : ''}`}
                    >
                        <div className="faq-question" onClick={() => toggleFAQ(index)}>
                            <h3>{faq.question}</h3>
                            <span className="faq-icon">
                                {/* Simple chevron icon using SVG */}
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ transform: activeIndex === index ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>
                                    <polyline points="6 9 12 15 18 9"></polyline>
                                </svg>
                            </span>
                        </div>
                        
                        <div className="faq-answer" style={{ 
                            maxHeight: activeIndex === index ? '200px' : '0',
                            overflow: 'hidden',
                            transition: 'max-height 0.3s ease-in-out'
                        }}>
                            <p>{faq.answer}</p>
                        </div>
                    </div>
                ))}
                
                <div className="faq-view-more">
                    <span style={{ color: '#ec5b24', cursor: 'pointer' }}>View More</span>
                </div>
            </div>
        </div>
    );
};

export default FAQ;