const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// middlewares
// app.use(express.json());
app.use(cors());

const productRouter = require('./routes/products');
const userRouter = require('./routes/users');
const cartRouter = require('./routes/cart');
const checkoutRouter = require('./routes/checkout');
const stripeRouter = require('./routes/stripe.js');

// routes
app.get('/', function(req,res){
    res.json({
        'message':"API is alive"
    })
})

app.use('/api/products', [express.json()], productRouter);
app.use('/api/users',[express.json()], userRouter);
app.use('/api/cart', [express.json()], cartRouter);
app.use('/api/checkout', [express.json()], checkoutRouter);

// webhook only for stripe to use
// we have to exclude this from express.json
app.use('/api/stripe', stripeRouter);

app.listen(3001, function(){
    console.log("Server is running");
})