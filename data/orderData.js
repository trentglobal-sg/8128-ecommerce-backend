const pool = require('../database');

async function getOrdersByUserId(userId) {
    const [rows] = await pool.execute(
        'SELECT * FROM orders WHERE user_id = ?',
        [userId]
    );
    return rows;
}

/**
 * 
 * @param {Integer} userId 
 * @param {[{
 *   product_id:Integer,
 *   quantity:Integer
 * }
 * ]} orderItems 
 */
async function createOrder(userId, orderItems) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // let total = 0;
    // for (const item of orderItems) {
    //     total += item.price *  item.quantity;
    // }

    const total = orderItems.reduce((prev,cur)=>{
        return prev + cur.price * cur.quantity
    }, 0)

    const [orderResult] = await connection.execute(
        `INSERT INTO orders (user_id, total) VALUES (?, ?)`, [userId, total]
    )

    const newOrderId = orderResult.insertId;

    for (let o of orderItems) {
        await connection.execute(
            `INSERT INTO order_items (order_id, product_id, quantity) VALUES (?, ?, ?)`,
            [newOrderId, o.product_id, o.quantity]
        )
    }

    await connection.commit();
    return newOrderId;
  } catch (e) {
    await connection.rollback();
    throw(e)
  } finally {
    connection.release;
  }
}

async function getOrderDetails(orderId) {
    const [rows] = await pool.execute(`
            SELECT orders.*,
                   order_items.*,
                   products.name,
                   CAST(products.price AS DOUBLE) AS price,
                   products.imageUrl
            FROM order_items 
                JOIN orders
                    ON order_items.order_id = orders.id
                JOIN products
                    ON order_items.product_id = products.id
            WHERE order_items.order_id = ?
        `, [orderId]);

        return rows;
}

async function updateOrderStatus(orderId, newStatus) {
     await pool.execute(
        'UPDATE orders SET status = ? WHERE id = ?',
        [newStatus, orderId]
    );
}

// sessionId here refers to the stripe checkout session id
async function updateOrderSessionId(orderId, sessionId) {
    await pool.execute(
        'UPDATE orders SET checkout_session_id = ? WHERE id = ?',
        [sessionId, orderId]
    );
}

module.exports = {
    getOrdersByUserId, 
    createOrder,
    getOrderDetails,
    updateOrderStatus,
    updateOrderSessionId
}