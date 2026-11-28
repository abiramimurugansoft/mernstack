const express = require('express');
const router = express.Router();
const Book = require('../models/Book');

// API 1: Add a new book (POST)

router.post('/',async(req,res)=>{
    try{
        const newBook = new Book({
            title:req.body.title,
            author:req.body.author,
            price:req.body.price,
            category:req.body.category,
            publishedYear:req.body.publishedYear
        });
        const savedBook = await newBook.save();
        res.status(201).json(savedBook);

    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

// API 2: Get all books (GET)

router.get('/',async(req,res)=>{
    try{
        const books = await Book.find();
        res.status(200).json(books);
    }catch(error){
        res.status(500).json({message:error.message});
    }
});

// API 3: Get a single book by ID(GET)
router.get('/:id', async(req,res)=>{
    try{
        const book = await Book.findById(req.params.id);

        if(!book){
            return res.status(404).json({message:"Book not found"});
        }
        res.status(200).json(book);

    }
    catch(error){
        res.status(400).json({message:error.message});
    }
});

// Update a book (PUT)
router.put('/:id', async(req,res)=>{
    try{
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true,runValidators:true}
        );
        if(!updatedBook){
            return res.status(404).json({message:"Book not found"});
        }
        res.status(200).json(updatedBook);

    }catch(error){
        res.status(400).json({message:error.message});
    }
});

// API 5: Delete a book (DELETE)

router.delete('/:id',async(req,res)=>{
    try{
        const deletedBook = await Book.findByIdAndDelete(req.params.id);

        if(!deletedBook){
            return res.status(404).json({message:"Book not found"});
        }
        res.status(200).json({message:"Book deleted successfully"});

    }catch(error){
        res.status(400).json({message:error.message});
    }
});

// API 6 Search books by title
router.get('/search/title/:title',async(req,res)=>{
    try{

        const books = await Book.find({
            title:{$regex:req.params.title, $options:'i'}
        });
        res.status(200).json(books);
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
})
// API 7 Search books by author
router.get('/search/author/:author', async(req,res)=>{
    try{
        const books = await Book.find({
            author:{ $regex:req.params.author, $options:'i'}
        });
        res.status(200).json(books);

    }catch(error){
        res.status(500).json({message:error.message});
    }
})

module.exports = router;
