export const initials = (name = '') =>
  name.split(' ').filter((x) => x && x !== 'Dr.').map((x) => x[0]).slice(0, 2).join('').toUpperCase();

export const firstName = (name = '') => name.replace(/^Dr\.\s*/, '').split(' ')[0];

export const formatDate = (iso) =>
  iso ? new Date(iso).toLocaleDateString('en', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

export const formatDateTime = (iso) =>
  iso ? new Date(iso).toLocaleString('en', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '';

export const severityTone = (s = '') => {
  const v = s.toLowerCase();
  return v === 'serious' ? 'red' : v === 'mild' ? 'green' : 'yellow';
};

export const statusTone = (s = '') => {
  const v = s.toLowerCase();
  return ['pending', 'open'].includes(v) ? 'yellow' : ['completed', 'resolved', 'approved'].includes(v) ? 'green' : ['needs review', 'rejected', 'cancelled'].includes(v) ? 'red' : 'mint';
};
