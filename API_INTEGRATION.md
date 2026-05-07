# 🔌 API Integration Guide

Complete guide for integrating real vehicle data APIs into the India Vehicle Lookup app.

## 📋 Current Status

The app currently uses **mock data** for demonstration purposes. This guide will help you integrate real vehicle registration APIs.

## 🎯 Available API Options

### 1. RapidAPI (Easiest for Development) ⭐

**Pros:**
- Easy to get started
- Multiple API providers
- Free tier available
- Good documentation

**Cons:**
- Rate limits on free tier
- Requires internet connection
- Monthly subscription for production

**Setup:**

1. **Sign up at RapidAPI**
   - Go to [rapidapi.com](https://rapidapi.com)
   - Create a free account

2. **Subscribe to an API**
   - Search for "India Vehicle Registration"
   - Popular options:
     - India Vehicle Registration Details
     - RTO Vehicle Information
     - Vehicle RC Verification

3. **Get API Credentials**
   - Copy your `X-RapidAPI-Key`
   - Note the `X-RapidAPI-Host`

4. **Update Environment Variables**
   ```env
   VITE_RAPIDAPI_KEY=your_key_here
   VITE_RAPIDAPI_HOST=india-vehicle-registration-details.p.rapidapi.com
   ```

5. **Update API Service**

   Edit `src/services/vehicleApi.js`:

   ```javascript
   import axios from 'axios';

   export const fetchVehicleDetails = async (regNumber) => {
     try {
       const response = await axios.get(
         `https://${import.meta.env.VITE_RAPIDAPI_HOST}/vehicle/${regNumber}`,
         {
           headers: {
             'X-RapidAPI-Key': import.meta.env.VITE_RAPIDAPI_KEY,
             'X-RapidAPI-Host': import.meta.env.VITE_RAPIDAPI_HOST,
           },
         }
       );

       // Map API response to app format
       return {
         registrationNumber: response.data.registration_number,
         ownerName: response.data.owner_name,
         registrationDate: response.data.registration_date,
         registrationExpiry: response.data.registration_expiry,
         vehicleClass: response.data.vehicle_class,
         fuelType: response.data.fuel_type,
         makeModel: response.data.make_model,
         color: response.data.color,
         engineNumber: response.data.engine_number,
         chassisNumber: response.data.chassis_number,
         rtoName: response.data.rto_name,
         state: response.data.state,
         insuranceValidity: response.data.insurance_validity,
         insuranceStatus: response.data.insurance_status,
         fitnessValidity: response.data.fitness_validity,
         fitnessStatus: response.data.fitness_status,
         pucValidity: response.data.puc_validity,
         pucStatus: response.data.puc_status,
         blacklistStatus: response.data.blacklist_status,
         nocStatus: response.data.noc_status,
         rcStatus: response.data.rc_status,
         engineCC: response.data.engine_cc,
       };
     } catch (error) {
       if (error.response?.status === 404) {
         throw new Error('Vehicle not found in database');
       } else if (error.response?.status === 429) {
         throw new Error('Rate limit exceeded');
       } else if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
         throw new Error('Network timeout');
       } else {
         throw new Error('Failed to fetch vehicle details');
       }
     }
   };
   ```

---

### 2. Vahan Parivahan (Official Government API)

**Pros:**
- Official government data
- Most accurate information
- Free for registered users

**Cons:**
- Complex registration process
- Requires business verification
- Limited documentation

**Setup:**

1. **Register at Vahan Portal**
   - Visit [vahan.parivahan.gov.in/nrservices](https://vahan.parivahan.gov.in/nrservices/)
   - Complete registration process
   - Get API credentials

2. **Implementation**

   ```javascript
   export const fetchVehicleDetails = async (regNumber) => {
     const response = await axios.post(
       'https://vahan.parivahan.gov.in/nrservices/v1/rc/details',
       {
         regn_no: regNumber,
       },
       {
         headers: {
           'Authorization': `Bearer ${import.meta.env.VITE_VAHAN_TOKEN}`,
           'Content-Type': 'application/json',
         },
       }
     );

     return mapVahanResponse(response.data);
   };
   ```

---

### 3. IDfy (Commercial - Production Ready)

**Pros:**
- Highly reliable
- Excellent uptime
- Good support
- Structured data

**Cons:**
- Paid service
- Requires KYC

**Website:** [idfy.com/vehicle-rc-verification](https://idfy.com/vehicle-rc-verification/)

**Implementation:**

```javascript
export const fetchVehicleDetails = async (regNumber) => {
  const response = await axios.post(
    'https://api.idfy.com/v3/tasks/sync/verify',
    {
      task_id: `vehicle_${Date.now()}`,
      group_id: 'vehicle_verification',
      data: {
        id_number: regNumber,
      },
    },
    {
      headers: {
        'api-key': import.meta.env.VITE_IDFY_API_KEY,
        'account-id': import.meta.env.VITE_IDFY_ACCOUNT_ID,
        'Content-Type': 'application/json',
      },
    }
  );

  return mapIdfyResponse(response.data);
};
```

---

### 4. Signzy (Commercial)

**Website:** [signzy.com](https://signzy.com/)

Similar to IDfy, provides reliable vehicle verification APIs.

---

### 5. KARZA Technologies (Commercial)

**Website:** [karza.in](https://karza.in/)

Enterprise-grade vehicle verification API.

---

## 🛡️ Security Best Practices

### ⚠️ NEVER Expose API Keys in Frontend

**Problem:**
```javascript
// ❌ BAD - API key visible in browser
const API_KEY = 'sk_live_abc123';
```

**Solution: Use Backend Proxy**

### Option A: Vercel Serverless Function

Create `api/vehicle.js`:

```javascript
export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST');
  
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { regNumber } = req.query;

  if (!regNumber) {
    return res.status(400).json({ error: 'Registration number required' });
  }

  try {
    const response = await fetch(
      `https://api.example.com/vehicle/${regNumber}`,
      {
        headers: {
          'X-API-Key': process.env.API_KEY,
        },
      }
    );

    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vehicle details' });
  }
}
```

Update frontend to use proxy:

```javascript
// src/services/vehicleApi.js
export const fetchVehicleDetails = async (regNumber) => {
  const response = await axios.get(`/api/vehicle?regNumber=${regNumber}`);
  return response.data;
};
```

### Option B: Express.js Backend

```javascript
// server.js
import express from 'express';
import cors from 'cors';
import axios from 'axios';
import rateLimit from 'express-rate-limit';

