import React from "react";

function MainHomePage() {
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
                <a className="nav-link" href="/eventform">
                  Add Events
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/EventDisplay">
                  View Events
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/announcement-form">
                  Add Announcements
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/announcement-display">
                  View Announcements
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/staff-form">
                  Add staff
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/staff-display">
                  View staff
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/add-amenity">
                  Add Amenities
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/display-amenities">
                  View Amenities
                </a>
              </li>
               <li className="nav-item">
                <a className="nav-link" href="/candidate-registration">
                  Add Candidate
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/vote-page">
                  Vote
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/winner-page">
                  Result
                </a>
              </li> 
               <li className="nav-item">
                <a className="nav-link" href="/contact-messages">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/guidelines">
                  Community Guidelines
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="content">
        <div className="welcome-section">
          <img
            src="/skyline.jpeg"
            style={{ width: "100%", height: "auto" }}
            alt="Skyline Heights"
          />

          <div className="text-content">
            <h2>Welcome to Skyline Heights</h2>
            <p>
              Discover modern living in our spacious, beautifully designed
              apartments. Each unit is thoughtfully crafted with contemporary
              finishes, offering open floor plans, large windows for natural
              light, and stunning city or garden views. Enjoy top-notch
              amenities, including a fully equipped gym, rooftop lounge, and
              24/7 security. Located in the heart of the city, our apartments
              provide easy access to shopping, dining, and entertainment.{" "}
            </p>
          </div>
        </div>

        <div className="quote-section">
          <p className="quote"></p>
        </div>
      </main>
    </>
  );
}

export default MainHomePage;
