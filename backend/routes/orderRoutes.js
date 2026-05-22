const express = require('express');

const router = express.Router();
const {
    createOrder,
    getOrders,
    getSingleOrder,
    updateOrder,
    deleteOrder,
    getCustomerOrders,
   
} = require('../controllers/orderController');
router.get(
    '/customer/:customerId',
    getCustomerOrders
);
router.post('/create', createOrder);

router.get('/', getOrders);

router.get('/:id', getSingleOrder);

router.put('/update/:id', updateOrder);

router.delete('/delete/:id', deleteOrder);

module.exports = router;
