import React from "react";

const AppointmentCard = ({ appointment, userRole, onCancel, onMarkArrived, isPrevious }) => {
  // Handle populated doctor data
  const doctor = appointment.doctorId;
  const patient = appointment.patientId;
  
  const getStatusColor = (status) => {
    switch (status) {
      case "booked":
        return "bg-blue-100 text-blue-800";
      case "arrived":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case "booked":
        return "Booked";
      case "arrived":
        return "Arrived";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "short", year: "numeric", month: "short", day: "numeric" });
  };

  const isPastAppointment = () => {
    if (!appointment.date) return false;
    const appointmentDate = new Date(appointment.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return appointmentDate < today;
  };

  const canCancel = appointment.status === "booked" && !isPastAppointment();
  const canMarkArrived = appointment.status === "booked" && (userRole === "receptionist" || userRole === "superadmin" || userRole === "doctor");

  return (
    <div className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 border border-gray-100 ${isPrevious ? "opacity-75 bg-gray-50" : ""}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          {/* Doctor Info */}
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-blue-100 p-2 rounded-lg">
              <span className="text-xl">👨‍⚕️</span>
            </div>
            <div>
              <p className="font-semibold text-gray-800">
                {doctor?.name || "Unknown Doctor"}
              </p>
              <p className="text-sm text-gray-500">
                {doctor?.specialization || "General"}
              </p>
            </div>
          </div>
          
          {/* Patient Info - Show for receptionist/doctor/superadmin */}
          {userRole !== "user" && patient && (
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-purple-100 p-2 rounded-lg">
                <span className="text-xl">👤</span>
              </div>
              <div>
                <p className="font-semibold text-gray-800">
                  {patient?.name || "Unknown Patient"}
                </p>
                <p className="text-sm text-gray-500">
                  {patient?.mobile || "No mobile"}
                </p>
              </div>
            </div>
          )}
        </div>
        
        {/* Status */}
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
          {getStatusText(appointment.status)}
        </span>
      </div>
      
      {/* Date & Time */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <span className="text-lg">📅</span>
          <span className="text-sm font-medium">{formatDate(appointment.date)}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600">
          <span className="text-lg">⏰</span>
          <span className="text-sm font-medium">{appointment.time}</span>
        </div>
        {appointment.purpose && (
          <div className="flex items-start gap-2 text-gray-600">
            <span className="text-lg">📝</span>
            <span className="text-sm">{appointment.purpose}</span>
          </div>
        )}
        {appointment.notes && (
          <div className="flex items-start gap-2 text-gray-500">
            <span className="text-lg">📋</span>
            <span className="text-xs italic">{appointment.notes}</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
        {canMarkArrived && (
          <button
            onClick={() => onMarkArrived(appointment._id)}
            className="flex-1 inline-flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200"
          >
            <span>✓</span> Mark Arrived
          </button>
        )}
        {canCancel && userRole === "user" && (
          <button
            onClick={() => onCancel(appointment._id)}
            className="flex-1 inline-flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200"
          >
            <span>✕</span> Cancel
          </button>
        )}
        {canCancel && (userRole === "receptionist" || userRole === "superadmin") && (
          <>
            <button
              onClick={() => onMarkArrived(appointment._id)}
              className="flex-1 inline-flex items-center justify-center gap-1 bg-green-500 hover:bg-green-600 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200"
            >
              <span>✓</span> Arrived
            </button>
            <button
              onClick={() => onCancel(appointment._id)}
              className="flex-1 inline-flex items-center justify-center gap-1 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200"
            >
              <span>✕</span> Cancel
            </button>
          </>
        )}
        {appointment.status === "cancelled" && (
          <div className="w-full text-center text-red-500 text-sm italic">
            This appointment has been cancelled
          </div>
        )}
        {appointment.status === "arrived" && (
          <div className="w-full text-center text-green-500 text-sm font-medium">
            ✓ Patient has arrived
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentCard;
