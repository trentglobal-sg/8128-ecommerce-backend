const cartData = require('../data/cartData')

async function getCartContents(userId) {
    // business logic: check for discounts, check for sales, check if price
    // has been changed, stock amount
    return await cartData.getCartContents(userId);
}

async function updateCartContents(userId, cartItems) {
    return await cartData.updateCartContents(userId, cartItems);
}

module.exports = {
    getCartContents,
    updateCartContents
}