const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");
const Appointment = require("../models/Appointment");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Get all patients
router.get("/", authMiddleware, roleMiddleware("receptionist", "superadmin"), async (req, res) => {
  try {
    const patients = await Patient.find().sort({ createdAt: -1 });
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new patient
router.post("/", authMiddleware, roleMiddleware("receptionist", "superadmin"), async (req, res) => {
  try {
    const { name, mobile, email, dateOfBirth, gender, address } = req.body;
    const patient = new Patient({ name, mobile, email, dateOfBirth, gender, address, patientId: "P" + Date.now() });
    await patient.save();
    res.json({ message: "Patient created successfully", patient });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update patient
router.put("/:id", authMiddleware, roleMiddleware("receptionist", "superadmin"), async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.json({ message: "Patient updated successfully", patient });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete patient
router.delete("/:id", authMiddleware, roleMiddleware("superadmin"), async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    res.json({ message: "Patient deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get patient by ID with appointments
router.get("/:id", authMiddleware, roleMiddleware("receptionist", "superadmin", "doctor"), async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) return res.status(404).json({ message: "Patient not found" });
    const appointments = await Appointment.find({ patientId: patient._id }).populate("doctorId").sort({ date: -1 });
    res.json({ patient, appointments });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Search patients
router.get("/search", authMiddleware, roleMiddleware("receptionist", "superadmin", "doctor"), async (req, res) => {
  try {
    const { q } = req.query;
    const patients = await Patient.find({
      $or: [
        { name: { $regex: q, $options: "i" } },
        { mobile: { $regex: q, $options: "i" } },
        { email: { $regex: q, $options: "i" } }
      ]
    }).limit(10);
    res.json(patients);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

