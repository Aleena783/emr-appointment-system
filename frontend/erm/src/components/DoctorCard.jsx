import React from "react";
import { Link } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  // Get department-specific color
  const getDepartmentColor = (department) => {
    const colors = {
      Cardiology: "from-red-400 to-pink-500",
      Neurology: "from-purple-400 to-indigo-500",
      Pediatrics: "from-green-400 to-teal-500",
      Orthopedics: "from-orange-400 to-red-500",
      Dermatology: "from-pink-400 to-rose-500",
      "General Medicine": "from-blue-400 to-cyan-500",
      Gynecology: "from-rose-400 to-pink-600",
      Ophthalmology: "from-yellow-400 to-amber-500",
      Psychiatry: "from-violet-400 to-purple-600",
      ENT: "from-amber-400 to-orange-500",
      Urology: "from-emerald-400 to-green-500",
      Gastroenterology: "from-orange-300 to-red-400",
      Endocrinology: "from-teal-400 to-cyan-500",
      Pulmonology: "from-sky-400 to-blue-500",
      Nephrology: "from-cyan-400 to-blue-500"
    };
    return colors[department] || "from-blue-400 to-indigo-500";
  };

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 group">
      {/* Header with gradient */}
      <div className={`h-24 bg-gradient-to-r ${getDepartmentColor(doctor.department)} relative`}>
        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
          <div className="w-20 h-20 bg-white rounded-full p-1 shadow-lg">
            <div className={`w-full h-full rounded-full bg-gradient-to-br ${getDepartmentColor(doctor.department)} flex items-center justify-center`}>
              <span className="text-3xl text-white">👨‍⚕️</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-12 pb-6 px-6">
        <div className="text-center mb-4">
          <h3 className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors">
            {doctor.name}
          </h3>
          <p className="text-sm text-gray-500 mt-1">{doctor.department}</p>
        </div>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between text-sm bg-gray-50 rounded-lg p-3">
            <span className="text-gray-500 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Specialization
            </span>
            <span className="font-medium text-gray-800">{doctor.specialization}</span>
          </div>
          <div className="flex items-center justify-between text-sm bg-gray-50 rounded-lg p-3">
            <span className="text-gray-500 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Experience
            </span>
            <span className="font-medium text-gray-800">{doctor.experience} years</span>
          </div>
          <div className="flex items-center justify-between text-sm bg-gray-50 rounded-lg p-3">
            <span className="text-gray-500 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Working Hours
            </span>
            <span className="font-medium text-gray-800">
              {doctor.workingHoursStart} - {doctor.workingHoursEnd}
            </span>
          </div>
        </div>

        <Link 
          to={`/book?doctorId=${doctor._id}`}
          className="block w-full text-center bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-[1.02]"
        >
          Book Appointment
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;

