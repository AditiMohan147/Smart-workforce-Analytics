const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('./auth');

// Get current user's profile
router.get('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const profiles = await db.queryApp('SELECT * FROM profiles WHERE user_id = ?', [userId]);
    
    if (profiles.length === 0) {
      return res.json({});
    }

    const profileDataStr = profiles[0].profile_data;
    const profileData = profileDataStr ? JSON.parse(profileDataStr) : {};
    res.json(profileData);
  } catch (error) {
    console.error('Fetch profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update current user's profile
router.put('/', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const profileData = req.body;
    
    // Check if profile exists
    const profiles = await db.queryApp('SELECT id FROM profiles WHERE user_id = ?', [userId]);
    
    if (profiles.length === 0) {
      // Insert
      await db.queryApp(`
        INSERT INTO profiles (user_id, profile_data, is_complete)
        VALUES (?, ?, 1)
      `, [userId, JSON.stringify(profileData)]);
    } else {
      // Update
      await db.queryApp(`
        UPDATE profiles 
        SET profile_data = ?, is_complete = 1, updated_at = GETDATE()
        WHERE user_id = ?
      `, [JSON.stringify(profileData), userId]);
    }

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
