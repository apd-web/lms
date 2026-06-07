import { useState, useEffect } from 'react';
import { Plus, Search, MoreVertical, BookOpen } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';

interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
}

export function CatalogPage() {
  const { user } = useAuth();
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', isbn: '', category: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const fetchBooks = async () => {
    try {
      const token = await user?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'}/api/catalog/books`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleAddBook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = await user?.getIdToken();
      await fetch(`${import.meta.env.VITE_BACKEND_URL || 'http://localhost:8080'}/api/catalog/books`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newBook)
      });
      setShowAdd(false);
      setNewBook({ title: '', author: '', isbn: '', category: '' });
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">Book Inventory</h1>
          <p className="mt-2 text-slate-400">Manage your library's digital and physical collections</p>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/30 transition-all hover:shadow-cyan-500/50"
        >
          <Plus className="h-5 w-5" />
          Add Book
        </button>
      </div>

      {/* Add Form */}
      {showAdd && (
        <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-blue-500/5 backdrop-blur-xl p-6">
          <form onSubmit={handleAddBook} className="grid gap-4 md:grid-cols-5">
            <input
              placeholder="Title"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              value={newBook.title}
              onChange={e => setNewBook({...newBook, title: e.target.value})}
              required
            />
            <input
              placeholder="Author"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              value={newBook.author}
              onChange={e => setNewBook({...newBook, author: e.target.value})}
            />
            <input
              placeholder="ISBN"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              value={newBook.isbn}
              onChange={e => setNewBook({...newBook, isbn: e.target.value})}
            />
            <input
              placeholder="Category"
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
              value={newBook.category}
              onChange={e => setNewBook({...newBook, category: e.target.value})}
            />
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 font-semibold text-white transition-all hover:shadow-lg hover:shadow-cyan-500/30"
            >
              Create
            </button>
          </form>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
        <input
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-4 py-3 text-white placeholder-slate-500 backdrop-blur-sm focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20"
        />
      </div>

      {/* Books Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {filteredBooks.map(book => (
          <div
            key={book.id}
            className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 via-slate-800/30 to-slate-900/50 backdrop-blur-xl p-6 transition-all hover:border-cyan-400/50 hover:shadow-lg hover:shadow-cyan-500/20 overflow-hidden"
          >
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

            <div className="relative">
              {/* Icon */}
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-500/20 group-hover:from-cyan-500/40 group-hover:to-blue-500/30 transition-all">
                <BookOpen className="h-7 w-7 text-cyan-300" />
              </div>

              {/* Content */}
              <h3 className="line-clamp-2 font-bold text-white mb-2">{book.title}</h3>
              <p className="text-sm text-slate-400 mb-1">{book.author}</p>
              {book.isbn && <p className="text-xs font-mono text-slate-500 mb-4">{book.isbn}</p>}
              {book.category && (
                <span className="inline-block rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-semibold text-cyan-300 border border-cyan-400/30">
                  {book.category}
                </span>
              )}

              {/* Menu */}
              <button className="absolute right-4 top-4 rounded-lg bg-white/10 p-2 opacity-0 group-hover:opacity-100 transition-all hover:bg-white/20">
                <MoreVertical className="h-4 w-4 text-slate-300" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredBooks.length === 0 && !loading && (
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/50 to-slate-800/30 backdrop-blur-xl py-12 text-center">
          <BookOpen className="mx-auto h-12 w-12 text-slate-600 mb-4" />
          <p className="text-slate-400">No books found in catalog</p>
        </div>
      )}
    </div>
  );
}
