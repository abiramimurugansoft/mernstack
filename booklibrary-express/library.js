const express = require('express');

// Create Express application
const app = express();

let books =[
    {
        id:1,
        title:"JavaScript",
        author:"John",
        price:500,
    },
    {
        id:2,
        title:"Python",
        author:"David",
        price:600,
    },
    {
        id:3,
        title:"React",
        author:"Smith",
        price:700,
    }
]

app.get('/',(req,res)=>{
    res.send("Welcome to Express.js")
});
app.get('/books',(req,res)=>{
    res.json(books);
});

app.get('/books/:id',(req,res)=>{
    const id = Number(req.params.id)
    const book = books.find(b=>b.id===id)

    if(!book){
        return res.status(404).send("Book not found");
    }
    res.json(book);
});
// Search books using req.query Add:
// app.get('/search',(req,res)=>{
//     const title = req.query.title;

//     const result = books.filter(book=>
//         book.title.toLowerCase().includes(
//             title.toLowerCase()
//         ))
    
//         res.json(result);

// });

// app.get('/search',(req,res)=>{
//     const author = req.query.author;

//     const result = books.filter(book=>
//         book.author.toLowerCase().includes(
//             author.toLowerCase()
//         )
//     )
//     res.json(result);
// });

app.get('/search',(req,res)=>{

    const{id,title,author} = req.query;

    const result = books.filter(book=>{
        const idMatch = id
        ? book.id === Number(id)
        :true;


        const titleMatch = title
        ? book.title.toLowerCase().includes(title.toLowerCase())
       :true;

     const authorMatch = author
     ? book.author.toLowerCase().includes(author.toLowerCase())
     :true;

     return idMatch && titleMatch && authorMatch;
    });

    res.json(result);
})


// Create Server
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})