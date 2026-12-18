import { http, toQuery } from './http';

export const getVerificationStatus = () => http('/doctor/verification');
export const resubmitCredentials = (formData) => http('/doctor/verification', { method: 'POST', body: formData });
export const getDashboard = () => http('/doctor/dashboard');
export const listAppointments = (status) => http(`/doctor/appointments${toQuery({ status })}`);
export const getAppointment = (id) => http(`/doctor/appointments/${id}`);
export const updateAppointmentStatus = (id, status) =>
  http(`/doctor/appointments/${id}`, { method: 'PATCH', body: { status } });
/** Backend re-syncs the doctor profile to ChromaDB after saving. */
export const getProfile = () => http('/doctor/profile');
export const updateProfile = (payload) => http('/doctor/profile', { method: 'PUT', body: payload });
