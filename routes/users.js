const express = require('express');
const router = express.Router();
const userServices = require('../services/userServices')

const jwt = require('jsonwebtoken');

router.post('/register', async function (req, res) {
    const newUserId = await userServices.createUser(req.body)
    res.json(
        {
            "message": "User registered successfully",
            "newUserId": newUserId
        }
    )
});

router.post('/login', async function (req, res) {
    try {
        const user = await userServices.loginUser(req.body.email, req.body.password);
        // arg 1 - the claims (aka the data that you want the jwt to store)
        // arg 2 - the JWT Secret
        // arg 3 - configuration
        const token = jwt.sign({
            userId: user.id,
            role:"user"
        }, process.env.JWT_SECRET, {
            expiresIn:"1w"
        })
        res.json({
            message:":Login successful!",
            token
        });
    } catch (e) {
        res.status(400).json({
            message: "Invalid email or password"
        })
    }

});

router.get('/me', function (req, res) {
    res.json(
        { "message": "Me" }
    )
})

module.exports = router;