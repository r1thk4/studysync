const express = require('express');
const app = express();

// A simple response to prove it's alive
app.get('/', (req, res) => {
  res.send('SERVER IS WORKING!');
});

// Hardcoded port 5002 to avoid conflicts
app.listen(5002, '0.0.0.0', () => {
  console.log('Test Server running on port 5002');
});