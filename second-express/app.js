const express = require('express');

const app = express();

app.get("/",(req,res)=>{
    res.send("Welcome to Express.js");
});

app.get("/about",(req,res)=>{
    res.send("Display About Us");
});

app.get("/contact",(req,res)=>{
    res.send("Display Contact Details");
});

app.get("/services",(req,res)=>{
    res.send("Display Our Services");
});

app.get("/course",(req,res)=>{
    res.send("Display MERN Stack Course.");
});

app.get("/trainer", (req,res)=>{
    res.send("Display Trainer Details");
});

app.listen(3000,()=>{
    console.log("Server is running on port 3000")
});