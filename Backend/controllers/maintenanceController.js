// const db = require('../config/db');

// // Add a new maintenance payment
// const addMaintenancePayment = (req, res) => {
//   const { resident_id, amount } = req.body;
//   const sql = 'INSERT INTO Maintenance (resident_id, amount, payment_status) VALUES (?, ?, ?)';
//   db.query(sql, [resident_id, amount, 'Pending'], (err) => {
//     if (err) return res.status(400).json({ error: err });
//     res.status(201).json({ message: 'Maintenance payment added' });
//   });
// };

// // Get all maintenance payments
// const getAllMaintenancePayments = (req, res) => {
//   const sql = 'SELECT * FROM Maintenance ORDER BY payment_date DESC';
//   db.query(sql, (err, results) => {
//     if (err) return res.status(500).json({ error: err });
//     res.status(200).json(results);
//   });
// };

// // Update the payment status of a maintenance payment
// const updatePaymentStatus = (req, res) => {
//   const { maintenance_id, status } = req.body;
//   const sql = 'UPDATE Maintenance SET payment_status = ? WHERE maintenance_id = ?';
//   db.query(sql, [status, maintenance_id], (err) => {
//     if (err) return res.status(500).json({ error: err });
//     res.status(200).json({ message: 'Payment status updated' });
//   });
// };

// module.exports = { addMaintenancePayment, getAllMaintenancePayments, updatePaymentStatus };
