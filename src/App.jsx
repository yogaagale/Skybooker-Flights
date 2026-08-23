import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import FlightStatus from './components/FlightStatus';
import ForgotPassword from './components/ForgotPassword';
import UserDashboard from './components/UserDashboard';
import BookingSuccess from './components/BookingSuccess';
import BookingPage from './components/BookingPage';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import SearchResult from './components/SearchResult';
import FlightSearch from './components/HomePage';
import AdminLogin from './components/AdminLogin';
import Login from './components/Login';
import Signup from './components/Signup';
import AdminDashboard from './components/AdminDashboard';
import CustomerSupport from './components/CustomerSupport';
import Footer from './components/Footer';
import './App.css';

// Create a layout component to handle the Navbar logic
const Layout = () => {
    const location = useLocation();
    
    // Check if the current path is an Admin path
    const isAdminRoute = location.pathname.startsWith('/admin');

    return (
        <>
            {/* Only show Navbar if we are NOT on an admin page */}
            {!isAdminRoute && <Navbar />}
            
            
            <Routes>
                {/* Public User Routes */}
                <Route path='/' element={<HomePage/>}/>
                <Route path="/search" element={<FlightSearch />} />
                <Route path="/results" element={<SearchResult />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/status" element={<FlightStatus />} />
                <Route path="/support" element={<CustomerSupport />} />
                
                {/* Admin Routes (Navbar will be hidden here) */}
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/dashboard" element={<UserDashboard />} />
                <Route path='/books' element={<BookingPage/>}/>
                <Route path='booking-success' element={<BookingSuccess/>}/>
            </Routes>

            {!isAdminRoute && <Footer />}
        </>
    );
};

function App() {
  return (
    <Router>
       <div className="App">
          <Layout />
       </div>
    </Router>
  );
}

export default App;