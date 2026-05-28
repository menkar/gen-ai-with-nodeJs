import express, { urlencoded } from 'express';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

app.use(express.json());
app.use(urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send('Welcome to Generated AI with Node.js');
});

app.listen(7000, () => {
    console.log('Server is running on http://localhost:7000');
});