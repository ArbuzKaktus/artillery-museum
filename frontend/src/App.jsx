import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import CatalogPage from './pages/CatalogPage';
import ExhibitPage from './pages/ExhibitPage';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/exhibit/:slug" element={<ExhibitPage />} />
          </Routes>
        </main>
        <footer className="py-6 text-center text-xs opacity-40 border-t border-base-300">
          © 2024 Музей артиллерии / Artillery Museum
        </footer>
      </div>
    </BrowserRouter>
  );
}
