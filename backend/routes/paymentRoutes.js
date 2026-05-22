const express = require('express');
const router = express.Router();

const {
    createPayment,
    getPayments,
    getSinglePayment,
    updatePayment,
    deletePayment,
    getCustomerPayments
} = require('../controllers/paymentController');

router.post('/create', createPayment);
router.get('/', getPayments);
router.get('/:id', getSinglePayment);
router.put('/update/:id', updatePayment);
router.delete('/delete/:id', deletePayment);
router.get('/customer/:customerId', getCustomerPayments);

module.exports = router;