/**
 * Format vehicle registration number to uppercase and remove invalid characters
 * @param {string} value - Raw input value
 * @returns {string} - Formatted plate number
 */
export const formatPlate = (value) => {
  return value
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 10);
};

/**
 * Format plate number with spaces for display (e.g., MH 12 DE 1234)
 * @param {string} plate - Formatted plate number
 * @returns {string} - Display formatted plate
 */
export const formatPlateDisplay = (plate) => {
  if (!plate) return '';
  
  // Match pattern: XX 00 XX 0000 or XX 0 XX 0000
  const match = plate.match(/^([A-Z]{2})(\d{1,2})([A-Z]{1,3})(\d{4})$/);
  
  if (match) {
    const [, state, district, series, number] = match;
    return `${state} ${district} ${series} ${number}`;
  }
  
  return plate;
};
