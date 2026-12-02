
import React, { useState } from 'react';

function NewStudent({ addNewStu }) {

    const [name, setName] = useState('');
    const [cont, setCont] = useState('');
    const [add, setAdd] = useState('');

    const handleSubmit = async (e) => {

        e.preventDefault();

        const newStu = {
            name: name,
            cont: cont,
            add: add
        };

        const success = await addNewStu(newStu);

        if (success) {

            alert("Student added successfully!");

            setName('');
            setCont('');
            setAdd('');

        }
        else {

            alert("Unable to add student.");

        }
    };

    return (
        <div>

            <h2>Add New Student</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Contact"
                    value={cont}
                    onChange={(e) => setCont(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Address"
                    value={add}
                    onChange={(e) => setAdd(e.target.value)}
                    required
                />

                <button type="submit">
                    Add Student
                </button>

            </form>

        </div>
    );
}

export default NewStudent;
