export const VALIDATION = {
  MIN_AGE: 16,
  MAX_ABOUT_LENGTH: 150,
  MIN_PASSWORD_LENGTH: 8,
  SPECIAL_CHAR: /[^a-zA-Z0-9]/,
  ABOUT_TEXT_REGEX: /^[\w\s.,-]*$/,
  PHONE_NUMBER_FORMAT:
    /^(\+?\d{1,4}[-.\s]?)?(\(?\d{3}\)?)[-.\s]?\d{3}[-.\s]?\d{4}$/,
};
