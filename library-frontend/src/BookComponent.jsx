import React, { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/books";

const SPINE_COLORS = [
  { bg: "#EEEDFE", border: "#9775fa", shadow: "#7048e8", text: "#3C3489" },
  { bg: "#E1F5EE", border: "#38d9a9", shadow: "#0ca678", text: "#085041" },
  { bg: "#FBEAF0", border: "#f783ac", shadow: "#e64980", text: "#72243E" },
  { bg: "#E6F1FB", border: "#74c0fc", shadow: "#228be6", text: "#0C447C" },
  { bg: "#FAEEDA", border: "#ffa94d", shadow: "#f76707", text: "#633806" },
  { bg: "#FAECE7", border: "#ff8787", shadow: "#e03131", text: "#712B13" },
];

function getInitials(name) {
  if (!name) return "?";
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

function StatusBadge({ status }) {
  const styles = {
    Available: { background: "#EAF3DE", color: "#3B6D11" },
    "Checked Out": { background: "#FAEEDA", color: "#854F0B" },
    Reserved: { background: "#E6F1FB", color: "#185FA5" },
  };
  const s = styles[status] || { background: "#f1f3f5", color: "#495057" };
  return (
    <span style={{
      ...s, fontSize: "0.72rem", fontWeight: 700,
      padding: "3px 10px", borderRadius: "20px", letterSpacing: "0.3px",
    }}>{status}</span>
  );
}

function InfoRow({ label, value }) {
  if (!value) return null;
  return (
    <div style={{ display: "flex", gap: "8px", fontSize: "0.82rem", alignItems: "baseline" }}>
      <span style={{ color: "#888", fontWeight: 600, minWidth: 72 }}>{label}</span>
      <span style={{ color: "#1a1a2e", fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function BookCard({ book, onDelete, onReturn, colorIdx }) {
  const c = SPINE_COLORS[colorIdx % SPINE_COLORS.length];
  const [deleting, setDeleting] = useState(false);
  const [returning, setReturning] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(book.id);
  };

  const handleReturn = async () => {
    setReturning(true);
    await onReturn(book.id);
    setReturning(false);
  };

  return (
    <div style={{
      background: "#fff", border: `2px solid ${c.border}`,
      boxShadow: `4px 4px 0px ${c.shadow}`, borderRadius: "18px",
      padding: "1.25rem", display: "flex", flexDirection: "column",
      gap: "0.55rem", opacity: deleting ? 0.4 : 1,
      transition: "opacity 0.3s, transform 0.2s, box-shadow 0.2s",
      animation: "popIn 0.3s cubic-bezier(0.34,1.56,0.64,1) both",
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translate(-2px,-2px)"; e.currentTarget.style.boxShadow = `6px 6px 0px ${c.shadow}`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = `4px 4px 0px ${c.shadow}`; }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
        <div style={{
          width: 44, height: 58, borderRadius: "4px 8px 8px 4px",
          background: c.bg, color: c.text,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: "0.95rem", flexShrink: 0,
          border: `2px solid ${c.border}`, fontFamily: "'Syne', sans-serif",
          boxShadow: `inset -3px 0 0 ${c.border}`,
        }}>
          {getInitials(book.bookName)}
        </div>
        <div>
          <div style={{ fontWeight: 800, fontSize: "0.97rem", color: "#1a1a2e", lineHeight: 1.25, fontFamily: "'Syne', sans-serif" }}>
            {book.bookName}
          </div>
          <div style={{ fontSize: "0.82rem", color: "#666", fontWeight: 500, marginTop: "2px" }}>
            {book.bookAuthor}
          </div>
        </div>
      </div>

      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
        <StatusBadge status={book.bookStatus} />
        {book.bookCategory && (
          <span style={{ background: "#f1f3f5", color: "#555", fontSize: "0.72rem", fontWeight: 700, padding: "3px 10px", borderRadius: "20px" }}>
            {book.bookCategory}
          </span>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
        <InfoRow label="📖 ID" value={`#${book.id}`} />
        <InfoRow label="🔖 ISBN" value={book.bookISBN} />
        <InfoRow label="🏢 Publisher" value={book.bookPublisher} />
        <InfoRow label="📝 About" value={book.bookDescription} />
      </div>

      <div style={{ display: "flex", gap: "8px", marginTop: "4px", flexWrap: "wrap" }}>

        {/* Return button — only shows when Checked Out */}
        {book.bookStatus === "Checked Out" && (
          <button onClick={handleReturn} disabled={returning} style={{
            background: "#f0fdf4", color: "#166534",
            border: "1.5px solid #86efac", borderRadius: "10px",
            padding: "0.4rem 0.85rem", fontWeight: 700, fontSize: "0.8rem",
            cursor: "pointer", fontFamily: "'Syne', sans-serif",
            transition: "all 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.background = "#dcfce7"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "#f0fdf4"; }}
          >
            {returning ? "Returning..." : "↩ Return Book"}
          </button>
        )}

        {/* Remove button */}
        <button onClick={handleDelete} disabled={deleting} style={{
          background: "#fff5f5", color: "#c92a2a",
          border: "1.5px solid #ffc9c9", borderRadius: "10px",
          padding: "0.4rem 0.85rem", fontWeight: 700, fontSize: "0.8rem",
          cursor: "pointer", fontFamily: "'Syne', sans-serif",
          alignSelf: "flex-start", transition: "all 0.15s",
        }}
          onMouseEnter={e => { e.currentTarget.style.background = "#ffe3e3"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#fff5f5"; }}
        >
          {deleting ? "Removing..." : "✕ Remove"}
        </button>
      </div>
    </div>
  );
}

function StatsBar({ books }) {
  const available = books.filter((b) => b.bookStatus === "Available").length;
  const checkedOut = books.filter((b) => b.bookStatus === "Checked Out").length;
  const categories = new Set(books.map((b) => b.bookCategory).filter(Boolean)).size;

  return (
    <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
      {[
        { label: "Total Books", value: books.length, emoji: "📚" },
        { label: "Available", value: available, emoji: "✅" },
        { label: "Checked Out", value: checkedOut, emoji: "📤" },
        { label: "Categories", value: categories, emoji: "🗂️" },
      ].map(({ label, value, emoji }) => (
        <div key={label} style={{
          flex: "1 1 110px", background: "#fff", border: "2px solid #c4b5fd",
          borderRadius: "14px", padding: "0.9rem 1.1rem", boxShadow: "3px 3px 0 #c4b5fd", minWidth: 100,
        }}>
          <div style={{ fontSize: "1.3rem" }}>{emoji}</div>
          <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "#4f46e5", lineHeight: 1.1, fontFamily: "'Syne', sans-serif" }}>{value}</div>
          <div style={{ fontSize: "0.75rem", color: "#888", fontWeight: 600 }}>{label}</div>
        </div>
      ))}
    </div>
  );
}

export default function BookComponent() {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    bookName: "", bookAuthor: "", bookISBN: "",
    bookPublisher: "", bookDescription: "", bookCategory: "", bookStatus: "Available",
  });
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(API_URL);
      setBooks(res.data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { fetchBooks(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, form);
      setForm({ bookName: "", bookAuthor: "", bookISBN: "", bookPublisher: "", bookDescription: "", bookCategory: "", bookStatus: "Available" });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000);
      fetchBooks();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBooks();
    } catch (err) { console.error(err); }
  };

  const handleReturn = async (id) => {
    try {
      await axios.patch(`${API_URL}/${id}/return`);
      fetchBooks();
    } catch (err) { console.error(err); }
  };

  const filtered = books.filter((b) =>
    `${b.bookName} ${b.bookAuthor} ${b.bookISBN} ${b.bookCategory}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-wrapper">
      <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.88) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>

      <div className="site-header">
        <div>
          <h1 className="site-title">📚 Library Hub</h1>
          <p className="site-subtitle">Manage your book collection</p>
        </div>
      </div>

      <StatsBar books={books} />

      <div className="form-card">
        <h2>➕ Add New Book</h2>
        <form onSubmit={handleSubmit} className="student-form">
          <div className="form-row">
            <input name="bookName" placeholder="Book Title" value={form.bookName} onChange={handleChange} required />
            <input name="bookAuthor" placeholder="Author" value={form.bookAuthor} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <input name="bookISBN" placeholder="ISBN" value={form.bookISBN} onChange={handleChange} />
            <input name="bookPublisher" placeholder="Publisher" value={form.bookPublisher} onChange={handleChange} />
          </div>
          <div className="form-row">
            <input name="bookCategory" placeholder="Category (e.g. Fiction, Science)" value={form.bookCategory} onChange={handleChange} />
            <select name="bookStatus" value={form.bookStatus} onChange={handleChange} style={{
              padding: "0.7rem 1rem", fontSize: "0.95rem", borderRadius: "14px",
              border: "2px solid #e0e7ff", background: "#f5f3ff", color: "#1a1a2e",
              fontFamily: "'DM Sans', sans-serif", fontWeight: 500, outline: "none",
            }}>
              <option value="Available">Available</option>
              <option value="Checked Out">Checked Out</option>
              <option value="Reserved">Reserved</option>
            </select>
          </div>
          <input name="bookDescription" placeholder="Short description" value={form.bookDescription} onChange={handleChange} />
          <button type="submit" className="submit-btn">
            {submitted ? "🎉 Book Added!" : "Add Book →"}
          </button>
        </form>
      </div>

      <div className="search-wrapper">
        <span className="search-icon">🔍</span>
        <input
          className="search-input"
          placeholder="Search by title, author, ISBN, or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && <button className="clear-search" onClick={() => setSearch("")}>✕</button>}
      </div>

      {search && (
        <p className="results-count">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "<strong>{search}</strong>"
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: "3rem" }}>📖</div>
          <p>{search ? "No books match your search." : "No books yet — add one above!"}</p>
        </div>
      ) : (
        <div className="cards-grid">
          {filtered.map((book, idx) => (
            <BookCard key={book.id} book={book} onDelete={handleDelete} onReturn={handleReturn} colorIdx={idx} />
          ))}
        </div>
      )}
    </div>
  );
}