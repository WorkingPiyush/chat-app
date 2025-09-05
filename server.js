import express from 'express';
const app = express();
import dotenv from "dotenv"
dotenv.config(); 

const port = process.env.PORT || 3000

app.get('/', (req, res) => {
    res.send("Welcome to this Chat App");
})

app.listen(port, () => {
    console.log(`App is running at ${port}`)
})