import { http } from './http';

/** Returns { session_id, reply, symptom_tags[], severity, confidence, low_confidence, sources[], specialists[] } */
export const sendConsultMessage = ({ sessionId, message }) =>
  http('/ai/consult', { method: 'POST', body: { session_id: sessionId, message } });
