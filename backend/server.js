// Import the Express library
const express = require('express');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

// Create our Express application
const app = express();

// Set the port number
const port = process.env.PORT || 3000;

// Import menu data
const menuData = require('./menuData.js');

// Path to orders file
const ordersFilePath = path.join(__dirname, 'orders.json');
// Path to users file
const usersFilePath = path.join(__dirname, 'users.json');

// Middleware to parse JSON data from requests
app.use(express.json());

// Enable CORS for frontend-backend communication
const cors = require('cors');
app.use(cors());

// Helper to safely read existing orders
function readOrders() {
  try {
    const raw = fs.readFileSync(ordersFilePath, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error('Error reading orders.json:', err.message);
    return [];
  }
}

// Helper to write orders back to file
function writeOrders(orders) {
  try {
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing orders.json:', err.message);
    throw err;
  }
}

// Helper to safely read existing users
function readUsers() {
  try {
    const raw = fs.readFileSync(usersFilePath, 'utf8');
    const data = JSON.parse(raw);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error('Error reading users.json:', err.message);
    return [];
  }
}

// Helper to write users back to file
function writeUsers(users) {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing users.json:', err.message);
    throw err;
  }
}

// Simple auth middleware - checks for token in Authorization header
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required. Please sign in to continue.' });
  }

  const token = authHeader.substring(7);
  const users = readUsers();
  const user = users.find((u) => u.token === token);

  if (!user) {
    return res.status(401).json({ error: 'Invalid or expired token. Please sign in again.' });
  }

  req.user = user;
  next();
}

// Create our test API endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Hello from the Beans & Brews backend server!' });
});

// Menu API endpoint
app.get('/api/menu', (req, res) => {
  res.json(menuData);
});

app.get('/api/locations', (req, res) => {
  res.json(menuData.locations);
});

// Auth endpoints
// Sign up
app.post('/api/auth/signup', async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const users = readUsers();

  // Check if user already exists
  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ error: 'An account with this email already exists.' });
  }

  try {
    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Generate simple token (in production, use JWT)
    const token = `token_${Date.now()}_${Math.random().toString(36).substring(7)}`;

    const newUser = {
      id: Date.now().toString(),
      name,
      email: email.toLowerCase(),
      passwordHash,
      token,
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    writeUsers(users);

    res.status(201).json({
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Failed to create account. Please try again.' });
  }
});

// Sign in
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const users = readUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  try {
    const isValid = await bcrypt.compare(password, user.passwordHash);

    if (!isValid) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    // Generate new token
    const token = `token_${Date.now()}_${Math.random().toString(36).substring(7)}`;
    user.token = token;
    writeUsers(users);

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Failed to sign in. Please try again.' });
  }
});

// Orders API endpoint - now requires authentication
app.post('/api/orders', requireAuth, (req, res) => {
  const { items, total, customer } = req.body || {};

  // Basic validation
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Order must include at least one item.' });
  }

  if (!customer || !customer.name || !customer.email) {
    return res.status(400).json({ error: 'Missing required customer details.' });
  }

  const safeTotal = typeof total === 'number' && !Number.isNaN(total) ? total : 0;

  const orders = readOrders();
  const newOrder = {
    id: Date.now().toString(),
    items,
    total: safeTotal,
    customer,
    createdAt: new Date().toISOString(),
    status: 'pending'
  };

  try {
    orders.push(newOrder);
    writeOrders(orders);
    res.status(201).json({ id: newOrder.id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save order.' });
  }
});

// Get all orders (admin)
app.get('/api/orders', (req, res) => {
  const orders = readOrders();

  // Show only non-completed orders by default
  const activeOnly = orders.filter((order) => order.status !== 'completed');

  // Newest first
  const sorted = [...activeOnly].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  res.json(sorted);
});

// Mark order as completed
app.patch('/api/orders/:id/complete', (req, res) => {
  const { id } = req.params;
  const orders = readOrders();
  const index = orders.findIndex((order) => order.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  orders[index].status = 'completed';

  try {
    writeOrders(orders);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order.' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is brewing on port ${port}`);
});