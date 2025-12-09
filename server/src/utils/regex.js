export const PAN_REGEX = /[A-Z]{5}[0-9]{4}[A-Z]{1}/i;
export const GSTIN_REGEX = /\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}Z[A-Z\d]{1}/i;

export const matchesPan = (text = '') => PAN_REGEX.test(text);
export const matchesGstin = (text = '') => GSTIN_REGEX.test(text);

