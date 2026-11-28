const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Sample book data

let books=[
    {id:1,
     title:"JavaScript",
     author:"John",
     price:450,
     category:"Programming"
    },
    {
        id:2,
        title:"React JS",
        author:"David",
        price:550,
        category:"Web Development"
    },
    {
        id:3,
        title:"Node JS",
        author:"Robert",
        price:600,
        category:"Backend"
    }
];

// Home route
app.get("/",(req,res)=>{
    res.send("Welcome to Book Management App");
});

// GET all books
app.get("/books",(req,res)=>{
    res.json(books);
});

// Start server
app.listen(4000,()=>{
    console.log("Server running on port 40000");
});

