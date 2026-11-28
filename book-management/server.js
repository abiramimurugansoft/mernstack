// const express = require('express');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');
// const bookRoutes = require('./routes/bookRoutes');

// dotenv.config();

// const app = express();

// // Middleware
// app.use(express.json());

// // Database connection
// connectDB();

// // Default route
// app.get('/',(req,res)=>{
//     res.send("Book Management API is Running");
// });

// // Book routes
// app.use('/api/books',bookRoutes);

// // Server
// const PORT = process.env.PORT || 5000;

// app.listen(PORT,()=>{
//     console.log(`Server running on port ${PORT}`);
// });



const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/bookRoutes');

dotenv.config();

const app = express();

// Middle ware
app.use(express.json());

// Default route
app.get('/', (req, res) => {
    res.send('Book Management API is Running');
});

// Book routes
app.use('/api/books', bookRoutes);

// Server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
