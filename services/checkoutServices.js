const cartServices = require('../services/cartServices');
const orderServices = require('../services/orderServices');
const stripeServices = require('./stripeServices')

async function checkout(userId) {
    // 1. get the user's items from the shopping cart
    const cartItems = await cartServices.getCartContents(userId);

    // 2. create the order
    const newOrderId = await orderServices.createOrder(userId, cartItems);

    // 3. get a checkout session from stripe
    const session = await stripeServices.createCheckoutSession(userId, cartItems, newOrderId);

    // 4. store the session id into the order
    await orderServices.updateOrderSessionId(newOrderId, session.id);

    // 5. return the checkout session
    return session;
}

module.exports = {
    checkout
}