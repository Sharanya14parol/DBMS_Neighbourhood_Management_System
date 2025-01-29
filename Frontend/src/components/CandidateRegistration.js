import React, { useState } from "react";
import axios from "axios"; // Add Axios for API calls
import "./CandidateRegistration.css";

const CandidateRegistration = () => {
  const [fullName, setFullName] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("full_name", fullName); // Adjust field names to match backend expectations
    formData.append("apartment_no", flatNumber);
    formData.append("email", email);
    formData.append("phone_no", phoneNo);
    formData.append("profile_picture", profilePicture);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/candidates/add", // Backend API endpoint
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setMessage(response.data.message || "Candidate registered successfully!");
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Failed to register candidate. Please try again."
      );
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
        </ul>
      </div>
    </div>
  </nav>

    
    <div className="candidate-container">
      <h2>Candidate Registration</h2>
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
          value={flatNumber}
          onChange={(e) => setFlatNumber(e.target.value)}
          placeholder="Flat Number"
          required
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email ID"
          required
        />
        <input
          type="tel"
          value={phoneNo}
          onChange={(e) => setPhoneNo(e.target.value)}
          placeholder="Contact Number"
          required
        />
        <input
          type="file"
          onChange={(e) => setProfilePicture(e.target.files[0])}
          accept="image/*"
          required
        />
        <div className="button-group">
          <button type="submit" className="register-button">
            Register
          </button>
          <button type="button" className="cancel-button" onClick={() => setMessage("")}>
            Cancel
          </button>
        </div>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
    </>
  );
};

export default CandidateRegistration;
