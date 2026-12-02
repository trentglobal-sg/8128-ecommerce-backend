const pool = require('../database');

async function getCartContents(userId) {
    const [rows] = await pool.execute(`
            SELECT 
                cart_items.*,
                products.name,
                CAST(products.price AS DOUBLE) AS price,
                products.imageUrl,
                products.description
            FROM cart_items JOIN
                products on cart_items.product_id = products.id
            WHERE user_id = ?
        `, [userId]);
    
    return rows;
}

/**
 * 
 * @param {Number} userId ID of the user
 * @param {{
 *  product_id:Number,
 *  quantity:Number,
 * }} cartItems 
 */
async function updateCartContents(userId, cartItems) {
    const connection = await pool.getConnection();
    try {
        await connection.beginTransaction();

        // 1. delete all the rows in cart_items that belongs to the user
        // (aka empty the user's shopping cart first)
        await connection.execute("DELETE FROM cart_items WHERE user_id = ?", [userId]);

        for (let cartItem of cartItems) {
            await connection.execute(`INSERT INTO cart_items (user_id, product_id, quantity)
                    VALUES (?, ?, ?)
                `, [userId, cartItem.product_id, cartItem.quantity])
        }

        await connection.commit();
    } catch (e) {
        await connection.rollback();
        throw(e);
    } finally {
        connection.release();
    }
}

module.exports = {
    getCartContents,
    updateCartContents
}