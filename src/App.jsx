import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { Home } from './pages/Home';
import { WorkDetail } from './pages/WorkDetail';
import { BookDetail } from './pages/BookDetail';
import { About } from './pages/About';
import { Books } from './pages/Books';
import { Contacts } from './pages/Contacts';
import { works } from './data/works';

const preloadImage = (src) =>
  new Promise((resolve) => {
    if (!src) {
      resolve();
      return;
    }

    const img = new Image();
    const finish = () => resolve();

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;
  });

export function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const urls = Array.from(
      new Set(
        works
          .flatMap((item) => [
            item.image,
            ...(Array.isArray(item.images) ? item.images : []),
          ])
          .filter(Boolean)
      )
    );

    if (urls.length === 0) {
      setIsLoading(false);
      return;
    }

    const timeoutId = setTimeout(() => {
      if (!cancelled) setIsLoading(false);
    }, 15000);

    Promise.all(urls.map(preloadImage)).then(() => {
      clearTimeout(timeoutId);
      if (!cancelled) setIsLoading(false);
    });

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
    };
  }, []);

  if (isLoading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:id" element={<WorkDetail />} />
          <Route path="/book/:id" element={<BookDetail />} />
          <Route path="/books" element={<Books />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;