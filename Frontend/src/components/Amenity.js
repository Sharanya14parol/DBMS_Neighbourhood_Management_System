import React, { useState } from "react";
import axios from "axios";
import "./Amenity.css";

const AddAmenity = () => {
  const [formData, setFormData] = useState({
    amenityName: "",
    description: "",
    availabilitySchedule: "",
    rulesAndRegulations: "",
    amenityImage: null, // For file upload
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      amenityImage: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("amenityName", formData.amenityName);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("availabilitySchedule", formData.availabilitySchedule);
    formDataToSend.append("rulesAndRegulations", formData.rulesAndRegulations);
    formDataToSend.append("amenityImage", formData.amenityImage);

    try {
      const response = await axios.post("http://localhost:5000/api/amenities", formDataToSend, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (response.status === 201) {
        setStatus("Amenity added successfully!");
        setFormData({
          amenityName: "",
          description: "",
          availabilitySchedule: "",
          rulesAndRegulations: "",
          amenityImage: null,
        });
      } else {
        setStatus("Failed to add amenity. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      setStatus("Error: Unable to add amenity.");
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

    <div className="contain">
      <form onSubmit={handleSubmit}>
        <h2>Add Amenity</h2>
        <div className="form-group">
          <input
            type="text"
            name="amenityName"
            placeholder="Amenity Name"
            value={formData.amenityName}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <textarea
            name="description"
            placeholder="Description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            name="availabilitySchedule"
            placeholder="Availability Schedule"
            value={formData.availabilitySchedule}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <textarea
            name="rulesAndRegulations"
            placeholder="Rules and Regulations"
            rows="3"
            value={formData.rulesAndRegulations}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>
        <div className="form-buttons">
          <button type="submit">Add Amenity</button>
          <button type="button" onClick={() => setFormData({})}>
            Cancel
          </button>
        </div>
      </form>

      {status && <p className="status-message">{status}</p>}
    </div>
    </>
  );
};

export default AddAmenity;
