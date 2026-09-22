# Backend Implementation Checklist

## 📋 Endpoint Implementation Checklist

Use this checklist to track which endpoints have been implemented.

### ✅ Authentication Service (2 endpoints)
```
POST /auth/login
  ├─ Input: { email, password }
  ├─ Output: { user: {...}, token: "jwt-token", ... }
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

POST /auth/register
  ├─ Input: { name, email, password, studentId, department }
  ├─ Output: { user: {...}, message: "..." }
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete
```

### ✅ Book Service (5 endpoints)
```
GET /books
  ├─ Query Params: ?search=query&category=name&availability=status
  ├─ Output: { books: [...] } OR [...]
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

GET /books/{id}
  ├─ Param: id (book ID)
  ├─ Output: { book: {...} } OR {...}
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

POST /books
  ├─ Auth: Admin/Librarian only
  ├─ Input: { title, author, isbn, category, totalCopies, location, ... }
  ├─ Output: { book: {...} }
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

PUT /books/{id}
  ├─ Auth: Admin/Librarian only
  ├─ Input: { title, author, isbn, category, totalCopies, ... }
  ├─ Output: { book: {...} }
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

DELETE /books/{id}
  ├─ Auth: Admin/Librarian only
  ├─ Output: { message: "deleted" }
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete
```

### ✅ Rental Service (4 endpoints)
```
GET /rentals
  ├─ Auth: Admin/Librarian only
  ├─ Output: { rentals: [...] } OR [...]
  ├─ Fields: id, bookId, bookTitle, userId, studentName, borrowedDate, dueDate, returnedDate, status
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

GET /rentals/{userId}
  ├─ Auth: User specific or Admin/Librarian
  ├─ Output: { rentals: [...] } OR [...]
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

POST /rentals/borrow
  ├─ Input: { userId, bookId }
  ├─ Output: { rental: {...} }
  ├─ Validation: Check available copies, prevent duplicates
  ├─ Logic: Decrement available copies, create rental record
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

POST /rentals/return
  ├─ Input: { rentalId }
  ├─ Output: { rental: {...} }
  ├─ Logic: Mark as returned, increment available copies, calculate fine if overdue
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete
```

### ✅ Fine Service (2 endpoints)
```
GET /fines
  ├─ Auth: Admin/Librarian only
  ├─ Output: { fines: [...] } OR [...]
  ├─ Fields: id, bookTitle, dueDate, returnDate, lateDays, fine, status
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

GET /fines/{userId}
  ├─ Auth: User specific or Admin/Librarian
  ├─ Output: { fines: [...] } OR [...]
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete
```

### ✅ Activity & Reporting (2 endpoints)
```
GET /activity/borrowing
  ├─ Auth: Admin/Librarian only
  ├─ Output: { activity: [...] } OR [...]
  ├─ Fields: id, bookTitle, studentName, borrowedDate, status
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

GET /activity/overdue
  ├─ Auth: Admin/Librarian only
  ├─ Output: { overdueBooks: [...] } OR [...]
  ├─ Fields: id, studentName, bookTitle, dueDate, daysOverdue, fine
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete
```

### ✅ User Management (3 endpoints)
```
GET /users
  ├─ Auth: Admin only
  ├─ Output: { users: [...] } OR [...]
  ├─ Fields: id, name, email, role, status, studentId, department
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

GET /users?role=STUDENT
  ├─ Auth: Admin/Librarian
  ├─ Output: { users: [...] } OR [...]
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete

GET /users?role=LIBRARIAN
  ├─ Auth: Admin only
  ├─ Output: { users: [...] } OR [...]
  └─ Status: [ ] Not Started  [ ] In Progress  [ ] Complete
```

---

## 🎯 Priority Order

### Phase 1: Core Functionality (Must Have)
1. [ ] POST /auth/login
2. [ ] POST /auth/register
3. [ ] GET /books
4. [ ] GET /books/{id}
5. [ ] POST /rentals/borrow
6. [ ] POST /rentals/return
7. [ ] GET /rentals/{userId}

### Phase 2: Admin/Librarian Features (Should Have)
8. [ ] POST /books (add book)
9. [ ] PUT /books/{id} (update book)
10. [ ] DELETE /books/{id} (delete book)
11. [ ] GET /rentals (all rentals)
12. [ ] GET /users
13. [ ] GET /users?role=STUDENT

### Phase 3: Reporting (Nice to Have)
14. [ ] GET /fines
15. [ ] GET /fines/{userId}
16. [ ] GET /activity/borrowing
17. [ ] GET /activity/overdue
18. [ ] GET /users?role=LIBRARIAN

---

## 📊 Data Models Expected

### User
```javascript
{
  id: 1,
  name: "Rahul Kumar",
  email: "rahul@college.edu",
  password: "hashed_password",
  role: "STUDENT" | "LIBRARIAN" | "ADMIN",
  status: "active" | "inactive",
  studentId: "STU001",
  department: "Computer Science",
  createdAt: "2026-09-20"
}
```

