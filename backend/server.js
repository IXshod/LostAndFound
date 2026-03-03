const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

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
const db = new sqlite3.Database('./pos.db', (err) => {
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
      password TEXT NOT NULL,
      role TEXT DEFAULT 'cashier',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category TEXT,
      stock_quantity INTEGER DEFAULT 0,
      barcode TEXT UNIQUE,
      image_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      total_amount REAL NOT NULL,
      tax_amount REAL DEFAULT 0,
      payment_method TEXT DEFAULT 'cash',
      cashier_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (cashier_id) REFERENCES users (id)
    )`,
    `CREATE TABLE IF NOT EXISTS sale_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sale_id INTEGER,
      product_id INTEGER,
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL,
      total_price REAL NOT NULL,
      FOREIGN KEY (sale_id) REFERENCES sales (id),
      FOREIGN KEY (product_id) REFERENCES products (id)
    )`,
    `CREATE TABLE IF NOT EXISTS inventory_transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      product_id INTEGER,
      transaction_type TEXT NOT NULL, -- 'in', 'out', 'adjustment'
      quantity INTEGER NOT NULL,
      reason TEXT,
      user_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (product_id) REFERENCES products (id),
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

  // Create default admin user
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.run(`INSERT OR IGNORE INTO users (username, password, role) VALUES (?, ?, ?)`,
    ['admin', hashedPassword, 'admin']);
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

// Routes

// Auth routes
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role
      }
    });
  });
});

// Product routes
app.get('/api/products', authenticateToken, (req, res) => {
  const { category, search } = req.query;
  let sql = 'SELECT * FROM products WHERE 1=1';
  const params = [];

  if (category && category !== 'All') {
    sql += ' AND category = ?';
    params.push(category);
  }

  if (search) {
    sql += ' AND (name LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ' ORDER BY name';

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(rows);
  });
});

app.post('/api/products', authenticateToken, (req, res) => {
  const { name, description, price, category, stock_quantity, barcode } = req.body;

  db.run(`INSERT INTO products (name, description, price, category, stock_quantity, barcode)
          VALUES (?, ?, ?, ?, ?, ?)`,
    [name, description, price, category, stock_quantity || 0, barcode],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json({ id: this.lastID, message: 'Product created successfully' });
    });
});

app.put('/api/products/:id', authenticateToken, (req, res) => {
  const { name, description, price, category, stock_quantity, barcode } = req.body;
  const { id } = req.params;

  db.run(`UPDATE products SET name = ?, description = ?, price = ?, category = ?,
          stock_quantity = ?, barcode = ? WHERE id = ?`,
    [name, description, price, category, stock_quantity, barcode, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json({ message: 'Product updated successfully' });
    });
});

// Sales routes
app.post('/api/sales', authenticateToken, (req, res) => {
  const { items, payment_method, total_amount, tax_amount } = req.body;

  db.serialize(() => {
    db.run('BEGIN TRANSACTION');

    // Insert sale
    db.run(`INSERT INTO sales (total_amount, tax_amount, payment_method, cashier_id)
            VALUES (?, ?, ?, ?)`,
      [total_amount, tax_amount || 0, payment_method || 'cash', req.user.id],
      function(err) {
        if (err) {
          db.run('ROLLBACK');
          return res.status(500).json({ error: 'Database error' });
        }

        const saleId = this.lastID;

        // Insert sale items
        const stmt = db.prepare(`INSERT INTO sale_items (sale_id, product_id, quantity, unit_price, total_price)
                                VALUES (?, ?, ?, ?, ?)`);

        items.forEach(item => {
          stmt.run([saleId, item.product_id, item.quantity, item.unit_price, item.total_price]);

          // Update product stock
          db.run(`UPDATE products SET stock_quantity = stock_quantity - ? WHERE id = ?`,
            [item.quantity, item.product_id]);
        });

        stmt.finalize();

        db.run('COMMIT', (err) => {
          if (err) {
            db.run('ROLLBACK');
            return res.status(500).json({ error: 'Transaction failed' });
          }
          res.json({ id: saleId, message: 'Sale completed successfully' });
        });
      });
  });
});

app.get('/api/sales', authenticateToken, (req, res) => {
  const { limit = 50, offset = 0 } = req.query;

  db.all(`SELECT s.*, u.username as cashier_name,
          GROUP_CONCAT(si.product_id || ':' || si.quantity || ':' || si.unit_price) as items
          FROM sales s
          LEFT JOIN users u ON s.cashier_id = u.id
          LEFT JOIN sale_items si ON s.id = si.sale_id
          GROUP BY s.id
          ORDER BY s.created_at DESC
          LIMIT ? OFFSET ?`,
    [parseInt(limit), parseInt(offset)], (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(rows);
    });
});

// Dashboard stats
app.get('/api/dashboard/stats', authenticateToken, (req, res) => {
  const today = new Date().toISOString().split('T')[0];

  db.get(`SELECT
    (SELECT COUNT(*) FROM sales WHERE DATE(created_at) = ?) as today_sales_count,
    (SELECT SUM(total_amount) FROM sales WHERE DATE(created_at) = ?) as today_revenue,
    (SELECT COUNT(*) FROM products WHERE stock_quantity < 10) as low_stock_count,
    (SELECT SUM(total_amount) FROM sales WHERE strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')) as monthly_revenue`,
    [today, today], (err, row) => {
      if (err) {
        return res.status(500).json({ error: 'Database error' });
      }
      res.json(row);
    });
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
  console.log(`POS Backend server running on port ${PORT}`);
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
