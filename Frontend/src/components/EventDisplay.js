// //EventDisplay.js
// import React, { useState, useEffect } from "react";
// import './Event.css';

// function EventDisplay() {
//   const [events, setEvents] = useState([]);

//   useEffect(() => {
//     // Fetch data from the backend API
//     fetch('http://localhost:5000/api/getevents')
//       .then(response => response.json())
//       .then(data => setEvents(data))
//       .catch(err => console.error('Error fetching events:', err));
//   }, []);

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbarEvent">
//         <div className="container-fluid">
//           <a className="navbar-brand" href="#">
//             Skyline Heights
//           </a>
//           <button
//             className="navbar-toggler"
//             type="button"
//             data-bs-toggle="collapse"
//             data-bs-target="#navbarSupportedContent"
//             aria-controls="navbarSupportedContent"
//             aria-expanded="false"
//             aria-label="Toggle navigation"
//           >
//             <span className="navbar-toggler-icon"></span>
//           </button>
//           <div className="collapse navbar-collapse" id="navbarSupportedContent">
//             <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/resident-home">
//                   Home
//                 </a>
//               </li>   
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/announcement-display">
//                   View Announcements
//                 </a>
//               </li> 
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/staff-display">
//                   Staff
//                 </a>
//               </li> 
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/contact">
//                   Contact
//                 </a>
//               </li> 
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/guidelines">
//                   View Community Guidelines
//                 </a>
//               </li> 
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/display-amenities">
//                   Amenities
//                 </a>
//               </li> 
//               <li className="nav-item">
//                 <a className="nav-link active" aria-current="page" href="/vote-page">
//                   Vote
//                 </a>
//               </li> 
//             </ul>
//           </div>
//         </div>
//       </nav>

//       {/* Event section */}
//       <div className="events-container">
//         <h2 className="events-title">Events</h2>
//         <p className="events-description">
//           "Explore our Community Events Page for upcoming gatherings, activities, and celebrations that foster connection and engagement among neighbors. Join us in building a vibrant community together!"
//         </p>
//         <div className="events-list">
//           {events.length > 0 ? (
//             events.map(event => (
//               <div className="event-item" key={event.id}>
//                 <div className="event-date">
//                   <p className="event-day">{new Date(event.event_date).getDate()}</p>
//                   <p className="event-month">{new Date(event.event_date).toLocaleString('default', { month: 'long' })}</p>
//                 </div>
//                 <div className="event-info">
//                   <h3>{event.event_title}</h3>
//                   <p>{event.description}</p>
//                   <p>{event.location}</p>
//                 </div>
//                 <button className="read-more-btn">Read More</button>
//               </div>
//             ))
//           ) : (
//             <p>No events available.</p>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }

// export default EventDisplay;
import React, { useState, useEffect } from 'react';
import './Event.css';

function EventDisplay() {
  const [events, setEvents] = useState([]);
  const [expandedEventIds, setExpandedEventIds] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/getevents')
      .then(response => response.json())
      .then(data => setEvents(data))
      .catch(err => console.error('Error fetching events:', err));
  }, []);

  const toggleReadMore = (eventId) => {
    setExpandedEventIds((prev) =>
      prev.includes(eventId) ? prev.filter(id => id !== eventId) : [...prev, eventId]
    );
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
                    <a className="nav-link active" aria-current="page" href="/announcement-display">
                      View Announcements
                    </a>
                  </li> 
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/staff-display">
                      Staff
                    </a>
                  </li> 
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/contact">
                      Contact
                    </a>
                  </li> 
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/guidelines">
                      View Community Guidelines
                    </a>
                  </li> 
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/display-amenities">
                      Amenities
                    </a>
                  </li> 
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/vote-page">
                      Vote
                    </a>
                  </li> 
                </ul>
              </div>
            </div>
          </nav>
    <div className="events-container">
      <h2 className="events-title">Events</h2>
      <div className="events-list">
        {events.length > 0 ? (
          events.map(event => (
            <div className="event-item" key={event.id}>
              <div className="event-date">
                <p className="event-day">{new Date(event.event_date).getDate()}</p>
                <p className="event-month">{new Date(event.event_date).toLocaleString('default', { month: 'long' })}</p>
              </div>
              <div className="event-info">
                <h3>{event.event_title}</h3>
                <p>{event.description}</p>
                <p>{event.location}</p>
                {expandedEventIds.includes(event.id) && (
                  <p className="additional-text">{event.additional_details || "No additional details available."}</p>
                )}
              </div>
              <button onClick={() => toggleReadMore(event.id)} className="read-more-btn">
                {expandedEventIds.includes(event.id) ? "Show Less" : "Read More"}
              </button>
            </div>
          ))
        ) : (
          <p>No events available.</p>
        )}
      </div>
    </div>
    </>
  );
}

export default EventDisplay;
