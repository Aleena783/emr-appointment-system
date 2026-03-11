const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("EMR Appointment System API");
});

const authRoutes = require("./routes/authRoutes");

app.use("/api/auth",authRoutes);

const doctorRoutes = require("./routes/doctorRoutes");

app.use("/api/doctors",doctorRoutes);

const slotRoutes = require("./routes/slotRoutes");

app.use("/api/slots",slotRoutes);

const appointmentRoutes = require("./routes/appointmentRoutes");

app.use("/api/appointments",appointmentRoutes);

const patientRoutes = require("./routes/patientRoutes");

app.use("/api/patients",patientRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});