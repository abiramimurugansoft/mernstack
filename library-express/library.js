const express = require('express');

const app = express();

app.get('/',(req,res)=>{
    res.send("Welcome to Library.js");
});

app.get('/addbook',(req,res)=>{
    res.send("add book");
});

app.get('/viewbook',(req,res)=>{
    res.send("view book");
});

app.get('/book/:id',(req,res)=>{
    const bookId = req.params.id;
    // res.send(`${bookId}`);
    res.send(`Book ID is ${bookId}`);
});

// Get multiple parameters
app.get('/book/:id/:category',(req,res)=>{
    const id=req.params.id;
    const category=req.params.category;
    res.send(`Book ID: ${id} Category:${category}`);
});

// Query parameters
// app.get('/books',(req,res)=>{
//     const category = req.query.category;
//     res.send(`Selected Category:  ${category}`);
// });

// Multiple query parameters
app.get('/books',(req,res)=>{
    const category = req.query.category;
    const author =req.query.author;

    res.send(`
        Category:${category}
        Author:${author}
        `);
});



app.listen(3000,()=>{
  console.log("Server is running on port 3000");
});