const express = require("express");
const router = express.Router();

const appointmentController = require("../controllers/appointmentController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");


/* Create Appointment - Receptionist/Superadmin */
router.post(
"/",
authMiddleware,
roleMiddleware("receptionist","superadmin"),
appointmentController.createAppointment
);

/* Create Appointment - User/Patient */
router.post(
"/book",
authMiddleware,
roleMiddleware("user","receptionist","superadmin"),
appointmentController.bookAppointment
);



/* Get All Appointments - Based on role */
router.get(
"/",
authMiddleware,
roleMiddleware("receptionist","superadmin","doctor","user"),
appointmentController.getAppointments
);


/* Get User's Appointments */
router.get(
"/my-appointments",
authMiddleware,
appointmentController.getMyAppointments
);

/* Get Doctor's Appointments */
router.get(
"/doctor-appointments",
authMiddleware,
roleMiddleware("doctor","superadmin"),
appointmentController.getDoctorAppointments
);

/* Get Doctor Profile */
router.get(
"/doctor-profile",
authMiddleware,
roleMiddleware("doctor"),
appointmentController.getDoctorProfile
);

/* Get Doctor Stats */
router.get(
"/doctor-stats",
authMiddleware,
roleMiddleware("doctor"),
appointmentController.getDoctorStats
);


/* Update Appointment - User can cancel own, Receptionist/Superadmin can update any */
router.put(
"/:id",
authMiddleware,
roleMiddleware("user","receptionist","superadmin"),
appointmentController.updateAppointment
);


/* Delete Appointment */
router.delete(
"/:id",
authMiddleware,
roleMiddleware("receptionist","superadmin"),
appointmentController.deleteAppointment
);


/* Mark Patient Arrived */
router.post(
"/:id/arrive",
authMiddleware,
roleMiddleware("receptionist","superadmin","doctor"),
appointmentController.markArrived
);


module.exports = router;
