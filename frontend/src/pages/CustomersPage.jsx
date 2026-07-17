import { useEffect, useState } from 'react';

function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [editingId, setEditingId] = useState(null);

  const loadCustomers = () => {
    fetch('/api/customers')
      .then((res) => res.json())
      .then((data) => setCustomers(data))
      .catch(() => setCustomers([{ id: 1, name: 'Asha Patel', email: 'asha@example.com', phone: '9876543210' }]));
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form };
    const url = editingId ? `/api/customers/${editingId}` : '/api/customers';
    const method = editingId ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (response.ok) {
      setForm({ name: '', email: '', phone: '' });
      setEditingId(null);
      loadCustomers();
    }
  };

  const handleEdit = (customer) => {
    setEditingId(customer.id);
    setForm({ name: customer.name, email: customer.email, phone: customer.phone || '' });
  };

  const handleDelete = async (id) => {
    const response = await fetch(`/api/customers/${id}`, { method: 'DELETE' });
    if (response.ok) loadCustomers();
  };

  return (
    <div>
      <h2 className="mb-4">Guest Registration</h2>
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-3">
            <h5>{editingId ? 'Update Guest' : 'Register Guest'}</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
              </div>
              <button className="btn btn-primary w-100">{editingId ? 'Update Guest' : 'Register Guest'}</button>
            </form>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="row g-3">
            {customers.map((customer) => (
              <div className="col-md-6" key={customer.id}>
                <div className="card shadow-sm border-0 h-100">
                  <div className="card-body">
                    <h5>{customer.name}</h5>
                    <p className="mb-1"><strong>Email:</strong> {customer.email}</p>
                    <p className="mb-1"><strong>Phone:</strong> {customer.phone}</p>
                    <div className="d-flex gap-2 mt-3">
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEdit(customer)}>Edit</button>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(customer.id)}>Delete</button>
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

export default CustomersPage;