### Book
```javascript
{
  id: 1,
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  isbn: "978-0-7432-7356-5",
  category: "Fiction",
  totalCopies: 5,
  availableCopies: 3,
  location: "A-1-5",
  status: "available" | "low-stock" | "unavailable",
  publishedDate: "1925-04-10",
  publisher: "Scribner"
}
```

### Rental
```javascript
{
  id: 1,
  bookId: 1,
  bookTitle: "The Great Gatsby",
  userId: 1,
  studentName: "Rahul Kumar",
  borrowedDate: "2026-09-20",
  dueDate: "2026-09-30",
  returnedDate: null,
  status: "active" | "overdue" | "returned"
}
```

### Fine
```javascript
{
  id: 1,
  rentalId: 1,
  bookTitle: "The Great Gatsby",
  dueDate: "2026-09-30",
  returnDate: "2026-10-05",
  lateDays: 5,
  fine: 25,  // ₹5 per day
  status: "pending" | "paid"
}
```

---

## 🔐 Authentication & Authorization

### Implementation Notes
- Use JWT tokens for stateless authentication
- Include userId in JWT payload
- Validate token on protected endpoints
- Return 401 Unauthorized if token invalid
- Return 403 Forbidden if insufficient permissions

### Role-based Access
```
STUDENT:
  - GET /books, /books/{id}
  - POST /rentals/borrow
  - GET /rentals/{userId}
  - GET /fines/{userId}

LIBRARIAN:
  - All STUDENT permissions, plus:
  - POST /books, PUT /books/{id}, DELETE /books/{id}
  - GET /rentals
  - POST /rentals/return
  - GET /fines
  - GET /activity/borrowing
  - GET /activity/overdue
  - GET /users?role=STUDENT

ADMIN:
  - All LIBRARIAN permissions, plus:
  - GET /users
  - GET /users?role=LIBRARIAN
  - Full system access
```

---

## 💾 Database Schema (Suggested)

### users table
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('STUDENT', 'LIBRARIAN', 'ADMIN'),
  status ENUM('active', 'inactive'),
  student_id VARCHAR(50),
  department VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### books table
```sql
CREATE TABLE books (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(255) NOT NULL,
  isbn VARCHAR(20) UNIQUE,
  category VARCHAR(100),
  total_copies INT DEFAULT 1,
  available_copies INT DEFAULT 1,
  location VARCHAR(50),
  status VARCHAR(50),
  published_date DATE,
  publisher VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### rentals table
```sql
CREATE TABLE rentals (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  book_id BIGINT NOT NULL,
  user_id BIGINT NOT NULL,
  borrowed_date DATE NOT NULL,
  due_date DATE NOT NULL,
  returned_date DATE,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (book_id) REFERENCES books(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### fines table
```sql
CREATE TABLE fines (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  rental_id BIGINT NOT NULL,
  late_days INT,
  fine_amount DECIMAL(10,2),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (rental_id) REFERENCES rentals(id)
);
```

---

## ✨ Business Logic

### Fine Calculation
```
Fine = Late Days × ₹5/day
Late Days = MAX(0, return_date - due_date)
```

### Book Availability
```
Available = Total Copies - Borrowed Copies
Status = 
  - "available" if available > 0
  - "low-stock" if 0 < available ≤ 2
  - "unavailable" if available = 0
```

### Rental Validation
- User cannot borrow same book twice (active rental)
- Cannot borrow if available copies = 0
- Borrow period = 10 days
- Auto-calculate fine when overdue

---

## 🧪 Testing Checklist

After implementation:

- [ ] All endpoints return correct status codes (200, 201, 400, 401, 403, 404)
- [ ] Authentication required endpoints reject requests without token
- [ ] Role-based access control works (403 for insufficient permissions)
- [ ] Data validation works (required fields, format validation)
- [ ] CORS headers included in all responses
- [ ] Response format consistent (JSON)
- [ ] Error messages helpful and accurate
- [ ] Database constraints enforced
- [ ] Fine calculation correct
- [ ] Pagination works (if implemented)
- [ ] Search/filter functionality works
- [ ] Token expiration handled

---

## 📞 Integration Testing

Once implementation complete:

```bash
# 1. Start your backend on localhost:8080
java -jar your-app.jar

# 2. Start frontend dev server
npm run dev

# 3. Open http://localhost:5174/
# 4. Login with your test credentials
# 5. Check browser console for successful API calls
# 6. Verify data flows from backend (not mock)
# 7. Test all features (borrow, return, fines, etc.)
```

---

## 📈 Progress Tracking

| Phase | Status | Endpoints | Date |
|-------|--------|-----------|------|
| Phase 1 | [ ] | 7/18 | |
| Phase 2 | [ ] | 6/18 | |
| Phase 3 | [ ] | 5/18 | |
| Testing | [ ] | - | |
| **Total** | | **18/18** | |

---

## 🎯 Next Steps

1. Copy this checklist
2. Create corresponding Spring Boot controllers/services
3. Implement endpoints in priority order
4. Test with Postman/Insomnia before frontend testing
5. Deploy on localhost:8080
6. Test with frontend at localhost:5174
7. Check browser console for real API calls
8. Celebrate! 🎉

---

**Ready to build the backend?** Let's go! 🚀

