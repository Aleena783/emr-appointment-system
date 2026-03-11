const Appointment = require("../models/Appointment");
const Patient = require("../models/Patient");
const Doctor = require("../models/Doctor");
const User = require("../models/User");


/* ===============================
   CREATE APPOINTMENT (Receptionist)
================================ */
exports.createAppointment = async (req,res)=>{

try{

const {
doctorId,
date,
time,
patientType,
name,
mobile,
email,
purpose,
notes
} = req.body;

let patient;

// Existing patient
if(patientType === "existing"){

patient = await Patient.findOne({mobile});

if(!patient){
return res.status(404).json({
message:"Patient not found"
});
}

}

// New patient
else{

patient = new Patient({
name,
mobile,
email,
patientId: "P" + Date.now()
});

await patient.save();

}

const appointment = new Appointment({

doctorId,
patientId: patient._id,
date,
time,
purpose,
notes,
status:"booked"

});

await appointment.save();

res.json({
message:"Appointment booked successfully",
appointment
});

}catch(error){

if(error.code === 11000){
return res.status(400).json({
message:"Slot already booked"
});
}

res.status(500).json({error:error.message});

}

};


/* ===============================
   BOOK APPOINTMENT (User/Patient)
================================ */
exports.bookAppointment = async (req,res)=>{

try{

const {
doctorId,
date,
time,
purpose,
notes
} = req.body;

const userId = req.user.id;

// Get or create patient linked to user
let patient = await Patient.findOne({ userId: userId });

if(!patient){
// Create new patient linked to user
patient = new Patient({
name: req.user.name || "Patient",
mobile: "",
email: req.user.email,
patientId: "P" + Date.now(),
userId: userId
});
await patient.save();
}

const appointment = new Appointment({
doctorId,
patientId: patient._id,
userId: userId,
date,
time,
purpose,
notes,
status:"booked"
});

await appointment.save();

res.json({
message:"Appointment booked successfully",
appointment
});

}catch(error){

if(error.code === 11000){
return res.status(400).json({
message:"Slot already booked"
});
}

res.status(500).json({error:error.message});

}

};


/* ===============================
   GET MY APPOINTMENTS (User)
================================ */
exports.getMyAppointments = async (req,res)=>{

try{

const userId = req.user.id;

// Find patient linked to user
const patient = await Patient.findOne({ userId: userId });

if(!patient){
return res.json([]);
}

const appointments = await Appointment.find({ patientId: patient._id })
.populate("doctorId")
.populate("patientId");

res.json(appointments);

}catch(error){

res.status(500).json({
error:error.message
});

}

};


/* ===============================
   GET DOCTOR APPOINTMENTS
================================ */
exports.getDoctorAppointments = async (req,res)=>{

try{

const userId = req.user.id;

// Find the doctor profile linked to this user
const doctor = await Doctor.findOne({ userId: userId });

if(!doctor){
return res.json([]);
}

const appointments = await Appointment.find({ doctorId: doctor._id })
.populate("doctorId")
.populate("patientId");

res.json(appointments);

}catch(error){

res.status(500).json({
error:error.message
});

}

};


/* ===============================
   GET DOCTOR PROFILE
================================ */
exports.getDoctorProfile = async (req,res)=>{

try{

const userId = req.user.id;

// Find the doctor profile linked to this user
const doctor = await Doctor.findOne({ userId: userId });

if(!doctor){
return res.status(404).json({
message:"Doctor profile not found"
});
}

res.json(doctor);

}catch(error){

res.status(500).json({
error:error.message
});

}

};


/* ===============================
   GET DOCTOR STATS
================================ */
exports.getDoctorStats = async (req,res)=>{

try{

const userId = req.user.id;

// Find the doctor profile linked to this user
const doctor = await Doctor.findOne({ userId: userId });

if(!doctor){
return res.status(404).json({
message:"Doctor profile not found"
});
}

const today = new Date().toISOString().split('T')[0];

// Get today's appointments
const todayAppointments = await Appointment.find({ 
doctorId: doctor._id,
date: today
}).populate("patientId");

const totalAppointments = await Appointment.find({ doctorId: doctor._id });

const stats = {
todayTotal: todayAppointments.length,
todayCompleted: todayAppointments.filter(a => a.status === "arrived").length,
todayPending: todayAppointments.filter(a => a.status === "booked").length,
totalPatients: totalAppointments.length,
completedPatients: totalAppointments.filter(a => a.status === "arrived").length
};

res.json(stats);

}catch(error){

res.status(500).json({
error:error.message
});

}

};


/* ===============================
   GET ALL APPOINTMENTS
================================ */
exports.getAppointments = async (req,res)=>{

try{

const userRole = req.user.role;
const userId = req.user.id;

let appointments;

// Superadmin and Receptionist see all
if(userRole === "superadmin" || userRole === "receptionist"){
appointments = await Appointment.find()
.populate("doctorId")
.populate("patientId");
}
// Doctor sees their appointments
else if(userRole === "doctor"){
const doctor = await Doctor.findOne({ userId: userId });
if(doctor){
appointments = await Appointment.find({ doctorId: doctor._id })
.populate("doctorId")
.populate("patientId");
} else {
appointments = [];
}
}
// User/Patient sees their own appointments
else {
const patient = await Patient.findOne({ userId: userId });
if(patient){
appointments = await Appointment.find({ patientId: patient._id })
.populate("doctorId")
.populate("patientId");
} else {
appointments = [];
}
}

res.json(appointments);

}catch(error){

res.status(500).json({
error:error.message
});

}

};



/* ===============================
   UPDATE APPOINTMENT
================================ */
exports.updateAppointment = async (req,res)=>{

try{

const {id} = req.params;
const userRole = req.user.role;
const userId = req.user.id;

// Find the appointment first
const appointment = await Appointment.findById(id);

if(!appointment){
return res.status(404).json({
message:"Appointment not found"
});
}

// If user is not admin/receptionist, they can only update their own appointment
if(userRole === "user"){
let isOwner = false;

// Check by userId (appointments booked by user directly)
if(appointment.userId && appointment.userId.toString() === userId.toString()){
isOwner = true;
}

// Also check by patientId - find patient linked to this user
if(!isOwner){
const patient = await Patient.findOne({ userId: userId });
if(patient && appointment.patientId.toString() === patient._id.toString()){
isOwner = true;
}
}

if(!isOwner){
return res.status(403).json({
message:"Access denied - You can only update your own appointments"
});
}
}

const updatedAppointment = await Appointment.findByIdAndUpdate(
id,
req.body,
{new:true}
);

res.json({
message:"Appointment updated",
appointment: updatedAppointment
});

}catch(error){

res.status(500).json({
error:error.message
});

}

};



/* ===============================
   DELETE APPOINTMENT
================================ */
exports.deleteAppointment = async (req,res)=>{

try{

const {id} = req.params;

const appointment = await Appointment.findByIdAndDelete(id);

if(!appointment){
return res.status(404).json({
message:"Appointment not found"
});
}

res.json({
message:"Appointment deleted successfully"
});

}catch(error){

res.status(500).json({
error:error.message
});

}

};



/* ===============================
   MARK PATIENT AS ARRIVED
================================ */
exports.markArrived = async (req,res)=>{

try{

const {id} = req.params;

const appointment = await Appointment.findByIdAndUpdate(

id,
{status:"arrived"},
{new:true}

);

if(!appointment){
return res.status(404).json({
message:"Appointment not found"
});
}

res.json({
message:"Patient marked as arrived",
appointment
});

}catch(error){

res.status(500).json({
error:error.message
});

}

};
