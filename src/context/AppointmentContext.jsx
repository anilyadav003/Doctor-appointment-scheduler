// src/context/AppointmentContext.jsx (MODIFIED)

import React, { createContext, useReducer } from 'react'; // Removed useContext

// 1. Define and EXPORT the Context object
// eslint-disable-next-line react-refresh/only-export-components
export const AppointmentContext = createContext(); // ADDED 'EXPORT' HERE

// 2. Define the Reducer Function
const appointmentReducer = (state, action) => {
    // ... (rest of the reducer code is unchanged)
    switch (action.type) {
        case 'BOOK_APPOINTMENT':
            return [{ ...action.payload, id: Date.now() }, ...state]; 
        case 'DELETE_APPOINTMENT':
            return state.filter(app => app.id !== action.payload);
        default:
            return state;
    }
};

// 3. Define the Provider Component
export const AppointmentProvider = ({ children }) => {
    const [appointments, dispatch] = useReducer(appointmentReducer, []);

    // ... (rest of the action functions are unchanged: bookAppointment, deleteAppointment)
    const bookAppointment = (appointment) => {
        dispatch({ type: 'BOOK_APPOINTMENT', payload: appointment });
    };

    const deleteAppointment = (id) => {
        dispatch({ type: 'DELETE_APPOINTMENT', payload: id });
    };

    // Use the exported AppointmentContext here
    return (
        <AppointmentContext.Provider value={{ appointments, bookAppointment, deleteAppointment }}>
            {children}
        </AppointmentContext.Provider>
    );
};
// NOTE: The useAppointments function is GONE from this file.