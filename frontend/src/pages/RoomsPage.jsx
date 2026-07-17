import { useEffect, useState } from 'react';

function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({ name: '', status: 'Available', price: '' });
  const [editingId, setEditingId] = useState(null);

  const loadRooms = () => {
    fetch('/api/rooms')
      .then((res) => res.json())
      .then((data) => setRooms(data))
      .catch(() => setRooms([{ id: 1, name: 'Deluxe Suite', status: 'Reserved', price: 3200 }]));
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { name: form.name, status: form.status, price: Number(form.price) };

    const url = editingId ? `/api/rooms/${editingId}` : '/api/rooms';
    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setForm({ name: '', status: 'Available', price: '' });
      setEditingId(null);
      loadRooms();
    }
  };

  const handleEdit = (room) => {
    setEditingId(room.id);
    setForm({ name: room.name, status: room.status, price: room.price || '' });
  };

  const handleDelete = async (id) => {
    const response = await fetch(`/api/rooms/${id}`, { method: 'DELETE' });
    if (response.ok) loadRooms();
  };

  return (
    <div>
      <h2 className="mb-4">Room Management</h2>
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-3">
            <h5>{editingId ? 'Update Room' : 'Add New Room'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Room Name</label>
                <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="Available">Available</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Waiting">Waiting</option>
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label">Price</label>
                <input type="number" className="form-control" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              </div>
              <button className="btn btn-primary w-100">{editingId ? 'Update Room' : 'Create Room'}</button>
            </form>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="row g-3">
            {rooms.map((room) => (
              <div className="col-md-6" key={room.id}>
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <h5>{room.name}</h5>
                        <p className="text-muted mb-2">₹{room.price}</p>
                      </div>
                      <span className={`badge ${room.status === 'Reserved' ? 'bg-danger' : room.status === 'Waiting' ? 'bg-warning text-dark' : 'bg-success'}`}>{room.status}</span>
                    </div>
                    <div className="d-flex gap-2 mt-3">
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEdit(room)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(room.id)}>Delete</button>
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

export default RoomsPage;
