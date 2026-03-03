// Lost and Found Tunisia - Backend Server

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'lost-and-found-tunisia-secret-key-2024';

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Database setup
const db = new sqlite3.Database('./lostandfound.db', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  const tables = [
    `CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      phone TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      itemName TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      location TEXT NOT NULL,
      contactInfo TEXT NOT NULL,
      dateLost TEXT NOT NULL,
      reward TEXT,
      image_url TEXT,
      status TEXT DEFAULT 'missing',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users (id)
    )`
  ];

  tables.forEach(sql => {
    db.run(sql, (err) => {
      if (err) {
        console.error('Error creating table:', err.message);
      }
    });
  });

  console.log('Database initialized successfully');
}

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// ==================== AUTH ROUTES ====================

// Register
app.post('/api/auth/register', (req, res) => {
  const { username, email, password, phone } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email and password are required' });
  }

  // Check if user exists
  db.get('SELECT id FROM users WHERE email = ? OR username = ?', [email, username], (err, existingUser) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password and create user
    const hashedPassword = bcrypt.hashSync(password, 10);
    
    db.run(`INSERT INTO users (username, email, password, phone) VALUES (?, ?, ?, ?)`,
      [username, email, hashedPassword, phone || ''],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Error creating user' });
        }

        // Generate token
        const token = jwt.sign(
          { id: this.lastID, username, email },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          token,
          user: {
            id: this.lastID,
            username,
            email
          },
          message: 'Account created successfully!'
        });
      });
  });
});

// Login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.get('SELECT * FROM users WHERE email = ?', [email], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        phone: user.phone
      },
      message: 'Login successful!'
    });
  });
});

// Get current user
app.get('/api/auth/me', authenticateToken, (req, res) => {
  db.get('SELECT id, username, email, phone, created_at FROM users WHERE id = ?', 
    [req.user.id], 
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(user);
    }
  );
});

// ==================== ITEMS ROUTES ====================

// Get all items (public - for browsing)
app.get('/api/items', (req, res) => {
  const { category, location, search, status } = req.query;
  
  let sql = 'SELECT items.*, users.username as owner FROM items LEFT JOIN users ON items.user_id = users.id WHERE 1=1';
  const params = [];

  if (category && category !== '') {
    sql += ' AND items.category = ?';
    params.push(category);
  }

  if (location && location !== '') {
    sql += ' AND items.location = ?';
    params.push(location);
  }

  if (status && status !== '') {
    sql += ' AND items.status = ?';
    params.push(status);
  }

  if (search) {
    sql += ' AND (items.itemName LIKE ? OR items.description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ' ORDER BY items.created_at DESC';

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

// Get user's items (private)
app.get('/api/items/my', authenticateToken, (req, res) => {
  db.all('SELECT * FROM items WHERE user_id = ? ORDER BY created_at DESC', 
    [req.user.id], 
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows);
    }
  );
});

// Get single item
app.get('/api/items/:id', (req, res) => {
  db.get('SELECT items.*, users.username as owner FROM items LEFT JOIN users ON items.user_id = users.id WHERE items.id = ?', 
    [req.params.id], 
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      if (!row) {
        return res.status(404).json({ error: 'Item not found' });
      }
      res.json(row);
    }
  );
});

// Create new item
app.post('/api/items', authenticateToken, (req, res) => {
  const { itemName, category, description, location, contactInfo, dateLost, reward, status } = req.body;

  if (!itemName || !category || !description || !location || !contactInfo || !dateLost) {
    return res.status(400).json({ error: 'All required fields must be provided' });
  }

  db.run(`INSERT INTO items (user_id, itemName, category, description, location, contactInfo, dateLost, reward, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [req.user.id, itemName, category, description, location, contactInfo, dateLost, reward || '', status || 'missing'],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error creating item' });
      }
      res.json({ id: this.lastID, message: 'Item posted successfully!' });
    }
  );
});

// Update item
app.put('/api/items/:id', authenticateToken, (req, res) => {
  const { itemName, category, description, location, contactInfo, dateLost, reward, status } = req.body;
  const { id } = req.params;

  // Check ownership
  db.get('SELECT user_id FROM items WHERE id = ?', [id], (err, item) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    if (item.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to update this item' });
    }

    db.run(`UPDATE items SET itemName = ?, category = ?, description = ?, location = ?, 
            contactInfo = ?, dateLost = ?, reward = ?, status = ? WHERE id = ?`,
      [itemName, category, description, location, contactInfo, dateLost, reward || '', status || 'missing', id],
      function(err) {
        if (err) {
          return res.status(500).json({ error: 'Error updating item' });
        }
        res.json({ message: 'Item updated successfully!' });
      }
    );
  });
});

// Delete item
app.delete('/api/items/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  // Check ownership
  db.get('SELECT user_id FROM items WHERE id = ?', [id], (err, item) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    if (item.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to delete this item' });
    }

    db.run('DELETE FROM items WHERE id = ?', [id], function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error deleting item' });
      }
      res.json({ message: 'Item deleted successfully!' });
    });
  });
});

// Mark item as found
app.patch('/api/items/:id/found', authenticateToken, (req, res) => {
  const { id } = req.params;

  // Check ownership
  db.get('SELECT user_id FROM items WHERE id = ?', [id], (err, item) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    if (item.user_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized' });
    }

    db.run('UPDATE items SET status = ? WHERE id = ?', ['found', id], function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error updating item' });
      }
      res.json({ message: 'Item marked as found!' });
    });
  });
});

// ==================== STATS ROUTES ====================

app.get('/api/stats', (req, res) => {
  db.get(`SELECT 
    (SELECT COUNT(*) FROM items) as total_items,
    (SELECT COUNT(DISTINCT location) FROM items) as total_locations,
    (SELECT COUNT(DISTINCT category) FROM items) as total_categories,
    (SELECT COUNT(*) FROM items WHERE status = 'found') as found_items`, 
    (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(row);
    }
  );
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Lost and Found Tunisia API running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
    process.exit(0);
  });
});

module.exports = app;
