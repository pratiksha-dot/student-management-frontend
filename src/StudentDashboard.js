import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentDashboard = () => {
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({ id: '', name: '', department: '', age: '' });

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        const res = await axios.get('http://localhost:5000/api/students');
        setStudents(res.data);
    };

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        await axios.post('http://localhost:5000/api/students', form);
        setForm({ id: '', name: '', department: '', age: '' });
        fetchStudents();
    };

    return (
        <div style={{ maxWidth: '600px', margin: '20px auto' }}>
            <h2>Student Management Dashboard</h2>
            <p>Total Students: {students.length}</p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" name="id" placeholder="ID" value={form.id} onChange={handleChange} required />
                <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                <input type="text" name="department" placeholder="Department" value={form.department} onChange={handleChange} required />
                <input type="number" name="age" placeholder="Age" value={form.age} onChange={handleChange} required />
                <button type="submit">Save</button>
            </form>

            <h3>All Students</h3>
            <ul>
                {students.map(student => (
                    <li key={student._id}>{student.id} - {student.name} - {student.department} - {student.age}</li>
                ))}
            </ul>
        </div>
    );
};

export default StudentDashboard;
