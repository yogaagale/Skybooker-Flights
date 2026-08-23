import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PopularRoutes = () => {
    const [routes, setRoutes] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // 🛑 UPDATED TO MATCH YOUR MYSQL DATABASE EXACTLY!
    const [newRoute, setNewRoute] = useState({
        cityName: '',     // Matches city_name
        destinations: '',  // Matches destinations
        imageUrl: ''
    });

    const fetchRoutes = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/popular-routes');
            setRoutes(response.data);
        } catch (error) {
            console.error("Error fetching popular routes", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchRoutes(); }, []);

    const handleAddRoute = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/popular-routes/add', newRoute);
            setNewRoute({ cityName: '', destinations: '',imageUrl:'' }); // Clear form
            fetchRoutes();
            alert("Trending Route Added Successfully!");
        } catch (error) {
            console.error("Error adding route", error);
            alert("Failed to add route.");
        }
    };

    const handleDeleteRoute = async (id) => {
        if (window.confirm("Are you sure you want to remove this from Trending Routes?")) {
            try {
                await axios.delete(`http://localhost:8080/api/popular-routes/${id}`);
                fetchRoutes(); 
            } catch (error) {
                console.error("Error deleting route", error);
            }
        }
    };

    return (
        <div className="slide-in" style={{ animation: 'fadeIn 0.4s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                <div>
                    <h2 style={{ color: '#0f172a', margin: '0 0 5px 0', fontSize: '24px' }}>🗺️ Manage Trending Routes</h2>
                    <p style={{ color: '#64748b', margin: 0, fontSize: '14px' }}>Highlight top destinations for your customers on the homepage.</p>
                </div>
            </div>

            {/* --- ADD NEW ROUTE FORM --- */}
            <div style={{ background: 'white', padding: '25px', borderRadius: '16px', boxShadow: '0 4px 15px -5px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                <h3 style={{ color: '#ec5b24', marginTop: '0', marginBottom: '15px', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>➕ Feature a New Route</h3>
                
                <form onSubmit={handleAddRoute} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 40%' }}>
                        <label style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>Source City</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Mumbai" 
                            value={newRoute.cityName} 
                            onChange={(e) => setNewRoute({...newRoute, cityName: e.target.value})} 
                            required 
                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '5px', boxSizing: 'border-box' }}
                        />
                    </div>
                    <div style={{ flex: '1 1 40%' }}>
                        <label style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>Destination City</label>
                        <input 
                            type="text" 
                            placeholder="e.g. Goa" 
                            value={newRoute.destinations} 
                            onChange={(e) => setNewRoute({...newRoute, destinations: e.target.value})} 
                            required 
                            style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '5px', boxSizing: 'border-box' }}
                        />
                    </div>
                    <div style={{ flex: '2 1 300px' }}>
                        <label style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>Destination Image URL</label>
                        <input type="url" placeholder="Paste image link here (e.g., https://...)" value={newRoute.imageUrl} onChange={(e) => setNewRoute({...newRoute, imageUrl: e.target.value})} required style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '5px', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ flex: '1 1 15%', display: 'flex', alignItems: 'flex-end' }}>
                        <button type="submit" style={{ width: '100%', padding: '12px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                            Save Route
                        </button>
                    </div>
                </form>
            </div>

            {/* --- ACTIVE ROUTES LIST --- */}
            {loading ? (
                <div style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>Loading routes...</div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {routes.length > 0 ? (
                        routes.map((route, index) => (
                            <div key={route.id} style={{ background: 'white', padding: '20px 25px', borderRadius: '16px', boxShadow: '0 4px 15px -5px rgba(0,0,0,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderLeft: index % 3 === 0 ? '5px solid #ec5b24' : index % 3 === 1 ? '5px solid #f59e0b' : '5px solid #10b981' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>

                                    <div style={{ width: '60px', height: '60px', borderRadius: '10px', backgroundImage: `url(${route.imageUrl || 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=200&auto=format&fit=crop'})`, backgroundSize: 'cover', backgroundPosition: 'center', border: '1px solid #e2e8f0' }}></div>

                                    <div style={{ background: '#f8fafc', padding: '12px', borderRadius: '50%', fontSize: '20px' }}>✈️</div>
                                    <div>
                                        <h3 style={{ margin: '0 0 5px 0', color: '#0f172a', fontSize: '18px' }}>
                                            {/* Safely outputting the cities here using the correct DB names! */}
                                            {route.cityName || 'Unknown'} <span style={{ color: '#cbd5e1', margin: '0 8px' }}>⟶</span> {route.destinations || 'Unknown'}
                                        </h3>
                                        <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>Route ID: #{route.id}</p>
                                    </div>
                                </div>
                                <button onClick={() => handleDeleteRoute(route.id)} style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '8px 16px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                                    Remove
                                </button>
                            </div>
                        ))
                    ) : (
                        <div style={{ background: 'white', padding: '40px', borderRadius: '16px', textAlign: 'center', color: '#64748b' }}>
                            No trending routes added yet. Use the form above to add some!
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PopularRoutes;