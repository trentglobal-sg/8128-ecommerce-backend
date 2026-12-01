const express = require('express');
const router = express.Router();

const productServices = require('../services/productServices')

router.get('/', async function (req, res) {
    const allProducts = await productServices.getAllProducts();
    res.json(allProducts)
})

router.get('/:id', async function(req,res){
    const productId = req.params.id;
    const product = await productServices.getProductById(productId);
    res.json({
        product
    })
})

router.get('/featured', function (req, res) {
    res.json({
        message: 'show all featured products'
    })
})

module.exports = router;