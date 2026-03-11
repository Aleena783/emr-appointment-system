const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

name:{
type:String,
required:true
},

department:{
type:String,
required:true
},

specialization:{
type:String,
required:true
},

experience:{
type:Number,
required:true,
default:0
},

workingHoursStart:{
type:String,
required:true
},

workingHoursEnd:{
type:String,
required:true
},

slotDuration:{
type:Number,
default:15
},

breakStart:{
type:String
},

breakEnd:{
type:String
}

},{timestamps:true});

module.exports = mongoose.model("Doctor",doctorSchema);

