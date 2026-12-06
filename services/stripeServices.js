const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY)

async function createCheckoutSession(userId, orderItems, orderId) {

    // create line items
    const lineItems = createLineItems(orderItems);
    console.log("lineItems -", lineItems);
    const session = await stripe.checkout.sessions.create({
        allowed_payment_method_types: ['card'],
        line_items:lineItems,
        mode:"payment",
        success_url:"https://literate-robot-pj974vjgp96xhrjxr-5173.app.github.dev/payment-success",
        cancel_url:"https://www.yahoo.com",
        metadata: {
            userId: userId,
            orderId: orderId
        }
    });
    return session;
}

 function createLineItems(orderItems) {
    const lineItems = [];
    for (const item of orderItems) {
        const lineItem = {
            price_data: {
                currency:'sgd',
                // Stripe accept money in cents
                unit_amount: Math.round(item.price * 100),
                product_data: {
                    name: item.name,
                    images: [item.imageUrl || "https://placehold.co/600x400" ],
                    metadata: {
                        product_id: item.product_id
                    }
                }
            },
            quantity: item.quantity
        }
        lineItems.push(lineItem)
    }
    return lineItems;
}

module.exports = {
    createCheckoutSession
}