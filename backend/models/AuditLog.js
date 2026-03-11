const mongoose = require("mongoose");

const auditSchema = new mongoose.Schema({

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
},

role:String,

action:String,

entity:String,

timestamp:{
type:Date,
default:Date.now
}

});

module.exports = mongoose.model("AuditLog",auditSchema);