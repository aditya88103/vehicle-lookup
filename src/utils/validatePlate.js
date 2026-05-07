/**
 * Validate Indian vehicle registration number format
 * Format: XX00XX0000 or XX0XX0000
 * Examples: MH12DE1234, DL3CAF0001, UP14AB1234
 */

export const PLATE_REGEX = /^[A-Z]{2}[0-9]{1,2}[A-Z]{1,3}[0-9]{4}$/;

/**
 * Validate if the plate number matches Indian format
 * @param {string} plate - Vehicle registration number
 * @returns {boolean} - True if valid
 */
export const validatePlate = (plate) => {
  if (!plate) return false;
  return PLATE_REGEX.test(plate);
};

/**
 * Get validation error message
 * @param {string} plate - Vehicle registration number
 * @returns {string|null} - Error message or null if valid
 */
export const getValidationError = (plate) => {
  if (!plate || plate.trim() === '') {
    return 'Please enter a vehicle registration number';
  }
  
  if (plate.length < 8) {
    return 'Registration number is too short';
  }
  
  if (plate.length > 10) {
    return 'Registration number is too long';
  }
  
  if (!validatePlate(plate)) {
    return 'Invalid format. Example: MH12DE1234';
  }
  
  return null;
};
