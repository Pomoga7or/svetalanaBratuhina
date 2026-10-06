import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import book1 from '../assets/books/1.jpg';
import book2 from '../assets/books/2.jpg';
import book3 from '../assets/books/3.jpg';
import book4 from '../assets/books/4.jpg';

export const books = [
  {
    id: '1',
    image: book1,
    title: 'Я В ДОМИКЕ',
    description: '«Я в домике»',
    link: '',
  },
  {
    id: '2',
    image: book2,
    title: 'Зефир и Море',
    description: '«Зефир и Море. История маленькой собачки»',
    link: 'https://artclassica.ru/katalog/knigi_izdatelstva__buksmart_/zefir-i-more.-istoriya-malenkoy-sobachki.html',
  },
  {
    id: '3',
    image: book3,
    title: 'НЕСКУЧНЫЕ ДЕВЧОНКИ ИЗ 4 «А»',
    description: '«Нескучные девчонки из 4 «А»»',
    link: 'https://idmkniga.ru/catalog/product/neskuchnye_devchonki_iz_4_a_aslanova_yu_ledneva_s_/',
  },
  {
    id: '4',
    image: book4,
    title: 'Spread Your Wings',
    description: '«Spread Your Wings»',
    link: 'https://genyagency.com/tproduct/540379322-921175380842-spread-your-wings',
  },
];

export const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = books.findIndex((item) => item.id === id);
  const currentBook = books[currentIndex];

  if (!currentBook) {
    return <div className="detail-container">Книга не найдена</div>;
  }

  const prevBook = books[(currentIndex - 1 + books.length) % books.length];
  const nextBook = books[(currentIndex + 1) % books.length];

  return (
    <div className="detail-container">
      <div className="detail-image-wrapper">
        <img src={currentBook.image} alt={currentBook.title} className="detail-image" />
      </div>
      <div className="detail-info">
        <p className="detail-description">{currentBook.description}</p>
        
        {currentBook.link && (
          <div className="detail-link-wrapper">
            <a
              href={currentBook.link}
              target="_blank"
              rel="noopener noreferrer"
              className="detail-external-link"
            >
              Купить книгу
            </a>
          </div>
        )}

        <div className="detail-navigation">
          <button onClick={() => navigate(`/book/${prevBook.id}`)}>предыдущая</button>
          <span>/</span>
          <button onClick={() => navigate(`/book/${nextBook.id}`)}>следующая</button>
        </div>
      </div>
    </div>
  );
};