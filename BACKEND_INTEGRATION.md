# Bibliotech Frontend - Backend API Integration Guide

## 🔗 Backend Connection Status

**Frontend Status**: ✅ Ready to connect
**Dev Server**: Running at `http://localhost:5174/`
**Backend Base URL**: `http://localhost:8080/`

---

## 📡 API Endpoints Expected

### Authentication Service
```
POST /auth/login
  Body: { email, password }
  Response: { user: {...}, token: "jwt-token", ... }

POST /auth/register
  Body: { name, email, password, studentId, department }
  Response: { user: {...}, message: "..." }
```

### Book Service
```
GET /books?search=query&category=name&availability=status
  Response: { books: [...] } or [...]

GET /books/{id}
  Response: { book: {...} } or {...}

POST /books
  Body: { title, author, isbn, category, totalCopies, location, ... }
  Response: { book: {...} }

PUT /books/{id}
  Body: { title, author, isbn, category, totalCopies, ... }
  Response: { book: {...} }

DELETE /books/{id}
  Response: { message: "deleted" }
```

### Rental Service
```
GET /rentals
  Response: { rentals: [...] } or [...]

GET /rentals/{userId}
  Response: { rentals: [...] } or [...]

POST /rentals/borrow
  Body: { userId, bookId }
  Response: { rental: {...} }

POST /rentals/return
  Body: { rentalId }
  Response: { rental: {...} }
```

### Fine Service
```
GET /fines
  Response: { fines: [...] } or [...]

GET /fines/{userId}
  Response: { fines: [...] } or [...]
```

### Activity & Reporting
```
GET /activity/borrowing
  Response: { activity: [...] } or [...]

GET /activity/overdue
  Response: { overdueBooks: [...] } or [...]
```

### User Management
```
GET /users
  Response: { users: [...] } or [...]

GET /users?role=STUDENT
  Response: { users: [...] } or [...]

GET /users?role=LIBRARIAN
  Response: { users: [...] } or [...]
```

---

## 🔄 How Fallback Works

The frontend API service automatically:

1. **Attempts real API call** to `http://localhost:8080/`
2. **On success**: Uses backend data
3. **On failure** (timeout, error, or 4xx/5xx):
   - Logs warning with error reason
   - Falls back to mock data
   - Returns response with `message: "Backend unavailable. Using mock data."`
4. **Maintains mock data in sessionStorage** for uninterrupted UX

This means:
- ✅ App works with or without backend
- ✅ Users see warnings when using mock data
- ✅ Real API responses used automatically when available
- ✅ No changes needed to components

---

## 🧪 Testing the Connection

### Without Backend
1. Start dev server: `npm run dev`
2. Check browser console for fallback messages
3. All features work with mock data
4. Look for "Using mock data" messages in responses

### With Backend Running
1. Ensure backend API at `http://localhost:8080/` is running
2. Start dev server: `npm run dev`
3. Check browser console for successful API calls
4. No "Using mock data" messages should appear
5. Real data flows from backend

### Monitor Connections in Console
```javascript
// Open browser DevTools → Console
// Look for messages like:
// "Failed to connect to http://localhost:8080/books: ..."
// or successful fetch logs
```

---

## 🔧 Expected Response Formats

### Success Response (Backend)
```json
{
  "books": [...]  // or any data
}
// OR
[...]  // Direct array

{
  "user": {...},
  "token": "jwt-token"
}
```

### Error Response (Backend)
Any non-2xx status triggers fallback to mock data automatically.

### Frontend Response Format (Always Consistent)
```json
{
  "success": true,
  "data": [...],
  "message": "Login successful"
}
// or with mock fallback
{
  "success": true,
  "data": [...],
  "message": "Backend unavailable. Using mock data."
}
```

---

## 🚀 Integration Checklist

### Backend Setup
- [ ] Spring Boot server running on `http://localhost:8080/`
- [ ] CORS enabled to allow requests from `http://localhost:5174/`
- [ ] All endpoints implemented per specs above
- [ ] Authentication tokens properly returned
- [ ] Database connected and populated

### Frontend Testing
- [ ] Dev server running: `npm run dev`
- [ ] Browser opens to `http://localhost:5174/`
- [ ] Check console for no CORS errors
- [ ] Test login with real credentials
- [ ] Verify data flows from backend (not mock)
- [ ] Check response messages (should say "successful", not "mock data")

### Common Issues

**CORS Error**: "Access to XMLHttpRequest blocked by CORS policy"
```
Solution: Backend needs CORS headers:
Access-Control-Allow-Origin: http://localhost:5174
Access-Control-Allow-Methods: GET, POST, PUT, DELETE
Access-Control-Allow-Headers: Content-Type, Authorization
```

**Connection Refused**: "Failed to fetch from http://localhost:8080/"
```
Solution: Ensure backend is running on port 8080
```

**Wrong Response Format**: Data not appearing
```
Solution: Ensure backend returns data in expected format
(array or {key: data} object)
```

---

## 📊 Request Flow Diagram

```
User Action (e.g., Login)
        ↓
React Component (e.g., Login.jsx)
        ↓
API Service (src/services/api.js)
        ↓
        ├─→ Try HTTP Request to http://localhost:8080/
        │        ↓
        │    ✅ Success (2xx) → Return real data
        │        ↓
        │    ❌ Error (4xx/5xx/timeout) → Fallback
        │
        └─→ Use Mock Data (fallback)
        ↓
Return Response {success, data, message}
        ↓
Component Updates UI
```

---

## 🔒 Security Notes

### Current (Development)
- Mock JWT tokens used for testing
- No real authentication validation
- CORS allows any origin (configure in backend)

### Production
- Implement real JWT validation
- Secure token storage (HttpOnly cookies)
- Strict CORS configuration
- HTTPS enforced
- Rate limiting enabled
- Input validation on backend

---

## 📝 Example: Testing Login with Backend

```javascript
// In browser console or React component:
const result = await apiService.loginUser('rahul@college.edu', 'password');

// If backend is running:
// {
//   success: true,
//   user: { id: 1, name: "Rahul", email: "...", role: "STUDENT" },
//   token: "eyJhbGciOiJIUzI1NiIs...",
//   message: "Login successful"
// }

// If backend is down:
// {
//   success: true,
//   user: { id: 1, name: "Rahul", email: "...", role: "STUDENT" },
//   token: "mock-jwt-token-1",
//   message: "Logged in with mock data (backend unavailable)"
// }
```

---

## 🎯 Next Steps

1. **Implement Backend API** using Spring Boot
2. **Set up API Gateway** on `localhost:8080`
3. **Configure CORS** to allow frontend origin
4. **Implement Endpoints** following the specs above
5. **Start Dev Server**: `npm run dev`
6. **Test Connection** by logging in and checking console
7. **Monitor Logs** to verify real API calls vs fallback

---

## 📞 Support

For issues:
1. Check browser console for error messages
2. Verify backend is running on `localhost:8080`
3. Check backend logs for API errors
4. Ensure response format matches expected schema
5. Test with mock data (browser works normally)

