
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv'; // Ensure dotenv is imported if connectDB relies on it but doesn't load it (though connectDB usually doesn't load it itself, server.js does. It's safer to load it here)

dotenv.config();

const seedUser = async () => {
    try {
        await connectDB();
        
        // check if admin already exists to avoid duplicates if run multiple times
        const userExists = await User.findOne({ email: 'admin@example.com' });
        if (userExists) {
            console.log('Admin user already exists');
            process.exit(0);
        }

        const hashPassword = await bcrypt.hash('admin', 10);
        const newUser = new User({
            name: 'Admin',
            email: 'admin@example.com',
            password: hashPassword,
            role: 'admin'
        });

        await newUser.save();
        console.log('Admin user created successfully');
        process.exit(0);

    } catch (error) {
        console.log("Error seeding database:", error);
        process.exit(1);
    }
}

seedUser();
