import React from 'react';
import { works } from '../data/works';
import { WorkCard } from '../components/WorkCard';

export const Home = () => {
  return (
    <main className="home-container">
      <div className="works-masonry-container">
        {works.map((item) => (
          <WorkCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  );
};