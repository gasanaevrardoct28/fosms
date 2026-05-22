const db = require('../config/db');

/* =========================
   CREATE PAYMENT
========================= */
exports.createPayment = (req, res) => {

    const {
        order_id,
        customer_id,
        amount_paid,
        payment_method
    } = req.body;

    const payment_date = new Date();

    const orderSql = `
        SELECT * FROM orders
        WHERE order_id = ?
    `;

    db.query(orderSql, [order_id], (err, orderResult) => {

        if (err) return res.status(500).json(err);

        if (orderResult.length === 0) {
            return res.status(404).json({
                message: 'Order not found'
            });
        }

        const order = orderResult[0];

        if (amount_paid < order.total_amount) {
            return res.status(400).json({
                message: 'Insufficient payment amount'
            });
        }

        const paymentSql = `
            INSERT INTO payments
            (
                order_id,
                customer_id,
                amount_paid,
                payment_date,
                payment_method
            )
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(paymentSql, [
            order_id,
            customer_id,
            amount_paid,
            payment_date,
            payment_method
        ], (err) => {

            if (err) return res.status(500).json(err);

           // UPDATE ORDER STATUS
const updateOrderSql = `
    UPDATE orders
    SET status = 'Paid'
    WHERE order_id = ?
`;

db.query(updateOrderSql, [order_id], (err) => {

    if (err) return res.status(500).json(err);

    res.status(201).json({
        message: 'Payment recorded successfully'
    });

});

        });

    });
};


/* =========================
   GET ALL PAYMENTS
========================= */
exports.getPayments = (req, res) => {

    const sql = `
        SELECT
            payments.*,
            customers.customer_name,
            orders.order_number
        FROM payments
        INNER JOIN customers
            ON payments.customer_id = customers.customer_id
        INNER JOIN orders
            ON payments.order_id = orders.order_id
        ORDER BY payments.payment_id DESC
    `;

    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(200).json(result);
    });
};


/* =========================
   GET SINGLE PAYMENT
========================= */
exports.getSinglePayment = (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT * FROM payments
        WHERE payment_id = ?
    `;

    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(200).json(result[0]);
    });
};


/* =========================
   UPDATE PAYMENT
========================= */
exports.updatePayment = (req, res) => {

    const id = req.params.id;
    const { amount_paid, payment_method } = req.body;

    const sql = `
        UPDATE payments
        SET amount_paid = ?, payment_method = ?
        WHERE payment_id = ?
    `;

    db.query(sql, [amount_paid, payment_method, id], (err) => {
        if (err) return res.status(500).json(err);

        res.status(200).json({
            message: 'Payment updated successfully'
        });
    });
};


/* =========================
   DELETE PAYMENT
========================= */
exports.deletePayment = (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM payments
        WHERE payment_id = ?
    `;

    db.query(sql, [id], (err) => {
        if (err) return res.status(500).json(err);

        res.status(200).json({
            message: 'Payment deleted successfully'
        });
    });
};


/* =========================
   GET CUSTOMER PAYMENTS (FIXED ONCE ONLY)
========================= */
exports.getCustomerPayments = (req, res) => {

    const customerId = req.params.customerId;

    const sql = `
        SELECT
            payments.*,
            orders.order_number
        FROM payments
        INNER JOIN orders
            ON payments.order_id = orders.order_id
        WHERE payments.customer_id = ?
        ORDER BY payments.payment_id DESC
    `;

    db.query(sql, [customerId], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(200).json(result);
    });
};