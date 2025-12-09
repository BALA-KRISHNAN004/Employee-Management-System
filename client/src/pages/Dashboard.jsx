import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const [employees, setEmployees] = useState([]);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const fetchEmployees = async () => {
        try {
            console.log("Fetching employees...");
            const config = {
                headers: { Authorization: `Bearer ${user.token}` },
            };
            const { data } = await axios.get('http://localhost:5000/api/employees', config);
            console.log("Employees fetched:", data);
            setEmployees(data);
        } catch (error) {
            console.error("Error fetching employees:", error);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, [user]);

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const config = {
                    headers: { Authorization: `Bearer ${user.token}` },
                };
                await axios.delete(`http://localhost:5000/api/employees/${id}`, config);
                fetchEmployees();
            } catch (error) {
                console.error(error);
            }
        }
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Employee Dashboard</h1>
                <div>
                    <span style={{ marginRight: '1rem' }}>Welcome, {user && user.name}</span>
                    <button className="btn" onClick={logout} style={{ background: '#ff4b4b' }}>Logout</button>
                </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
                <Link to="/add" className="btn">
                    + Add Employee
                </Link>
            </div>

            <div className="glass-card" style={{ marginTop: '2rem', padding: '1rem' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Position</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map((emp) => (
                            <tr key={emp._id}>
                                <td>{emp.firstName} {emp.lastName}</td>
                                <td>{emp.email}</td>
                                <td>{emp.position}</td>
                                <td>{emp.department}</td>
                                <td>
                                    <Link to={`/edit/${emp._id}`} style={{ marginRight: '1rem' }}>Edit</Link>
                                    <button 
                                        onClick={() => deleteHandler(emp._id)} 
                                        style={{ background: 'none', border: 'none', color: '#ff4b4b', cursor: 'pointer' }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Dashboard;
