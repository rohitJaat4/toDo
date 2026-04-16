const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./core/database');
const errorHandler = require('./guards/errors');

dotenv.config();

connectDatabase();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files statically
app.use('/storage', express.static(path.join(__dirname, 'storage')));

// Routes
app.use('/api/auth', require('./api/auth'));
app.use('/api/tasks', require('./api/tasks'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API is running' });
});

// Error handling middleware (must be last)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
