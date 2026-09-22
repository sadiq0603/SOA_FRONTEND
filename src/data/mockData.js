// Mock data for Bibliotech

export const mockBooks = [
  {
    id: 1,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    isbn: '978-0132350884',
    category: 'Computer Science',
    totalCopies: 5,
    availableCopies: 3,
    location: 'Shelf A-12',
    description: 'A Handbook of Agile Software Craftsmanship. Learn how to write code that is clean, maintainable, and professional.',
    status: 'available'
  },
  {
    id: 2,
    title: 'Database System Concepts',
    author: 'Abraham Silberschatz',
    isbn: '978-0078022159',
    category: 'Computer Science',
    totalCopies: 4,
    availableCopies: 2,
    location: 'Shelf A-15',
    description: 'Introduction to database systems. Covers relational models, SQL, and database design principles.',
    status: 'available'
  },
  {
    id: 3,
    title: 'Artificial Intelligence: A Modern Approach',
    author: 'Stuart Russell',
    isbn: '978-0134610993',
    category: 'Computer Science',
    totalCopies: 3,
    availableCopies: 1,
    location: 'Shelf B-05',
    description: 'Comprehensive introduction to AI including machine learning, robotics, and natural language processing.',
    status: 'low-stock'
  },
  {
    id: 4,
    title: 'Operating System Concepts',
    author: 'Abraham Silberschatz',
    isbn: '978-1119456339',
    category: 'Computer Science',
    totalCopies: 6,
    availableCopies: 0,
    location: 'Shelf B-08',
    description: 'Deep dive into operating systems including processes, memory management, and file systems.',
    status: 'unavailable'
  },
  {
    id: 5,
    title: 'Computer Networks',
    author: 'Andrew S. Tanenbaum',
    isbn: '978-0133773279',
    category: 'Computer Science',
    totalCopies: 4,
    availableCopies: 2,
    location: 'Shelf B-12',
    description: 'Principles and practice of computer networks. Covers TCP/IP, routing, and network protocols.',
    status: 'available'
  },
  {
    id: 6,
    title: 'Design Patterns',
    author: 'Gang of Four',
    isbn: '978-0201633610',
    category: 'Computer Science',
    totalCopies: 3,
    availableCopies: 3,
    location: 'Shelf C-01',
    description: 'Elements of reusable object-oriented software. Essential patterns for software design.',
    status: 'available'
  },
  {
    id: 7,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '978-0262033848',
    category: 'Computer Science',
    totalCopies: 5,
    availableCopies: 4,
    location: 'Shelf C-05',
    description: 'Comprehensive guide to algorithms including sorting, searching, and graph algorithms.',
    status: 'available'
  },
  {
    id: 8,
    title: 'The Pragmatic Programmer',
    author: 'David Thomas',
    isbn: '978-0201616224',
    category: 'Computer Science',
    totalCopies: 2,
    availableCopies: 1,
    location: 'Shelf C-10',
    description: 'Your journey to mastery in software development with practical tips and tricks.',
    status: 'low-stock'
  },
  {
    id: 9,
    title: 'Linear Algebra Done Right',
    author: 'Sheldon Axler',
    isbn: '978-3319110790',
    category: 'Mathematics',
    totalCopies: 3,
    availableCopies: 2,
    location: 'Shelf D-01',
    description: 'A fresh approach to linear algebra with an emphasis on understanding.',
    status: 'available'
  },
  {
    id: 10,
    title: 'Discrete Mathematics',
    author: 'Kenneth Rosen',
    isbn: '978-0073383090',
    category: 'Mathematics',
    totalCopies: 4,
    availableCopies: 3,
    location: 'Shelf D-05',
    description: 'Complete introduction to discrete mathematics with applications.',
    status: 'available'
  }
];

export const mockUsers = [
  {
    id: 1,
    name: 'Rahul Kumar',
    email: 'rahul@college.edu',
    role: 'STUDENT',
    studentId: 'CS001',
    department: 'Computer Science',
    status: 'active'
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya@college.edu',
    role: 'LIBRARIAN',
    department: 'Library',
    status: 'active'
  },
  {
    id: 3,
    name: 'Arjun Reddy',
    email: 'arjun@college.edu',
    role: 'STUDENT',
    studentId: 'CS002',
    department: 'Computer Science',
    status: 'active'
  },
  {
    id: 4,
    name: 'Anita Deshpande',
    email: 'anita@college.edu',
    role: 'LIBRARIAN',
    department: 'Library',
    status: 'active'
  },
  {
    id: 5,
    name: 'Administrator',
    email: 'admin@college.edu',
    role: 'ADMIN',
    department: 'Administration',
    status: 'active'
  }
];

