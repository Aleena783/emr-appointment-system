import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getDoctors, bookAppointment, getSlots } from "../services/api";

const BookAppointment = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const doctorIdFromQuery = query.get("doctorId");

  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState(doctorIdFromQuery || "");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await getDoctors();
        setDoctors(res.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchDoctors();
  }, []);

  // Fetch available slots when doctor or date changes
  useEffect(() => {
    const fetchSlots = async () => {
      if (doctorId && date) {
        setLoadingSlots(true);
        try {
          const res = await getSlots(doctorId, date);
          setSlots(res.data);
        } catch (err) {
          console.log(err);
          setSlots([]);
        }
        setLoadingSlots(false);
      } else {
        setSlots([]);
      }
    };
    fetchSlots();
  }, [doctorId, date]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!doctorId || !date || !time) {
      alert("Please fill all fields");
      return;
    }
    try {
      await bookAppointment({ doctorId, date, time });
      alert("Appointment booked successfully!");
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  // Get today's date for min date attribute
  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Book Appointment</h2>
          <p className="text-gray-600 mt-2">Fill in the details to schedule your appointment</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="doctor" className="block text-sm font-medium text-gray-700 mb-2">
              Select Doctor
            </label>
            <select
              id="doctor"
              value={doctorId}
              onChange={(e) => {
                setDoctorId(e.target.value);
                setTime("");
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              <option value="">Select Doctor</option>
              {doctors.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.name} - {doc.specialization} ({doc.experience} years exp.)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </label>
            <input
              id="date"
              type="date"
              value={date}
              min={today}
              onChange={(e) => {
                setDate(e.target.value);
                setTime("");
              }}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          <div>
            <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
              Available Time Slots
            </label>
            {!doctorId || !date ? (
              <p className="text-gray-500 text-sm">Please select a doctor and date to see available time slots</p>
            ) : loadingSlots ? (
              <p className="text-gray-500 text-sm">Loading available slots...</p>
            ) : slots.length === 0 ? (
              <p className="text-gray-500 text-sm">No slots available for this date</p>
            ) : (
              <div className="grid grid-cols-4 gap-2 max-h-60 overflow-y-auto">
                {slots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    disabled={slot.status === "booked"}
                    onClick={() => setTime(slot.time)}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      slot.status === "booked"
                        ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                        : time === slot.time
                        ? "bg-blue-500 text-white"
                        : "bg-green-100 text-green-700 hover:bg-green-200"
                    }`}
                  >
                    {slot.time}
                    {slot.status === "booked" && " (Booked)"}
                  </button>
                ))}
              </div>
            )}
          </div>

          {time && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Selected Appointment:</strong> {date} at {time}
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={!doctorId || !date || !time}
            className={`w-full font-semibold py-3 px-4 rounded-lg transition-all duration-200 ${
              !doctorId || !date || !time
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 text-white hover:shadow-md"
            }`}
          >
            Book Appointment
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookAppointment;

