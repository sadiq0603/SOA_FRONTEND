import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import StatusBadge from "../../components/StatusBadge";
import apiService from "../../services/api";

export default function BookDetails({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const DAILY_RENTAL_CHARGE = 5;

  const getCurrentUser = () => {
    if (user?.id) {
      return user;
    }
    const storedUser = apiService.getStoredUser();
    if (storedUser?.id) {
      return storedUser;
    }
    return null;
  };

  const loadBook = async () => {
    try {
      setLoading(true);
      setError("");
      const result = await apiService.getBookById(id);
      if (!result?.success) {
        setError(result?.message || "Failed to load book.");
        return;
      }
      setBook(result.data);
    } catch (err) {
      console.error("Load book error:", err);
      setError(err.message || "Failed to load book.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBook();
  }, [id]);

  const handleBorrow = async () => {
    const currentUser = getCurrentUser();

    if (!currentUser) {
      setError("Please login to borrow this book.");
      navigate("/login");
      return;
    }

    if (!book || Number(book.availableCopies) <= 0) {
      setError("This book is currently out of stock.");
      return;
    }

    try {
      setBorrowing(true);
      setError("");
      setMessage("");

      const result = await apiService.borrowBook({
        bookId: book.id,
        userId: currentUser.id,
        borrowDate: new Date().toISOString().split("T")[0]
      });

      if (!result.success) {
        setError(result.message || "The server could not borrow this book.");
        return;
      }

      setMessage("Book borrowed successfully! Directing to your rentals...");
      await loadBook();

      setTimeout(() => {
        navigate("/rentals");
      }, 1200);
    } catch (err) {
      console.error("BORROW EXCEPTION:", err);
      setError(err.message || "Unable to borrow this book.");
    } finally {
      setBorrowing(false);
    }
  };

  if (loading) {
    return (
      <div className="main-content">
        <div className="empty-state">
          <div className="empty-state-icon">🔄</div>
          <p>Loading book details from library database...</p>
        </div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="main-content">
        <div className="card" style={{ textAlign: "center", padding: "3rem" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📖</div>
          <h2>Book Not Found</h2>
          <p style={{ color: "var(--color-danger-text)", marginBottom: "1.5rem" }}>
            {error || "The requested book could not be found."}
          </p>
          <button className="btn btn-primary" onClick={() => navigate("/books")}>
            ← Back to Catalogue
          </button>
        </div>
      </div>
    );
  }

  const isAvailable = Number(book.availableCopies) > 0;

  return (
    <div className="main-content">
      <div style={{ marginBottom: "1.5rem" }}>
        <Link to="/books" className="btn btn-secondary btn-sm">
          ← Back to Catalogue
        </Link>
      </div>

      {message && (
        <div className="success-message">
          <span>✓</span> {message}
        </div>
      )}

      {error && (
        <div className="error-message">
          <span>⚠️</span> {error}
        </div>
      )}

      <div style={{
        display: "grid",
        gridTemplateColumns: "minmax(280px, 360px) 1fr",
        gap: "2.5rem",
        alignItems: "start"
      }}>
        {/* BOOK COVER DISPLAY */}
        <div className="card" style={{
          padding: "1.5rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "1.25rem"
        }}>
          {book.coverImage ? (
            <img
              src={book.coverImage}
              alt={book.title}
              style={{
                width: "100%",
                height: "440px",
                objectFit: "cover",
                borderRadius: "var(--radius-md)"
              }}
            />
          ) : (
            <div style={{
              width: "100%",
              height: "380px",
              background: "linear-gradient(135deg, var(--primary-color) 0%, #064e3b 100%)",
              borderRadius: "var(--radius-md)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              padding: "2rem",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
              boxShadow: "inset 0 -15px 30px rgba(0, 0, 0, 0.25)"
            }}>
              <div style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: "18px",
                background: "rgba(0, 0, 0, 0.3)"
              }} />
              <div style={{ fontSize: "3.5rem", fontWeight: 800, fontFamily: "var(--font-display)", letterSpacing: "0.05em" }}>
                {book.title?.split(" ").filter(Boolean).map(w => w[0]).slice(0, 3).join("").toUpperCase()}
              </div>
              <div style={{ fontSize: "0.95rem", opacity: 0.85, marginTop: "0.5rem" }}>
                Academic Reference
              </div>
            </div>
          )}

          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.85rem", color: "var(--text-light)" }}>Availability:</span>
            <StatusBadge status={book.status || (isAvailable ? "available" : "unavailable")} />
          </div>
        </div>

        {/* BOOK INFORMATION & BORROW ACTION */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.5rem" }}>
            <span style={{
              fontSize: "0.8rem",
              fontWeight: 700,
              color: "var(--primary-color)",
              background: "var(--primary-subtle)",
              padding: "0.25rem 0.75rem",
              borderRadius: "var(--radius-full)",
              border: "1px solid var(--primary-glow)"
            }}>
              {book.category || "General Catalogue"}
            </span>
            <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
              ISBN: {book.isbn || "N/A"}
            </span>
          </div>

          <h1 style={{ marginBottom: "0.5rem", fontSize: "2.2rem" }}>{book.title}</h1>
          <p style={{ fontSize: "1.15rem", color: "var(--text-light)", marginBottom: "1.75rem" }}>
            Written by <strong>{book.author}</strong>
          </p>

          <div className="card" style={{ marginBottom: "2rem" }}>
            <h3 style={{ fontSize: "1rem", color: "var(--text-primary)", marginBottom: "1.25rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Resource Specifications
            </h3>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1.25rem"
            }}>
              <div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase", display: "block" }}>
                  Shelf Location
                </span>
                <strong style={{ color: "var(--text-primary)", fontSize: "1rem" }}>
                  📍 {book.branch?.location || book.location || "Main Library"}
                </strong>
              </div>

              <div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase", display: "block" }}>
                  Copies Available
                </span>
                <strong style={{ color: isAvailable ? "var(--color-success-text)" : "var(--color-danger-text)", fontSize: "1rem" }}>
                  📚 {book.availableCopies} of {book.totalCopies} copies
                </strong>
              </div>

              <div>
                <span style={{ fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase", display: "block" }}>
                  Overdue Fee
                </span>
                <strong style={{ color: "var(--text-primary)", fontSize: "1rem" }}>
                  💰 ₹{DAILY_RENTAL_CHARGE} / day
                </strong>
              </div>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2rem" }}>
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={handleBorrow}
              disabled={borrowing || !isAvailable}
              style={{ minWidth: "220px" }}
            >
              <span>{borrowing ? "⏳" : "📖"}</span>
              {borrowing
                ? "Processing Borrow Request..."
                : isAvailable
                ? "Borrow This Book Now"
                : "Currently Out of Stock"}
            </button>

            <Link to="/books" className="btn btn-secondary btn-lg">
              Explore More Books
            </Link>
          </div>

          {/* DESCRIPTION */}
          <div className="card">
            <h2 className="section-title">Overview & Synopsis</h2>
            <p style={{ lineHeight: 1.7, fontSize: "0.95rem" }}>
              {book.description ||
                "This academic textbook is part of the institution's curriculum resources. Borrowed copies must be returned within the standard borrowing window to avoid late charges."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}