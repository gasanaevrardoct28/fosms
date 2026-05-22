const express = require('express');

const router = express.Router();

const {
    dailySalesReport
} = require('../controllers/reportController');


router.get('/daily-sales', dailySalesReport);

module.exports = router;