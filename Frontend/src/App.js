import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import ResidentRegistration from './components/ResidentRegistration';
import CandidateRegistration from './components/CandidateRegistration';
import EventDisplay from './components/EventDisplay';
import AdminForm from './components/AdminForm';
import EventForm from './components/Eventform';
import MainHomePage from './components/AdminHomePage';
import ResidentHomePage from './components/ResidentHomePage';
import Contact from './components/Contact';
import AnnouncementDisplay from './components/AnnouncementDisplay';
import AnnouncementForm from './components/AnnouncementForm';
import CommunityGuidelines from './components/guidelines';
import Footer from './components/Footer';
import ContactMessages from './components/ContactMessages';
import Amenity from './components/Amenity'
import StaffList from './components/StaffList';
import VotePage from './components/VotePage';
import DisplayAmenities from './components/DisplayAmenities';
import WinnerPage from './components/WinnerPage';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
//app.js
import StaffForm from "./components/StaffForm";

function App() {
  return (
    <Router>
      <>
        {/* Define routes for navigation */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/resident-registration" element={<ResidentRegistration />} />
          <Route path="/guidelines" element={<CommunityGuidelines />} />
          <Route path="/eventdisplay" element={<EventDisplay />} />
          <Route path="/admin" element={<AdminForm />} />
          <Route path="/eventform" element={<EventForm />} />
          <Route path="/admin-home" element={<MainHomePage />} />
          <Route path="/resident-home" element={<ResidentHomePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/announcement-display" element={<AnnouncementDisplay />} />
          <Route path="/announcement-form" element={<AnnouncementForm />} />
          <Route path="/staff-form" element={<StaffForm />} />
          <Route path="/candidate-registration" element={<CandidateRegistration />} />
          <Route path="/contact-messages" element={<ContactMessages />} />
          <Route path="/add-amenity" element={<Amenity />} />
          <Route path="/staff-display" element={<StaffList />} />
          <Route path="/vote-page" element={<VotePage />} />
          <Route path="/display-amenities" element={<DisplayAmenities />} />
          <Route path="/winner-page" element={<WinnerPage />} />
        </Routes>

        {/* Footer and Donation are constant across pages */}
        <Footer />
    
      </>
    </Router>
  );
}

export default App;
