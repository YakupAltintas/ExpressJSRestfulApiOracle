const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const stockRoutes = require('./routes/stock');

app.use(cors());
app.use(express.json());

app.use('/', stockRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API is running on http://localhost:${PORT}/patient`));