import Employee from '../models/Employee.js';

const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find({});
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (employee) {
            res.json(employee);
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createEmployee = async (req, res) => {
    const { firstName, lastName, email, phone, department, position, salary } = req.body;
    console.log("createEmployee Request Body:", req.body);
    console.log("createEmployee User:", req.user);
    try {
        const employee = new Employee({
            firstName, lastName, email, phone, department, position, salary
        });
        const createdEmployee = await employee.save();
        console.log("Employee Created Successfully:", createdEmployee);
        res.status(201).json(createdEmployee);
    } catch (error) {
        console.error("Error creating employee:", error.message);
        res.status(400).json({ message: error.message });
    }
};

const updateEmployee = async (req, res) => {
    const { firstName, lastName, email, phone, department, position, salary } = req.body;
    try {
        const employee = await Employee.findById(req.params.id);
        if (employee) {
            employee.firstName = firstName || employee.firstName;
            employee.lastName = lastName || employee.lastName;
            employee.email = email || employee.email;
            employee.phone = phone || employee.phone;
            employee.department = department || employee.department;
            employee.position = position || employee.position;
            employee.salary = salary || employee.salary;

            const updatedEmployee = await employee.save();
            res.json(updatedEmployee);
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id);
        if (employee) {
            await employee.deleteOne();
            res.json({ message: 'Employee removed' });
        } else {
            res.status(404).json({ message: 'Employee not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee };
