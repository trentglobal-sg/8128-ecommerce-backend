const orderData = require('../data/orderData');

async function getOrdersByUserId(userId) {
    return await orderData.getOrdersByUserId(userId);
}

async function createOrder(userId, orderItems) {
    return await orderData.createOrder(userId, orderItems);
}

async function getOrderDetails(orderId) {
    return await orderData.getOrderDetails(orderId);
}

async function updateOrderStatus(orderId, newStatus) {
    // example business logic: when the status changed, send an email or notification to the user
    await orderData.updateOrderStatus(orderId, newStatus);
}

async function updateOrderSessionId(orderId, sessionId) {
    await orderData.updateOrderSessionId(orderId, sessionId);
}

module.exports = {
    getOrdersByUserId,
    createOrder,
    getOrderDetails,
    updateOrderStatus,
    updateOrderSessionId
};