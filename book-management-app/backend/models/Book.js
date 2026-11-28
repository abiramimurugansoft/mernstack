const mongoose = require("mongoose");

// Create Book Schema
const bookSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    author: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    publishedYear: {
        type: Number
    }

}, {
    timestamps: true
});

// Create Book Model
const Book = mongoose.model("Book", bookSchema);

module.exports = Book;