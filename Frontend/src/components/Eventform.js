// import React, { useState } from 'react';
// import axios from 'axios';
// import './EventForm.css';

// const EventForm = () => {
//   const [eventTitle, setEventTitle] = useState('');
//   const [eventDate, setEventDate] = useState(''); // Expecting DD-MM-YYYY format
//   const [eventTime, setEventTime] = useState(''); // Expecting HH:MM AM/PM format
//   const [location, setLocation] = useState('');
//   const [description, setDescription] = useState('');
//   const [successMessage, setSuccessMessage] = useState('');
//   const [errorMessage, setErrorMessage] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const newEvent = {
//       event_title: eventTitle,
//       event_date: eventDate, // Send as entered (DD-MM-YYYY)
//       event_time: eventTime, // Send as entered (HH:MM AM/PM)
//       location,
//       description,
//     };

//     try {
//       const response = await axios.post('http://localhost:5000/api/events', newEvent, {
//         headers: {
//           'Content-Type': 'application/json',
//         },
//       });
//       setSuccessMessage(response.data.message || 'Event added successfully!');
//       setErrorMessage('');
//       // Clear the form fields after successful submission
//       setEventTitle('');
//       setEventDate('');
//       setEventTime('');
//       setLocation('');
//       setDescription('');
//     } catch (error) {
//       console.error('Axios Error:', error.response?.data || error.message);
//       setErrorMessage(error.response?.data?.error || 'Failed to add event. Please try again.');
//       setSuccessMessage('');
//     }
//   };

//   return (
//     <>  <nav className="navbar navbar-expand-lg navbarEvent">
//     <div className="container-fluid">
//       <a className="navbar-brand" href="#">
//         Skyline Heights
//       </a>
//       <button
//         className="navbar-toggler"
//         type="button"
//         data-bs-toggle="collapse"
//         data-bs-target="#navbarSupportedContent"
//         aria-controls="navbarSupportedContent"
//         aria-expanded="false"
//         aria-label="Toggle navigation"
//       >
//         <span className="navbar-toggler-icon"></span>
//       </button>
//       <div className="collapse navbar-collapse" id="navbarSupportedContent">
//         <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//           <li className="nav-item">
//             <a className="nav-link active" aria-current="page" href="/">
//               Home
//             </a>
//           </li>
//         </ul>
//       </div>
//     </div>
//   </nav>
//     <div className="event-container">
//       <div className="admin-form-container">
//         <h2>Add Event</h2>
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             value={eventTitle}
//             onChange={(e) => setEventTitle(e.target.value)}
//             placeholder="Event Title"
//             required
//           />
//           <input
//             type="text"
//             value={eventDate}
//             onChange={(e) => setEventDate(e.target.value)}
//             placeholder="Date (DD-MM-YYYY)"
//             required
//           />
//           <input
//             type="text"
//             value={eventTime}
//             onChange={(e) => setEventTime(e.target.value)}
//             placeholder="Time (HH:MM AM/PM)"
//             required
//           />
//           <input
//             type="text"
//             value={location}
//             onChange={(e) => setLocation(e.target.value)}
//             placeholder="Location"
//             required
//           />
//           <textarea
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             placeholder="Event Description"
//             required
//           />
//           {successMessage && <div className="success-message">{successMessage}</div>}
//           {errorMessage && <div className="error-message">{errorMessage}</div>}
//           <button type="submit">Add Event</button>
//         </form>
//       </div>
//     </div>
//     </>
//   );
// };

// export default EventForm;
import React, { useState } from 'react';
import axios from 'axios';
import './EventForm.css';

const EventForm = () => {
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTime, setEventTime] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newEvent = {
      event_title: eventTitle,
      event_date: eventDate,
      event_time: eventTime,
      location,
      description,
      additional_details: additionalDetails,
    };

    try {
      const response = await axios.post('http://localhost:5000/api/events', newEvent, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      setSuccessMessage(response.data.message || 'Event added successfully!');
      setErrorMessage('');
      setEventTitle('');
      setEventDate('');
      setEventTime('');
      setLocation('');
      setDescription('');
      setAdditionalDetails('');
    } catch (error) {
      console.error('Axios Error:', error.response?.data || error.message);
      setErrorMessage(error.response?.data?.error || 'Failed to add event. Please try again.');
      setSuccessMessage('');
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
                <a className="nav-link" href="/contact-messages">
                  Contact
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/guidelines">
                  Community Guidelines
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
              {/* <li className="nav-item">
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
                <a className="nav-link" href="#">
                 Result
                </a>
              </li> */}
            </ul>
          </div>
        </div>
      </nav>
    <div className="event-container">
      <div className="admin-form-container">
        <h2>Add Event</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={eventTitle}
            onChange={(e) => setEventTitle(e.target.value)}
            placeholder="Event Title"
            required
          />
          <input
            type="text"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            placeholder="Date (DD-MM-YYYY)"
            required
          />
          <input
            type="text"
            value={eventTime}
            onChange={(e) => setEventTime(e.target.value)}
            placeholder="Time (HH:MM AM/PM)"
            required
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Event Description"
            required
          />
          <textarea
            value={additionalDetails}
            onChange={(e) => setAdditionalDetails(e.target.value)}
            placeholder="Additional Details"
            required
          />
          {successMessage && <div className="success-message">{successMessage}</div>}
          {errorMessage && <div className="error-message">{errorMessage}</div>}
          <button type="submit">Add Event</button>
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

export default EventForm;
