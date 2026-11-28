const express = require('express');
const app = express();
app.get('/',(req,res)=>{
    res.send("Welcome to Express.js");
});

app.get('/about',(req,res)=>{
    res.send("About page");
});

app.get("/contact",(req,res)=>{
    res.send("Contact page");
});

app.get("/service",(req,res)=>{
    res.send("Service page");
});

app.get("/course",(req,res)=>{
    res.send("course page");
});

app.get("/trainer",(req,res)=>{
    res.send("trainer page");
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});