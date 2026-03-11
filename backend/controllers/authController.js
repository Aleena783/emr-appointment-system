const User = require("../models/User");
const Doctor = require("../models/Doctor");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// REGISTER USER
exports.register = async (req, res) => {
try {

const { name, email, password, role, department, specialization, experience, workingHoursStart, workingHoursEnd } = req.body;

const existingUser = await User.findOne({ email });

if (existingUser) {
return res.status(400).json({ message: "User already exists" });
}

const hashedPassword = await bcrypt.hash(password, 10);

const user = new User({
name,
email,
password: hashedPassword,
role
});

await user.save();

// If registering as doctor, create doctor profile
if (role === "doctor") {
const doctor = new Doctor({
userId: user._id,
name: name,
department: department || "General Medicine",
specialization: specialization || "General Practice",
experience: experience || 0,
workingHoursStart: workingHoursStart || "09:00",
workingHoursEnd: workingHoursEnd || "17:00",
slotDuration: 15
});

await doctor.save();
}

res.json({
message: "User created successfully"
});

} catch (error) {
res.status(500).json({ error: error.message });
}
};


// ADD DOCTOR (Receptionist only)
exports.addDoctor = async (req, res) => {
try {
const { name, email, password, department, specialization, experience, workingHoursStart, workingHoursEnd, slotDuration, breakStart, breakEnd } = req.body;

const existingUser = await User.findOne({ email });
if (existingUser) {
return res.status(400).json({ message: "User already exists with this email" });
}

const hashedPassword = await bcrypt.hash(password, 10);

const user = new User({
name,
email,
password: hashedPassword,
role: "doctor"
});

await user.save();

const doctor = new Doctor({
userId: user._id,
name: name,
department: department || "General Medicine",
specialization: specialization || "General Practice",
experience: experience || 0,
workingHoursStart: workingHoursStart || "09:00",
workingHoursEnd: workingHoursEnd || "17:00",
slotDuration: slotDuration || 15,
breakStart,
breakEnd
});

await doctor.save();

res.json({
message: "Doctor added successfully",
doctor: {
_id: doctor._id,
name: doctor.name,
department: doctor.department,
specialization: doctor.specialization
}
});

} catch (error) {
res.status(500).json({ error: error.message });
}
};


// LOGIN USER
exports.login = async (req, res) => {
try {

const { email, password } = req.body;

const user = await User.findOne({ email });

if (!user) {
return res.status(404).json({ message: "User not found" });
}

const isMatch = await bcrypt.compare(password, user.password);

if (!isMatch) {
return res.status(401).json({ message: "Invalid password" });
}

const accessToken = jwt.sign(
{ id: user._id, role: user.role, name: user.name, email: user.email },
process.env.JWT_SECRET,
{ expiresIn: "15m" }
);

const refreshToken = jwt.sign(
{ id: user._id, role: user.role, name: user.name, email: user.email },
process.env.JWT_REFRESH_SECRET,
{ expiresIn: "7d" }
);

res.json({
accessToken,
refreshToken,
role: user.role,
name: user.name,
email: user.email
});

} catch (error) {
res.status(500).json({ error: error.message });
}
};

