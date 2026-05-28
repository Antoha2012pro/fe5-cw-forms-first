import React, { useState } from 'react';

const BookList = ({books, onDeleteBook, }) => {
    const [selectedGenre, setSelectedGenre] = useState("Всі");

    const genres = ["Фантастика", "Детектив", "Бойовик", "Мелодрама"];

    const filteredBooks = selectedGenre === "Всі" ? books : books.filter(book => book.genre === selectedGenre);
    return (
        <div>
            <h2 className='test-xl font-bold text-gray-800 mb-3'>Список кннг</h2>
            <div className='flex flex-wrap gap-2 mb-6'></div>
        </div>
    );
};

export default BookList;
