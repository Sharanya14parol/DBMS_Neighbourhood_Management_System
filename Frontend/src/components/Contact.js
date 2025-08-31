import React, { useState } from "react";
import axios from "axios";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contactNumber: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState(""); // For success/error messages

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/sendcontacts", formData);

      if (response.status === 201) {
        setStatus("Your message has been sent successfully!");
        setFormData({
          name: "",
          email: "",
          contactNumber: "",
          subject: "",
          message: "",
        });
      }
    } catch (error) {
      // Axios automatically throws for non-2xx status codes
      if (error.response) {
        setStatus(error.response.data.error || "Failed to send your message. Please try again.");
      } else {
        setStatus("Error: Unable to submit the form.");
      }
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
                <a className="nav-link" href="/eventdisplay">
                  View Events
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/announcement-display">
                  View Announcements
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/staff-display">
                  Staff
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/guidelines">
                  View Community Guidelines
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/display-amenities">
                  Amenities
                </a>
              </li>
              {/* <li className="nav-item">
                <a className="nav-link" href="vote-page">
                  Vote
                </a>
              </li> */}
              {/* <li className="nav-item">
                <a className="nav-link" href="winner-page">
                  Result 
                </a>
              </li> */}
            </ul>
          </div>
        </div>
      </nav>
    <div className="contain">
      <form onSubmit={handleSubmit}>
        <h2>Contact</h2>
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="contactNumber"
            placeholder="Contact Number"
            value={formData.contactNumber}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
          />
        </div>
        <div className="form-buttons">
          <button type="submit">Send</button>
        </div>
      </form>

      {status && <p className="status-message">{status}</p>}

      <footer></footer>
    </div>
    </>
  );
};

export default Contact;
