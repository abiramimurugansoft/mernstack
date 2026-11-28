const express = require('express');
const cors = require('cors');
require("dotenv").config();
const Book = require("./models/Book");
const app = express();
const connectDB = require("./config/db");
// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/",(req,res)=>{
    res.send("book management api is running");
});

// GET - Fetch all books
app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

const startServer = async () => {
  await connectDB();
// Start server
const PORT = process.env.PORT || 4000;



app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
};

startServer();