# API Integration Testing Guide

## Setup Instructions

### 1. Start Backend Server
```bash
cd backend
npm install
npm run dev
```
Backend will run on: http://localhost:4000

### 2. Start Frontend Server
```bash
cd frontend
npm install
npm run dev
```
Frontend will run on: http://localhost:3000

## Testing API Integration

### 1. Test CORS Configuration
Open browser console and check for CORS errors. Should see no errors.

### 2. Test Job API Endpoints

#### GET All Jobs
```javascript
// In browser console
fetch('http://localhost:4000/api/jobs')
  .then(res => res.json())
  .then(data => console.log(data));
```

#### POST Create Job (requires authentication)
```javascript
// First login to get token, then:
fetch('http://localhost:4000/api/jobs', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN'
  },
  body: JSON.stringify({
    title: 'Test Job',
    description: 'Test Description',
    budget_min: 100,
    budget_max: 500
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

### 3. Common Issues & Solutions

#### CORS Error
- **Error**: "Access to fetch at 'http://localhost:4000' from origin 'http://localhost:3000' has been blocked by CORS policy"
- **Solution**: Backend CORS is already configured for ports 3000 and 5173

#### Network Error
- **Error**: "Network Error" in console
- **Solution**: Ensure backend server is running on port 4000

#### 401 Unauthorized
- **Error**: API returns 401 for protected routes
- **Solution**: Ensure user is logged in and token is included in requests

### 4. Frontend Component Testing

Import and use the JobExample component to test all CRUD operations:

```jsx
import JobExample from './components/JobExample';

function App() {
  return <JobExample />;
}
```

### 5. Authentication Flow Testing

1. Register a new user
2. Login with credentials
3. Check localStorage for user data with token
4. Make authenticated API calls
5. Logout and verify token removal

## Environment Variables

Ensure your backend `.env` file has:
```
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=cdac
DB_NAME=freelance_platform
JWT_SECRET=cdac@123
```