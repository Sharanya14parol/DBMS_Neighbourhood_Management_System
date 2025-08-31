//StaffList.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Staff.css";

const StaffList = () => {
  const [staffList, setStaffList] = useState([]);

  useEffect(() => {
    // Fetch staff details when the component mounts
    const fetchStaff = async () => {
      try {
        const response = await axios.get("http://localhost:5000/staff/getAllStaff");
        setStaffList(response.data);
      } catch (error) {
        console.error("Error fetching staff:", error);
      }
    };
    fetchStaff();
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
              {/* <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="/vote-page">
                  Vote
                </a>
              </li>  */}
            </ul>
          </div>
        </div>
      </nav>
    <div className="staff-list-container">
      <h2>Staff List</h2>
      <table className="staff-table">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Role</th>
            <th>Contact Number</th>
            <th>Email</th>
            <th>Shift Timing</th>
          </tr>
        </thead>
        <tbody>
          {staffList.map((staff) => (
            <tr key={staff.staff_id}>
              <td>{staff.full_name}</td>
              <td>{staff.role}</td>
              <td>{staff.contact_no}</td>
              <td>{staff.email}</td>
              <td>{staff.shift_timing}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default StaffList;