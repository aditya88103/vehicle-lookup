import axios from 'axios';

/**
 * Mock API service for vehicle data
 * In production, replace with actual API calls to RapidAPI or government API
 */

// Mock data generator for demonstration
const generateMockVehicleData = (regNumber) => {
  const states = {
    'MH': 'Maharashtra',
    'DL': 'Delhi',
    'UP': 'Uttar Pradesh',
    'KA': 'Karnataka',
    'TN': 'Tamil Nadu',
    'GJ': 'Gujarat',
    'RJ': 'Rajasthan',
    'WB': 'West Bengal',
    'HR': 'Haryana',
    'PB': 'Punjab',
  };

  const makes = [
    'Maruti Suzuki Swift',
    'Hyundai i20',
    'Honda City',
    'Tata Nexon',
    'Mahindra XUV700',
    'Kia Seltos',
    'Toyota Fortuner',
    'MG Hector',
  ];

  const colors = ['White', 'Silver', 'Black', 'Red', 'Blue', 'Grey'];
  const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric'];
  const vehicleClasses = ['Motor Car', 'Two Wheeler', 'Commercial Vehicle'];

  const stateCode = regNumber.substring(0, 2);
  const districtCode = regNumber.match(/\d{1,2}/)?.[0] || '01';
  
  const randomDate = new Date(2018 + Math.floor(Math.random() * 6), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
  const expiryDate = new Date(randomDate);
  expiryDate.setFullYear(expiryDate.getFullYear() + 15);

  const insuranceDate = new Date();
  insuranceDate.setMonth(insuranceDate.getMonth() + Math.floor(Math.random() * 12) - 3);

  const pucDate = new Date();
  pucDate.setMonth(pucDate.getMonth() + Math.floor(Math.random() * 6) - 2);

  return {
    registrationNumber: regNumber,
    ownerName: 'Rahul Kumar Singh',
    registrationDate: randomDate.toISOString().split('T')[0],
    registrationExpiry: expiryDate.toISOString().split('T')[0],
    vehicleClass: vehicleClasses[Math.floor(Math.random() * vehicleClasses.length)],
    fuelType: fuelTypes[Math.floor(Math.random() * fuelTypes.length)],
    makeModel: makes[Math.floor(Math.random() * makes.length)],
    color: colors[Math.floor(Math.random() * colors.length)],
    engineNumber: 'ENG' + Math.random().toString(36).substring(2, 12).toUpperCase(),
    chassisNumber: 'CHS' + Math.random().toString(36).substring(2, 18).toUpperCase(),
    rtoName: `RTO ${states[stateCode] || 'Unknown'} - ${districtCode}`,
    state: states[stateCode] || 'Unknown',
    insuranceValidity: insuranceDate.toISOString().split('T')[0],
    insuranceStatus: insuranceDate > new Date() ? 'Valid' : 'Expired',
    fitnessValidity: expiryDate.toISOString().split('T')[0],
    fitnessStatus: 'Valid',
    pucValidity: pucDate.toISOString().split('T')[0],
    pucStatus: pucDate > new Date() ? 'Valid' : 'Expired',
    blacklistStatus: 'Not Blacklisted',
    nocStatus: 'Issued',
    rcStatus: 'Active',
    engineCC: Math.floor(Math.random() * 2000) + 800,
  };
};

/**
 * Fetch vehicle details by registration number
 * @param {string} regNumber - Vehicle registration number
 * @returns {Promise<Object>} - Vehicle data
 */
export const fetchVehicleDetails = async (regNumber) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // For demo purposes, return mock data
  // In production, replace with actual API call:
  /*
  const response = await axios.get(
    `https://india-vehicle-registration-details.p.rapidapi.com/vehicle/${regNumber}`,
    {
      headers: {
        'X-RapidAPI-Key': import.meta.env.VITE_RAPIDAPI_KEY,
        'X-RapidAPI-Host': 'india-vehicle-registration-details.p.rapidapi.com',
      },
    }
  );
  return response.data;
  */

  // Simulate random errors for testing
  if (Math.random() < 0.1) {
    throw new Error('Vehicle not found in database');
  }

  return generateMockVehicleData(regNumber);
};

/**
 * Check if API is available
 * @returns {Promise<boolean>}
 */
export const checkApiHealth = async () => {
  try {
    // In production, ping the actual API health endpoint
    await new Promise(resolve => setTimeout(resolve, 500));
    return true;
  } catch (error) {
    return false;
  }
};
