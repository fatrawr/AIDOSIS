import { http } from './http';

export const login = (payload) => http('/auth/login', { method: 'POST', body: payload });
export const register = (formData) => http('/auth/register', { method: 'POST', body: formData });
export const verifyEmail = (token) => http(`/auth/verify/${encodeURIComponent(token)}`);
export const resendVerification = (email) => http('/auth/verify/resend', { method: 'POST', body: { email } });
export const forgotPassword = (email) => http('/auth/forgot', { method: 'POST', body: { email } });
export const resetPassword = (token, password) => http('/auth/reset', { method: 'POST', body: { token, password } });
