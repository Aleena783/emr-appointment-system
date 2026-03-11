const mongoose = require("mongoose");
require("dotenv").config();

const Doctor = require("./models/Doctor");

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    department: "Cardiology",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Michael Chen",
    department: "Neurology",
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 20,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Emily Williams",
    department: "Pediatrics",
    workingHoursStart: "09:00",
    workingHoursEnd: "18:00",
    slotDuration: 15,
    breakStart: "12:30",
    breakEnd: "13:30"
  },
  {
    name: "Dr. James Brown",
    department: "Orthopedics",
    workingHoursStart: "10:00",
    workingHoursEnd: "18:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Lisa Anderson",
    department: "Dermatology",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 10,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Robert Taylor",
    department: "General Medicine",
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 15,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Jennifer Martinez",
    department: "Gynecology",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. David Wilson",
    department: "Ophthalmology",
    workingHoursStart: "10:00",
    workingHoursEnd: "18:00",
    slotDuration: 20,
    breakStart: "13:30",
    breakEnd: "14:30"
  },
  {
    name: "Dr. Amanda Lee",
    department: "Psychiatry",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 30,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Christopher Garcia",
    department: "ENT",
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 15,
    breakStart: "11:30",
    breakEnd: "12:30"
  },
  {
    name: "Dr. Jessica Moore",
    department: "Urology",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Daniel White",
    department: "Gastroenterology",
    workingHoursStart: "10:00",
    workingHoursEnd: "18:00",
    slotDuration: 20,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Rachel Thompson",
    department: "Endocrinology",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "12:30",
    breakEnd: "13:30"
  },
  {
    name: "Dr. Kevin Harris",
    department: "Pulmonology",
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 15,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Michelle Clark",
    department: "Nephrology",
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  }
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/emr_appointment");
    
    // Clear existing doctors
    await Doctor.deleteMany({});
    console.log("Cleared existing doctors");
    
    // Insert new doctors
    const createdDoctors = await Doctor.insertMany(doctors);
    console.log(`Created ${createdDoctors.length} doctors`);
    
    console.log("Doctors seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding doctors:", error);
    process.exit(1);
  }
};

seedDoctors();

