const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Sample books
let books =[
    {id:1,title:"JavaScript",author:"John",price:500},
    {id:2,title:"Python",author:"David",price:600},
    {id:3,title:"React JS",author:"Smith",price:700}
];

app.get('/',(req,res)=>{
    res.json("Welcome to new book library!");
})
// 1. Get - Display all books
app.get('/books',(req,res)=>{
    res.json(books);
});

// 2. GET -  Display single book
app.get('/books/:id',(req,res)=>{
    const id = Number(req.params.id);
    const book = books.find(b=>b.id===id);

    if(!book){
        return res.status(404).send("Book not found");
    }
});

// 3. POST - Add new book
app.post('/books',(req,res)=>{
    const {title,author,price}= req.body;
    if(!title || !author || !price === undefined){
        return res.status(400).send("Please enter all book details");
    }

    const newBook ={
        id:books.length >0
          ? Math.max(...books.map(b=>b.id))+1:1,
          title,
          author,
          price
    };
    books.push(newBook);
    res.status(201).json({
        message:"Book added successfully",
        book:newBook
    })
});

// 4. PUT - Update book
app.put('/books/:id',(req,res)=>{
    const id = Number(req.params.id);
    const book = books.find(b=>b.id===id);

    if(!book){
        return res.status(404).send("Book not found");
    }

    const {title,author,price}=req.body;

    if(title !== undefined)book.title=title;
    if(author !== undefined)book.author=author;
    if(price !== undefined) book.price = price;

    res.json({
        message:"Book updated successfully",
        book
    });
});

// 5. DELETE - Delete book
app.delete('/books/:id',(req,res)=>{
    const id = Number(req.params.id);
    const bookExists = books.some(b=>b.id===id);

    if(!bookExists){
        return res.status(404).send("Book not found");
    }

    books = books.filter(b=>b.id !== id);
    res.send("book deleted successfully");
});

// Server
app.listen(3000,()=>{
    console.log("Library server running on port 3000");
})