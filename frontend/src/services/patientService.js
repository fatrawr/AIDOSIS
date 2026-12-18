import { http, toQuery } from './http';

export const getOverview = () => http('/patients/me/overview');
export const getProfile = () => http('/patients/me');
export const updateProfile = (payload) => http('/patients/me', { method: 'PUT', body: payload });

export const listConsultations = (filters) => http(`/consultations${toQuery(filters)}`);
export const getConsultation = (id) => http(`/consultations/${id}`);

export const getDoctorFilters = () => http('/doctors/filters');
export const listDoctors = (filters) => http(`/doctors${toQuery(filters)}`);
export const getDoctor = (id) => http(`/doctors/${id}`);
export const searchDiseases = (q) => http(`/diseases${toQuery({ q })}`);
export const getDisease = (slug) => http(`/diseases/${encodeURIComponent(slug)}`);

export const listAppointments = () => http('/appointments');
export const getAppointment = (id) => http(`/appointments/${id}`);
export const bookAppointment = (payload) => http('/appointments', { method: 'POST', body: payload });
export const rescheduleAppointment = (id, payload) => http(`/appointments/${id}/reschedule`, { method: 'PUT', body: payload });
export const cancelAppointment = (id) => http(`/appointments/${id}/cancel`, { method: 'POST' });

export const listReports = () => http('/reports');
export const uploadReport = (file) => {
  const fd = new FormData();
  fd.append('file', file);
  return http('/reports', { method: 'POST', body: fd });
};
export const linkReport = (reportId, appointmentId) =>
  http(`/reports/${reportId}/link`, { method: 'PUT', body: { appointment_id: appointmentId } });

export const getConsents = () => http('/consents');
export const setConsent = (payload) => http('/consents', { method: 'PUT', body: payload });
