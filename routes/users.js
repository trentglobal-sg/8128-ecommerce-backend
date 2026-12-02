const express = require('express');
const router = express.Router();
const userServices = require('../services/userServices')

const jwt = require('jsonwebtoken');
const AuthenticateWithJWT = require('../middlewares/AuthenticateWithJWT')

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

// return the current information for the logged in user (via JWT)
router.get('/me', [AuthenticateWithJWT], async  function (req, res) {
    const user = await userServices.getUserById(req.userId);
    delete user.password;
    res.json(
        user
    )
})

router.put('/me', [AuthenticateWithJWT], async function(req, res){
    try {
        await userServices.updateUser(req.userId, req.body);
        res.json({
            'message':'Update successful'
        })
    } catch (e) {
        res.status(500).json({
            'message':"unable to update user",
            'error': e.message
        })
    }
})

module.exports = router;