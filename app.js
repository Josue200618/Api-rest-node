const express=require('express');
const mongoose=require('mongoose');
require('dotenv').config();
const userRoute = require('./routers/user');

const app=express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', userRoute);

//routes
app.get('/', (req, res) => {
    res.send('Welcome to my API');
});

// Conexion a MongoDB
mongoose.connect(process.env.MONGODB_URI,).then(() => 
console.log('Connected to MongoDB Atlas')).catch((error) => console.error('Error connecting to MongoDB:', error));

// escuchar el servidor
app.listen(port, () => console.log("Server listening to", port));