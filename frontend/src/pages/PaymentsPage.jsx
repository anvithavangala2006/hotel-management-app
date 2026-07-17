import { useEffect, useState } from 'react';

function PaymentsPage() {
  const [payments, setPayments] = useState([]);
  const [form, setForm] = useState({ customer: '', room: '', amount: '', status: 'Paid' });

  const loadPayments = () => {
    fetch('/api/payments')
      .then((res) => res.json())
      .then((data) => setPayments(data))
      .catch(() => setPayments([{ id: 1, amount: 2500, status: 'Paid' }]));
  };

  useEffect(() => {
    loadPayments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch('/api/payments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ customer: form.customer, room: form.room, amount: Number(form.amount), status: form.status })
    });

    if (response.ok) {
      setForm({ customer: '', room: '', amount: '', status: 'Paid' });
      loadPayments();
    }
  };

  const handleMarkAsPaid = async (payment) => {
    const response = await fetch(`/api/payments/${payment.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payment, status: 'Paid' })
    });

    if (response.ok) {
      loadPayments();
    }
  };

  return (
    <div>
      <h2 className="mb-4">Payment Tracking</h2>
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 p-3">
            <h5>Record Payment</h5>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Customer</label>
                <input className="form-control" value={form.customer} onChange={(e) => setForm({ ...form, customer: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Room</label>
                <input className="form-control" value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Amount</label>
                <input type="number" className="form-control" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Status</label>
                <select className="form-select" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
              <button className="btn btn-primary w-100">Save Payment</button>
            </form>
          </div>
        </div>
        <div className="col-lg-8">
          <div className="table-responsive">
            <table className="table table-bordered bg-white shadow-sm">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Room</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.id}</td>
                    <td>{payment.customer}</td>
                    <td>{payment.room}</td>
                    <td>₹{payment.amount}</td>
                    <td>{payment.status}</td>
                    <td>
                      {payment.status === 'Pending' && (
                        <button className="btn btn-sm btn-success" onClick={() => handleMarkAsPaid(payment)}>
                          Mark as Paid
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentsPage;
