import React, { useState } from 'react';

const App = () => {
  const [books, setBooks] = useState([
    { title: 'Дюна', author: 'Френк Герберт', genre: 'Фантастика', rating: 5, review: 'Шедевр наукової фантастики! Обов’язково до прочитання.' },
    { title: 'Шерлок Холмс', author: 'Артур Конан Дойл', genre: 'Детектив', rating: 4, review: 'Класика детективного жанру, приємно перечитати.' }
  ]);

  const addBook = (newBook) => {
    setBooks(prevValue => [...prevValue, newBook ]);
  };

  const deleteBook = (indexToRemove) => {
    setBooks(prevValue => prevValue.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div>App</div>
  );
};

export default App;