import React from 'react';
import { useNavigate } from 'react-router-dom';

import book1 from '../assets/books/1.jpg';
import book2 from '../assets/books/2.jpg';
import book3 from '../assets/books/3.jpg';
import book4 from '../assets/books/4.jpg';

const booksData = [
  { id: 1, image: book1, title: 'Я В ДОМИКЕ' },
  { id: 2, image: book2, title: 'Зефир и Море' },
  { id: 3, image: book3, title: 'НЕСКУЧНЫЕ ДЕВЧОНКИ ИЗ 4 «А»' },
  { id: 4, image: book4, title: 'Spread Your Wings' },
];

export const Books = () => {
  const navigate = useNavigate();

  return (
    <div className="books-container">
      <div className="books-grid">
        {booksData.map((book) => (
          <div
            key={book.id}
            className="book-card"
            onClick={() => navigate(`/book/${book.id}`)}
          >
            <img src={book.image} alt={book.title} className="book-image" />
            <div className="book-overlay">
              <span className="book-title">{book.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};