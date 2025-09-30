// src/App.jsx

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation, useNavigate } from 'react-router-dom';

// Import essential components, context, and data
import Home from './pages/Home';
import { AppointmentProvider } from './context/AppointmentContext';
import { useAppointments } from './hooks/useAppointments'; // NEW PATH

// --- Header Component ---
const Header = () => (
  <header className="bg-white shadow-md sticky top-0 z-10">
    <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-800">
        Dr.Book 🧑‍⚕️
      </Link>
      <div className="space-x-4">
        <Link 
          to="/" 
          className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
        >
          Home
        </Link>
        <Link 
          to="/appointments" 
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
        >
          My Appointments
        </Link>
      </div>
    </nav>
  </header>
);

// --- AppointmentForm Component (Booking) ---
const AppointmentForm = () => {
    const { doctorId } = useParams();
    const { state } = useLocation();
    const navigate = useNavigate();
    const { bookAppointment } = useAppointments();

    const doctor = state?.doctor;

    const [formData, setFormData] = useState({
        patientName: '',
        date: '',
        time: '',
        reason: '',
    });
    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Client-side Validation Logic
    const validate = () => {
        const newErrors = {};
        if (!formData.patientName) newErrors.patientName = 'Patient Name is required.';
        if (!formData.date) newErrors.date = 'Date is required.';
        if (!formData.time) newErrors.time = 'Time is required.';
        if (!formData.reason || formData.reason.length < 10) 
          newErrors.reason = 'Reason must be at least 10 characters.';
        return newErrors;
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: null });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        bookAppointment({ 
            ...formData, 
            doctor: doctor ? doctor.name : `Doctor ID: ${doctorId}`,
            specialty: doctor ? doctor.specialty : 'Unknown',
        });
        
        setIsSubmitted(true);
        setTimeout(() => {
            navigate('/appointments');
        }, 2000);
    };

    if (!doctor && !isSubmitted) {
        return <div className="p-8 text-center text-red-500">Error: Doctor not found or selected.</div>;
    }

    return (
        <div className="p-4 md:p-8 bg-gray-50 min-h-screen flex justify-center items-start pt-10">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg">
                <h2 className="text-3xl font-extrabold text-indigo-600 mb-6 border-b pb-2">
                    Book with {doctor ? doctor.name : `Doctor ID ${doctorId}`}
                </h2>
                
                {isSubmitted ? (
                    <div className="text-center p-10 bg-green-50 rounded-lg">
                        <p className="text-2xl text-green-700 font-bold mb-3">✅ Appointment Booked!</p>
                        <p className="text-gray-600">Redirecting to your appointments list...</p>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                         <div>
                          <label htmlFor="patientName" className="block text-sm font-medium text-gray-700">Patient Name</label>
                          <input
                            type="text"
                            id="patientName"
                            name="patientName"
                            value={formData.patientName}
                            onChange={handleChange}
                            className={`mt-1 block w-full border ${errors.patientName ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500`}
                          />
                          {errors.patientName && <p className="text-red-500 text-xs mt-1">{errors.patientName}</p>}
                        </div>
                        <div className='flex space-x-4'>
                            <div className='w-1/2'>
                                <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
                                <input
                                type="date"
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                className={`mt-1 block w-full border ${errors.date ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500`}
                                />
                                {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
                            </div>
                            <div className='w-1/2'>
                                <label htmlFor="time" className="block text-sm font-medium text-gray-700">Time</label>
                                <input
                                type="time"
                                id="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className={`mt-1 block w-full border ${errors.time ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500`}
                                />
                                {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time}</p>}
                            </div>
                        </div>
                        <div>
                          <label htmlFor="reason" className="block text-sm font-medium text-gray-700">Reason for Visit</label>
                          <textarea
                            id="reason"
                            name="reason"
                            value={formData.reason}
                            onChange={handleChange}
                            rows="3"
                            className={`mt-1 block w-full border ${errors.reason ? 'border-red-500' : 'border-gray-300'} rounded-md shadow-sm p-3 focus:ring-indigo-500 focus:border-indigo-500`}
                          />
                          {errors.reason && <p className="text-red-500 text-xs mt-1">{errors.reason}</p>}
                        </div>
                        <button
                          type="submit"
                          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold text-lg hover:bg-indigo-700 transition-colors"
                        >
                          Confirm Appointment
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
};

// --- Appointments Page Component (View/Delete) ---
const Appointments = () => {
    const { appointments, deleteAppointment } = useAppointments();

    return (
        <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-2">
                Your Booked Appointments ({appointments.length})
            </h2>

            {appointments.length === 0 ? (
                <div className="text-center p-12 bg-white rounded-xl shadow-lg">
                    <p className="text-xl text-gray-500">You have no appointments booked yet.</p>
                    <p className="text-gray-400 mt-2">Go back to the Home page to find a doctor!</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {appointments.map((app) => (
                        <div 
                            key={app.id} 
                            className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-indigo-500 flex justify-between items-center"
                        >
                            <div>
                                <p className="text-lg font-bold text-gray-800">Dr. {app.doctor} ({app.specialty})</p>
                                <p className="text-sm text-gray-600 mt-1">
                                    <span className="font-semibold">Patient:</span> {app.patientName}
                                </p>
                                <p className="text-sm text-gray-600">
                                    <span className="font-semibold">When:</span> {app.date} at {app.time}
                                </p>
                                <p className="text-sm text-gray-500 italic mt-2">Reason: {app.reason}</p>
                            </div>
                            <button
                                onClick={() => deleteAppointment(app.id)}
                                className="bg-red-500 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-red-600 transition-colors"
                            >
                                Cancel Appointment
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// --- MAIN APP COMPONENT (The Router) ---
const App = () => {
  return (
    <Router>
      <AppointmentProvider>
        <div className='font-sans antialiased'> 
          <Header />
          <Routes>
            <Route path="/" element={<Home />} /> 
            <Route path="/book/:doctorId" element={<AppointmentForm />} />
            <Route path="/appointments" element={<Appointments />} />
          </Routes>
        </div>
      </AppointmentProvider>
    </Router>
  );
};

export default App;