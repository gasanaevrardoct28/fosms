const db = require('../config/db');



// CREATE PRODUCT
exports.createProduct = (req, res) => {

    const {
        product_code,
        product_name,
        unit_price,
        stock_quantity
    } = req.body;

    const sql = `
    INSERT INTO products
    (product_code, product_name, unit_price, stock_quantity)
    VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [product_code, product_name, unit_price, stock_quantity],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: 'Product created successfully'
            });

        }
    );

};




// GET ALL PRODUCTS
exports.getProducts = (req, res) => {

    const sql = `
    SELECT * FROM products
    ORDER BY product_id DESC
    `;

    db.query(sql, (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.status(200).json(result);

    });

};




// GET SINGLE PRODUCT
exports.getSingleProduct = (req, res) => {

    const id = req.params.id;

    const sql = `
    SELECT * FROM products
    WHERE product_id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.status(200).json(result[0]);

    });

};




// UPDATE PRODUCT
exports.updateProduct = (req, res) => {

    const id = req.params.id;

    const {
        product_code,
        product_name,
        unit_price,
        stock_quantity
    } = req.body;

    const sql = `
    UPDATE products
    SET
    product_code = ?,
    product_name = ?,
    unit_price = ?,
    stock_quantity = ?
    WHERE product_id = ?
    `;

    db.query(
        sql,
        [
            product_code,
            product_name,
            unit_price,
            stock_quantity,
            id
        ],
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.status(200).json({
                message: 'Product updated successfully'
            });

        }
    );

};




// DELETE PRODUCT
exports.deleteProduct = (req, res) => {

    const id = req.params.id;

    const sql = `
    DELETE FROM products
    WHERE product_id = ?
    `;

    db.query(sql, [id], (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        res.status(200).json({
            message: 'Product deleted successfully'
        });

    });

};