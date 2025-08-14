const express=require('express');
const app=express.Router();
const userRoutes=require("../src/user/userRoutes")
app.use("/user",userRoutes);

module.exports=app;


