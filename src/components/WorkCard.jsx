import React from 'react';
import { useNavigate } from 'react-router-dom';

export const WorkCard = ({ item }) => {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/work/${item.id}`)}>
      <img src={item.image} alt={item.title} className="card-image" />
      <div className="card-overlay">
        <span className="card-title">{item.title}</span>
      </div>
    </div>
  );
};