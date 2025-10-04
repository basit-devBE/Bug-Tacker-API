import express from 'express';
import dotenv from 'dotenv';
import DBConnect from './config/dbConfig.js';
import morgan from 'morgan';
import logger from './config/logger.js'
dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.get('/', (req, res)=>{
    res.send('API is working perfectly');
})
app.use(morgan('combined'));

await DBConnect();

app.listen(PORT, ()=>{
    logger.info(`Server is running on port http://localhost:${PORT}`);
})


