// src/hooks/useAppointments.js

import { useContext } from 'react';
import { AppointmentContext } from '../context/AppointmentContext'; // Path to the context definition

export const useAppointments = () => {
  return useContext(AppointmentContext);
};