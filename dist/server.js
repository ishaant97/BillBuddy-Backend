import express from 'express';
const app = express();
const PORT = 5000;
// Middleware
app.use(express.json());
// Routes
app.get('/', (req, res) => {
    res.send('Hello, wold!');
});
// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=server.js.map