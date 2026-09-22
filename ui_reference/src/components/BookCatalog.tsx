import { useState } from 'react'
import { Search, SlidersHorizontal, Star, BookOpen, Check } from 'lucide-react'
import { books } from '../data'
import type { Book } from '../data'

type Filter = 'all' | 'available' | 'unavailable'

const genres = ['All', 'Fantasy', 'Science Fiction', 'Non-Fiction', 'Self-Help', 'Classic', 'Psychology', 'Finance']

const bookStatusConfig = (book: Book) => {
  if (book.available === 0) return { label: 'Unavailable', color: 'text-red-400', bg: 'bg-red-400/10', dot: 'bg-red-400' }
  if (book.available <= 2) return { label: `${book.available} left`, color: 'text-amber-400', bg: 'bg-amber-400/10', dot: 'bg-amber-400' }
  return { label: `${book.available} available`, color: 'text-emerald-400', bg: 'bg-emerald-400/10', dot: 'bg-emerald-400' }
}

function BookCard({ book, onBorrow }: { book: Book; onBorrow: (id: number) => void }) {
  const status = bookStatusConfig(book)
  const [borrowed, setBorrowed] = useState(false)

  const handleBorrow = () => {
    if (book.available === 0 || borrowed) return
    setBorrowed(true)
    onBorrow(book.id)
    setTimeout(() => setBorrowed(false), 3000)
  }

  return (
    <div className="group rounded-xl border border-slate-800 bg-slate-900 hover:border-slate-700 transition-all duration-200 overflow-hidden">
      {/* Cover */}
      <div className="aspect-[3/2] overflow-hidden bg-slate-800 relative">
        <img
          src={`https://images.unsplash.com/${book.coverPhoto}?w=400&h=267&fit=crop&auto=format`}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color} backdrop-blur-sm`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
            {status.label}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-slate-950/70 text-amber-400 backdrop-blur-sm">
            <Star className="w-3 h-3 fill-amber-400" />
            {book.rating}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-display font-semibold text-slate-200 text-sm leading-snug group-hover:text-slate-100 transition-colors line-clamp-2">
            {book.title}
          </h3>
        </div>
        <p className="text-xs text-slate-500 mb-2">{book.author} · {book.year}</p>
        <span className="inline-block px-2 py-0.5 rounded text-xs text-slate-500 bg-slate-800 mb-3">
          {book.genre}
        </span>
        <p className="text-xs text-slate-600 leading-relaxed mb-4 line-clamp-2">{book.description}</p>

        <button
          onClick={handleBorrow}
          disabled={book.available === 0}
          className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all ${
            book.available === 0
              ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
              : borrowed
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
              : 'bg-amber-400 text-slate-950 hover:bg-amber-300 active:scale-95'
          }`}
        >
          {borrowed ? (
            <>
              <Check className="w-3.5 h-3.5" />
              Borrowed!
            </>
          ) : book.available === 0 ? (
            'Not available'
          ) : (
            <>
              <BookOpen className="w-3.5 h-3.5" />
              Borrow book
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default function BookCatalog() {
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('All')
  const [filter, setFilter] = useState<Filter>('all')
  const [borrowedIds, setBorrowedIds] = useState<Set<number>>(new Set())

  const filtered = books.filter((b) => {
    const matchSearch =
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    const matchGenre = genre === 'All' || b.genre === genre
    const matchFilter =
      filter === 'all' || (filter === 'available' ? b.available > 0 : b.available === 0)
    return matchSearch && matchGenre && matchFilter
  })

  const handleBorrow = (id: number) => {
    setBorrowedIds((prev) => new Set([...prev, id]))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-100 mb-1">Book Catalog</h1>
        <p className="text-slate-500 text-sm">{books.length} titles in the library · {books.filter((b) => b.available > 0).length} available today</p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title or author…"
            className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
          {(['all', 'available', 'unavailable'] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-amber-400 text-slate-950'
                  : 'bg-slate-800 text-slate-500 hover:text-slate-300 hover:bg-slate-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Genre chips */}
      <div className="flex flex-wrap gap-2">
        {genres.map((g) => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              genre === g
                ? 'bg-amber-400/20 text-amber-400 border border-amber-400/30'
                : 'bg-slate-800 text-slate-500 border border-slate-700 hover:text-slate-300 hover:border-slate-600'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((book) => (
            <BookCard key={book.id} book={book} onBorrow={handleBorrow} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4">
            <Search className="w-5 h-5 text-slate-600" />
          </div>
          <p className="text-slate-500 text-sm font-medium">No books found</p>
          <p className="text-slate-600 text-xs mt-1">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  )
}
