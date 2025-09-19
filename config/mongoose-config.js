import mongoose from "mongoose";
import ENV from "./env-config.js";

mongoose.connection.on('connected', () => {
    console.log('Mongoose connected to DB');
});
mongoose.connection.on('error', (err) => {
    console.log('Mongoose connection error:', err);
});
mongoose.connection.on('disconnected', () => {
    console.log('Mongoose disconnected from DB');
});

const connectDB = async (retry = 1) => {
    try {
        await mongoose.connect(ENV.MONGODB_URI, {
            serverSelectionTimeoutMS: 5000
        })
    } catch (error) {
        if (retry < 5) {
            setTimeout(() => {
                connectDB(retry + 1);
            }, 2000);
        }
    }
}

export default connectDB;