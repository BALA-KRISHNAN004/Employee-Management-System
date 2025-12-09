
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Employee from './models/Employee.js';

dotenv.config();

const checkCounts = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const userCount = await User.countDocuments();
        const employeeCount = await Employee.countDocuments();
        
        console.log(`Users: ${userCount}`);
        console.log(`Employees: ${employeeCount}`);
        
        process.exit(0);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

checkCounts();
