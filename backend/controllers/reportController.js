const db = require('../config/db');



// DAILY SALES REPORT
exports.dailySalesReport = (req, res) => {

    const sql = `
    SELECT

        orders.order_id,
        orders.order_number,
        orders.order_date,
        orders.quantity,
        orders.total_amount,

        customers.customer_name,

        products.product_name,

        payments.amount_paid,
        payments.payment_method

    FROM orders

    INNER JOIN customers
    ON orders.customer_id = customers.customer_id

    INNER JOIN products
    ON orders.product_id = products.product_id

    INNER JOIN payments
    ON orders.order_id = payments.order_id

    WHERE DATE(orders.order_date) = CURDATE()

    ORDER BY orders.order_id DESC
    `;

    db.query(sql, (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        // TOTAL SALES
        let totalSales = 0;

        result.forEach((item) => {
            totalSales += Number(item.total_amount);
        });

        res.status(200).json({
            report_date: new Date(),
            total_sales: totalSales,
            total_orders: result.length,
            sales: result
        });

    });

};