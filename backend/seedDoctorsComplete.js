const mongoose = require("mongoose");
require("dotenv").config();

const Doctor = require("./models/Doctor");

const doctors = [
  {
    name: "Dr. Sarah Johnson",
    department: "Cardiology",
    specialization: "Interventional Cardiology",
    experience: 15,
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Michael Chen",
    department: "Neurology",
    specialization: "Clinical Neurology",
    experience: 12,
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 20,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Emily Williams",
    department: "Pediatrics",
    specialization: "General Pediatrics",
    experience: 10,
    workingHoursStart: "09:00",
    workingHoursEnd: "18:00",
    slotDuration: 15,
    breakStart: "12:30",
    breakEnd: "13:30"
  },
  {
    name: "Dr. James Brown",
    department: "Orthopedics",
    specialization: "Sports Medicine",
    experience: 18,
    workingHoursStart: "10:00",
    workingHoursEnd: "18:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Lisa Anderson",
    department: "Dermatology",
    specialization: "Cosmetic Dermatology",
    experience: 8,
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 10,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Robert Taylor",
    department: "General Medicine",
    specialization: "Internal Medicine",
    experience: 20,
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 15,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Jennifer Martinez",
    department: "Gynecology",
    specialization: "Obstetrics & Gynecology",
    experience: 14,
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. David Wilson",
    department: "Ophthalmology",
    specialization: "Cataract & LASIK Surgery",
    experience: 16,
    workingHoursStart: "10:00",
    workingHoursEnd: "18:00",
    slotDuration: 20,
    breakStart: "13:30",
    breakEnd: "14:30"
  },
  {
    name: "Dr. Amanda Lee",
    department: "Psychiatry",
    specialization: "Child & Adolescent Psychiatry",
    experience: 11,
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 30,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Christopher Garcia",
    department: "ENT",
    specialization: "Otology & Neurotology",
    experience: 9,
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 15,
    breakStart: "11:30",
    breakEnd: "12:30"
  },
  {
    name: "Dr. Jessica Moore",
    department: "Urology",
    specialization: "Robotic Urology",
    experience: 13,
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Daniel White",
    department: "Gastroenterology",
    specialization: "Hepatology",
    experience: 17,
    workingHoursStart: "10:00",
    workingHoursEnd: "18:00",
    slotDuration: 20,
    breakStart: "13:00",
    breakEnd: "14:00"
  },
  {
    name: "Dr. Rachel Thompson",
    department: "Endocrinology",
    specialization: "Diabetes & Thyroid Disorders",
    experience: 7,
    workingHoursStart: "09:00",
    workingHoursEnd: "17:00",
    slotDuration: 15,
    breakStart: "12:30",
    breakEnd: "13:30"
  },
  {
    name: "Dr. Kevin Harris",
    department: "Pulmonology",
    specialization: "Sleep Medicine",
    experience: 19,
    workingHoursStart: "08:00",
    workingHoursEnd: "16:00",
    slotDuration: 15,
    breakStart: "12:00",
    breakEnd: "13:00"
  },
  {
    name: "Dr. Michelle Clark",
    department: "Nephrology",
    specialization: "Kidney Transplantation",
    experience: 21,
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
    console.log(`Created ${createdDoctors.length} doctors with specialization and experience`);
    
    console.log("Doctors seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding doctors:", error);
    process.exit(1);
  }
};

seedDoctors();

