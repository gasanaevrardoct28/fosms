const db = require('../config/db');


// DASHBOARD STATS
exports.dashboardStats = async (req, res) => {

    try {

        // TOTAL PRODUCTS
        const totalProductsQuery = `
        SELECT COUNT(*) AS totalProducts
        FROM products
        `;

        // TOTAL ORDERS
        const totalOrdersQuery = `
        SELECT COUNT(*) AS totalOrders
        FROM orders
        `;

        // TOTAL PAYMENTS
        const totalPaymentsQuery = `
        SELECT COUNT(*) AS totalPayments
        FROM payments
        `;

        // TOTAL REVENUE
        const totalRevenueQuery = `
        SELECT SUM(amount_paid) AS totalRevenue
        FROM payments
        `;

        // UNPAID ORDERS
        const unpaidOrdersQuery = `
        SELECT COUNT(*) AS unpaidOrders
        FROM orders
        WHERE order_id NOT IN (
            SELECT order_id FROM payments
        )
        `;

        // LOW STOCK PRODUCTS
        const lowStockQuery = `
        SELECT *
        FROM products
        WHERE stock_quantity <= 5
        `;



        db.query(totalProductsQuery, (err, productsResult) => {

            if(err){
                return res.status(500).json(err);
            }

            db.query(totalOrdersQuery, (err, ordersResult) => {

                if(err){
                    return res.status(500).json(err);
                }

                db.query(totalPaymentsQuery, (err, paymentsResult) => {

                    if(err){
                        return res.status(500).json(err);
                    }

                    db.query(totalRevenueQuery, (err, revenueResult) => {

                        if(err){
                            return res.status(500).json(err);
                        }

                        db.query(unpaidOrdersQuery, (err, unpaidResult) => {

                            if(err){
                                return res.status(500).json(err);
                            }

                            db.query(lowStockQuery, (err, lowStockResult) => {

                                if(err){
                                    return res.status(500).json(err);
                                }

                                res.status(200).json({

                                    totalProducts:
                                        productsResult[0].totalProducts,

                                    totalOrders:
                                        ordersResult[0].totalOrders,

                                    totalPayments:
                                        paymentsResult[0].totalPayments,

                                    totalRevenue:
                                        revenueResult[0].totalRevenue || 0,

                                    unpaidOrders:
                                        unpaidResult[0].unpaidOrders,

                                    lowStockProducts:
                                        lowStockResult

                                });

                            });

                        });

                    });

                });

            });

        });

    } catch(error){

        res.status(500).json(error);

    }

};