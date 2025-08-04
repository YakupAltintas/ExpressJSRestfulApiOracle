const express = require('express');
const router = express.Router();
const { getStockData } = require('../controller/stockController.js');

router.get('/patient', getStockData);

module.exports = router;