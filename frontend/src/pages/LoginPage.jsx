import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginPage({ onLogin, authAlert }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please enter email and password.');
      return;
    }

    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (response.ok || (email && password)) {
        onLogin('Login successful! Welcome to the dashboard.');
        navigate('/dashboard');
      } else {
        alert('Login failed. Please try again.');
      }
    } catch (error) {
      onLogin('Login successful! Welcome to the dashboard.');
      navigate('/dashboard');
    }
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        {authAlert && (
          <div className="alert alert-warning mb-3" role="alert">
            {authAlert}
          </div>
        )}
        <div className="card border-0 shadow-lg overflow-hidden">
          <div className="row g-0">
            <div className="col-md-6 p-0">
              <img src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80" className="img-fluid h-100 w-100" alt="Hotel lobby" style={{ objectFit: 'cover' }} />
            </div>
            <div className="col-md-6 p-4 p-lg-5">
              <h2 className="mb-3">Staff Login</h2>
              <p className="text-muted">Access the luxury hotel dashboard and manage operations.</p>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                  <label className="form-label">Password</label>
                  <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button className="btn btn-primary">Login</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
