import { useState } from 'react';
import { fetchVehicleDetails } from '../services/vehicleApi';
import { validatePlate, getValidationError } from '../utils/validatePlate';
import { addToSearchHistory } from '../utils/localStorage';

/**
 * Custom hook for vehicle search logic
 */
export const useVehicleSearch = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [vehicleData, setVehicleData] = useState(null);

  /**
   * Search for vehicle by registration number
   * @param {string} regNumber - Vehicle registration number
   */
  const searchVehicle = async (regNumber) => {
    // Reset previous state
    setError(null);
    setVehicleData(null);

    // Validate input
    const validationError = getValidationError(regNumber);
    if (validationError) {
      setError(validationError);
      return;
    }

    // Start loading
    setLoading(true);

    try {
      const data = await fetchVehicleDetails(regNumber);
      setVehicleData(data);
      addToSearchHistory(regNumber);
    } catch (err) {
      console.error('Search error:', err);
      
      if (err.message.includes('not found')) {
        setError('Vehicle not found in database. Please check the registration number.');
      } else if (err.message.includes('rate limit')) {
        setError('Too many requests. Please try again in a few minutes.');
      } else if (err.message.includes('network') || err.message.includes('timeout')) {
        setError('Network error. Please check your internet connection.');
      } else {
        setError('Unable to fetch vehicle details. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset search state
   */
  const resetSearch = () => {
    setLoading(false);
    setError(null);
    setVehicleData(null);
  };

  return {
    loading,
    error,
    vehicleData,
    searchVehicle,
    resetSearch,
  };
};
