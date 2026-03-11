const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({

doctorId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Doctor",
required:true
},

patientId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Patient",
required:true
},

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

date:{
type:String,
required:true
},

time:{
type:String,
required:true
},

purpose:{
type:String
},

notes:{
type:String
},

status:{
type:String,
enum:["booked","arrived","cancelled"],
default:"booked"
}

},{timestamps:true});

// Prevent double booking
appointmentSchema.index(
{doctorId:1,date:1,time:1},
{unique:true}
);

module.exports = mongoose.model("Appointment",appointmentSchema);