export const mockRentals = [
  {
    id: 1,
    bookId: 1,
    bookTitle: 'Clean Code',
    userId: 1,
    studentName: 'Rahul Kumar',
    borrowedDate: '2026-09-15',
    dueDate: '2026-09-25',
    returnedDate: null,
    status: 'active'
  },
  {
    id: 2,
    bookId: 2,
    bookTitle: 'Database System Concepts',
    userId: 1,
    studentName: 'Rahul Kumar',
    borrowedDate: '2026-09-10',
    dueDate: '2026-09-20',
    returnedDate: null,
    status: 'due-soon'
  },
  {
    id: 3,
    bookId: 4,
    bookTitle: 'Operating System Concepts',
    userId: 1,
    studentName: 'Rahul Kumar',
    borrowedDate: '2026-09-01',
    dueDate: '2026-09-10',
    returnedDate: null,
    status: 'overdue'
  },
  {
    id: 4,
    bookId: 5,
    bookTitle: 'Computer Networks',
    userId: 3,
    studentName: 'Arjun Reddy',
    borrowedDate: '2026-09-12',
    dueDate: '2026-09-22',
    returnedDate: null,
    status: 'active'
  },
  {
    id: 5,
    bookId: 7,
    bookTitle: 'Introduction to Algorithms',
    userId: 1,
    studentName: 'Rahul Kumar',
    borrowedDate: '2026-09-05',
    dueDate: '2026-09-15',
    returnedDate: '2026-09-14',
    status: 'returned'
  }
];

export const mockFines = [
  {
    id: 1,
    rentalId: 3,
    bookTitle: 'Operating System Concepts',
    dueDate: '2026-09-10',
    returnDate: null,
    lateDays: 10,
    fine: 50,
    status: 'unpaid'
  },
  {
    id: 2,
    rentalId: 2,
    bookTitle: 'Database System Concepts',
    dueDate: '2026-09-20',
    returnDate: null,
    lateDays: 0,
    fine: 0,
    status: 'pending'
  }
];

export const mockBorrowingActivity = [
  {
    id: 1,
    studentId: 'CS001',
    studentName: 'Rahul Kumar',
    bookTitle: 'Database System Concepts',
    activity: 'Borrowed',
    date: '2026-09-20',
    status: 'Active'
  },
  {
    id: 2,
    studentId: 'CS003',
    studentName: 'Priya Sharma',
    bookTitle: 'Operating System Concepts',
    activity: 'Returned',
    date: '2026-09-20',
    status: 'Completed'
  },
  {
    id: 3,
    studentId: 'CS002',
    studentName: 'Arjun Reddy',
    bookTitle: 'Clean Code',
    activity: 'Borrowed',
    date: '2026-09-20',
    status: 'Active'
  },
  {
    id: 4,
    studentId: 'CS004',
    studentName: 'Sneha Patel',
    bookTitle: 'Design Patterns',
    activity: 'Borrowed',
    date: '2026-09-19',
    status: 'Active'
  },
  {
    id: 5,
    studentId: 'CS005',
    studentName: 'Vikram Singh',
    bookTitle: 'Discrete Mathematics',
    activity: 'Returned',
    date: '2026-09-19',
    status: 'Completed'
  }
];

export const mockOverdueBooks = [
  {
    id: 1,
    studentId: 'CS001',
    studentName: 'Rahul Kumar',
    bookTitle: 'Operating System Concepts',
    dueDate: '2026-09-10',
    daysOverdue: 10,
    fine: 50
  },
  {
    id: 2,
    studentId: 'CS006',
    studentName: 'Divya Nair',
    bookTitle: 'Database System Concepts',
    dueDate: '2026-09-08',
    daysOverdue: 12,
    fine: 60
  },
  {
    id: 3,
    studentId: 'CS007',
    studentName: 'Rohan Desai',
    bookTitle: 'Clean Code',
    dueDate: '2026-09-12',
    daysOverdue: 8,
    fine: 40
  }
];

export const mockStudentProfile = {
  id: 1,
  name: 'Rahul Kumar',
  email: 'rahul@college.edu',
  studentId: 'CS001',
  department: 'Computer Science',
  role: 'STUDENT',
  joinDate: '2024-06-15',
  totalBorrowed: 8,
  totalReturned: 5,
  activeRentals: 3,
  outstandingFine: 50
};

export const mockDashboardStats = {
  student: {
    availableBooks: 1248,
    activeRentals: 3,
    dueSoon: 1,
    outstandingFine: 120
  },
  librarian: {
    totalBooks: 1248,
    availableBooks: 1105,
    booksIssued: 143,
    overdueBooks: 18,
    activeMembers: 650,
    todaysReturns: 24
  },
  admin: {
    totalBooks: 1248,
    availableBooks: 1105,
    activeRentals: 143,
    overdueBooks: 18,
    totalUsers: 650,
    totalFines: 5200
  }
};

// Helper functions
export const getBookById = (id) => {
  return mockBooks.find(book => book.id === parseInt(id));
};

export const getRentalsByUserId = (userId) => {
  return mockRentals.filter(rental => rental.userId === userId);
};

export const getFinesByUserId = (userId) => {
  return mockFines.filter(fine => {
    const rental = mockRentals.find(r => r.id === fine.rentalId);
    return rental && rental.userId === userId;
  });
};

export const calculateDaysOverdue = (dueDate) => {
  const due = new Date(dueDate);
  const today = new Date('2026-09-20');
  const diff = today - due;
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
};

export const calculateFine = (daysOverdue) => {
  const finePerDay = 5;
  return daysOverdue * finePerDay;
};
