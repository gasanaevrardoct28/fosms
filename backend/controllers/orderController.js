const db = require('../config/db');

/* =========================
   CREATE ORDER (FIXED)
========================= */
exports.createOrder = (req, res) => {

    const {
        customer_id,
        product_id,
        quantity
    } = req.body;

    if (!customer_id || !product_id || !quantity) {
        return res.status(400).json({
            message: 'Missing required fields'
        });
    }

    // AUTO GENERATE
    const order_number = 'ORD-' + Date.now();
    const order_date = new Date();

    const productSql = `
        SELECT * FROM products
        WHERE product_id = ?
    `;

    db.query(productSql, [product_id], (err, productResult) => {

        if (err) return res.status(500).json(err);

        if (productResult.length === 0) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        const product = productResult[0];

        // STOCK CHECK
        if (Number(quantity) > product.stock_quantity) {
            return res.status(400).json({
                message: 'Insufficient stock'
            });
        }

        const total_amount = Number(quantity) * product.unit_price;

        const orderSql = `
            INSERT INTO orders
          (
    customer_id,
    product_id,
    order_number,
    order_date,
    quantity,
    total_amount,
    status
)
           VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(orderSql, [
    customer_id,
    product_id,
    order_number,
    order_date,
    quantity,
    total_amount,
    'Pending'
], (err) => {

            if (err) return res.status(500).json(err);

            // UPDATE STOCK
            const newStock = product.stock_quantity - Number(quantity);

            const stockSql = `
                UPDATE products
                SET stock_quantity = ?
                WHERE product_id = ?
            `;

            db.query(stockSql, [newStock, product_id], (err) => {

                if (err) return res.status(500).json(err);

                res.status(201).json({
                    message: 'Order created successfully'
                });

            });

        });

    });
};


/* =========================
   GET ALL ORDERS
========================= */
exports.getOrders = (req, res) => {

    const sql = `
        SELECT
            orders.*,
            customers.customer_name,
            products.product_name
        FROM orders
        INNER JOIN customers
            ON orders.customer_id = customers.customer_id
        INNER JOIN products
            ON orders.product_id = products.product_id
        ORDER BY orders.order_id DESC
    `;

    db.query(sql, (err, result) => {

        if (err) return res.status(500).json(err);

        res.status(200).json(result);
    });
};


/* =========================
   GET SINGLE ORDER
========================= */
exports.getSingleOrder = (req, res) => {

    const id = req.params.id;

    const sql = `
        SELECT * FROM orders
        WHERE order_id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if (err) return res.status(500).json(err);

        res.status(200).json(result[0]);
    });
};


/* =========================
   UPDATE ORDER
========================= */
exports.updateOrder = (req, res) => {

    const id = req.params.id;
    const { quantity } = req.body;

    const orderSql = `
        SELECT * FROM orders
        WHERE order_id = ?
    `;

    db.query(orderSql, [id], (err, orderResult) => {

        if (err) return res.status(500).json(err);

        const order = orderResult[0];

        const productSql = `
            SELECT * FROM products
            WHERE product_id = ?
        `;

        db.query(productSql, [order.product_id], (err, productResult) => {

            if (err) return res.status(500).json(err);

            const product = productResult[0];

            const total_amount = Number(quantity) * product.unit_price;

            const updateSql = `
                UPDATE orders
                SET quantity = ?, total_amount = ?
                WHERE order_id = ?
            `;

            db.query(updateSql, [quantity, total_amount, id], (err) => {

                if (err) return res.status(500).json(err);

                res.status(200).json({
                    message: 'Order updated successfully'
                });

            });

        });

    });
};


/* =========================
   DELETE ORDER
========================= */
exports.deleteOrder = (req, res) => {

    const id = req.params.id;

    const sql = `
        DELETE FROM orders
        WHERE order_id = ?
    `;

    db.query(sql, [id], (err) => {

        if (err) return res.status(500).json(err);

        res.status(200).json({
            message: 'Order deleted successfully'
        });
    });
};


/* =========================
   GET CUSTOMER ORDERS
========================= */
exports.getCustomerOrders = (req, res) => {

    const customerId = req.params.customerId;

    const sql = `
        SELECT
            orders.*,
            products.product_name,
            CASE
                WHEN payments.payment_id IS NOT NULL THEN 'Paid'
                ELSE 'Unpaid'
            END AS payment_status
        FROM orders
        INNER JOIN products
            ON orders.product_id = products.product_id
        LEFT JOIN payments
            ON orders.order_id = payments.order_id
        WHERE orders.customer_id = ?
        ORDER BY orders.order_id DESC
    `;

    db.query(sql, [customerId], (err, result) => {

        if (err) return res.status(500).json(err);

        res.status(200).json(result);
    });
};