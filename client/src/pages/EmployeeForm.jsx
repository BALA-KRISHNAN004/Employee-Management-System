import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const EmployeeForm = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [department, setDepartment] = useState('');
    const [position, setPosition] = useState('');
    const [salary, setSalary] = useState('');

    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    useEffect(() => {
        if (id) {
            const fetchEmployee = async () => {
                try {
                    const config = { headers: { Authorization: `Bearer ${user.token}` } };
                    const { data } = await axios.get(`http://localhost:5000/api/employees/${id}`, config);
                    setFirstName(data.firstName);
                    setLastName(data.lastName);
                    setEmail(data.email);
                    setPhone(data.phone);
                    setDepartment(data.department);
                    setPosition(data.position);
                    setSalary(data.salary);
                } catch (error) {
                    console.error(error);
                }
            };
            fetchEmployee();
        }
    }, [id, user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            const employeeData = { 
                firstName, 
                lastName, 
                email, 
                phone, 
                department, 
                position, 
                salary: salary && !isNaN(salary) ? Number(salary) : undefined 
            };

            if (id) {
                await axios.put(`http://localhost:5000/api/employees/${id}`, employeeData, config);
            } else {
                await axios.post('http://localhost:5000/api/employees', employeeData, config);
            }
            navigate('/');
        } catch (error) {
            console.error(error);
            const errorMessage = error.response ? error.response.data.message : error.message;
            const status = error.response ? error.response.status : 'Unknown';
            alert(`Error (${status}): ${errorMessage}`);
        }
    };

    return (
        <div style={{ padding: '2rem', display: 'flex', justifyContent: 'center' }}>
            <div className="glass-card" style={{ width: '600px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>{id ? 'Edit Employee' : 'Add Employee'}</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <input type="text" placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                        <input type="text" placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                    </div>
                    <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <input type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} />
                    <input type="text" placeholder="Position" value={position} onChange={(e) => setPosition(e.target.value)} />
                    <input type="number" placeholder="Salary" value={salary} onChange={(e) => setSalary(e.target.value)} />
                    
                    <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
                        {id ? 'Update' : 'Add'}
                    </button>
                    <button 
                        type="button" 
                        onClick={() => navigate('/')} 
                        style={{ marginTop: '1rem', width: '100%', background: 'transparent', border: '1px solid var(--glass-border)', color: 'white', padding: '10px', borderRadius: '8px', cursor: 'pointer' }}
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EmployeeForm;
