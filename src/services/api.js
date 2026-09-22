// src/services/api.js

// In local development Vite proxies /api to the gateway, avoiding browser CORS
// restrictions. Set VITE_API_BASE_URL for a deployed frontend.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";
let authToken = null;
let currentUser = null;

/*
|--------------------------------------------------------------------------
| TOKEN HELPERS
|--------------------------------------------------------------------------
*/

export const getToken = () => {
  return authToken;
};

export const setToken = (token) => {
  authToken = token;
};

export const removeToken = () => {
  authToken = null;
};

export const getStoredUser = () => {
  return currentUser;
};

export const setStoredUser = (user) => {
  currentUser = user;
};

export const removeStoredUser = () => {
  currentUser = null;
};

/*
|--------------------------------------------------------------------------
| LOGOUT
|--------------------------------------------------------------------------
*/

export const logout = () => {
  removeToken();
  removeStoredUser();
};

/*
|--------------------------------------------------------------------------
| COMMON API REQUEST
|--------------------------------------------------------------------------
*/

const request = async (endpoint, options = {}) => {
  const token = getToken();

  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  console.log("API Request:", endpoint);

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") || "";

  let data;

  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  /*
  |--------------------------------------------------------------------------
  | HANDLE ERRORS
  |--------------------------------------------------------------------------
  */

  if (!response.ok) {
    console.error("API Error:", response.status, data);

    if (response.status === 401) {
      removeToken();
      removeStoredUser();
    }

    const errorMessage =
      typeof data === "object"
        ? data?.message ||
          data?.error ||
          data?.errors ||
          `Request failed with status ${response.status}`
        : data || `Request failed with status ${response.status}`;

    const error = new Error(
      typeof errorMessage === "string"
        ? errorMessage
        : JSON.stringify(errorMessage)
    );

    error.status = response.status;
    error.data = data;

    throw error;
  }

  return data;
};

/*
|--------------------------------------------------------------------------
| AUTH
|--------------------------------------------------------------------------
*/

export const loginUser = async (email, password) => {
  try {
    const data = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    });

    console.log("Login response:", data);

    const token = data?.token;

    if (!token) {
      throw new Error(
        "Login successful, but backend did not return a JWT token."
      );
    }

    setToken(token);

    let user = null;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));

      console.log("JWT Payload:", payload);

      user = {
        id: payload.userId,
        userId: payload.userId,
        email: payload.email,
        role: payload.role,
      };

      setStoredUser(user);
    } catch (decodeError) {
      console.error("Could not decode JWT payload:", decodeError);
    }

    return {
      success: true,
      token: token,
      user: user,
      data: data,
      message: "Login successful",
    };
  } catch (error) {
    console.error("Login error:", error);

    return {
      success: false,
      message:
        error.status === 401
          ? "Invalid email or password"
          : !error.status
            ? "Unable to reach the library service. Confirm the API gateway is running on port 8080."
            : error.message || "Login failed",
    };
  }
};

/*
|--------------------------------------------------------------------------
| REGISTER
|--------------------------------------------------------------------------
*/

export const registerUser = async (userData) => {
  try {
    const data = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });

    return {
      success: true,
      data: data,
      message: data?.message || "Registration successful",
    };
  } catch (error) {
    console.error("Registration error:", error);

    return {
      success: false,
      message: error.message || "Registration failed",
      status: error.status,
      data: error.data,
    };
  }
};

/*
|--------------------------------------------------------------------------
| AUTH VALIDATION
|--------------------------------------------------------------------------
*/

export const validateToken = async () => {
  const token = getToken();

  if (!token) {
    return {
      success: false,
      authenticated: false,
    };
  }

  try {
    const data = await request(
      `/api/auth/validate?token=${encodeURIComponent(token)}`,
      {
        method: "GET",
      }
    );

    return {
      success: true,
      authenticated: true,
      data: data,
    };
  } catch (error) {
    removeToken();
    removeStoredUser();

    return {
      success: false,
      authenticated: false,
      message: error.message,
    };
  }
};

/*
|--------------------------------------------------------------------------
| BOOKS
|--------------------------------------------------------------------------
*/

