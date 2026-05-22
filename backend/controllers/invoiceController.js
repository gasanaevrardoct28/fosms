const db = require('../config/db');



// GENERATE INVOICE
exports.generateInvoice = (req, res) => {

    const order_id = req.params.order_id;

    const sql = `
    SELECT

        orders.order_id,
        orders.order_number,
        orders.order_date,
        orders.quantity,
        orders.total_amount,

        customers.customer_name,
        customers.email,
        customers.phone_number,

        products.product_name,
        products.product_code,
        products.unit_price,

        payments.amount_paid,
        payments.payment_date,
        payments.payment_method

    FROM orders

    INNER JOIN customers
    ON orders.customer_id = customers.customer_id

    INNER JOIN products
    ON orders.product_id = products.product_id

    INNER JOIN payments
    ON orders.order_id = payments.order_id

    WHERE orders.order_id = ?
    `;

    db.query(sql, [order_id], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        if(result.length === 0){
            return res.status(404).json({
                message: 'Invoice not found'
            });
        }

        res.status(200).json(result[0]);

    });

};