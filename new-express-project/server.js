const express = require('express')

const app = express();

app.get('/',(req,res)=>{
    res.send('welcome to our new express app');
});

app.get('/about',(req,res)=>{
    res.send('About Page');
});

app.get('/contact',(req,res)=>{
    res.send('contact page');
});

app.get('/service',(req,res)=>{
   res.send('service page');  
})


app.listen(5000,()=>{
    console.log('Server running on port 5000');
})