import { useCallback, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import DetailPage from './pages/DetailPage';
import HomePage from './pages/HomePage';
import { CategorySlug, PortalId } from './types/news';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('beranda');
  const [selectedPortal, setSelectedPortal] = useState<PortalId>('all');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSelectCategory = useCallback(
    (slug: CategorySlug) => {
      setActiveCategory(slug);
      if (location.pathname !== '/') {
        navigate('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [location.pathname, navigate]
  );

  const isDetailRoute = location.pathname.startsWith('/berita/');

  return (
    <div className="flex min-h-screen w-full flex-col overflow-x-clip bg-white text-[#333333]">
      <Navbar
        activeCategory={isDetailRoute ? null : activeCategory}
        onSelectCategory={handleSelectCategory}
      />

      <div className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                activeCategory={activeCategory}
                selectedPortal={selectedPortal}
                onSelectCategory={setActiveCategory}
                onSelectPortal={setSelectedPortal}
              />
            }
          />
          <Route
            path="/berita/:id"
            element={<DetailPage onSelectCategory={setActiveCategory} />}
          />
        </Routes>
      </div>

      <Footer onSelectCategory={handleSelectCategory} />
    </div>
  );
}