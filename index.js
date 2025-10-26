const express = require('express')
const mongoose = require('mongoose');
const Product=require('./models/product.model.js');
const app = express()
const productRoute=require("./routes/product.route.js");


//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));


//routes
app.use("/api/products",productRoute);

app.get('/',(req,res)=>{
    res.send('Hello from Node API hihi');
});
 

//database connection

mongoose.connect('mongodb+srv://akshay100anil_db_user:aCNZc182qNtC0dPO@backenddb.ktkvaxy.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB')
  .then(() => {
    console.log('Connected!');
    app.listen(3000,()=>{
    console.log('Server is running on port 3000');
  });

  })

  .catch((error) => {
  console.error('Connection error:', error);
  });


