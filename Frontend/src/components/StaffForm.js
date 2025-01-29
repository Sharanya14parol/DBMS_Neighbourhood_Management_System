//StaffForm.js
import React, { useState } from "react";
import axios from "axios";
import "./Event.css";

const StaffForm = () => {
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [email, setEmail] = useState("");
  const [shiftTiming, setShiftTiming] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newStaff = {
      full_name: fullName,
      role,
      contact_no: contactNo,
      email,
      shift_timing: shiftTiming,
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/staff/addStaff",
        newStaff
      );
      console.log("Staff added:", response.data);
      setSuccessMessage(response.data.message); // Set the success message
      setTimeout(() => setSuccessMessage(""), 3000);
      // Clear the form fields after successful submission
      setFullName("");
      setRole("");
      setContactNo("");
      setEmail("");
      setShiftTiming("");
    } catch (error) {
      console.error("Error adding staff:", error.response?.data || error);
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
                <a className="nav-link active" aria-current="page" href="/admin-home">
                  Home
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="event-container">
        <div className="admin-form-container">
          <h2>Add Staff</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name"
              required
            />
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Role"
              required
            />
            <input
              type="text"
              value={contactNo}
              onChange={(e) => setContactNo(e.target.value)}
              placeholder="Contact Number"
              required
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              required
            />
            <input
              type="text"
              value={shiftTiming}
              onChange={(e) => setShiftTiming(e.target.value)}
              placeholder="Shift Timing"
              required
            />
            <button type="submit">Add Staff</button>
          </form>
          {successMessage && (
            <div className="success-popup">{successMessage}</div>
          )}
        </div>
      </div>
    </>
  );
};
export default StaffForm;
//contactMessages.js frontend
//contactMessages.js frontend
