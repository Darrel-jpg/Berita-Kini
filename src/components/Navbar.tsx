import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import { CATEGORIES } from '../services/newsApi';
import { CategorySlug } from '../types/news';

interface NavbarProps {
  activeCategory: CategorySlug | null;
  onSelectCategory: (slug: CategorySlug) => void;
}

export default function Navbar({ activeCategory, onSelectCategory }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (slug: CategorySlug) => {
    setMobileMenuOpen(false);
    onSelectCategory(slug);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#0090ff] shadow-md'
          : 'bg-white border-b border-[#f2f2f2]'
      }`}
    >
      <div className="mx-auto flex h-[84px] lg:h-[106px] max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-[72px]">
        {/* Logo matching Figma Home & Home - Scroll */}
        <Link
          to="/"
          onClick={() => handleNavClick('beranda')}
          className="flex shrink-0 items-center gap-[12px]"
        >
          <div
            className="relative h-[44px] w-[43.335px] shrink-0"
            style={{
              WebkitMaskImage: `url("${FIGMA_ASSETS.logoMaskNav}")`,
              maskImage: `url("${FIGMA_ASSETS.logoMaskNav}")`,
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              WebkitMaskSize: '43.335px 44px',
              maskSize: '43.335px 44px',
            }}
          >
            <img
              src={isScrolled ? FIGMA_ASSETS.logoMarkWhiteNav : FIGMA_ASSETS.logoMarkBlue}
              alt="Berita Kini Logo"
              className="block max-w-none"
            />
          </div>
          <span
            className={`font-poppins text-[20px] font-semibold leading-normal whitespace-nowrap transition-colors ${
              isScrolled ? 'text-white' : 'text-[#111b26]'
            }`}
          >
            Berita Kini
          </span>
        </Link>

        {/* Desktop Navigation Menu */}
        <nav
          aria-label="Kategori Berita"
          className="hidden xl:flex flex-1 items-center justify-end gap-[26px] pr-[12px]"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.slug;
            let textStyle = '';
            if (isScrolled) {
              textStyle = isActive
                ? 'font-semibold text-white underline decoration-2 underline-offset-8'
                : 'font-medium text-[#f2f2f2] hover:text-white';
            } else {
              textStyle = isActive
                ? 'font-semibold text-[#0090ff]'
                : 'font-medium text-[#828282] hover:text-[#0090ff]';
            }

            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleNavClick(cat.slug)}
                className={`cursor-pointer py-[8px] font-inter text-[16px] leading-[24px] whitespace-nowrap transition-colors ${textStyle}`}
              >
                {cat.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile / Tablet Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className={`xl:hidden inline-flex items-center justify-center rounded-[8px] p-2.5 transition-colors ${
            isScrolled
              ? 'text-white hover:bg-white/15'
              : 'text-[#111b26] hover:bg-[#f2f2f2]'
          }`}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown Navigation */}
      {mobileMenuOpen && (
        <div
          className={`xl:hidden border-t px-5 py-4 sm:px-10 ${
            isScrolled
              ? 'border-white/20 bg-[#0090ff]'
              : 'border-[#f2f2f2] bg-white shadow-lg'
          }`}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleNavClick(cat.slug)}
                  className={`rounded-[8px] px-3.5 py-2.5 text-left font-inter text-[15px] leading-[22px] transition-colors ${
                    isScrolled
                      ? isActive
                        ? 'bg-white font-semibold text-[#0090ff]'
                        : 'font-medium text-[#f2f2f2] hover:bg-white/10'
                      : isActive
                      ? 'bg-[#e2f2ff] font-semibold text-[#0090ff]'
                      : 'font-medium text-[#526071] hover:bg-[#f8fafc]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
