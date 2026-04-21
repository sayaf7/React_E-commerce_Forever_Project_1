const express = require("express");

const mongoDB = require("./Config/mongodb")
const userRouter = require("./Routers/userRouter")
const cors = require("cors")
const connectCloudinary = require('./Config/cloudinary');
const productRouter = require("./Routers/productRouter");
const orderRoutes =require ("./Routers/orderRouter")

const PORT = process.env.PORT ||5000;
require("dotenv").config()
 

const app =express();

connectCloudinary();
mongoDB(); 

app.use(express.json())
app.use(cors({ origin: ["http://localhost:3000","http://localhost:3001"], credentials: true}));


app.use("/user",userRouter)
app.use("/product",productRouter)
app.use("/api/orders", orderRoutes);

app.listen(PORT, () =>{
    console.log(`server connecting on port ${PORT}`);
});
