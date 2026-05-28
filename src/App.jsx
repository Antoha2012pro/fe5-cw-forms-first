import React, { useState } from 'react';
import "./App.css";
import BookForm from './components/BookForm';
import BookList from './components/BookList';

const App = () => {
  const [books, setBooks] = useState([
    { title: 'Дюна', author: 'Френк Герберт', genre: 'Фантастика', rating: 5, review: 'Шедевр наукової фантастики! Обов’язково до прочитання.' },
    { title: 'Шерлок Холмс', author: 'Артур Конан Дойл', genre: 'Детектив', rating: 4, review: 'Класика детективного жанру, приємно перечитати.' }
  ]);

  console.log(books);
  

  const addBook = (newBook) => {
    setBooks(prevValue => [...prevValue, newBook]);
  };

  const deleteBook = (indexToRemove) => {
    setBooks(prevValue => prevValue.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className='min-h-screen bg-gray-50 py-10 px-4 antialiased'>
      <div className='max-w-xl mx-auto'>
        <header className='text-center mb-8'>
          <h1 className='text-3xl font-extrabold text-gray-900 tracking-tight'>Бібліотека</h1>
        </header>
        <main>
          <BookForm onAddBook={addBook} />
          <BookList books={books} onDeleteBook={deleteBook} />
        </main>
      </div>
    </div>
  );
};

export default App;