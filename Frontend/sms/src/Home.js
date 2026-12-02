
import React, { useState } from 'react';

function Home({ students, deleteStudent, updateStudent }) {

    const [editId, setEditId] = useState(null);

    const [name, setName] = useState('');
    const [cont, setCont] = useState('');
    const [add, setAdd] = useState('');

    // Start editing
    const handleEdit = (student) => {

        setEditId(student._id);

        setName(student.name);
        setCont(student.cont);
        setAdd(student.add);
    };

    // Save updated student
    const handleUpdate = (e) => {

        e.preventDefault();

        const updatedStudent = {
            _id: editId,
            name: name,
            cont: cont,
            add: add
        };

        updateStudent(updatedStudent);

        setEditId(null);
        setName('');
        setCont('');
        setAdd('');
    };

    // Cancel editing
    const handleCancel = () => {

        setEditId(null);
        setName('');
        setCont('');
        setAdd('');
    };

    return (
        <div>

            <h2>Student List</h2>

            {students.length === 0 ? (

                <p>No students found.</p>

            ) : (

                students.map((student) => (

                    <div className="student" key={student._id}>

                        {editId === student._id ? (

                            <form onSubmit={handleUpdate}>

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Name"
                                    required
                                />

                                <input
                                    type="text"
                                    value={cont}
                                    onChange={(e) => setCont(e.target.value)}
                                    placeholder="Contact"
                                    required
                                />

                                <input
                                    type="text"
                                    value={add}
                                    onChange={(e) => setAdd(e.target.value)}
                                    placeholder="Address"
                                    required
                                />

                                <button type="submit">
                                    Save
                                </button>

                                <button
                                    type="button"
                                    onClick={handleCancel}
                                >
                                    Cancel
                                </button>

                            </form>

                        ) : (

                            <div>

                                <p><b>Name:</b> {student.name}</p>

                                <p><b>Contact:</b> {student.cont}</p>

                                <p><b>Address:</b> {student.add}</p>

                                <button
                                    onClick={() => handleEdit(student)}
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => deleteStudent(student._id)}
                                >
                                    Delete
                                </button>

                            </div>

                        )}

                    </div>

                ))

            )}

        </div>
    );
}

export default Home;
