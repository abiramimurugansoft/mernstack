// const express = require('express');

// // Create Express application
// const app = express();

// // Create server
// app.listen(3000, () => {
//     console.log("Server is running on port 3000");
// });

const express = require('express');

// Create Express application
const app = express();

app.get('/',(req,res)=>{
    res.send("Welcome to Express.js")
})

app.get('/about', (req, res) => {
    res.send("About Us Page");
});

app.get('/contact', (req,res)=>{
    res.send("Contact Us Page");
})

app.get('/services',(req,res)=>{
    res.send("Service Page");
})

app.get('/course',(req,res)=>{
    res.send("Course Page");
})

app.get('/trainer',(req,res)=>{
    res.send("Trainer Page");
})

// Create Server
app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})