export const getBooks = async (params = {}) => {
  try {
    const queryParams = new URLSearchParams();

    if (params.search) {
      queryParams.append("search", params.search);
    }

    if (params.category && params.category !== "All") {
      queryParams.append("category", params.category);
    }

    if (params.availability && params.availability !== "All") {
      queryParams.append("available", params.availability === "Available");
    }

    if (params.page !== undefined) {
      queryParams.append("page", params.page);
    }

    if (params.size !== undefined) {
      queryParams.append("size", params.size);
    }

    const queryString = queryParams.toString();

    const endpoint = queryString
      ? `/api/books?${queryString}`
      : `/api/books`;

    const data = await request(endpoint, {
      method: "GET",
    });

    console.log("Books API response:", data);

    /*
    |--------------------------------------------------------------------------
    | Spring Boot Page response
    |--------------------------------------------------------------------------
    */

    if (data && Array.isArray(data.content)) {
      return {
        success: true,
        data: data.content,
        pagination: {
          totalElements: data.totalElements,
          totalPages: data.totalPages,
          currentPage: data.number,
          pageSize: data.size,
          first: data.first,
          last: data.last,
        },
        message: "Books fetched successfully",
      };
    }

    /*
    |--------------------------------------------------------------------------
    | Plain array
    |--------------------------------------------------------------------------
    */

    if (Array.isArray(data)) {
      return {
        success: true,
        data: data,
        pagination: null,
        message: "Books fetched successfully",
      };
    }

    return {
      success: true,
      data: [],
      pagination: null,
      message: "No books found",
    };
  } catch (error) {
    console.error("Get books error:", error);

    return {
      success: false,
      data: [],
      pagination: null,
      message: error.message || "Failed to fetch books",
      status: error.status,
    };
  }
};

export const getBookById = async (bookId) => {
  try {
    const data = await request(`/api/books/${bookId}`, {
      method: "GET",
    });

    return {
      success: true,
      data: data,
      message: "Book fetched successfully",
    };
  } catch (error) {
    console.error("Get book error:", error);

    return {
      success: false,
      data: null,
      status: error.status,
      message: error.message || "Failed to fetch book",
    };
  }
};

export const addBook = async (bookData) => {
  try {
    const data = await request("/api/books", {
      method: "POST",
      body: JSON.stringify(bookData),
    });

    console.log("Add book response:", data);

    return {
      success: true,
      data: data,
      message: "Book added successfully",
    };
  } catch (error) {
    console.error("Add book error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to add book",
    };
  }
};

export const updateBook = async (bookId, bookData) => {
  try {
    const data = await request(`/api/books/${bookId}`, {
      method: "PUT",
      body: JSON.stringify(bookData),
    });

    return {
      success: true,
      data: data,
      message: "Book updated successfully",
    };
  } catch (error) {
    console.error("Update book error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to update book",
    };
  }
};

export const deleteBook = async (bookId) => {
  try {
    console.log("Deleting book:", bookId);

    const data = await request(`/api/books/${bookId}`, {
      method: "DELETE",
    });

    console.log("Delete book response:", data);

    return {
      success: true,
      data: data,
      message: "Book deleted successfully",
    };
  } catch (error) {
    console.error("Delete book error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to delete book",
    };
  }
};

/*
|--------------------------------------------------------------------------
| BRANCHES
|--------------------------------------------------------------------------
*/

export const getBranches = async () => {
  try {
    const data = await request("/api/branches", {
      method: "GET",
    });

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error("Get branches error:", error);

    return {
      success: false,
      data: [],
      message: error.message || "Failed to fetch branches",
      status: error.status,
    };
  }
};

export const getBranchById = async (branchId) => {
  try {
    const data = await request(`/api/branches/${branchId}`, {
      method: "GET",
    });

    return {
      success: true,
      data: data,
    };
  } catch (error) {
    console.error("Get branch error:", error);

    return {
      success: false,
      data: null,
      message: error.message || "Failed to fetch branch",
      status: error.status,
    };
  }
};

export const addBranch = async (branchData) => {
  try {
    const data = await request("/api/branches", {
      method: "POST",
      body: JSON.stringify(branchData),
    });

    return {
      success: true,
      data: data,
      message: "Branch added successfully",
    };
  } catch (error) {
    console.error("Add branch error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to add branch",
    };
  }
};

