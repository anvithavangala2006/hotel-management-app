import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div>
      <div className="row g-4 align-items-center bg-dark text-white rounded-4 overflow-hidden shadow-lg mb-4">
        <div className="col-lg-7 p-5">
          <p className="text-uppercase fw-bold mb-3">Luxury Hospitality Management</p>
          <h1 className="display-4 fw-bold">Welcome to Royal Harbor Hotel</h1>
          <p className="lead">A polished React learning app for managing guests, rooms, bookings, and payments in a premium hotel experience.</p>
          <div className="d-flex gap-3 mt-4">
            <Link className="btn btn-light text-dark" to="/login">Login</Link>
            <Link className="btn btn-outline-light" to="/dashboard">View Dashboard</Link>
          </div>
        </div>
        <div className="col-lg-5 p-0">
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80"
            alt="Luxury hotel room"
            className="img-fluid h-100 w-100"
            style={{ objectFit: 'cover', minHeight: '320px' }}
          />
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Suite" />
            <div className="card-body">
              <h5 className="card-title">Premium Suites</h5>
              <p className="card-text">Manage deluxe and executive rooms with live availability and booking status.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Guest registration" />
            <div className="card-body">
              <h5 className="card-title">Guest Registration</h5>
              <p className="card-text">Register customers, track visits, and maintain polished guest records.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <img src="https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80" className="card-img-top" alt="Dining area" />
            <div className="card-body">
              <h5 className="card-title">Reservations & Payments</h5>
              <p className="card-text">Handle reserved and waiting bookings with secure payment tracking.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
