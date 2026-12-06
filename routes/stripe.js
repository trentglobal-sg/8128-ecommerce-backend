const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const router = express.Router();

const orderServices = require('../services/orderServices');

router.post('/webhook', [express.raw({ type: "application/json" })], async function (req, res) {
    let event = null;
    try {
        const signature = req.headers['stripe-signature'];
        // decode the event from the signature
        event = stripe.webhooks.constructEvent(req.body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET
        );
    } catch (e) {
        console.error(e);
        return res.status(500).json({
            error: e.message
        })
    }

    try {
        // if the code reaches here, then the event is constructed successfully
        console.log(event);
        if (event.type === "checkout.session.completed") {
            const session = event.data.object;
            const metadata = session.metadata;
            await orderServices.updateOrderStatus(metadata.orderId, "processing");
            // todo: trigger any other automated tasks
        }
        if (event.type == "checkout.session.expired") {
            console.log("handle an expired checkout");
        }

        res.json({
            'received': true
        })
    } catch (e) {
        return res.status(500).json({
            'message': "The ecommerce service reported an error"
        })
    }

})

module.exports = router;