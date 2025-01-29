const db = require("../config/db");

// Add a new amenity
const addAmenity = (req, res) => {
  const {
    amenityName,
    description,
    availabilitySchedule,
    rulesAndRegulations,
  } = req.body;

  const amenityImage = req.file ? req.file.filename : null;

  const sql =
    "INSERT INTO Amenity (amenity_name, description, availability_schedule, rules_and_regulations, amenity_image) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [amenityName, description, availabilitySchedule, rulesAndRegulations, amenityImage],
    (err) => {
      if (err) {
        return res.status(400).json({ error: err.message });
      }

      res.status(201).json({ message: "Amenity added successfully" });
    }
  );
};

// Get all amenities
const getAllAmenities = (req, res) => {
  const sql = "SELECT * FROM Amenity";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

module.exports = { addAmenity, getAllAmenities };
