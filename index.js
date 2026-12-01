const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// middlewares
app.use(express.json());
app.use(cors());

const productRouter = require('./routes/products');
const userRouter = require('./routes/users');

// routes
app.get('/', function(req,res){
    res.json({
        'message':"API is alive"
    })
})

app.use('/api/products', productRouter);
app.use('/api/users', userRouter);

app.listen(3001, function(){
    console.log("Server is running");
})