
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./ResidentRegisteration.css";

const ResidentRegistration = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    flat: "",
    email: "",
    contactNo: "",
    password: "",
  });
  const [error, setError] = useState(""); // State for error messages
  const [success, setSuccess] = useState(""); // State for success messages

  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register-resident",
        formData
      );

      if (response.status === 200 || response.status === 201) {
        setSuccess("User registered successfully!");
        // Reset form fields
        setFormData({
          fullName: "",
          flat: "",
          email: "",
          contactNo: "",
          password: "",
        });

        // Optionally, redirect after successful registration
        setTimeout(() => navigate("/login"), 2000); // Redirect to login page after 2 seconds
      }
    } catch (error) {
      console.error("Error registering user:", error);
      setError(error.response?.data?.message || "Registration failed. Please try again.");
    }
  };

  // Handle cancel button
  const handleCancel = () => {
    navigate("/"); // Redirect to HomePage
  };

  return (
    <div className="resident-registration-container">
      <header className="header">
        <h2 className="logo">Skyline Heights</h2>
        <button className="home-button" onClick={() => navigate("/")}>
          Return to Home Page
        </button>
      </header>

      <div className="registration-box">
        <h2>New Resident Registration</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              id="fullName"
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="flat">Flat Number</label>
            <input
              id="flat"
              type="text"
              name="flat"
              value={formData.flat}
              onChange={handleChange}
              placeholder="Enter your flat number"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="email">Email ID</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="contactNo">Contact No.</label>
            <input
              id="contactNo"
              type="text"
              name="contactNo"
              value={formData.contactNo}
              onChange={handleChange}
              placeholder="Enter your contact number"
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Display success or error messages */}
          {success && <div className="success-message">{success}</div>}
          {error && <div className="error-message">{error}</div>}

          <div className="button-group">
            <button type="submit" className="register-button">
              REGISTER
            </button>
            <button type="button" className="cancel-button" onClick={handleCancel}>
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ResidentRegistration;
