const Doctor = require("../models/Doctor");
const Appointment = require("../models/Appointment");
const generateSlots = require("../utils/slotGenerator");

exports.getSlots = async(req,res)=>{

try{

const {doctorId,date} = req.query;

const doctor = await Doctor.findById(doctorId);

if(!doctor){
return res.status(404).json({message:"Doctor not found"});
}

const slots = generateSlots(
doctor.workingHoursStart,
doctor.workingHoursEnd,
doctor.slotDuration,
doctor.breakStart,
doctor.breakEnd
);

const bookedAppointments = await Appointment.find({
doctorId,
date
});

const bookedTimes = bookedAppointments.map(a=>a.time);

const result = slots.map(time=>({

time,
status: bookedTimes.includes(time)
? "booked"
: "available"

}));

res.json(result);

}catch(error){

res.status(500).json({error:error.message});

}

};