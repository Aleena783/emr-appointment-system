import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAppointments, getMyAppointments, getDoctorAppointments, getStoredUser, cancelAppointment, markArrived } from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

const Dashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [filteredAppointments, setFilteredAppointments] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [searchPatient, setSearchPatient] = useState("");
  const [stats, setStats] = useState({ total: 0, booked: 0, arrived: 0, cancelled: 0 });
  const [activeTab, setActiveTab] = useState("all");

  const today = new Date().toISOString().split('T')[0];

  const isPastDate = (dateStr) => {
    const apptDate = new Date(dateStr);
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0);
    return apptDate < currentDate;
  };

  useEffect(() => {
    const userData = getStoredUser();
    setUser(userData);
    
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        let res;
        if (userData?.role === "user") {
          res = await getMyAppointments();
        } else if (userData?.role === "doctor") {
          res = await getDoctorAppointments();
        } else {
          res = await getAppointments();
        }
        setAppointments(res.data);
        setFilteredAppointments(res.data);
        calculateStats(res.data);
      } catch (err) {
        console.log(err.response?.data?.message || err);
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  useEffect(() => {
    let filtered = [...appointments];
    if (statusFilter !== "all") {
      filtered = filtered.filter(appt => appt.status === statusFilter);
    }
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(appt => {
        const doctorName = appt.doctorId?.name?.toLowerCase() || "";
        const patientName = appt.patientId?.name?.toLowerCase() || "";
        const date = appt.date?.toLowerCase() || "";
        const purpose = appt.purpose?.toLowerCase() || "";
        return doctorName.includes(term) || patientName.includes(term) || date.includes(term) || purpose.includes(term);
      });
    }
    setFilteredAppointments(filtered);
  }, [statusFilter, searchTerm, appointments]);

  const calculateStats = (appts) => {
    setStats({
      total: appts.length,
      booked: appts.filter(a => a.status === "booked").length,
      arrived: appts.filter(a => a.status === "arrived").length,
      cancelled: appts.filter(a => a.status === "cancelled").length
    });
  };

  const handleCancelAppointment = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this appointment?")) return;
    try {
      await cancelAppointment(id);
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: "cancelled" } : a));
      alert("Appointment cancelled successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel appointment");
    }
  };

  const handleMarkArrived = async (id) => {
    try {
      await markArrived(id);
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: "arrived" } : a));
      alert("Patient marked as arrived!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to mark arrived");
    }
  };

  const handleCompleteAppointment = async (id) => {
    try {
      await markArrived(id);
      setAppointments(prev => prev.map(a => a._id === id ? { ...a, status: "arrived" } : a));
      alert("Appointment marked as completed!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to complete appointment");
    }
  };

  const refreshAppointments = async () => {
    setLoading(true);
    try {
      let res;
      if (user?.role === "user") {
        res = await getMyAppointments();
      } else if (user?.role === "doctor") {
        res = await getDoctorAppointments();
      } else {
        res = await getAppointments();
      }
      setAppointments(res.data);
      setFilteredAppointments(res.data);
      calculateStats(res.data);
    } catch (err) {
      console.log(err.response?.data?.message || err);
    } finally {
      setLoading(false);
    }
  };

  // Filter appointments
  const todayAppointments = appointments.filter(appt => appt.date === today);
  const upcomingAppointments = appointments.filter(appt => !isPastDate(appt.date) && appt.date !== today && appt.status !== "cancelled");
  const previousAppointments = appointments.filter(appt => isPastDate(appt.date) || appt.status === "cancelled");

  // Common Appointment List
  const renderAppointmentList = () => {
    let displayAppointments = [];
    
    if (user?.role === "doctor") {
      if (activeTab === "today") displayAppointments = todayAppointments;
      else if (activeTab === "upcoming") displayAppointments = upcomingAppointments;
      else if (activeTab === "schedule") displayAppointments = [...todayAppointments, ...upcomingAppointments];
      else if (activeTab === "previous") displayAppointments = previousAppointments;
    } else if (user?.role === "receptionist" || user?.role === "superadmin") {
      if (activeTab === "today") displayAppointments = todayAppointments;
      else displayAppointments = appointments;
    } else {
      if (activeTab === "all") displayAppointments = appointments;
      else if (activeTab === "upcoming") displayAppointments = upcomingAppointments;
      else displayAppointments = previousAppointments;
    }

    // Filter by search
    if (searchPatient && (user?.role === "receptionist" || user?.role === "superadmin")) {
      displayAppointments = displayAppointments.filter(appt => 
        appt.patientId?.name?.toLowerCase().includes(searchPatient.toLowerCase()) ||
        appt.patientId?.email?.toLowerCase().includes(searchPatient.toLowerCase())
      );
    }

    return (
      <>
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          </div>
        ) : displayAppointments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayAppointments.map((appt) => (
              <AppointmentCard 
                key={appt._id} 
                appointment={appt} 
                userRole={user?.role} 
                onCancel={handleCancelAppointment} 
                onMarkArrived={user?.role === "doctor" ? handleCompleteAppointment : handleMarkArrived} 
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No appointments found</h3>
            <p className="text-gray-600">
              {user?.role === "user" && "Book your first appointment with one of our doctors."}
              {user?.role === "doctor" && "No appointments for the selected view."}
              {(user?.role === "receptionist" || user?.role === "superadmin") && "No appointments yet."}
            </p>
            {user?.role === "user" && (
              <Link to="/book" className="inline-block mt-4 text-blue-500 hover:text-blue-600 font-medium">
                Book Now
              </Link>
            )}
          </div>
        )}
      </>
    );
  };

  // Doctor Dashboard
  const renderDoctorDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold">Doctor Dashboard</h2>
            <p className="mt-1 opacity-90">Dr. {user?.name || user?.email}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/doctors" className="bg-white text-purple-600 hover:bg-purple-50 font-semibold py-2 px-4 rounded-lg">
              View Schedule
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-purple-500">
          <p className="text-sm text-gray-500">Today's Appointments</p>
          <p className="text-2xl font-bold text-gray-800">{todayAppointments.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <p className="text-sm text-gray-500">Upcoming</p>
          <p className="text-2xl font-bold text-gray-800">{upcomingAppointments.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <p className="text-sm text-gray-500">Completed Today</p>
          <p className="text-2xl font-bold text-gray-800">{todayAppointments.filter(a => a.status === "arrived").length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-500">Pending</p>
          <p className="text-2xl font-bold text-gray-800">{todayAppointments.filter(a => a.status === "booked").length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md mb-6">
        <div className="flex border-b">
          <button onClick={() => setActiveTab("today")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "today" ? "text-purple-600 border-b-2 border-purple-600 bg-purple-50" : "text-gray-600"}`}>
            Today's ({todayAppointments.length})
          </button>
          <button onClick={() => setActiveTab("upcoming")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "upcoming" ? "text-purple-600 border-b-2 border-purple-600 bg-purple-50" : "text-gray-600"}`}>
            Upcoming ({upcomingAppointments.length})
          </button>
          <button onClick={() => setActiveTab("previous")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "previous" ? "text-purple-600 border-b-2 border-purple-600 bg-purple-50" : "text-gray-600"}`}>
            Previous ({previousAppointments.length})
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button onClick={refreshAppointments} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg">
          Refresh
        </button>
      </div>

      {renderAppointmentList()}
    </div>
  );

  // Receptionist Dashboard
  const renderReceptionistDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg p-6 mb-8 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold">Receptionist Dashboard</h2>
            <p className="mt-1 opacity-90">Welcome, {user?.name || user?.email}</p>
          </div>
          <div className="flex gap-3">
            <Link to="/book" className="bg-white text-green-600 hover:bg-green-50 font-semibold py-2 px-4 rounded-lg">
              Create Appointment
            </Link>
            <Link to="/doctors" className="bg-white text-green-600 hover:bg-green-50 font-semibold py-2 px-4 rounded-lg">
              Doctors Schedule
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <p className="text-sm text-gray-500">Total Appointments</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-500">Booked</p>
          <p className="text-2xl font-bold text-gray-800">{stats.booked}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <p className="text-sm text-gray-500">Arrived</p>
          <p className="text-2xl font-bold text-gray-800">{stats.arrived}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
          <p className="text-sm text-gray-500">Cancelled</p>
          <p className="text-2xl font-bold text-gray-800">{stats.cancelled}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md mb-6">
        <div className="flex border-b">
          <button onClick={() => setActiveTab("all")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "all" ? "text-green-600 border-b-2 border-green-600 bg-green-50" : "text-gray-600"}`}>
            All Appointments
          </button>
          <button onClick={() => setActiveTab("today")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "today" ? "text-green-600 border-b-2 border-green-600 bg-green-50" : "text-gray-600"}`}>
            Today
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/book" className="flex flex-col items-center p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
            <span className="text-2xl mb-2">📅</span>
            <span className="text-sm font-medium text-blue-700">New Appointment</span>
          </Link>
          <Link to="/patients" className="flex flex-col items-center p-4 bg-teal-50 hover:bg-teal-100 rounded-lg transition-colors">
            <span className="text-2xl mb-2">👤</span>
            <span className="text-sm font-medium text-teal-700">Patients</span>
          </Link>
          <Link to="/reports" className="flex flex-col items-center p-4 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors">
            <span className="text-2xl mb-2">📊</span>
            <span className="text-sm font-medium text-indigo-700">Reports</span>
          </Link>
          <Link to="/doctors" className="flex flex-col items-center p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
            <span className="text-2xl mb-2">👨‍⚕️</span>
            <span className="text-sm font-medium text-purple-700">Doctors</span>
          </Link>
        </div>
      </div>

      <div className="flex gap-4 mb-6">
        <button onClick={refreshAppointments} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg">
          Refresh
        </button>
      </div>

      {renderAppointmentList()}
    </div>
  );

  // User Dashboard
  const renderUserDashboard = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg p-8 mb-8 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <div className="text-4xl">🏥</div>
            <div>
              <h2 className="text-2xl font-bold">Welcome, {user?.name || user?.email}</h2>
              <p className="mt-1 opacity-90">Manage your appointments</p>
            </div>
          </div>
          <Link to="/book" className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-md">
            <span>+</span> Book Appointment
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-blue-500">
          <p className="text-sm text-gray-500">Total</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-500">
          <p className="text-sm text-gray-500">Upcoming</p>
          <p className="text-2xl font-bold text-gray-800">{upcomingAppointments.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500">
          <p className="text-sm text-gray-500">Completed</p>
          <p className="text-2xl font-bold text-gray-800">{stats.arrived}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-red-500">
          <p className="text-sm text-gray-500">Cancelled</p>
          <p className="text-2xl font-bold text-gray-800">{stats.cancelled}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 mb-6">
        <Link to="/book" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg">
          Book Appointment
        </Link>
        <Link to="/doctors" className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg">
          View Doctors
        </Link>
        <button onClick={refreshAppointments} className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-lg">
          Refresh
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-md mb-6">
        <div className="flex border-b">
          <button onClick={() => setActiveTab("all")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "all" ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50" : "text-gray-600"}`}>
            All ({appointments.length})
          </button>
          <button onClick={() => setActiveTab("upcoming")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "upcoming" ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50" : "text-gray-600"}`}>
            Upcoming ({upcomingAppointments.length})
          </button>
          <button onClick={() => setActiveTab("previous")} className={`flex-1 py-4 px-6 text-center font-semibold ${activeTab === "previous" ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50" : "text-gray-600"}`}>
            Previous ({previousAppointments.length})
          </button>
        </div>
      </div>

      {renderAppointmentList()}
    </div>
  );

  if (!user) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  switch (user.role) {
    case "user":
      return renderUserDashboard();
    case "doctor":
      return renderDoctorDashboard();
    case "receptionist":
    case "superadmin":
      return renderReceptionistDashboard();
    default:
      return renderUserDashboard();
  }
};

export default Dashboard;

