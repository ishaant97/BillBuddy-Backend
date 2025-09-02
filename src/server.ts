import express from 'express';
import type { Express } from 'express';
import connectDB from './config/db.js';

const app: Express = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send('Hello, wold!');
});

//Database Connection
connectDB();

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});