const app = express();

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});

app.use(cors());
app.use('/api/', limiter);

app.get('/api/vehicle/:regNumber', async (req, res) => {
  try {
    const { regNumber } = req.params;
    
    const response = await axios.get(
      `https://api.example.com/vehicle/${regNumber}`,
      {
        headers: {
          'X-API-Key': process.env.API_KEY,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch vehicle details' });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

---

## 🔄 Response Mapping

Different APIs return data in different formats. Create mapper functions:

```javascript
// src/services/responseMappers.js

export const mapRapidApiResponse = (data) => ({
  registrationNumber: data.registration_number || data.regNo,
  ownerName: data.owner_name || data.ownerName,
  registrationDate: data.registration_date || data.regDate,
  // ... map all fields
});

export const mapVahanResponse = (data) => ({
  registrationNumber: data.regn_no,
  ownerName: data.owner_name,
  // ... map all fields
});

export const mapIdfyResponse = (data) => ({
  registrationNumber: data.result.source_output.id_number,
  ownerName: data.result.source_output.owner_name,
  // ... map all fields
});
```

Use in API service:

```javascript
import { mapRapidApiResponse } from './responseMappers';

export const fetchVehicleDetails = async (regNumber) => {
  const response = await axios.get(/* ... */);
  return mapRapidApiResponse(response.data);
};
```

---

## 🧪 Testing API Integration

### 1. Test with Real Data

```javascript
// src/services/vehicleApi.test.js
import { fetchVehicleDetails } from './vehicleApi';

const testVehicles = [
  'MH12DE1234',
  'DL3CAF0001',
  'UP14AB1234',
];

testVehicles.forEach(async (regNumber) => {
  try {
    const data = await fetchVehicleDetails(regNumber);
    console.log('✅ Success:', regNumber, data);
  } catch (error) {
    console.error('❌ Error:', regNumber, error.message);
  }
});
```

### 2. Test Error Handling

```javascript
// Test invalid vehicle number
try {
  await fetchVehicleDetails('INVALID123');
} catch (error) {
  console.log('Expected error:', error.message);
}

// Test rate limiting
for (let i = 0; i < 150; i++) {
  await fetchVehicleDetails('MH12DE1234');
}
```

---

## 📊 Rate Limiting & Caching

### Implement Client-Side Caching

```javascript
// src/services/cache.js
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes
const cache = new Map();

export const getCachedData = (key) => {
  const cached = cache.get(key);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data;
  }
  return null;
};

export const setCachedData = (key, data) => {
  cache.set(key, {
    data,
    timestamp: Date.now(),
  });
};
```

Use in API service:

```javascript
import { getCachedData, setCachedData } from './cache';

export const fetchVehicleDetails = async (regNumber) => {
  // Check cache first
  const cached = getCachedData(regNumber);
  if (cached) {
    return cached;
  }

  // Fetch from API
  const data = await /* API call */;
  
  // Cache the result
  setCachedData(regNumber, data);
  
  return data;
};
```

---

## 🔍 Monitoring & Logging

### Log API Calls

```javascript
export const fetchVehicleDetails = async (regNumber) => {
  console.log('[API] Fetching vehicle:', regNumber);
  
  const startTime = Date.now();
  
  try {
    const data = await /* API call */;
    const duration = Date.now() - startTime;
    
    console.log('[API] Success:', regNumber, `${duration}ms`);
    
    return data;
  } catch (error) {
    console.error('[API] Error:', regNumber, error.message);
    throw error;
  }
};
```

### Track API Usage

```javascript
let apiCallCount = 0;
let errorCount = 0;

export const getApiStats = () => ({
  totalCalls: apiCallCount,
  errors: errorCount,
  successRate: ((apiCallCount - errorCount) / apiCallCount * 100).toFixed(2) + '%',
});
```

---

## 📝 Environment Variables Checklist

```env
# RapidAPI
VITE_RAPIDAPI_KEY=
VITE_RAPIDAPI_HOST=

# Vahan (Government)
VITE_VAHAN_TOKEN=
VITE_VAHAN_API_URL=

# IDfy
VITE_IDFY_API_KEY=
VITE_IDFY_ACCOUNT_ID=

# Backend Proxy (if using)
VITE_API_BASE_URL=https://your-backend.com/api
```

---

## 🆘 Troubleshooting

### API Returns 401 Unauthorized
- Check API key is correct
- Verify key is active
- Check subscription status

### API Returns 429 Rate Limit
- Implement caching
- Add rate limiting on frontend
- Upgrade API plan

### API Returns 404 Not Found
- Verify vehicle number format
- Check API endpoint URL
- Ensure vehicle exists in database

### CORS Errors
- Use backend proxy
- Configure CORS on API server
- Check API documentation

---

## 📚 Additional Resources

- [RapidAPI Documentation](https://docs.rapidapi.com/)
- [Vahan Parivahan Portal](https://vahan.parivahan.gov.in/)
- [Axios Documentation](https://axios-http.com/)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)

---

Need help? Open an issue on GitHub! 🚀
