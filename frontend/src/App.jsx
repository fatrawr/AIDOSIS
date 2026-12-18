import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import AppLayout from './components/layout/AppLayout';

import Landing from './pages/public/Landing';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import VerifyEmail from './pages/public/VerifyEmail';
import ForgotPassword from './pages/public/ForgotPassword';
import ResetPassword from './pages/public/ResetPassword';

import PatientDashboard from './pages/patient/Dashboard';
import Consult from './pages/patient/Consult';
import ConsultSession from './pages/patient/ConsultSession';
import History from './pages/patient/History';
import HistoryDetail from './pages/patient/HistoryDetail';
import Doctors from './pages/patient/Doctors';
import DiseaseLookup from './pages/patient/DiseaseLookup';
import PatientDoctorProfile from './pages/patient/DoctorProfile';
import Booking from './pages/patient/Booking';
import Appointments from './pages/patient/Appointments';
import AppointmentDetail from './pages/patient/AppointmentDetail';
import Reports from './pages/patient/Reports';
import Privacy from './pages/patient/Privacy';
import PatientProfile from './pages/patient/Profile';

import DoctorGate from './pages/doctor/DoctorGate';
import DoctorDashboard from './pages/doctor/Dashboard';
import DoctorAppointments from './pages/doctor/Appointments';
import TriageWorkspace from './pages/doctor/TriageWorkspace';
import DoctorProfile from './pages/doctor/Profile';

import Verification from './pages/admin/Verification';
import CredentialReview from './pages/admin/CredentialReview';
import Audit from './pages/admin/Audit';
import AuditEvent from './pages/admin/AuditEvent';

export default function App() {
  const { session } = useAuth();
  const home = session ? `/${session.role}` : '/login';

  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email/:token" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />

      <Route path="/patient" element={<AppLayout role="patient" />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PatientDashboard />} />
        <Route path="consult" element={<Consult />} />
        <Route path="consult/:sessionId" element={<ConsultSession />} />
        <Route path="history" element={<History />} />
        <Route path="history/:id" element={<HistoryDetail />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="doctors/disease/:slug" element={<DiseaseLookup />} />
        <Route path="doctors/:id" element={<PatientDoctorProfile />} />
        <Route path="doctors/:id/book" element={<Booking />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="appointments/:id" element={<AppointmentDetail />} />
        <Route path="reports" element={<Reports />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="profile" element={<PatientProfile />} />
      </Route>

      <Route path="/doctor" element={<AppLayout role="doctor" />}>
        <Route element={<DoctorGate />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DoctorDashboard />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="appointments/:id" element={<TriageWorkspace />} />
          <Route path="profile" element={<DoctorProfile />} />
        </Route>
      </Route>

      <Route path="/admin" element={<AppLayout role="admin" />}>
        <Route index element={<Navigate to="verification" replace />} />
        <Route path="verification" element={<Verification />} />
        <Route path="verification/:doctorId" element={<CredentialReview />} />
        <Route path="audit" element={<Audit />} />
        <Route path="audit/:eventId" element={<AuditEvent />} />
      </Route>

      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}
