const express = require('express');

const router = express.Router();

const {
    generateInvoice
} = require('../controllers/invoiceController');


router.get('/:order_id', generateInvoice);

module.exports = router;