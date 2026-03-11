const Doctor = require("../models/Doctor");

exports.getDoctors = async(req,res)=>{

try{

const doctors = await Doctor.find();

res.json(doctors);

}catch(error){

res.status(500).json({error:error.message});

}

};