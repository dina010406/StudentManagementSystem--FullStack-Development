
import React, { useState, useEffect, useCallback } from 'react';
import './App.css';

import {
    BrowserRouter,
    Link,
    Route,
    Routes
} from 'react-router-dom';

import axios from 'axios';

import Home from './Home';
import NewStudent from './NewStudent';
import Search from './Search';

function App() {

    const API_URL = "http://localhost:3500/newstu";

    // Store student records
    const [students, setStudents] = useState([]);

    // READ - Get all students
    const fetchStudents = useCallback(async () => {
        try {
            const res = await axios.get(API_URL);

            setStudents(res.data);
        }
        catch (err) {
            console.log("Fetch Error:", err);
        }
    }, []);

    // Fetch students when application loads
    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    // CREATE - Add new student
    const addNewStu = async (stud) => {
        try {
            const res = await axios.post(API_URL, stud);

            console.log("Saved:", res.data);

            await fetchStudents();

            return true;
        }
        catch (err) {
            console.log("Add Error:", err);

            return false;
        }
    };

    // DELETE - Delete student
    const deleteStudent = async (id) => {
        try {
            await axios.delete(`${API_URL}/${id}`);

            await fetchStudents();

            console.log("Student deleted successfully");
        }
        catch (err) {
            console.log("Delete Error:", err);
        }
    };

    // UPDATE - Update student
    const updateStudent = async (stud) => {
        try {
            await axios.put(`${API_URL}/${stud._id}`, {
                name: stud.name,
                contact: stud.contact,
                address: stud.address
            });

            await fetchStudents();

            console.log("Student updated successfully");
        }
        catch (err) {
            console.log("Update Error:", err);
        }
    };

    return (
        <div className="App">

            <h1>Student Management System</h1>

            <BrowserRouter>

                {/* Navigation */}
                <nav>
                    <Link to="/">Home</Link>

                    <Link to="/newstu">New Student</Link>

                    <Link to="/search">Search</Link>
                </nav>

                {/* Pages */}
                <Routes>

                    {/* Home Page */}
                    <Route
                        path="/"
                        element={
                            <Home
                                students={students}
                                deleteStudent={deleteStudent}
                                updateStudent={updateStudent}
                            />
                        }
                    />

                    {/* Add Student Page */}
                    <Route
                        path="/newstu"
                        element={
                            <NewStudent
                                addNewStu={addNewStu}
                            />
                        }
                    />

                    {/* Search Page */}
                    <Route
                        path="/search"
                        element={
                            <Search
                                students={students}
                            />
                        }
                    />

                </Routes>

            </BrowserRouter>

        </div>
    );
}

export default App;
