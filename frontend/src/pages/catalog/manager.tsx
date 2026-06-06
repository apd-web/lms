import { useState, useEffect } from 'react';
import { Book, Plus, Search as SearchIcon } from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';

interface BookRecord {
  id: string;
  title: string;
  author: string;
  isbn: string;
  category: string;
}

export function CatalogManager() {
  const { user } = useAuth();
  const [books, setBooks] = useState<BookRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', isbn: '', category: '' });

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-3xl font-extrabold text-slate-950 dark:text-white">Catalog Intelligence</h2>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950"
        >
          <Plus className="h-4 w-4" />
          Add Asset
        </button>
      </div>

      {showAdd && (
        <form onSubmit={handleAddBook} className="grid gap-4 rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-950 md:grid-cols-4">
          <input
            placeholder="Title"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-900"
            value={newBook.title}
            onChange={e => setNewBook({...newBook, title: e.target.value})}
            required
          />
          <input
            placeholder="Author"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-900"
            value={newBook.author}
            onChange={e => setNewBook({...newBook, author: e.target.value})}
          />
          <input
            placeholder="ISBN"
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 dark:border-slate-800 dark:bg-slate-900"
            value={newBook.isbn}
            onChange={e => setNewBook({...newBook, isbn: e.target.value})}
          />
          <button type="submit" className="rounded-xl bg-sky-500 font-bold text-white">Save Record</button>
        </form>
      )}

      <div className="rounded-[2rem] border border-slate-200/70 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950/80">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <th className="px-6 py-4 font-semibold text-slate-500">Asset</th>
                <th className="px-6 py-4 font-semibold text-slate-500">Author</th>
                <th className="px-6 py-4 font-semibold text-slate-500">ISBN</th>
                <th className="px-6 py-4 font-semibold text-slate-500 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {books.map(book => (
                <tr key={book.id} className="border-b border-slate-50 dark:border-slate-900/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800">
                        <Book className="h-5 w-5 text-slate-500" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">{book.title}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{book.author}</td>
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">{book.isbn}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-sky-500 font-medium">Manage</button>
                  </td>
                </tr>
              ))}
              {books.length === 0 && !loading && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400">No assets found in catalog</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
