const express = require('express');

const router = express.Router();

const {
    dashboardStats
} = require('../controllers/dashboardController');

router.get('/stats', dashboardStats);

module.exports = router;