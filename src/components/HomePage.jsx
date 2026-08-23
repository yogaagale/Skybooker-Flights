import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const HomePage = () => {
    const navigate = useNavigate();

    // --- STATES ---
    const [source, setSource] = useState('');
    const [destination, setDestination] = useState('');
    const [travelDate, setTravelDate] = useState('');
    
    const [trendingRoutes, setTrendingRoutes] = useState([]);
    const [promoCodes, setPromoCodes] = useState([]); // <--- NEW STATE FOR PROMOS
    
    const [loadingRoutes, setLoadingRoutes] = useState(true);

    // --- FETCH DATA FROM BACKEND ---
    useEffect(() => {
        const fetchHomePageData = async () => {
            try {
                // 1. Fetch Trending Routes
                const routesResponse = await axios.get('http://localhost:8080/api/popular-routes');
                setTrendingRoutes(routesResponse.data);

                // 2. Fetch Active Promo Codes
                const promosResponse = await axios.get('http://localhost:8080/api/promos/all');
                setPromoCodes(promosResponse.data);
                
            } catch (error) {
                console.error("Error fetching home page data", error);
            } finally {
                setLoadingRoutes(false);
            }
        };
        fetchHomePageData();
    }, []);

    // --- HANDLE SEARCH ---
    const handleSearch = (e) => {
        e.preventDefault();
        if (!source || !destination) {
            alert("Please enter both a source and destination city.");
            return;
        }
        navigate('/results', { 
            state: { source, destination, date: travelDate } 
        });
    };

    // --- AUTO-FILL SEARCH FROM TRENDING ROUTE ---
    const handleRouteClick = (routeSource, routeDest) => {
        setSource(routeSource);
        setDestination(routeDest);
        window.scrollTo({ top: 0, behavior: 'smooth' }); 
    };

    // --- COPY PROMO CODE ---
    const handleCopyCode = (code) => {
        navigator.clipboard.writeText(code);
        alert(`Promo Code ${code} copied to clipboard! Paste it at checkout.`);
    };

    // --- CUSTOM CSS FOR ANIMATIONS ---
    const customStyles = `
        .trending-card {
            background: white;
            border-radius: 16px;
            padding: 24px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            transition: all 0.3s ease;
            cursor: pointer;
            border: 1px solid #f1f5f9;
            flex: 1 1 250px;
        }
        .trending-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 25px rgba(236, 91, 36, 0.15);
            border-color: #ffedd5;
        }
        .promo-card {
            transition: transform 0.2s ease;
        }
        .promo-card:hover {
            transform: scale(1.02);
        }
        .search-input:focus {
            outline: none;
            border-color: #ec5b24 !important;
            box-shadow: 0 0 0 3px rgba(236, 91, 36, 0.1);
        }
    `;

    return (
        <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", backgroundColor: '#f8fafc', minHeight: '100vh', marginTop:'80px' }}>
            <style>{customStyles}</style>

            {/* --- HERO SECTION --- */}
            <div style={{ 
                background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', 
                padding: '80px 20px 100px 20px', 
                textAlign: 'center',
                position: 'relative'
            }}>
                <h1 style={{ color: 'white', fontSize: '48px', margin: '0 0 15px 0', fontWeight: '800', letterSpacing: '-1px' }}>
                    Where to next?
                </h1>
                <p style={{ color: '#94a3b8', fontSize: '18px', margin: '0 0 40px 0' }}>
                    Book your dream flight with <span style={{ color: '#ec5b24', fontWeight: 'bold' }}>SkyBooker</span>. Fast, secure, and affordable.
                </p>

                {/* --- FLOATING SEARCH BOX --- */}
                <div style={{ maxWidth: '900px', margin: '0 auto', background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', gap: '15px', alignItems: 'center', flexWrap: 'wrap', transform: 'translateY(50px)' }}>
                    <div style={{ flex: '1 1 200px', textAlign: 'left' }}>
                        <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>From</label>
                        <input className="search-input" type="text" placeholder="Leaving from..." value={source} onChange={(e) => setSource(e.target.value)} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', boxSizing: 'border-box', transition: '0.2s' }} />
                    </div>

                    <div style={{ flex: '0 0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: '20px' }}>
                        <button onClick={() => { const temp = source; setSource(destination); setDestination(temp); }} style={{ background: '#f1f5f9', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer', fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: '0.2s' }} title="Swap Cities">⇄</button>
                    </div>

                    <div style={{ flex: '1 1 200px', textAlign: 'left' }}>
                        <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>To</label>
                        <input className="search-input" type="text" placeholder="Going to..." value={destination} onChange={(e) => setDestination(e.target.value)} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', boxSizing: 'border-box', transition: '0.2s' }} />
                    </div>

                    <div style={{ flex: '1 1 150px', textAlign: 'left' }}>
                        <label style={{ fontSize: '12px', fontWeight: '700', color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>Departure</label>
                        <input className="search-input" type="date" value={travelDate} onChange={(e) => setTravelDate(e.target.value)} style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '2px solid #e2e8f0', fontSize: '16px', boxSizing: 'border-box', transition: '0.2s', color: '#0f172a' }} />
                    </div>

                    <div style={{ flex: '1 1 150px', display: 'flex', alignItems: 'flex-end', paddingTop: '24px' }}>
                        <button onClick={handleSearch} style={{ width: '100%', padding: '16px', background: '#ec5b24', color: 'white', border: 'none', borderRadius: '12px', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 14px rgba(236, 91, 36, 0.4)' }}>Search Flights</button>
                    </div>
                </div>
            </div>

            {/* --- EXCLUSIVE PROMO CODES SECTION (NEW) --- */}
            <div style={{ maxWidth: '1000px', margin: '100px auto 40px auto', padding: '0 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                    <div>
                        <h2 style={{ fontSize: '28px', color: '#0f172a', margin: '0 0 5px 0', fontWeight: '800' }}>🎁 Exclusive Offers</h2>
                        <p style={{ color: '#64748b', margin: 0, fontSize: '16px' }}>Copy these codes and apply them at checkout to save big!</p>
                    </div>
                </div>

                <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                    {promoCodes.length > 0 ? (
                        promoCodes.map((promo) => (
                            <div key={promo.id} className="promo-card" style={{ flex: '1 1 300px', background: 'white', borderRadius: '16px', padding: '24px', border: '2px dashed #ec5b24', position: 'relative', overflow: 'hidden' }}>
                                {/* Decorative Tag */}
                                <div style={{ position: 'absolute', top: '-15px', right: '-15px', background: '#ec5b24', color: 'white', padding: '20px', borderRadius: '50%', width: '45px', height: '45px', display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start', fontWeight: 'bold', fontSize: '14px' }}>
                                    <span style={{ transform: 'rotate(45deg) translate(-5px, -15px)' }}>DEAL</span>
                                </div>
                                
                                <h3 style={{ margin: '0 0 10px 0', color: '#0f172a', fontSize: '22px' }}>Massive Discount!</h3>
                                <p style={{ margin: '0 0 20px 0', color: '#64748b', fontSize: '14px' }}>Get a special discount of <strong>{promo.discountAmount}</strong> off your base fare when booking today.</p>
                                
                                <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '12px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span style={{ fontSize: '20px', fontWeight: '800', color: '#0f172a', letterSpacing: '2px' }}>{promo.code}</span>
                                    <button 
                                        onClick={() => handleCopyCode(promo.code)}
                                        style={{ background: '#0f172a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px', transition: '0.2s' }}
                                    >
                                        COPY
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{ width: '100%', textAlign: 'center', padding: '20px', background: '#f8fafc', borderRadius: '16px', color: '#64748b', border: '1px dashed #cbd5e1' }}>
                            No active offers at the moment.
                        </div>
                    )}
                </div>
            </div>

                            {/* --- TRENDING ROUTES SECTION --- */}
            <div style={{ maxWidth: '1000px', margin: '60px auto', padding: '0 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px' }}>
                    <div>
                        <h2 style={{ fontSize: '28px', color: '#0f172a', margin: '0 0 5px 0', fontWeight: '800' }}>🔥 Trending Destinations</h2>
                        <p style={{ color: '#64748b', margin: 0, fontSize: '16px' }}>See where everyone is traveling this season.</p>
                    </div>
                </div>

                {loadingRoutes ? (
                    <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Loading top routes...</div>
                ) : (
                    <div style={{ display: 'flex', gap: '25px', flexWrap: 'wrap' }}>
                        {trendingRoutes.length > 0 ? (
                            trendingRoutes.map((route) => {
                                const routeSource = route.cityName || "Unknown City";
                                const routeDest = route.destinations || "Unknown City";
                                
                                // Fallback to a nice airplane sky image if they forgot to add a link!
                                const displayImage = route.imageUrl || 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000&auto=format&fit=crop';

                                return (
                                    <div 
                                        key={route.id} 
                                        className="trending-card" 
                                        onClick={() => handleRouteClick(routeSource, routeDest)}
                                        style={{ 
                                            flex: '1 1 280px', 
                                            padding: 0, 
                                            overflow: 'hidden', 
                                            borderRadius: '16px', 
                                            background: 'white', 
                                            border: '1px solid #f1f5f9', 
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                            boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
                                        }}
                                    >
                                        {/* TOP HALF: The Image Container */}
                                        <div style={{ 
                                            height: '180px', 
                                            width: '100%', 
                                            backgroundImage: `url(${displayImage})`, 
                                            backgroundSize: 'cover', 
                                            backgroundPosition: 'center',
                                            position: 'relative'
                                        }}>
                                            {/* Floating Popular Badge over the image */}
                                            <span style={{ position: 'absolute', top: '15px', right: '15px', fontSize: '12px', fontWeight: 'bold', color: '#065f46', background: 'rgba(209, 250, 229, 0.9)', backdropFilter: 'blur(4px)', padding: '6px 12px', borderRadius: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                                                ✨ Popular
                                            </span>
                                        </div>

                                        {/* BOTTOM HALF: The Text Container */}
                                        <div style={{ padding: '24px' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '22px', fontWeight: '800' }}>{routeDest}</h3>
                                                <div style={{ background: '#fff7ed', color: '#ec5b24', padding: '8px', borderRadius: '50%', fontSize: '16px', display: 'flex' }}>✈️</div>
                                            </div>
                                            <p style={{ margin: 0, color: '#64748b', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                                                Flights from <strong style={{ color: '#0f172a' }}>{routeSource}</strong>
                                            </p>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div style={{ width: '100%', textAlign: 'center', padding: '40px', background: 'white', borderRadius: '16px', color: '#64748b' }}>
                                No trending routes found.
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* --- FEATURES FOOTER --- */}
            <div style={{ background: 'white', padding: '60px 20px', borderTop: '1px solid #e2e8f0', marginTop: '40px' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'flex', gap: '40px', flexWrap: 'wrap', textAlign: 'center' }}>
                    <div style={{ flex: '1 1 200px' }}>
                        <div style={{ fontSize: '40px', marginBottom: '15px' }}>🔒</div>
                        <h4 style={{ margin: '0 0 10px 0', color: '#0f172a' }}>Secure Payments</h4>
                        <p style={{ color: '#64748b', fontSize: '14px' }}>Powered by Razorpay for 100% safe and encrypted transactions.</p>
                    </div>
                    <div style={{ flex: '1 1 200px' }}>
                        <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎟️</div>
                        <h4 style={{ margin: '0 0 10px 0', color: '#0f172a' }}>Instant E-Tickets</h4>
                        <p style={{ color: '#64748b', fontSize: '14px' }}>Download your boarding pass with a scannable QR code immediately.</p>
                    </div>
                    <div style={{ flex: '1 1 200px' }}>
                        <div style={{ fontSize: '40px', marginBottom: '15px' }}>🎁</div>
                        <h4 style={{ margin: '0 0 10px 0', color: '#0f172a' }}>Exclusive Offers</h4>
                        <p style={{ color: '#64748b', fontSize: '14px' }}>Apply promo codes at checkout for massive discounts on your trips.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;