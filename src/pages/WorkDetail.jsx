import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { works } from '../data/works';

export const WorkDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const currentIndex = works.findIndex((item) => item.id === id);
  const currentWork = works[currentIndex];

  if (!currentWork) {
    return <div className="detail-container">Работа не найдена</div>;
  }

  const prevWork = works[(currentIndex - 1 + works.length) % works.length];
  const nextWork = works[(currentIndex + 1) % works.length];

  return (
    <div className="detail-container">
      <div className="detail-image-wrapper">
        <img src={currentWork.image} alt={currentWork.title} className="detail-image" />
      </div>
      <div className="detail-info">
        <p className="detail-description">{currentWork.description}</p>
        <div className="detail-navigation">
          <button onClick={() => navigate(`/work/${prevWork.id}`)}>предыдущая</button>
          <span>/</span>
          <button onClick={() => navigate(`/work/${nextWork.id}`)}>следующая</button>
        </div>
      </div>
    </div>
  );
};