import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional link to user login if needed
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String },
    department: { type: String },
    position: { type: String },
    salary: { type: Number },
    joiningDate: { type: Date, default: Date.now },
}, { timestamps: true });

const Employee = mongoose.model('Employee', employeeSchema);
export default Employee;
