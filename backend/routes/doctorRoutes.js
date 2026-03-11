const express = require("express");
const router = express.Router();

const Doctor = require("../models/Doctor");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// Create doctor
router.post(
"/",
authMiddleware,
roleMiddleware("superadmin"),
async (req,res)=>{
try{

const doctor = new Doctor(req.body);

await doctor.save();

res.json({
message:"Doctor created successfully",
doctor
});

}catch(error){
res.status(500).json({error:error.message});
}
}
);

// Get all doctors
router.get("/", async (req,res)=>{
try{

const doctors = await Doctor.find();

res.json(doctors);

}catch(error){
res.status(500).json({error:error.message});
}
});

module.exports = router;

