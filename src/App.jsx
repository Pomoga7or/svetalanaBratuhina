import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Home } from './pages/Home';
import { WorkDetail } from './pages/WorkDetail';
import { BookDetail } from './pages/BookDetail';
import { About } from './pages/About';
import { Books } from './pages/Books';
import { Contacts } from './pages/Contacts';

const PlaceholderPage = ({ title }) => (
  <div style={{ padding: '60px 40px', textAlign: 'center', color: '#777' }}>
    <h2>{title}</h2>
  </div>
);

export function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/:id" element={<WorkDetail />} />
          <Route path="/book/:id" element={<BookDetail />} />
          <Route path="/books" element={<Books/>} />
          <Route path="/about" element={<About/>} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;