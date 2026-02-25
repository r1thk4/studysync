const express = require('express');
const dotenv = require('dotenv').config();
const cors = require('cors');
const connectDB = require('./config/db.js');

const port = 5002;

connectDB();
const app = express();
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cors());

app.get('/', (req, res) => {
  res.send('API is running on Port 5002!');
});

app.use('/api/user', require('./routes/authRoutes'));

app.listen(port, '0.0.0.0', () => {
  console.log(`Server started on port ${port}`);
});