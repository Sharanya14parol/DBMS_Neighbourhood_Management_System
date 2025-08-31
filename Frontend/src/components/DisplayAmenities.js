import React, { useEffect, useState } from "react";
import axios from "axios";
import "./DisplayAmenities.css";

const DisplayAmenities = () => {
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/getamenities"
        );
        console.log("Fetched amenities:", response.data);
        setAmenities(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch amenities.");
        setLoading(false);
      }
    };

    fetchAmenities();
  }, []);

  if (loading) {
    return <p>Loading amenities...</p>;
  }

  if (error) {
    return <p className="error-message">{error}</p>;
  }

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

      <div className="amenities-container">
        <h2>Amenities</h2>
        <div className="amenities-list">
          {amenities.map((amenity) => (
            <div className="amenity-card" key={amenity.amenity_id}>
              {amenity.amenity_image && (
                <img
                  src={`http://localhost:5000/uploads/${amenity.amenity_image}`}
                  alt={amenity.amenity_name}
                  className="amenity-image"
                />
              )}
              <h3>{amenity.amenity_name}</h3>
              <p>{amenity.description}</p>
              <p>
                <strong>Schedule:</strong> {amenity.availability_schedule}
              </p>
              <p>
                <strong>Rules:</strong> {amenity.rules_and_regulations}
              </p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default DisplayAmenities;
