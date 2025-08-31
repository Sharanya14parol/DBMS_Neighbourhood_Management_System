//AnnoucementDisplay.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Event.css";

function AnnouncementDisplay() {
  const [annoucements, setAnnoucements] = useState([]);
  const [expandedAnnoucementId, setExpandedAnnoucementId] = useState(null); // Track expanded event ID
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/getannouncements"
        ); // Update URL as needed
        setAnnoucements(response.data);
      } catch (error) {
        console.error("Error fetching announcements:", error);
        setErrorMessage(
          "Failed to load announcements. Please try again later."
        );
      }
    };

    fetchAnnouncements();
  }, []);

  // Function to toggle expanded state for a specific announcement
  const toggleReadMore = (id) => {
    setExpandedAnnoucementId((prevId) => (prevId === id ? null : id));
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
                <a className="nav-link active" aria-current="page" href="/resident-home">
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
                <a className="nav-link" href="#">
                  Amenities
                </a>
              </li>
              {/* <li className="nav-item">
                <a className="nav-link" href="/vote-page">
                  Vote
                </a>
              </li> */}
            </ul>
          </div>
        </div>
      </nav>

      {/* Announcements Section */}
      <div className="events-container">
        <h2 className="events-title">Announcements</h2>
        <p className="events-description">
          "Stay informed about official meetings and important discussions
          within our community. Explore upcoming formal gatherings where
          neighbors collaborate on decisions and initiatives. Join us to shape
          the future of our neighborhood through thoughtful participation and
          engagement!"
        </p>
        {errorMessage && <p className="error-message">{errorMessage}</p>}
        <div className="events-list">
  {annoucements.map((announcement) => (
    <div className="event-item" key={announcement.id}>
      <div className="event-date">
        <p className="event-day">
          {new Date(announcement.date_posted).getDate()}
        </p>
        <p className="event-month">
          {new Date(announcement.date_posted).toLocaleString("default", {
            month: "long",
          })}
        </p>
      </div>
      <div className="event-info">
        <h3>{announcement.title}</h3>
        <p>
          {/* Display full content only if expandedEventId matches the current announcement's id */}
          {expandedAnnoucementId === announcement.id
            ? announcement.content || "No content available"
            : announcement.content
            ? `${announcement.content.slice(0, 50)}...`
            : "No content available"}
        </p>
      </div>
      <button
        className="read-more-btn"
        onClick={() => toggleReadMore(announcement.id)} // Use announcement.id here
      >
        {expandedAnnoucementId === announcement.id ? "Show Less" : "Read More"}
      </button>
    </div>
  ))}
</div>

      </div>
    </>
  );
}

export default AnnouncementDisplay;