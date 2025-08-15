const express = require('express');
const app = express();
const mongoose = require('mongoose');
require('dotenv').config();
app.use(express.json());


const dbcon = process.env.MONGO_URI;

mongoose.connect(dbcon, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Connection error', err));

const sortingSchema = new mongoose.Schema({
    id: Number,
    name: String,
    description: String,
    exampleCode: String,
    timeComplexity: String,
    spaceComplexity: String,
    category: String, 
});

const SortingAl = mongoose.model('SortingAl', sortingSchema, 'SortingAl');

app.get('/', async(req, res) => {
    try{
        const algorithmSort = await SortingAl.find();
        res.json(algorithmSort); 
    }catch(error){
        console.error('Error fetching sortingal:',error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.listen(9000, () => {
    console.log('Server is running on port 9000');
});
