export type Role = 'student' | 'librarian' | 'admin'
export type BookStatus = 'available' | 'low-stock' | 'unavailable'
export type RentalStatus = 'active' | 'due-soon' | 'overdue' | 'returned'
export type FineStatus = 'paid' | 'unpaid'

export interface Book {
  id: number
  title: string
  author: string
  genre: string
  year: number
  available: number
  total: number
  rating: number
  description: string
  coverPhoto: string
}

export interface Rental {
  id: number
  bookId: number
  bookTitle: string
  bookAuthor: string
  borrowedDate: string
  dueDate: string
  status: RentalStatus
  fine?: number
}

export interface Fine {
  id: number
  bookTitle: string
  amount: number
  date: string
  status: FineStatus
  reason: string
}

export interface Member {
  id: number
  name: string
  email: string
  role: Role
  joinDate: string
  activeRentals: number
  totalBorrowed: number
  status: 'active' | 'suspended'
}

export const books: Book[] = [
  {
    id: 1,
    title: 'The Name of the Wind',
    author: 'Patrick Rothfuss',
    genre: 'Fantasy',
    year: 2007,
    available: 3,
    total: 5,
    rating: 4.8,
    description: 'A brilliant young man grows to be the most notorious magician his world has ever seen.',
    coverPhoto: 'photo-1544947950-fa07a98d237f',
  },
  {
    id: 2,
    title: 'Dune',
    author: 'Frank Herbert',
    genre: 'Science Fiction',
    year: 1965,
    available: 0,
    total: 4,
    rating: 4.7,
    description: 'The saga of a planet and its people — of feudalism, ecology, and religion.',
    coverPhoto: 'photo-1523474253046-8cd2748b5fd2',
  },
  {
    id: 3,
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    genre: 'Non-Fiction',
    year: 2011,
    available: 2,
    total: 6,
    rating: 4.6,
    description: 'A brief history of humankind from the Stone Age to the twenty-first century.',
    coverPhoto: 'photo-1481627834876-b7833e8f5570',
  },
  {
    id: 4,
    title: 'Atomic Habits',
    author: 'James Clear',
    genre: 'Self-Help',
    year: 2018,
    available: 1,
    total: 8,
    rating: 4.9,
    description: 'An easy and proven way to build good habits and break bad ones.',
    coverPhoto: 'photo-1512820790803-83ca734da794',
  },
  {
    id: 5,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    year: 1925,
    available: 4,
    total: 7,
    rating: 4.2,
    description: 'A story of wealth, love, and the American Dream in the roaring twenties.',
    coverPhoto: 'photo-1603986988451-4248bfbe3571',
  },
  {
    id: 6,
    title: 'Thinking, Fast and Slow',
    author: 'Daniel Kahneman',
    genre: 'Psychology',
    year: 2011,
    available: 2,
    total: 4,
    rating: 4.5,
    description: 'Two systems that drive the way we think and make choices.',
    coverPhoto: 'photo-1507842217343-583bb7270b66',
  },
  {
    id: 7,
    title: '1984',
    author: 'George Orwell',
    genre: 'Classic',
    year: 1949,
    available: 0,
    total: 6,
    rating: 4.7,
    description: 'A dystopian novel set in a totalitarian society under constant surveillance.',
    coverPhoto: 'photo-1519681393784-d120267933ba',
  },
  {
    id: 8,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    genre: 'Finance',
    year: 2020,
    available: 5,
    total: 10,
    rating: 4.8,
    description: 'Timeless lessons on wealth, greed, and happiness.',
    coverPhoto: 'photo-1554774853-aae0a22c8aa4',
  },
]

export const myRentals: Rental[] = [
  {
    id: 1,
    bookId: 1,
    bookTitle: 'Dune',
    bookAuthor: 'Frank Herbert',
    borrowedDate: 'Sep 1, 2026',
    dueDate: 'Sep 15, 2026',
    status: 'overdue',
    fine: 7.50,
  },
  {
    id: 2,
    bookId: 3,
    bookTitle: 'Atomic Habits',
    bookAuthor: 'James Clear',
    borrowedDate: 'Sep 10, 2026',
    dueDate: 'Sep 24, 2026',
    status: 'due-soon',
  },
  {
    id: 3,
    bookId: 6,
    bookTitle: '1984',
    bookAuthor: 'George Orwell',
    borrowedDate: 'Sep 5, 2026',
    dueDate: 'Oct 5, 2026',
    status: 'active',
  },
]

export const myFines: Fine[] = [
  { id: 1, bookTitle: 'Dune', amount: 7.50, date: 'Sep 15, 2026', status: 'unpaid', reason: 'Overdue return' },
  { id: 2, bookTitle: 'The Hobbit', amount: 3.00, date: 'Aug 10, 2026', status: 'paid', reason: 'Overdue return' },
]

export const members: Member[] = [
  { id: 1, name: 'Arjun Sharma', email: 'arjun@college.edu', role: 'student', joinDate: 'Jan 2024', activeRentals: 3, totalBorrowed: 24, status: 'active' },
  { id: 2, name: 'Priya Patel', email: 'priya@college.edu', role: 'student', joinDate: 'Feb 2024', activeRentals: 1, totalBorrowed: 12, status: 'active' },
  { id: 3, name: 'Rohan Mehta', email: 'rohan@college.edu', role: 'student', joinDate: 'Mar 2024', activeRentals: 0, totalBorrowed: 7, status: 'suspended' },
  { id: 4, name: 'Ananya Singh', email: 'ananya@college.edu', role: 'student', joinDate: 'Jan 2024', activeRentals: 2, totalBorrowed: 18, status: 'active' },
  { id: 5, name: 'Vikram Nair', email: 'vikram@college.edu', role: 'librarian', joinDate: 'Nov 2023', activeRentals: 0, totalBorrowed: 0, status: 'active' },
  { id: 6, name: 'Deepa Krishnan', email: 'deepa@college.edu', role: 'admin', joinDate: 'Oct 2023', activeRentals: 0, totalBorrowed: 0, status: 'active' },
]

export const recentActivity = [
  { id: 1, user: 'Arjun Sharma', action: 'borrowed', book: 'Atomic Habits', time: '2 hours ago' },
  { id: 2, user: 'Priya Patel', action: 'returned', book: 'Sapiens', time: '4 hours ago' },
  { id: 3, user: 'Rohan Mehta', action: 'borrowed', book: 'Dune', time: 'Yesterday' },
  { id: 4, user: 'Ananya Singh', action: 'paid fine', book: '—', time: 'Yesterday' },
  { id: 5, user: 'Vikram Nair', action: 'added book', book: 'The Psychology of Money', time: '2 days ago' },
]

export const demoUsers = [
  { name: 'Arjun Sharma', email: 'student@college.edu', password: 'student123', role: 'student' as Role },
  { name: 'Vikram Nair', email: 'librarian@college.edu', password: 'lib123', role: 'librarian' as Role },
  { name: 'Deepa Krishnan', email: 'admin@college.edu', password: 'admin123', role: 'admin' as Role },
]
