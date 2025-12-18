const cors = require('cors');
const express = require('express');
const app = express();

// Add CORS middleware BEFORE all other middleware and routes
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
// ... rest of your code
