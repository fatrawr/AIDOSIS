import { http, toQuery } from './http';

export const listPendingDoctors = () => http('/admin/doctors?status=pending');
export const getDoctorCredentials = (doctorId) => http(`/admin/doctors/${doctorId}`);
export const reviewDoctor = (doctorId, payload) => http(`/admin/doctors/${doctorId}/review`, { method: 'POST', body: payload });
export const getAudit = (filters) => http(`/admin/audit${toQuery(filters)}`);
export const getAuditEvent = (eventId) => http(`/admin/audit/${eventId}`);
