const express = require('express');
const cors = require('cors');
const apiRoutes = require('./routes');

const app = express();


app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());


app.get('/api/healthz', (_req, res) => res.json({ ok: true }));


app.use('/api', apiRoutes);


app.use((req, res) => res.status(404).json({ message: 'Not Found' }));

module.exports = app;