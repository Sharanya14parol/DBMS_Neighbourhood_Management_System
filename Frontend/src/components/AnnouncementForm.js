//AnnouncementForm.js


import React, { useState } from "react";
import axios from "axios";
import "./Event.css";

const AnnouncementForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); 

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newEvent = { title, content};

    try {
      const response = await axios.post(
        "http://localhost:5000/api/announcements",
        newEvent
      );
      console.log("Announcement created:", response.data);
      setSuccessMessage(response.data.message); // Set the success message
      setTimeout(() => setSuccessMessage(""), 3000);
      // Clear the form fields after successful submission
      setTitle("");
      setContent("");
      // setDate("");
    } catch (error) {
      // console.error("There was an error creating the event!", error);
      console.error("Error creating announcement:", error.response?.data || error);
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
                  Donations
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Community Guidelines
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="event-container">
        <div className="admin-form-container">
          <h2>Add Annoucements</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Announcement Title"
              required
            />
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Announcement Content"
              required
            />
            <button type="submit">Add Annoucements</button>
          </form>
          {successMessage && (
            <div className="success-popup">
              {successMessage}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default AnnouncementForm;