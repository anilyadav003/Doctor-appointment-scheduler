// src/components/DoctorCard.jsx
import React from 'react';

const DoctorCard = ({ doctor, onBook }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{doctor.name}</h3>
        <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded-full">
          {doctor.rating} ★
        </span>
      </div>
      
      <p className="text-indigo-600 font-medium mb-2">{doctor.specialty}</p>
      
      <div className="text-sm text-gray-500 mb-6">
        <p>Experience: {doctor.experience} Years</p>
      </div>

      <button
        onClick={() => onBook(doctor)}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Book Appointment
      </button>
    </div>
  );
};

export default DoctorCard;