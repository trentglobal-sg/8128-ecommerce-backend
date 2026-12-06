const express = require('express');
const router = express.Router();
const AuthenticateWithJWT = require('../middlewares/AuthenticateWithJWT')
const cartServices = require('../services/cartServices');

router.get('/', [AuthenticateWithJWT], async function(req,res){
    try {
        const cartItems = await cartServices.getCartContents(req.userId);
        res.json(cartItems);
    } catch (e) {
        res.status(500).json({
            'error': e.message
        })
    }
})

router.put('/', [AuthenticateWithJWT], async function(req,res){
    try {
        await cartServices.updateCartContents(req.userId, req.body.cartItems);
        res.json({
            message:"Cart updated successfully"
        })
    } catch (e) {
        res.status(500).json({
            error: e.message
        })
    }
})

module.exports = router;