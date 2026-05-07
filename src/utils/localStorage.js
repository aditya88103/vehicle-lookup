/**
 * Local storage utilities for search history
 */

const HISTORY_KEY = 'vehicle_search_history';
const MAX_HISTORY = 5;

/**
 * Get search history from localStorage
 * @returns {string[]} - Array of vehicle numbers
 */
export const getSearchHistory = () => {
  try {
    const history = localStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error('Error reading search history:', error);
    return [];
  }
};

/**
 * Add a vehicle number to search history
 * @param {string} vehicleNumber - Vehicle registration number
 */
export const addToSearchHistory = (vehicleNumber) => {
  try {
    let history = getSearchHistory();
    
    // Remove if already exists
    history = history.filter(item => item !== vehicleNumber);
    
    // Add to beginning
    history.unshift(vehicleNumber);
    
    // Keep only last MAX_HISTORY items
    history = history.slice(0, MAX_HISTORY);
    
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch (error) {
    console.error('Error saving search history:', error);
  }
};

/**
 * Clear all search history
 */
export const clearSearchHistory = () => {
  try {
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Error clearing search history:', error);
  }
};
