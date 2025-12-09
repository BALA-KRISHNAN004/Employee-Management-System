
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const checkConnection = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/employee_db'; // Fallback if env missing
        console.log(`Attempting to connect to: ${uri}`);
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
        console.log("SUCCESS: MongoDB is reachable!");
        process.exit(0);
    } catch (error) {
        console.log("FAILURE: Could not connect to MongoDB.");
        console.log("Error:", error.message);
        process.exit(1);
    }
};

checkConnection();
