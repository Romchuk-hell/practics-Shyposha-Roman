import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Book {
  title: string;
  publisher: string;
  year: number;
  pages: number;
}

const App: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [favorites, setFavorites] = useState<Book[]>([]);

  useEffect(() => {
    axios.get('https://stephen-king-api.onrender.com/api/books')
      .then(response => setBooks(response.data))
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const handleSelect = (book: Book) => {
    setSelectedBook(book);
  };

  const addToFavorites = (book: Book) => {
    if (!favorites.includes(book)) {
      setFavorites([...favorites, book]);
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">📚 Книги Стівена Кінга</h1>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-4 py-2">Назва</th>
            <th className="border px-4 py-2">Видавець</th>
            <th className="border px-4 py-2">Рік</th>
            <th className="border px-4 py-2">Сторінки</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, idx) => (
            <tr key={idx} onClick={() => handleSelect(book)} className="cursor-pointer hover:bg-gray-100">
              <td className="border px-4 py-2">{book.title}</td>
              <td className="border px-4 py-2">{book.publisher}</td>
              <td className="border px-4 py-2">{book.year}</td>
              <td className="border px-4 py-2">{book.pages}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedBook && (
        <div className="mt-4 border p-4 rounded shadow">
          <h2 className="text-xl font-semibold">📖 Деталі книги</h2>
          <p><strong>Назва:</strong> {selectedBook.title}</p>
          <p><strong>Видавець:</strong> {selectedBook.publisher}</p>
          <p><strong>Рік:</strong> {selectedBook.year}</p>
          <p><strong>Сторінок:</strong> {selectedBook.pages}</p>
          <button
            onClick={() => addToFavorites(selectedBook)}
            className="mt-2 bg-blue-500 text-white px-4 py-2 rounded"
          >
            Додати до вибраного
          </button>
        </div>
      )}

      {favorites.length > 0 && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold">⭐ Вибрані книги</h2>
          <ul className="list-disc ml-6">
            {favorites.map((book, idx) => (
              <li key={idx}>{book.title} ({book.year})</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default App;
