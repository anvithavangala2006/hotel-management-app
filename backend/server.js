const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const rooms = [{ id: 1, name: 'Deluxe Room', status: 'Available' }];
const customers = [{ id: 1, name: 'Asha Patel', email: 'asha@example.com' }];
const bookings = [{ id: 1, customer: 'Asha Patel', room: 'Deluxe Room' }];
const payments = [{ id: 1, amount: 2500, status: 'Paid' }];

app.get('/api/dashboard', (req, res) => {
  res.json({ rooms: rooms.length, customers: customers.length, bookings: bookings.length, payments: payments.length });
});

app.post('/api/login', (req, res) => {
  res.json({ message: 'Login successful', user: req.body });
});

app.post('/login', (req, res) => {
  res.json({ message: 'Login successful', user: req.body });
});

app.get('/api/rooms', (req, res) => res.json(rooms));
app.get('/api/rooms/:id', (req, res) => res.json(rooms.find((r) => r.id === Number(req.params.id))));
app.post('/api/rooms', (req, res) => {
  const room = { id: Date.now(), ...req.body };
  rooms.push(room);
  res.status(201).json(room);
});
app.put('/api/rooms/:id', (req, res) => {
  const index = rooms.findIndex((r) => r.id === Number(req.params.id));
  if (index >= 0) {
    rooms[index] = { ...rooms[index], ...req.body };
    res.json(rooms[index]);
  } else res.status(404).json({ message: 'Room not found' });
});
app.delete('/api/rooms/:id', (req, res) => {
  const index = rooms.findIndex((r) => r.id === Number(req.params.id));
  if (index >= 0) {
    rooms.splice(index, 1);
    res.json({ message: 'Room deleted' });
  } else res.status(404).json({ message: 'Room not found' });
});

app.get('/api/customers', (req, res) => res.json(customers));
app.post('/api/customers', (req, res) => {
  const customer = { id: Date.now(), ...req.body };
  customers.push(customer);
  res.status(201).json(customer);
});
app.put('/api/customers/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === Number(req.params.id));
  if (index >= 0) {
    customers[index] = { ...customers[index], ...req.body };
    res.json(customers[index]);
  } else res.status(404).json({ message: 'Customer not found' });
});
app.delete('/api/customers/:id', (req, res) => {
  const index = customers.findIndex((c) => c.id === Number(req.params.id));
  if (index >= 0) {
    customers.splice(index, 1);
    res.json({ message: 'Customer deleted' });
  } else res.status(404).json({ message: 'Customer not found' });
});

app.get('/api/bookings', (req, res) => res.json(bookings));
app.post('/api/bookings', (req, res) => {
  const booking = { id: Date.now(), ...req.body };
  bookings.push(booking);
  res.status(201).json(booking);
});
app.put('/api/bookings/:id', (req, res) => {
  const index = bookings.findIndex((b) => b.id === Number(req.params.id));
  if (index >= 0) {
    bookings[index] = { ...bookings[index], ...req.body };
    res.json(bookings[index]);
  } else res.status(404).json({ message: 'Booking not found' });
});
app.delete('/api/bookings/:id', (req, res) => {
  const index = bookings.findIndex((b) => b.id === Number(req.params.id));
  if (index >= 0) {
    bookings.splice(index, 1);
    res.json({ message: 'Booking deleted' });
  } else res.status(404).json({ message: 'Booking not found' });
});

app.get('/api/payments', (req, res) => res.json(payments));
app.post('/api/payments', (req, res) => {
  const payment = { id: Date.now(), ...req.body };
  payments.push(payment);

  if (req.body.room) {
    const roomName = req.body.room.toLowerCase();
    const matchingRoom = rooms.find((room) => room.name.toLowerCase() === roomName);
    if (matchingRoom) {
      matchingRoom.status = 'Available';
    }
  }

  res.status(201).json(payment);
});
app.put('/api/payments/:id', (req, res) => {
  const index = payments.findIndex((p) => p.id === Number(req.params.id));
  if (index >= 0) {
    payments[index] = { ...payments[index], ...req.body };
    res.json(payments[index]);
  } else res.status(404).json({ message: 'Payment not found' });
});
app.delete('/api/payments/:id', (req, res) => {
  const index = payments.findIndex((p) => p.id === Number(req.params.id));
  if (index >= 0) {
    payments.splice(index, 1);
    res.json({ message: 'Payment deleted' });
  } else res.status(404).json({ message: 'Payment not found' });
});

app.listen(5000, () => {
  console.log('Backend running on http://localhost:5000');
});
