// src/pages/Home.jsx
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import doctorsData from '../data/doctors.json'; // ✅ Correct path

// --- FilterBar Logic Integrated ---
const FilterBar = ({ 
  searchTerm, onSearchChange, 
  specialtyFilter, onSpecialtyChange, 
  hospitalFilter, onHospitalChange, 
  allSpecialties, allHospitals 
}) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg mb-8 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4 border border-gray-200">
      
      <div className="flex-1">
        <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">Search by Name</label>
        <input
          type="text"
          id="search"
          placeholder="e.g., Alex Sharma"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500"
        />
      </div>

      <div className="w-full md:w-60">
        <label htmlFor="hospital" className="block text-sm font-medium text-gray-700 mb-1">Filter by Hospital</label>
        <select
          id="hospital"
          value={hospitalFilter}
          onChange={(e) => onHospitalChange(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">All Hospitals</option>
          {allHospitals.map(hospital => (
            <option key={hospital} value={hospital}>
              {hospital}
            </option>
          ))}
        </select>
      </div>

      <div className="w-full md:w-60">
        <label htmlFor="specialty" className="block text-sm font-medium text-gray-700 mb-1">Filter by Specialty</label>
        <select
          id="specialty"
          value={specialtyFilter}
          onChange={(e) => onSpecialtyChange(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-3 focus:ring-indigo-500 focus:border-indigo-500"
        >
          <option value="">All Specialties</option>
          {allSpecialties.map(specialty => (
            <option key={specialty} value={specialty}>
              {specialty}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
};
// --- FilterBar Logic End ---


const Home = () => {
  const navigate = useNavigate();
  const [doctors] = useState(doctorsData);
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('');
  const [hospitalFilter, setHospitalFilter] = useState('');

  // 1. Get unique lists for filtering options
  const allSpecialties = useMemo(() => {
    return [...new Set(doctors.map(d => d.specialty))].sort();
  }, [doctors]);

  const allHospitals = useMemo(() => {
    return [...new Set(doctors.map(d => d.hospital))].sort();
  }, [doctors]);

  // 2. Filtering Logic (UPDATED to include hospitalFilter)
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doctor => {
      const nameMatch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase());
      
      const specialtyMatch = specialtyFilter 
        ? doctor.specialty === specialtyFilter 
        : true; 

      const hospitalMatch = hospitalFilter 
        ? doctor.hospital === hospitalFilter
        : true;

      return nameMatch && specialtyMatch && hospitalMatch;
    });
  }, [doctors, searchTerm, specialtyFilter, hospitalFilter]); 

  
  const handleBookAppointment = (doctor) => {
    navigate(`/book/${doctor.id}`, { state: { doctor } });
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-8 border-b pb-2">
        Find Your Specialist
      </h2>
      
      <FilterBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        
        specialtyFilter={specialtyFilter}
        onSpecialtyChange={setSpecialtyFilter}
        allSpecialties={allSpecialties}
        
        hospitalFilter={hospitalFilter} 
        onHospitalChange={setHospitalFilter} 
        allHospitals={allHospitals} 
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <DoctorCard 
              key={doctor.id} 
              doctor={doctor} 
              onBook={handleBookAppointment}
            />
          ))
        ) : (
          <div className="col-span-full text-center p-12 bg-white rounded-xl shadow-lg text-gray-500">
            No doctors found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;