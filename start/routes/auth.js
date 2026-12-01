const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_key_change_in_production';

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedName = typeof name === 'string' ? name.trim() : '';
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
    
    if (!normalizedName || !normalizedEmail || !password) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }

    // Check if user already exists
    const checkUser = await db.queryApp('SELECT * FROM users WHERE email = ?', [normalizedEmail]);
      
    if (checkUser.length > 0) {
      return res.status(400).json({ error: 'Email is already registered' });
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Insert user and get ID
    const userRole = role || 'user';
    const insertResult = await db.queryApp(`
      INSERT INTO users (name, email, password_hash, role)
      OUTPUT inserted.id
      VALUES (?, ?, ?, ?)
    `, [normalizedName, normalizedEmail, passwordHash, userRole]);

    const userId = insertResult[0].id;

    // Create empty profile
    await db.queryApp(`
      INSERT INTO profiles (user_id, profile_data, is_complete)
      VALUES (?, ?, 0)
    `, [userId, JSON.stringify({})]);

    // Generate token
    const token = jwt.sign({ id: userId, email: normalizedEmail, role: userRole, name: normalizedName }, JWT_SECRET, { expiresIn: '24h' });

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: { id: userId, email: normalizedEmail, role: userRole, name: normalizedName },
      isProfileComplete: false
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Find user
    const users = await db.queryApp('SELECT * FROM users WHERE email = ?', [normalizedEmail]);
      
    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // Check password
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const profiles = await db.queryApp('SELECT is_complete FROM profiles WHERE user_id = ?', [user.id]);
    const isProfileComplete = Boolean(profiles[0]?.is_complete);

    // Generate token
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.json({ 
      message: 'Logged in successfully', 
      token, 
      user: { id: user.id, email: user.email, role: user.role, name: user.name },
      isProfileComplete
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

module.exports = router;
module.exports.authenticateToken = authenticateToken;