export const updateBranch = async (branchId, branchData) => {
  try {
    const data = await request(`/api/branches/${branchId}`, {
      method: "PUT",
      body: JSON.stringify(branchData),
    });

    return {
      success: true,
      data: data,
      message: "Branch updated successfully",
    };
  } catch (error) {
    console.error("Update branch error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to update branch",
    };
  }
};

export const deleteBranch = async (branchId) => {
  try {
    const data = await request(`/api/branches/${branchId}`, {
      method: "DELETE",
    });

    return {
      success: true,
      data: data,
      message: "Branch deleted successfully",
    };
  } catch (error) {
    console.error("Delete branch error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to delete branch",
    };
  }
};

/*
|--------------------------------------------------------------------------
| RENTALS
|--------------------------------------------------------------------------
*/

/*
 * GET MY RENTALS
 *
 * Backend endpoint:
 * GET /api/rentals/my?userId={userId}
 */
export const getRentals = async (userId) => {
  try {
    if (!userId) {
      return {
        success: false,
        data: [],
        message: "User ID is required",
      };
    }

    const data = await request(
      `/api/rentals/my?userId=${encodeURIComponent(userId)}`,
      {
        method: "GET",
      }
    );

    console.log("My rentals API response:", data);

    return {
      success: true,
      data: Array.isArray(data) ? data : [],
      message: "Rentals fetched successfully",
    };
  } catch (error) {
    console.error("Get rentals error:", error);

    return {
      success: false,
      data: [],
      message: error.message || "Failed to load rentals",
      status: error.status,
      error: error.data || null,
    };
  }
};

/*
 * GET RENTALS BY USER ID
 *
 * Same backend endpoint as getRentals().
 */
export const getRentalsByUserId = async (userId) => {
  return getRentals(userId);
};

/*
 * GET RENTAL BY ID
 *
 * NOTE:
 * Your current RentalController does not expose
 * GET /api/rentals/{id}.
 *
 * Keep this function only for compatibility with
 * existing frontend code. It will work only after
 * that backend endpoint exists.
 */
