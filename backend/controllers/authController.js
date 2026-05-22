const db = require('../config/db');
const bcrypt = require('bcryptjs');

/* =========================
   CUSTOMER REGISTER
========================= */
exports.customerRegister = async (req, res) => {
    const {
        customer_name,
        email,
        password,
        phone_number
    } = req.body;

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO customers
            (customer_name, email, password, phone_number)
            VALUES (?, ?, ?, ?)
        `;

        db.query(
            sql,
            [customer_name, email, hashedPassword, phone_number],
            (err, result) => {
                if (err) return res.status(500).json(err);

                res.status(201).json({
                    message: 'Customer registered successfully'
                });
            }
        );

    } catch (error) {
        res.status(500).json(error);
    }
};


/* =========================
   CUSTOMER LOGIN
========================= */
exports.customerLogin = (req, res) => {
    const { email, password } = req.body;

    const sql = `
        SELECT * FROM customers
        WHERE email = ?
    `;

    db.query(sql, [email], async (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(404).json({
                message: 'Customer not found'
            });
        }

        const customer = result[0];

        const isMatch = await bcrypt.compare(password, customer.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid password'
            });
        }

        res.status(200).json({
            message: 'Customer login successful',
            token: customer.customer_id || customer.id,
            role: 'customer',
            user: customer
        });
    });
};


/* =========================
   ADMIN LOGIN
========================= */
exports.adminLogin = (req, res) => {
    const { username, password } = req.body;

    const sql = `
        SELECT * FROM users
        WHERE username = ?
    `;

    db.query(sql, [username], async (err, result) => {
        if (err) return res.status(500).json(err);

        if (result.length === 0) {
            return res.status(404).json({
                message: 'Admin not found'
            });
        }

        const admin = result[0];

        const isMatch = await bcrypt.compare(password, admin.password);

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid password'
            });
        }

        res.status(200).json({
            message: 'Admin login successful',
            token: admin.id,
            role: 'admin',
            user: admin
        });
    });
};


/* =========================
   LOGOUT
========================= */
exports.logout = (req, res) => {
    res.status(200).json({
        message: 'Logged out successfully'
    });
};