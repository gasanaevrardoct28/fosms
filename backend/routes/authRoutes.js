const express = require('express');
const router = express.Router();

const {
    customerLogin,
    adminLogin,
    customerRegister,
    logout
} = require('../controllers/authController');


/* =========================
   CUSTOMER ROUTES
========================= */
router.post('/customer/register', customerRegister);
router.post('/customer/login', customerLogin);


/* =========================
   ADMIN ROUTES
========================= */
router.post('/admin/login', adminLogin);


/* =========================
   LOGOUT
========================= */
router.get('/logout', logout);

module.exports = router;