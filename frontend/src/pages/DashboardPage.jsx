import { useEffect, useState } from 'react';

function DashboardPage({ isLoggedIn, loginMessage }) {
  const [stats, setStats] = useState({ rooms: 0, customers: 0, bookings: 0, payments: 0 });

  useEffect(() => {
    fetch('/api/dashboard')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch(() => setStats({ rooms: 12, customers: 34, bookings: 8, payments: 5 }));
  }, []);

  if (!isLoggedIn) {
    return <div className="alert alert-warning">Please login first to access the hotel management dashboard.</div>;
  }

  return (
    <div>
      {loginMessage && <div className="alert alert-success">{loginMessage}</div>}
      <div className="row g-4 mb-4">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0 p-4">
            <h2 className="mb-3">Hotel Operations Overview</h2>
            <p className="text-muted">Monitor luxury suites, guest registrations, reservations, and payment activity in one place.</p>
          </div>
        </div>
        <div className="col-lg-4">
          <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80" alt="Hotel suite" className="img-fluid rounded-3 shadow-sm" />
        </div>
      </div>

      <div className="row g-3">
        {Object.entries(stats).map(([key, value]) => (
          <div className="col-md-3" key={key}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <h5 className="card-title text-capitalize">{key}</h5>
                <p className="display-6 mb-0">{value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DashboardPage;
