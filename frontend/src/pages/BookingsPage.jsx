import { useEffect, useState } from 'react';

function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [form, setForm] = useState({ customer: '', room: '', status: 'Reserved' });
  const [editingId, setEditingId] = useState(null);

  const loadBookings = () => {
    fetch('/api/bookings')
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch(() => setBookings([{ id: 1, customer: 'Asha Patel', room: 'Deluxe Suite', status: 'Reserved' }]));
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    const url = editingId ? `/api/bookings/${editingId}` : '/api/bookings';
    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setForm({ customer: '', room: '', status: 'Reserved' });
      setEditingId(null);
      loadBookings();
    }
  };

  const handleEdit = (booking) => {
    setEditingId(booking.id);
    setForm({ customer: booking.customer, room: booking.room, status: booking.status || 'Reserved' });
  };

  const handleDelete = async (id) => {
    const response = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
    if (response.ok) loadBookings();
  };

  return (
    <div>
      <h2 className="mb-4">Reservations</h2>
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-3">
            <h5>{editingId ? 'Update Booking' : 'Create Booking'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Guest Name</label>
                <input className="form-control" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Room</label>
                <input className="form-control" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="Reserved">Reserved</option>
                  <option value="Waiting">Waiting</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <button className="btn btn-primary w-100">{editingId ? 'Update Booking' : 'Create Booking'}</button>
            </form>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="row g-3">
            {bookings.map((booking) => (
              <div className="col-md-6" key={booking.id}>
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5>{booking.customer}</h5>
                        <p className="mb-1 text-muted">Room: {booking.room}</p>
                      </div>
                      <span className={`badge ${booking.status === 'Waiting' ? 'bg-warning text-dark' : booking.status === 'Cancelled' ? 'bg-secondary' : 'bg-success'}`}>{booking.status}</span>
                    </div>
                    <div className="d-flex gap-2 mt-3">
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEdit(booking)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(booking.id)}>Delete</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingsPage;
