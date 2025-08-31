// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./ContactMessages.css";

// const ContactMessages = () => {
//   const [messages, setMessages] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const response = await axios.get("http://localhost:5000/api/getcontacts");
//         setMessages(response.data);
//         setLoading(false);
//       } catch (err) {
//         setError("Failed to load messages. Please try again later.");
//         setLoading(false);
//       }
//     };

//     fetchMessages();
//   }, []);

//   return (
//     <div className="container">
//       <header className="header">
//         <h1>Skyline Heights</h1>
//         <nav>
//           <ul className="nav-links">
//             <li>Home</li>
//             <li>View Events</li>
//             <li>View Announcements</li>
//             <li>Community Guidelines</li>
//           </ul>
//         </nav>
//       </header>

//       <div className="messages-container">
//         <h2>Contact Messages</h2>
//         {loading && <p>Loading messages...</p>}
//         {error && <p className="error">{error}</p>}
//         {!loading && messages.length === 0 && <p>No messages to display.</p>}
//         {!loading && messages.length > 0 && (
//           <table className="messages-table">
//             <thead>
//               <tr>
//                 <th>Resident Name</th>
//                 <th>Email</th>
//                 <th>Contact Number</th>
//                 <th>Subject</th>
//                 <th>Message</th>
//                 <th>Date Sent</th>
//               </tr>
//             </thead>
//             <tbody>
//               {messages.map((message) => (
//                 <tr key={message.contact_id}>
//                   <td>{message.name}</td>
//                   <td>{message.email}</td>
//                   <td>{message.contactNumber}</td>
//                   <td>{message.subject}</td>
//                   <td>{message.message}</td>
//                   <td>{new Date(message.date_sent).toLocaleString()}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ContactMessages;
//contactMessages.js frontend
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ContactMessages.css";

const ContactMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/getcontacts");
        setMessages(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to load messages. Please try again later.");
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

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
                <a className="nav-link" href="/winner-page">
                 Result
                </a>
              </li> */}
            </ul>
          </div>
        </div>
      </nav>

      <div className="messages-container">
        <h2>Contact Messages</h2>
        {loading && <p>Loading messages...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && messages.length === 0 && <p>No messages to display.</p>}
        {!loading && messages.length > 0 && (
          <table className="messages-table">
            <thead>
              <tr>
                <th>Resident Name</th>
                <th>Email</th>
                <th>Contact Number</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Date Sent</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((message) => (
                <tr key={message.contact_id}>
                  <td>{message.name}</td>
                  <td>{message.email}</td>
                  <td>{message.contactNumber}</td>
                  <td>{message.subject}</td>
                  <td>{message.message}</td>
                  <td>{new Date(message.date_sent).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      </>
  );
};

export default ContactMessages;
