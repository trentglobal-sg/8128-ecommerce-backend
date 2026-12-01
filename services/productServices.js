const productData = require('../data/productData');

async function getAllProducts() {
   
    // example business logic: get business logic
    // pertaining to the current user's
    // region and search according gto that
    return await productData.getAllProducts();
}

async function getProductById(id) {
    return await productData.getProductById(id);
}

module.exports = {
    getAllProducts,
    getProductById
}