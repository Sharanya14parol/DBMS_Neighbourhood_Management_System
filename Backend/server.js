const express = require("express");
const path=require("path")
require("dotenv").config();
const app = express();
const db = require("./config/db"); // Import your database configuration (e.g., MySQL or other database connection)
const authRoutes = require("./routes/authRoutes");
const eventRoutes = require("./routes/eventRoutes");
const announcementRoutes = require("./routes/announcementRoutes");
const maintenanceRoutes = require("./routes/maintenanceRoutes");
const contactRoutes = require("./routes/contactRoutes");
const electionRoutes = require("./routes/electionRoutes");
const amenityRoutes = require("./routes/amenityRoutes");
const staffRoutes = require("./routes/staffRoutes");
const bodyParser = require('body-parser');
const candidateRoutes = require('./routes/candidateRoutes');
const cors=require("cors");
// Middleware to parse incoming requests with JSON payloads
app.use(express.json());
app.use(bodyParser.json());
app.use(cors());
// Routes setup
const JWT_SECRET = "your_jwt_secret_key";
app.use(express.urlencoded({ extended: true }));
// Routes setup
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(authRoutes); // For authentication (login, register)
app.use("/api", eventRoutes); // For event management (create, view events)
app.use("/maintenance", maintenanceRoutes); // For maintenance fee management (add, view, update)
app.use("/api", contactRoutes); // For contact page (send messages, view messages)
 // For elections (candidate management, voting)
 app.use(amenityRoutes);
app.use("/staff", staffRoutes); 
app.use("/api", announcementRoutes); // For announcements (add, view)
app.use('/api/candidates', candidateRoutes);
app.use("/api/election", electionRoutes);
// For amenities (add, view amenities)

// Error handling middleware for 404 - Not Found
app.use((req, res, next) => {
  const error = new Error("Not Found");
  error.status = 404;
  next(error);
});

// Error handling middleware for other errors
app.use((error, req, res, next) => {
  res.status(error.status || 500).json({
    message: error.message,
    stack:
      process.env.NODE_ENV === "development"
        ? error.stack
        : "No stack trace available",
  });
});

// Establishing database connection and starting the server
db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
    process.exit(1); // Exit the application if the database connection fails
  } else {
    console.log("Database connected successfully");
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`)); // Start the server if DB is connected
  }
});
//server.js

