const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 4000;
const JWT_SECRET = 'your_jwt_secret'; // Change this in production

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/employee_mgmt', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Admin schema
const adminSchema = new mongoose.Schema({
  username: String,
  password: String, // hashed
});
const Admin = mongoose.model('Admin', adminSchema);

// Employee schema
const employeeSchema = new mongoose.Schema({
  name: String,
  email: String,
  business: String,
  location: String,
  date: String,
  status: String,
});
const Employee = mongoose.model('Employee', employeeSchema);

// Seed admin if not exists
async function seedAdmin() {
  const admin = await Admin.findOne({ username: 'admin' });
  if (!admin) {
    const hash = await bcrypt.hash('admin123', 10);
    await Admin.create({ username: 'admin', password: hash });
    console.log('Default admin created: admin/admin123');
  }
}
seedAdmin();

// Auth middleware
function auth(req, res, next) {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Login route
app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const admin = await Admin.findOne({ username });
  if (!admin) return res.status(401).json({ error: 'Invalid credentials' });
  const valid = await bcrypt.compare(password, admin.password);
  if (!valid) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

// CRUD API for employees (protected)
app.get('/api/employees', auth, async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
});

app.post('/api/employees', auth, async (req, res) => {
  const emp = await Employee.create(req.body);
  res.json(emp);
});

app.put('/api/employees/:id', auth, async (req, res) => {
  const emp = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(emp);
});

app.delete('/api/employees/:id', auth, async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
