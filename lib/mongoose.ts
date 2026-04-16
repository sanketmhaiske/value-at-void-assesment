import mongoose from "mongoose";

const MONGODB_URI = process.env.MDB as string;

if (!MONGODB_URI) {
    throw new Error('Please define the MDB environment variable inside .env');
}

const connectMongoDB = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB connected');
    } catch (error) {
       console.error('MongoDB connection error:', error);
       process.exit(1);
    }
};

const disconnectMongoDB = async () => {
    try {
        await mongoose.disconnect();
        console.log('MongoDB disconnected');
    } catch (error) {
        console.error('MongoDB disconnection error:', error);
        process.exit(1);
    }
};

export { connectMongoDB, disconnectMongoDB };