const express = require('express');
const router = express.Router();
const AuthenticateWithJWT = require('../middlewares/AuthenticateWithJWT');
const checkoutServices = require('../services/checkoutServices')

router.post('/', [AuthenticateWithJWT], async function(req,res){
    const userId = req.userId;
    const session = await checkoutServices.checkout(userId);
    res.json(session)
})

module.exports = router;