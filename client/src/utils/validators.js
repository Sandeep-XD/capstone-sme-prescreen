export const formatStatus = (status) => {
  const map = {
    validated: 'Validated',
    rejected: 'Rejected',
    pending: 'Pending',
    missing: 'Missing',
  };
  return map[status] || status;
};

export const isPan = (value) => /[A-Z]{5}[0-9]{4}[A-Z]{1}/i.test(value || '');
export const isGstin = (value) => /\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z[A-Z\d]{1}/i.test(value || '');

