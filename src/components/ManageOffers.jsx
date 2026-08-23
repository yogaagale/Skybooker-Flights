import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ManageOffers = () => {
    const [promos, setPromos] = useState([]);
    const [newPromo, setNewPromo] = useState({ code: '', discountAmount: '' });

    useEffect(() => { loadPromos(); }, []);

    const loadPromos = async () => {
        try {
            const response = await axios.get('http://localhost:8080/api/promos/all');
            setPromos(response.data);
        } catch (error) { console.error("Error loading promos", error); }
    };

    const handleAddPromo = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:8080/api/promos/add', newPromo);
            setNewPromo({ code: '', discountAmount: '' });
            loadPromos();
        } catch (error) { alert("Failed to add promo code."); }
    };

    const handleDeletePromo = async (id) => {
        if (window.confirm("Delete this promo code?")) {
            try {
                await axios.delete(`http://localhost:8080/api/promos/${id}`);
                loadPromos();
            } catch (error) { console.error("Error deleting promo", error); }
        }
    };

    return (
        <div>
            {/* Form to Add New Code */}
            <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                <h3 style={{ color: '#ec5b24', marginTop: '0', marginBottom: '20px', fontSize: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>➕ Create New Promo</h3>
                <form onSubmit={handleAddPromo} style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
                    <div style={{ flex: '1 1 200px' }}>
                        <label style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>PROMO CODE</label>
                        <input type="text" placeholder="e.g. SUMMER500" value={newPromo.code} onChange={(e) => setNewPromo({...newPromo, code: e.target.value.toUpperCase()})} required style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '5px', textTransform: 'uppercase', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ flex: '1 1 200px' }}>
                        <label style={{ fontSize: '12px', color: '#64748b', fontWeight: 'bold' }}>DISCOUNT PERCENTAGE (%)</label>
                        <input type="number" placeholder="e.g. 15" value={newPromo.discountAmount} onChange={(e) => setNewPromo({...newPromo, discountAmount: e.target.value})} required style={{ width: '100%', padding: '14px', borderRadius: '8px', border: '1px solid #cbd5e1', marginTop: '5px', boxSizing: 'border-box' }} />
                    </div>
                    <div style={{ flex: '0 0 auto' }}>
                        <button type="submit" style={{ padding: '14px 24px', background: '#0f172a', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', transition: '0.2s' }}>Add Code</button>
                    </div>
                </form>
            </div>

            {/* Active Codes Table */}
            <div style={{ background: 'white', padding: '30px', borderRadius: '20px', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
                <h3 style={{ color: '#0f172a', marginTop: '0', marginBottom: '24px', fontSize: '20px', fontWeight: '700' }}>Active Promo Codes</h3>
                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', textAlign: 'left' }}>
                    <thead>
                        <tr>
                            <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>Promo Code</th>
                            <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>Discount</th>
                            <th style={{ padding: '16px', color: '#64748b', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '2px solid #f1f5f9' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {promos.length > 0 ? promos.map(promo => (
                            <tr key={promo.id} style={{ transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background = '#f8fafc'} onMouseOut={e => e.currentTarget.style.background = 'transparent'}>
                                <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9', fontWeight: '800', color: '#10b981', fontSize: '18px', letterSpacing: '1px' }}>{promo.code}</td>
                                <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9', fontWeight: '600', color: '#0f172a' }}>{promo.discountAmount}% OFF</td>
                                <td style={{ padding: '20px 16px', borderBottom: '1px solid #f1f5f9' }}>
                                    <button onClick={() => handleDeletePromo(promo.id)} style={{ background: '#fee2e2', color: '#ef4444', border: 'none', padding: '8px 16px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Remove</button>
                                </td>
                            </tr>
                        )) : <tr><td colSpan="3" style={{ textAlign: 'center', padding: '40px', color: '#64748b' }}>No active promo codes.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageOffers;