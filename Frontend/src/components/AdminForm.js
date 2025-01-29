
import React, { useState } from 'react';
import axios from 'axios';
import './AdminForm.css'; 

const AdminForm = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newEvent = { title, description, date };

        try {
            const response = await axios.post('http://localhost:5000/api/events', newEvent);
            console.log('Event created:', response.data);
            // Clear the form fields after successful submission
            setTitle('');
            setDescription('');
            setDate('');
        } catch (error) {
            console.error('There was an error creating the event!', error);
        }
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg navbarEvent">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">
                        Skyline Heights
                    </a>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="/">
                                    Home
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Events
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="#">
                                    Contact
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>

            <div className = "event-container">
            <div className="admin-form-container">
                <h2>Add Event</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Event Title"
                        required
                    />
                    <input
                        type="text"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Event Description"
                        required
                    />
                    <input
                        type="datetime-local"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        required
                    />
                    <button type="submit">Add Event</button>
                </form>
            </div>
            <footer>
            </footer>
            </div>

        </>
    );
};

export default AdminForm;