export const getRentalById = async (rentalId) => {
  try {
    const data = await request(`/api/rentals/${rentalId}`, {
      method: "GET",
    });

    return {
      success: true,
      data: data,
      message: "Rental fetched successfully",
    };
  } catch (error) {
    console.error("Get rental error:", error);

    return {
      success: false,
      data: null,
      message: error.message || "Failed to fetch rental",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| BORROW BOOK
|--------------------------------------------------------------------------
*/

export const borrowBook = async (userId, bookId) => {
  try {
    if (!userId) {
      return {
        success: false,
        data: null,
        message: "User ID is required",
      };
    }

    if (!bookId) {
      return {
        success: false,
        data: null,
        message: "Book ID is required",
      };
    }

    const requestBody = {
      userId: Number(userId),
      bookId: Number(bookId),
    };

    console.log("Borrow request:", requestBody);

    const data = await request("/api/rentals/borrow", {
      method: "POST",
      body: JSON.stringify(requestBody),
    });

    console.log("Borrow response:", data);

    return {
      success: true,
      data: data,
      message: "Book borrowed successfully",
    };
  } catch (error) {
    console.error("Borrow book error:", error);

    return {
      success: false,
      data: error.data || null,
      status: error.status,
      message: error.message || "Failed to borrow book",
    };
  }
};

/*
|--------------------------------------------------------------------------
| RETURN BOOK
|--------------------------------------------------------------------------
*/

export const returnBook = async (rentalId, userId) => {
  const data = await request(
    `/api/rentals/${rentalId}/return?userId=${encodeURIComponent(userId)}`,
    {
      method: "POST"
    }
  );

  return {
    success: true,
    data,
    message: "Book returned successfully"
  };
};

/*
|--------------------------------------------------------------------------
| ALL RENTALS
|--------------------------------------------------------------------------
*/

export const getAllRentals = async () => {
  try {
    const data = await request("/api/rentals", {
      method: "GET",
    });

    console.log("All rentals API response:", data);

    const rentals = Array.isArray(data)
      ? data
      : data?.content || data?.data || [];

    return {
      success: true,
      data: Array.isArray(rentals) ? rentals : [],
      message: "All rentals fetched successfully",
    };
  } catch (error) {
    console.error("Get all rentals error:", error);

    return {
      success: false,
      data: [],
      message: error.message || "Failed to load rentals",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| ACTIVE RENTALS
|--------------------------------------------------------------------------
*/

export const getActiveRentals = async () => {
  try {
    const data = await request("/api/rentals/active", {
      method: "GET",
    });

    return {
      success: true,
      data: Array.isArray(data) ? data : [],
      message: "Active rentals fetched successfully",
    };
  } catch (error) {
    console.error("Get active rentals error:", error);

    return {
      success: false,
      data: [],
      message: error.message || "Failed to load active rentals",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| OVERDUE RENTALS
|--------------------------------------------------------------------------
*/

export const getOverdueRentals = async () => {
  try {
    const data = await request("/api/rentals/overdue", {
      method: "GET",
    });

    return {
      success: true,
      data: Array.isArray(data) ? data : [],
      message: "Overdue rentals fetched successfully",
    };
  } catch (error) {
    console.error("Get overdue rentals error:", error);

    return {
      success: false,
      data: [],
      message: error.message || "Failed to load overdue rentals",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| RENTAL STATISTICS
|--------------------------------------------------------------------------
*/

export const getActiveRentalCount = async () => {
  try {
    const data = await request("/api/rentals/stats/active", {
      method: "GET",
    });

    return {
      success: true,
      data: Number(data) || 0,
      message: "Active rental count fetched successfully",
    };
  } catch (error) {
    console.error("Get active rental count error:", error);

    return {
      success: false,
      data: 0,
      message: error.message || "Failed to fetch active rental count",
      status: error.status,
    };
  }
};

export const getOverdueRentalCount = async () => {
  try {
    const data = await request("/api/rentals/stats/overdue", {
      method: "GET",
    });

    return {
      success: true,
      data: Number(data) || 0,
      message: "Overdue rental count fetched successfully",
    };
  } catch (error) {
    console.error("Get overdue rental count error:", error);

    return {
      success: false,
      data: 0,
      message: error.message || "Failed to fetch overdue rental count",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| RESERVATIONS
|--------------------------------------------------------------------------
*/

export const getReservations = async () => {
  try {
    return await request("/api/reservations", {
      method: "GET",
    });
  } catch (error) {
    console.error("Get reservations error:", error);
    throw error;
  }
};

export const createReservation = async (reservationData) => {
  try {
    return await request("/api/reservations", {
      method: "POST",
      body: JSON.stringify(reservationData),
    });
  } catch (error) {
    console.error("Create reservation error:", error);
    throw error;
  }
};

export const cancelReservation = async (reservationId) => {
  try {
    return await request(`/api/reservations/${reservationId}`, {
      method: "DELETE",
    });
  } catch (error) {
    console.error("Cancel reservation error:", error);
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| NOTIFICATIONS
|--------------------------------------------------------------------------
*/

export const getNotifications = async () => {
  try {
    return await request("/api/notifications", {
      method: "GET",
    });
  } catch (error) {
    console.error("Get notifications error:", error);
    throw error;
  }
};

export const markNotificationAsRead = async (notificationId) => {
  try {
    return await request(`/api/notifications/${notificationId}/read`, {
      method: "PUT",
    });
  } catch (error) {
    console.error("Mark notification error:", error);
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| FINES
|--------------------------------------------------------------------------
*/

export const getFines = async () => {
  try {
    return await request("/api/fines", {
      method: "GET",
    });
  } catch (error) {
    console.error("Get fines error:", error);
    throw error;
  }
};

export const getFineById = async (fineId) => {
  try {
    return await request(`/api/fines/${fineId}`, {
      method: "GET",
    });
  } catch (error) {
    console.error("Get fine error:", error);
    throw error;
  }
};

export const getFinesByUserId = async (userId) => {
  try {
    return await request(`/api/fines/user/${userId}`, {
      method: "GET",
    });
  } catch (error) {
    console.error("Get user fines error:", error);
    throw error;
  }
};

export const calculateFine = async (fineData) => {
  try {
    return await request("/api/fines/calculate", {
      method: "POST",
      body: JSON.stringify(fineData),
    });
  } catch (error) {
    console.error("Calculate fine error:", error);
    throw error;
  }
};

/*
|--------------------------------------------------------------------------
| USERS
|--------------------------------------------------------------------------
*/

export const getUsers = async () => {
  try {
    const data = await request("/api/users", {
      method: "GET",
    });

    console.log("Users API response:", data);

    /*
    |--------------------------------------------------------------------------
    | Plain array
    |--------------------------------------------------------------------------
    */

    if (Array.isArray(data)) {
      return {
        success: true,
        data: data,
        message: "Users fetched successfully",
      };
    }

    /*
    |--------------------------------------------------------------------------
    | { users: [...] }
    |--------------------------------------------------------------------------
    */

    if (data && Array.isArray(data.users)) {
      return {
        success: true,
        data: data.users,
        message: "Users fetched successfully",
      };
    }

    /*
    |--------------------------------------------------------------------------
    | Spring Page { content: [...] }
    |--------------------------------------------------------------------------
    */

    if (data && Array.isArray(data.content)) {
      return {
        success: true,
        data: data.content,
        pagination: {
          totalElements: data.totalElements,
          totalPages: data.totalPages,
          currentPage: data.number,
          pageSize: data.size,
          first: data.first,
          last: data.last,
        },
        message: "Users fetched successfully",
      };
    }

    return {
      success: true,
      data: [],
      message: "No users found",
    };
  } catch (error) {
    console.error("Get users error:", error);

    return {
      success: false,
      data: [],
      message: error.message || "Failed to load users",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| GET USER BY ID
|--------------------------------------------------------------------------
*/

export const getUserById = async (userId) => {
  try {
    const data = await request(`/api/users/${userId}`, {
      method: "GET",
    });

    return {
      success: true,
      data: data,
      message: "User fetched successfully",
    };
  } catch (error) {
    console.error("Get user error:", error);

    return {
      success: false,
      data: null,
      message: error.message || "Failed to fetch user",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| UPDATE USER
|--------------------------------------------------------------------------
*/

export const updateUser = async (userId, userData) => {
  try {
    const data = await request(`/api/users/${userId}`, {
      method: "PUT",
      body: JSON.stringify(userData),
    });

    return {
      success: true,
      data: data,
      message: "User updated successfully",
    };
  } catch (error) {
    console.error("Update user error:", error);

    return {
      success: false,
      data: null,
      message: error.message || "Failed to update user",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| DELETE USER
|--------------------------------------------------------------------------
*/

export const deleteUser = async (userId) => {
  try {
    console.log("Deleting user:", userId);

    const data = await request(`/api/users/${userId}`, {
      method: "DELETE",
    });

    console.log("Delete user response:", data);

    return {
      success: true,
      data: data,
      message: "User deleted successfully",
    };
  } catch (error) {
    console.error("Delete user error:", error);

    return {
      success: false,
      data: null,
      message: error.message || "Failed to delete user",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| STUDENTS
|--------------------------------------------------------------------------
*/

export const getStudents = async () => {
  try {
    const data = await request("/api/users", {
      method: "GET",
    });

    console.log("Students API raw response:", data);

    let users = [];

    /*
    |--------------------------------------------------------------------------
    | Plain array
    |--------------------------------------------------------------------------
    */

    if (Array.isArray(data)) {
      users = data;
    }

    /*
    |--------------------------------------------------------------------------
    | { users: [...] }
    |--------------------------------------------------------------------------
    */

    else if (data && Array.isArray(data.users)) {
      users = data.users;
    }

    /*
    |--------------------------------------------------------------------------
    | Spring Page { content: [...] }
    |--------------------------------------------------------------------------
    */

    else if (data && Array.isArray(data.content)) {
      users = data.content;
    }

    /*
    |--------------------------------------------------------------------------
    | Filter again by role
    |--------------------------------------------------------------------------
    |
    | This is important because your backend may return all users even
    | when ?role=STUDENT is supplied.
    |
    */

    const hasRoleData = users.some((user) => user.role);
    const students = users.filter((user) => {
      const role = String(user.role || "")
        .replace("ROLE_", "")
        .trim()
        .toUpperCase();

      return !hasRoleData || role === "STUDENT";
    });

    console.log("Filtered students:", students);

    return {
      success: true,
      data: students,
      count: students.length,
      message: "Students fetched successfully",
    };
  } catch (error) {
    console.error("Get students error:", error);

    return {
      success: false,
      data: [],
      count: 0,
      message: error.message || "Failed to load students",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| LIBRARIANS
|--------------------------------------------------------------------------
*/

export const getLibrarians = async () => {
  try {
    const data = await request("/api/users?role=LIBRARIAN", {
      method: "GET",
    });

    console.log("Librarians API raw response:", data);

    let users = [];

    /*
    |--------------------------------------------------------------------------
    | Plain array
    |--------------------------------------------------------------------------
    */

    if (Array.isArray(data)) {
      users = data;
    }

    /*
    |--------------------------------------------------------------------------
    | { users: [...] }
    |--------------------------------------------------------------------------
    */

    else if (data && Array.isArray(data.users)) {
      users = data.users;
    }

    /*
    |--------------------------------------------------------------------------
    | Spring Page { content: [...] }
    |--------------------------------------------------------------------------
    */

    else if (data && Array.isArray(data.content)) {
      users = data.content;
    }

    /*
    |--------------------------------------------------------------------------
    | Filter by LIBRARIAN role
    |--------------------------------------------------------------------------
    */

    const librarians = users.filter((user) => {
      const role = String(user.role || "")
        .replace("ROLE_", "")
        .trim()
        .toUpperCase();

      return role === "LIBRARIAN";
    });

    console.log("Filtered librarians:", librarians);

    return {
      success: true,
      data: librarians,
      count: librarians.length,
      message: "Librarians fetched successfully",
    };
  } catch (error) {
    console.error("Get librarians error:", error);

    return {
      success: false,
      data: [],
      count: 0,
      message: error.message || "Failed to load librarians",
      status: error.status,
    };
  }
};

/*
|--------------------------------------------------------------------------
| DEFAULT API OBJECT
|--------------------------------------------------------------------------
*/

const api = {
  /*
  |--------------------------------------------------------------------------
  | AUTH
  |--------------------------------------------------------------------------
  */

  loginUser,
  registerUser,
  validateToken,
  logout,

  getToken,
  setToken,
  removeToken,

  getStoredUser,
  setStoredUser,
  removeStoredUser,

  /*
  |--------------------------------------------------------------------------
  | BOOKS
  |--------------------------------------------------------------------------
  */

  getBooks,
  getBookById,
  addBook,
  updateBook,
  deleteBook,

  /*
  |--------------------------------------------------------------------------
  | BRANCHES
  |--------------------------------------------------------------------------
  */

  getBranches,
  getBranchById,
  addBranch,
  updateBranch,
  deleteBranch,

  /*
  |--------------------------------------------------------------------------
  | RENTALS
  |--------------------------------------------------------------------------
  */

  getRentals,
  getRentalById,
  getRentalsByUserId,
  borrowBook,
  returnBook,
  getAllRentals,
  getActiveRentals,
  getOverdueRentals,
  getActiveRentalCount,
  getOverdueRentalCount,

  /*
  |--------------------------------------------------------------------------
  | RESERVATIONS
  |--------------------------------------------------------------------------
  */

  getReservations,
  createReservation,
  cancelReservation,

  /*
  |--------------------------------------------------------------------------
  | NOTIFICATIONS
  |--------------------------------------------------------------------------
  */

  getNotifications,
  markNotificationAsRead,

  /*
  |--------------------------------------------------------------------------
  | FINES
  |--------------------------------------------------------------------------
  */

  getFines,
  getFineById,
  getFinesByUserId,
  calculateFine,

  /*
  |--------------------------------------------------------------------------
  | USERS
  |--------------------------------------------------------------------------
  */

  getUsers,
  getUserById,
  updateUser,
  deleteUser,

  /*
  |--------------------------------------------------------------------------
  | STUDENTS / LIBRARIANS
  |--------------------------------------------------------------------------
  */

  getStudents,
  getLibrarians,
};

export default api;
