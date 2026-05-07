/**
 * Mask owner name for privacy
 * Shows first name + last initial
 * Example: "Rahul Kumar Singh" -> "Rahul S."
 * @param {string} name - Full name
 * @returns {string} - Masked name
 */
export const maskOwnerName = (name) => {
  if (!name) return 'N/A';
  
  const parts = name.trim().split(' ');
  
  if (parts.length === 1) {
    return parts[0];
  }
  
  const firstName = parts[0];
  const lastInitial = parts[parts.length - 1][0];
  
  return `${firstName} ${lastInitial}.`;
};

/**
 * Mask engine number - show only last 4 digits
 * Example: "ABC123XYZ789" -> "****789"
 * @param {string} engineNo - Engine number
 * @returns {string} - Masked engine number
 */
export const maskEngineNumber = (engineNo) => {
  if (!engineNo) return 'N/A';
  
  if (engineNo.length <= 4) {
    return engineNo;
  }
  
  const lastFour = engineNo.slice(-4);
  return `****${lastFour}`;
};

/**
 * Mask chassis number - show only last 4 digits
 * Example: "MABCD1234EFGH5678" -> "****5678"
 * @param {string} chassisNo - Chassis number
 * @returns {string} - Masked chassis number
 */
export const maskChassisNumber = (chassisNo) => {
  if (!chassisNo) return 'N/A';
  
  if (chassisNo.length <= 4) {
    return chassisNo;
  }
  
  const lastFour = chassisNo.slice(-4);
  return `****${lastFour}`;
};
