const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

mobile:{
type:String,
required:false
},

email:{
type:String
},

patientId:{
type:String,
unique:true
},

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
unique:true,
sparse:true
}

},{timestamps:true});

module.exports = mongoose.model("Patient",patientSchema);
