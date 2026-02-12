const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'krinix_secret_key_2024';

app.use(cors());
app.use(express.json());

// In-memory database (replace with MongoDB in production)
const users = [];
const batteries = [
  { id: 1, name: 'Li-Ion 12V 100Ah', manufacturer: 'AGS', stock: 450, price: 85000, category: '12V' },
  { id: 2, name: 'Li-Ion 24V 200Ah', manufacturer: 'Phoenix', stock: 320, price: 240000, category: '24V' },
  { id: 3, name: 'Li-Ion 48V 150Ah', manufacturer: 'Atlas', stock: 280, price: 480000, category: '48V' },
  { id: 4, name: 'Li-Ion 12V 50Ah', manufacturer: 'AGS', stock: 600, price: 50000, category: '12V' }
];

const orders = [
  { id: 1, orderId: 'ORD-001', shopkeeper: 'Khan Electronics', batteryId: 1, batteryName: 'Li-Ion 12V 100Ah', quantity: 50, status: 'Pending', amount: 4250000, date: '2024-02-01' },
  { id: 2, orderId: 'ORD-002', shopkeeper: 'Power Solutions Lahore', batteryId: 2, batteryName: 'Li-Ion 24V 200Ah', quantity: 30, status: 'Shipped', amount: 7200000, date: '2024-02-02' },
  { id: 3, orderId: 'ORD-003', shopkeeper: 'Battery World Karachi', batteryId: 3, batteryName: 'Li-Ion 48V 150Ah', quantity: 20, status: 'Delivered', amount: 9600000, date: '2024-02-03' },
  { id: 4, orderId: 'ORD-004', shopkeeper: 'Energy Hub Islamabad', batteryId: 4, batteryName: 'Li-Ion 12V 50Ah', quantity: 100, status: 'Pending', amount: 5000000, date: '2024-02-03' }
];

const shopkeepers = [
  { id: 1, name: 'Khan Electronics', email: 'khan@example.com', phone: '+92 300 1234567', city: 'Karachi', totalOrders: 15 },
  { id: 2, name: 'Power Solutions Lahore', email: 'power@example.com', phone: '+92 321 2345678', city: 'Lahore', totalOrders: 22 },
  { id: 3, name: 'Battery World Karachi', email: 'battery@example.com', phone: '+92 333 3456789', city: 'Karachi', totalOrders: 18 },
  { id: 4, name: 'Energy Hub Islamabad', email: 'energy@example.com', phone: '+92 345 4567890', city: 'Islamabad', totalOrders: 12 }
];

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  console.log('🔐 Auth check - Header:', authHeader ? 'Present' : 'Missing');
  console.log('🔑 Token:', token ? token.substring(0, 20) + '...' : 'None');

  if (!token) {
    console.log('❌ No token provided');
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      console.log('❌ Token verification failed:', err.message);
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    console.log('✅ Token valid for user:', user.email);
    req.user = user;
    next();
  });
};

// Register endpoint
app.post('/api/auth/register', async (req, res) => {
  try {
    const { fullName, email, phone, role, password, companyName, address } = req.body;

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = {
      id: users.length + 1,
      fullName,
      email,
      phone,
      role,
      companyName: companyName || null,
      address: address || null,
      password: hashedPassword,
      createdAt: new Date()
    };

    users.push(user);

    res.status(201).json({ 
      message: 'User registered successfully',
      user: { id: user.id, email: user.email, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Login endpoint
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('✅ User logged in:', user.email);
    console.log('🔑 Token generated:', token.substring(0, 20) + '...');

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        companyName: user.companyName
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user profile (protected route)
app.get('/api/auth/profile', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    companyName: user.companyName,
    address: user.address
  });
});

// ============ BATTERY ENDPOINTS ============

// Get all batteries
app.get('/api/batteries', authenticateToken, (req, res) => {
  res.json(batteries);
});

// Add new battery
app.post('/api/batteries', authenticateToken, (req, res) => {
  console.log('📦 Adding battery for user:', req.user.email);
  console.log('📦 Battery data:', req.body);
  
  const { name, manufacturer, stock, price, category } = req.body;
  
  const newBattery = {
    id: batteries.length + 1,
    name,
    manufacturer,
    stock: parseInt(stock),
    price: parseInt(price),
    category
  };
  
  batteries.push(newBattery);
  console.log('✅ Battery added successfully:', newBattery);
  res.status(201).json({ message: 'Battery added successfully', battery: newBattery });
});

// Update battery
app.put('/api/batteries/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, manufacturer, stock, price, category } = req.body;
  
  const batteryIndex = batteries.findIndex(b => b.id === parseInt(id));
  if (batteryIndex === -1) {
    return res.status(404).json({ message: 'Battery not found' });
  }
  
  batteries[batteryIndex] = {
    ...batteries[batteryIndex],
    name,
    manufacturer,
    stock: parseInt(stock),
    price: parseInt(price),
    category
  };
  
  res.json({ message: 'Battery updated successfully', battery: batteries[batteryIndex] });
});

// Delete battery
app.delete('/api/batteries/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const batteryIndex = batteries.findIndex(b => b.id === parseInt(id));
  
  if (batteryIndex === -1) {
    return res.status(404).json({ message: 'Battery not found' });
  }
  
  batteries.splice(batteryIndex, 1);
  res.json({ message: 'Battery deleted successfully' });
});

// ============ ORDER ENDPOINTS ============

// Get all orders
app.get('/api/orders', authenticateToken, (req, res) => {
  res.json(orders);
});

// Create new order
app.post('/api/orders', authenticateToken, (req, res) => {
  const { shopkeeper, batteryId, batteryName, quantity, amount } = req.body;
  
  const newOrder = {
    id: orders.length + 1,
    orderId: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
    shopkeeper,
    batteryId: parseInt(batteryId),
    batteryName,
    quantity: parseInt(quantity),
    status: 'Pending',
    amount: parseInt(amount),
    date: new Date().toISOString().split('T')[0]
  };
  
  orders.push(newOrder);
  res.status(201).json({ message: 'Order created successfully', order: newOrder });
});

// Update order status
app.put('/api/orders/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const orderIndex = orders.findIndex(o => o.id === parseInt(id));
  if (orderIndex === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }
  
  orders[orderIndex].status = status;
  res.json({ message: 'Order updated successfully', order: orders[orderIndex] });
});

