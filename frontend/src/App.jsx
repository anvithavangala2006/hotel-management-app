import { Routes, Route, Link, NavLink, Navigate } from 'react-router-dom';
import { useState } from 'react';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import RoomsPage from './pages/RoomsPage';
import CustomersPage from './pages/CustomersPage';
import BookingsPage from './pages/BookingsPage';
import PaymentsPage from './pages/PaymentsPage';

function ProtectedRoute({ isLoggedIn, children, onBlocked }) {
  if (!isLoggedIn) {
    onBlocked?.('Please login first to access this page.');
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginMessage, setLoginMessage] = useState('');
  const [authAlert, setAuthAlert] = useState('');

  return (
    <div className="min-vh-100 bg-light">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">Royal Harbor Hotel</Link>
          <div className="d-flex flex-wrap gap-3 ms-auto align-items-center">
            <NavLink className="nav-link text-white fw-semibold" to="/">Home</NavLink>
            <NavLink className="nav-link text-white fw-semibold" to="/login">Login</NavLink>
            <NavLink className="nav-link text-white fw-semibold" to="/dashboard">Dashboard</NavLink>
            <NavLink className="nav-link text-white fw-semibold" to="/rooms">Rooms</NavLink>
            <NavLink className="nav-link text-white fw-semibold" to="/customers">Guests</NavLink>
            <NavLink className="nav-link text-white fw-semibold" to="/bookings">Bookings</NavLink>
            <NavLink className="nav-link text-white fw-semibold" to="/payments">Payments</NavLink>
          </div>
        </div>
      </nav>

      <main className="container py-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage onLogin={(message) => { setIsLoggedIn(true); setLoginMessage(message); }} authAlert={authAlert} />} />
          <Route path="/dashboard" element={<ProtectedRoute isLoggedIn={isLoggedIn} onBlocked={setAuthAlert}><DashboardPage isLoggedIn={isLoggedIn} loginMessage={loginMessage} /></ProtectedRoute>} />
          <Route path="/rooms" element={<ProtectedRoute isLoggedIn={isLoggedIn} onBlocked={setAuthAlert}><RoomsPage /></ProtectedRoute>} />
          <Route path="/customers" element={<ProtectedRoute isLoggedIn={isLoggedIn} onBlocked={setAuthAlert}><CustomersPage /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute isLoggedIn={isLoggedIn} onBlocked={setAuthAlert}><BookingsPage /></ProtectedRoute>} />
          <Route path="/payments" element={<ProtectedRoute isLoggedIn={isLoggedIn} onBlocked={setAuthAlert}><PaymentsPage /></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
