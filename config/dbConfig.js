import mongoose, { mongo } from 'mongoose';
import dotenv from 'dotenv';
import logger from './logger.js';
dotenv.config();

const MONGO_URI = process.env.MONGO_URL;
const DBConnect = async()=>{
    try{
        await mongoose.connect(MONGO_URI);
        logger.info('Database connected successfully');
    }catch(error){
       logger.error("Error while connecting to database", error);
    }
}

export default DBConnect;