const pool = require('../database');

async function getAllProducts() {
    // when mysql2 fetches a column which is of the type DECIMAL,
    // it will be formatted as a string, this will cause with Stripe
    // later
    const sql = `SELECT id,
                        name,
                        CAST(price AS DOUBLE) AS price,
                        imageUrl,
                        description
                FROM products 
                    `
    // pool.execute will return an array with two elements
    // index 0 is the data from the database
    // index 1 is the metadata
    const [rows] = await pool.execute(sql);
    // the above line is eqv to:
    // const results = await pool.execute(sql);
    // const rows = results[0];

    return rows;
}

async function getProductById(id) {
    // a prepared statement is basically executed by in MySQL in two phases
    // phase 1 - the MySQL receieves the statement and prepares its state
    // phase 2 = pass in the data specified by the question mark
    // intent: prevent SQL injection
    const [rows] = await pool.execute(`SELECT * FROM products WHERE id = ?`, [id]);
    return rows[0];
}

module.exports = {
    getAllProducts,
    getProductById
}