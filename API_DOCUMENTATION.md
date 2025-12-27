# 🔌 API Documentation

## Student Assessment Report API

Backend API built with Node.js and Express to serve student assessment data.

---

## Base URL

```
http://localhost:3001
```

---

## Endpoints

### 1. Get Student Report

**Endpoint:** `GET /api/student/report`

**Description:** Returns complete student assessment data including personal info and skill scores.

**Response:**
```json
{
  "success": true,
  "data": {
    "student": {
      "name": "John Smith",
      "testDate": "2025-12-20",
      "testType": "Speaking Assessment"
    },
    "scores": {
      "overall": 7.5,
      "pronunciation": 8.5,
      "fluency": 7,
      "vocabulary": 7.5,
      "grammar": 7
    }
  },
  "timestamp": "2025-12-26T15:30:00.000Z"
}
```

**Status Codes:**
- `200 OK` - Successfully retrieved data
- `500 Internal Server Error` - Server error

**Example:**
```bash
curl http://localhost:3001/api/student/report
```

---

### 2. Health Check

**Endpoint:** `GET /api/health`

**Description:** Verifies that the API server is running and responding.

**Response:**
```json
{
  "status": "OK",
  "message": "Student Assessment API is running",
  "timestamp": "2025-12-26T15:30:00.000Z"
}
```

**Example:**
```bash
curl http://localhost:3001/api/health
```

---

### 3. Root Endpoint

**Endpoint:** `GET /`

**Description:** Returns API information and list of available endpoints.

**Response:**
```json
{
  "message": "Student Assessment Report API",
  "version": "1.0.0",
  "endpoints": {
    "report": "/api/student/report",
    "health": "/api/health"
  }
}
```

---

## Error Handling

All errors return JSON with the following format:

```json
{
  "success": false,
  "error": "Error type",
  "message": "Detailed error message"
}
```

**Common Error Responses:**

### 404 Not Found
```json
{
  "success": false,
  "error": "Not Found",
  "message": "Cannot GET /invalid-route"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal Server Error",
  "message": "Error details..."
}
```

---

## CORS Configuration

CORS is enabled for all origins to allow frontend communication from any domain.

---

## Running the API

### Development
```bash
cd backend
npm start
```

### Production
```bash
PORT=3001 npm start
```

### Custom Port
```bash
PORT=4000 npm start
```

---

## Testing the API

### Using cURL

**Get Report:**
```bash
curl http://localhost:3001/api/student/report
```

**Health Check:**
```bash
curl http://localhost:3001/api/health
```

### Using Browser
Simply navigate to:
- http://localhost:3001/api/student/report
- http://localhost:3001/api/health

### Using Postman/Thunder Client
1. Create new GET request
2. Enter URL: `http://localhost:3001/api/student/report`
3. Send request

---

## Data Source

Currently serves data from:
```
backend/data/studentData.json
```

Can be easily upgraded to use:
- MongoDB
- PostgreSQL
- MySQL
- Any other database

---

## Future Enhancements

- [ ] POST endpoint to create new assessments
- [ ] PUT endpoint to update scores
- [ ] DELETE endpoint to remove reports
- [ ] Database integration
- [ ] Authentication & Authorization
- [ ] Pagination for multiple students
- [ ] Filtering and sorting options
- [ ] Input validation
- [ ] Rate limiting
- [ ] Logging middleware

---

## Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Middleware:** CORS
- **Data Format:** JSON

---

## Architecture

```
Client Request
     ↓
Express Server (Port 3001)
     ↓
Route Handler (/api/student/report)
     ↓
Load JSON Data (studentData.json)
     ↓
Format Response
     ↓
Send JSON Response
```

---

Built with ❤️ for Student Assessment Report Project
