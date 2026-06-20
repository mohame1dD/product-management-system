import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import session from 'express-session';
import bodyParser from 'body-parser';

const app = express();
const port = 5000;

// Middleware
/*
  app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
  }));
*/ 

app.use(cors({
  origin: (origin, callback) => {
    // allow requests from any localhost port or no origin (like Postman)
    if (!origin || origin.startsWith('http://localhost')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));




app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 86400000 } // 1 day
}));

// Setup __dirname for ES modules
const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

// Serve product images statically
app.use('/images', express.static('C:/Products'));

// ========= DATABASE CONNECTIONS =========

// Products DB
const productsDb = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'products',
});
productsDb.connect(err => {
  if (err) {
    console.error('MySQL connection error (products):', err);
    process.exit(1);
  }
  console.log('Connected to MySQL database (products)');
});

// Accounts DB
const authDb = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'accounts',
});
authDb.connect(err => {
  if (err) {
    console.error('MySQL connection error (accounts):', err);
  } else {
    console.log('Connected to MySQL database (accounts)');
  }
});

// ========= ALLOWED PRODUCT TABLES (initial only) =========
const allowedCategories = [
  'electronics',
  'books_products',
  'clothes_products',
  'cleaning_tools_products',
  'electronics_accessories',
  'kitchenware_products'
];

// ========= PRODUCT ROUTES =========

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
  const category = req.params.category;

  if (!category.match(/^[a-zA-Z0-9_]+$/)) {
    return res.status(400).json({ error: 'Invalid category name' });
  }

  productsDb.query(`SELECT id, name, image FROM \`${category}\``, (err, results) => {
    if (err) {
      console.error('Error fetching category products:', err);
      return res.status(500).json({ error: 'Database query error' });
    }
    res.json(results);
  });
});

// Get product by category and ID
app.get('/api/products/:category/:id', (req, res) => {
  const { category, id } = req.params;

  if (!category.match(/^[a-zA-Z0-9_]+$/)) {
    return res.status(400).json({ error: 'Invalid category name' });
  }

  productsDb.query(`SELECT * FROM \`${category}\` WHERE id = ?`, [id], (err, results) => {
    if (err) {
      console.error('Error fetching product:', err);
      return res.status(500).json({ error: 'Database query error' });
    }
    if (results.length === 0) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(results[0]);
  });
});

// ========= AUTH ROUTES =========

// Signup
app.post('/api/signup', (req, res) => {
  const { username, password } = req.body;

  const passwordPattern = /^(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{8,}$/;
  if (!passwordPattern.test(password)) {
    return res.status(400).json({
      message: 'Password must be at least 8 characters and include at least one letter and one special character.'
    });
  }

  authDb.query('SELECT * FROM checkusr WHERE usernames = ?', [username], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    authDb.query('INSERT INTO checkusr (usernames, password) VALUES (?, ?)', [username, password], (err) => {
      if (err) return res.status(500).send(err);
      res.json({ message: 'Signup successful' });
    });
  });
});

// Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;

  authDb.query('SELECT * FROM checkusr WHERE usernames = ? AND password = ?', [username, password], (err, result) => {
    if (err) return res.status(500).send(err);
    if (result.length > 0) {
      req.session.user = result[0];
      res.json({ message: 'Login successful', user: result[0] });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  });
});

// Check if user is logged in
app.get('/api/check-auth', (req, res) => {
  if (req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.json({ loggedIn: false });
  }
});

// Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ message: 'Logged out' });
});

// Add Category (create new table)
app.post('/api/add-category', (req, res) => {
  const { categoryName } = req.body;

  if (!categoryName || /[^a-zA-Z0-9_]/.test(categoryName)) {
    return res.status(400).json({ message: 'Invalid category name' });
  }

  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS \`${categoryName}\` (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      description TEXT,
      price DECIMAL(10, 2),
      quantity INT,
      image VARCHAR(255)
    )
  `;

  productsDb.query(createTableSQL, (err) => {
    if (err) {
      console.error('Error creating category table:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (!allowedCategories.includes(categoryName)) {
      allowedCategories.push(categoryName);
    }

    res.json({ message: 'Category table created successfully' });
  });
});

//Add Product to Category
app.post('/api/add-product/:category', (req, res) => {
  const { category } = req.params;
  const { name, description, price, quantity, image } = req.body;

  if (!category.match(/^[a-zA-Z0-9_]+$/)) {
    return res.status(400).json({ message: 'Invalid category name format' });
  }

  const sql = `INSERT INTO \`${category}\` (name, description, price, quantity, image) VALUES (?, ?, ?, ?, ?)`;
  productsDb.query(sql, [name, description, price, quantity, image], (err) => {
    if (err) {
      console.error('Error inserting product:', err);
      return res.status(500).json({ message: 'Failed to add product.' });
    }
    res.json({ message: 'Product added successfully' });
  });
});


// Get list of all category tables
app.get('/api/categories', (req, res) => {
  productsDb.query('SHOW TABLES', (err, results) => {
    if (err) {
      console.error('Error fetching categories:', err);
      return res.status(500).json({ error: 'Database error' });
    }

    // Extract table names from the query result
    const tables = results.map(row => Object.values(row)[0]);
    res.json(tables);
  });
});



// ========= START SERVER =========
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});