// Delete order
app.delete('/api/orders/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const orderIndex = orders.findIndex(o => o.id === parseInt(id));
  
  if (orderIndex === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }
  
  orders.splice(orderIndex, 1);
  res.json({ message: 'Order deleted successfully' });
});

// ============ SHOPKEEPER ENDPOINTS ============

// Get all shopkeepers
app.get('/api/shopkeepers', authenticateToken, (req, res) => {
  res.json(shopkeepers);
});

// Add new shopkeeper
app.post('/api/shopkeepers', authenticateToken, (req, res) => {
  const { name, email, phone, city } = req.body;
  
  const newShopkeeper = {
    id: shopkeepers.length + 1,
    name,
    email,
    phone,
    city,
    totalOrders: 0
  };
  
  shopkeepers.push(newShopkeeper);
  res.status(201).json({ message: 'Shopkeeper added successfully', shopkeeper: newShopkeeper });
});

// Update shopkeeper
app.put('/api/shopkeepers/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { name, email, phone, city } = req.body;
  
  const shopkeeperIndex = shopkeepers.findIndex(s => s.id === parseInt(id));
  if (shopkeeperIndex === -1) {
    return res.status(404).json({ message: 'Shopkeeper not found' });
  }
  
  shopkeepers[shopkeeperIndex] = {
    ...shopkeepers[shopkeeperIndex],
    name,
    email,
    phone,
    city
  };
  
  res.json({ message: 'Shopkeeper updated successfully', shopkeeper: shopkeepers[shopkeeperIndex] });
});

// Delete shopkeeper
app.delete('/api/shopkeepers/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const shopkeeperIndex = shopkeepers.findIndex(s => s.id === parseInt(id));
  
  if (shopkeeperIndex === -1) {
    return res.status(404).json({ message: 'Shopkeeper not found' });
  }
  
  shopkeepers.splice(shopkeeperIndex, 1);
  res.json({ message: 'Shopkeeper deleted successfully' });
});

// ============ DASHBOARD STATS ============

// Get dashboard statistics
app.get('/api/dashboard/stats', authenticateToken, (req, res) => {
  const totalBatteries = batteries.reduce((sum, b) => sum + b.stock, 0);
  const activeOrders = orders.filter(o => o.status === 'Pending' || o.status === 'Shipped').length;
  const totalShopkeepers = shopkeepers.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);
  
  res.json({
    totalBatteries,
    activeOrders,
    totalShopkeepers,
    totalRevenue
  });
});

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   🔋 KRINIX BACKEND SERVER RUNNING    ║
╠════════════════════════════════════════╣
║  Port: ${PORT}                            ║
║  URL: http://localhost:${PORT}            ║
║  Status: ✅ Ready                       ║
╠════════════════════════════════════════╣
║  Sample Data Loaded:                   ║
║  - Batteries: ${batteries.length}                        ║
║  - Orders: ${orders.length}                           ║
║  - Shopkeepers: ${shopkeepers.length}                     ║
║  - Users: ${users.length}                            ║
╚════════════════════════════════════════╝
  `);
});
