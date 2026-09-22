# Backend Connection Quick Reference

## 🚀 Current Status

✅ **Frontend**: Running at `http://localhost:5174/`
✅ **API Service**: Updated with real HTTP calls
⏳ **Backend**: Waiting for you to start at `http://localhost:8080/`

---

## 🔄 What Changed in API Service

### Before (Mock Only)
```javascript
getBooks: async (filters = {}) => {
  try {
    // Used only local mock data
    let books = [...mockBooks];
    // Applied filters
    return { success: true, data: books };
  } catch (error) {
    return { success: false, data: mockBooks };
  }
}
```

### After (Real HTTP + Mock Fallback)
```javascript
getBooks: async (filters = {}) => {
  try {
    // Build query params
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    
    // Try backend first
    const result = await fetchWithFallback(
      `/books?${params.toString()}`, 
      {}, 
      mockBooks  // fallback
    );
    
    if (result.success) {
      return { success: true, data: result.data };
    }
    
    // Apply filters to mock data if backend unavailable
    let books = [...mockBooks];
    // ... filter logic ...
    return { success: true, data: books, message: result.message };
  } catch (error) {
    return { success: true, data: mockBooks, message: 'Using mock data' };
  }
}
```

---

## 📍 Key Changes Summary

| Aspect | Before | After |
|--------|--------|-------|
| **API Calls** | None (mock only) | Real HTTP to backend |
| **Backend URL** | N/A | `http://localhost:8080/` |
| **Error Handling** | Returns mock | Logs warning, uses mock |
| **User Feedback** | No message | Messages indicate mock/real |
| **Response Format** | `{success, data}` | `{success, data, message}` |
| **Fallback** | Always mock | Try real first, then mock |

---

## 🔌 How to Test Connection

### Option 1: Without Backend (Current)
```bash
npm run dev
# App opens at http://localhost:5174/
# Everything works with mock data
# Check console for "Using mock data" messages
```

### Option 2: With Backend
```bash
# Terminal 1: Start your Spring Boot backend
# Make sure it's running at http://localhost:8080/

# Terminal 2: Start frontend
cd d:\SOA\ Project\React-sample-frontend
npm run dev

# Open http://localhost:5174/ and login
# Check console for successful API calls (no fallback messages)
```

---

## 🧪 Simple Test

Open browser console and run:

```javascript
// Test auth endpoint
fetch('http://localhost:8080/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'test@example.com', password: 'pass' })
})
.then(r => r.json())
.then(data => console.log('Backend working!', data))
.catch(e => console.log('Backend unavailable:', e.message))
```

---

## 📝 Console Messages You'll See

### ✅ Backend Connected
```
(No warnings)
// Successful API calls shown in Network tab
// Messages will NOT contain "mock data"
```

### ⚠️ Backend Unavailable
```
"Failed to connect to http://localhost:8080/books: ..."
"Falling back to mock data..."
// App still works, but with mock data
// Messages contain "mock data" or "backend unavailable"
```

---

## 🛠️ Integration Steps for Backend Team

1. **Start Spring Boot** on `localhost:8080`
2. **Implement endpoints** following [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md)
3. **Enable CORS** headers:
   ```
   Access-Control-Allow-Origin: http://localhost:5174
   Access-Control-Allow-Methods: GET, POST, PUT, DELETE
   Access-Control-Allow-Headers: Content-Type, Authorization
   ```
4. **Return consistent response format**:
   ```json
   // For GET endpoints
   { "data": [...] }
   // or just array
   [...]
   
   // For Auth endpoints
   { "user": {...}, "token": "jwt-token" }
   ```
5. **Start frontend** - it will automatically use real data

---

## ✨ Best Features

- ✅ **Zero downtime**: App works without backend
- ✅ **Seamless switch**: No code changes needed when backend ready
- ✅ **User feedback**: App tells user if using demo/real data
- ✅ **Console logging**: Easy debugging with detailed error messages
- ✅ **Component agnostic**: All components continue working unchanged

---

## 📂 Files Modified

- `src/services/api.js` - Added real HTTP calls + fallback logic
- Added `BACKEND_INTEGRATION.md` - Full endpoint documentation

---

## 🎯 Next Steps

1. Implement Spring Boot backend with endpoints from `BACKEND_INTEGRATION.md`
2. Ensure backend runs on `http://localhost:8080/`
3. Start frontend dev server: `npm run dev`
4. Open `http://localhost:5174/` and test flows
5. Check browser console - should show real API calls
6. Verify data flows from backend (not mock)

---

## 💡 Need Help?

- Backend endpoint specs: See [BACKEND_INTEGRATION.md](./BACKEND_INTEGRATION.md)
- API service code: See `src/services/api.js`
- Test with mock data: Everything works without backend
- Monitor traffic: Check browser Network tab for API calls

