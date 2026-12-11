import { useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import HeadlineCarousel from '../components/HeadlineCarousel';
import NewsCard from '../components/NewsCard';
import PaginationBar from '../components/PaginationBar';
import PopularNewsSection from '../components/PopularNewsSection';
import PortalFilterBar from '../components/PortalFilterBar';
import PromoBanner from '../components/PromoBanner';
import {
  fetchNewsFeed,
  getCategoryLabel,
  PORTALS,
  portalSupportsCategory,
} from '../services/newsApi';
import { CategorySlug, NewsArticle, PortalId } from '../types/news';

interface HomePageProps {
  activeCategory: CategorySlug;
  selectedPortal: PortalId;
  onSelectCategory: (slug: CategorySlug) => void;
  onSelectPortal: (portal: PortalId) => void;
}

const ITEMS_PER_PAGE = 8;

export default function HomePage({
  activeCategory,
  selectedPortal,
  onSelectCategory,
  onSelectPortal,
}: HomePageProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [activePortalsCount, setActivePortalsCount] = useState<number>(5);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [reloadToken, setReloadToken] = useState<number>(0);

  const recommendationRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // If selected portal does not support the active category, switch category to 'terbaru'
    if (!portalSupportsCategory(selectedPortal, activeCategory)) {
      onSelectCategory('terbaru');
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    fetchNewsFeed(selectedPortal, activeCategory)
      .then((res) => {
        if (cancelled) return;
        setArticles(res.articles);
        setActivePortalsCount(res.activePortalsCount);
        setCurrentPage(1);
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setError(
          err instanceof Error
            ? err.message
            : 'Terjadi kesalahan saat mengambil data berita.'
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [activeCategory, selectedPortal, reloadToken, onSelectCategory]);

  const headlineArticles = useMemo(() => articles.slice(0, 5), [articles]);

  const popularArticles = useMemo(() => {
    if (articles.length > 8) return articles.slice(5, 8);
    return articles.slice(0, 3);
  }, [articles]);

  const filteredRecommendations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return articles;
    return articles.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.portalName.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  const paginatedRecommendations = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredRecommendations.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredRecommendations, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    recommendationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectedPortalLabel =
    selectedPortal === 'all'
      ? 'Semua Sumber'
      : PORTALS.find((p) => p.id === selectedPortal)?.name ?? 'Portal';

  return (
    <main className="mx-auto flex w-full max-w-[1440px] flex-col gap-14 lg:gap-[96px] xl:gap-[112px] px-5 py-8 sm:px-10 lg:px-[72px] lg:py-[56px]">
      {/* Multi-Portal Filter Bar + Headline Section */}
      <div className="flex flex-col gap-8 lg:gap-10">
        <PortalFilterBar
          selectedPortal={selectedPortal}
          activeCategory={activeCategory}
          onSelectPortal={onSelectPortal}
          activePortalsCount={activePortalsCount}
        />

        {loading ? (
          <div className="flex w-full animate-pulse flex-col-reverse gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-[80px] xl:gap-[154px]">
            <div className="flex flex-1 flex-col gap-4 pt-2">
              <div className="h-5 w-32 rounded bg-[#f2f2f2]" />
              <div className="h-10 w-full rounded bg-[#f2f2f2]" />
              <div className="h-10 w-4/5 rounded bg-[#f2f2f2]" />
              <div className="mt-2 h-20 w-full rounded bg-[#f2f2f2]" />
              <div className="h-5 w-40 rounded bg-[#f2f2f2]" />
              <div className="h-8 w-44 rounded bg-[#e2f2ff]" />
            </div>
            <div className="h-[260px] sm:h-[360px] lg:h-[417px] w-full lg:w-[540px] xl:w-[637px] shrink-0 rounded-[20px] bg-[#e0e0e0]" />
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center gap-4 rounded-[16px] border border-[#e0e0e0] bg-[#f8fafc] px-6 py-14 text-center">
            <p className="font-nunito text-[20px] font-bold text-[#333333]">
              Gagal Memuat Berita
            </p>
            <p className="max-w-md font-inter text-[15px] text-[#526071]">{error}</p>
            <button
              type="button"
              onClick={() => setReloadToken((n) => n + 1)}
              className="cursor-pointer inline-flex items-center gap-2 rounded-[8px] bg-[#0090ff] px-5 py-2.5 font-inter text-[15px] font-medium text-white hover:bg-[#0077d6]"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Coba Lagi</span>
            </button>
          </div>
        ) : (
          <HeadlineCarousel articles={headlineArticles} />
        )}
      </div>

      {/* Berita Terpopuler Section */}
      {loading ? (
        <div className="flex flex-col gap-[32px]">
          <div className="flex items-center gap-[16px] py-[12px]">
            <div className="h-[34px] w-[4px] rounded-[200px] bg-[#0090ff]" />
            <div className="h-7 w-48 animate-pulse rounded bg-[#f2f2f2]" />
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex animate-pulse gap-4 rounded-[12px] p-4"
              >
                <div className="h-[128px] w-[147px] shrink-0 rounded-[12px] bg-[#e0e0e0]" />
                <div className="flex flex-1 flex-col justify-between py-1">
                  <div className="space-y-2">
                    <div className="h-4 w-full rounded bg-[#f2f2f2]" />
                    <div className="h-4 w-5/6 rounded bg-[#f2f2f2]" />
                    <div className="h-4 w-2/3 rounded bg-[#f2f2f2]" />
                  </div>
                  <div className="h-4 w-32 rounded bg-[#f2f2f2]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        !error && <PopularNewsSection articles={popularArticles} variant="horizontal" />
      )}

      {/* Rekomendasi Untuk Anda Section */}
      <section
        ref={recommendationRef}
        aria-label="Rekomendasi Untuk Anda"
        className="flex w-full flex-col gap-[44px] scroll-mt-[120px]"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-[16px] py-[12px]">
            <div className="h-[34px] w-[4px] shrink-0 rounded-[200px] bg-[#0090ff]" />
            <h2 className="font-nunito text-[24px] font-bold leading-[1.4] text-black">
              Rekomendasi Untuk Anda
            </h2>
            {(activeCategory !== 'beranda' || selectedPortal !== 'all') && (
              <span className="rounded-full bg-[#e2f2ff] px-3 py-1 font-inter text-[13px] font-semibold text-[#0090ff]">
                {getCategoryLabel(activeCategory)} • {selectedPortalLabel}
              </span>
            )}
          </div>

          {/* Search Input matching Figma Input v1 (w-[492px]) */}
          <div className="flex h-[54px] lg:h-[62px] w-full md:w-[380px] lg:w-[492px] items-center gap-[10px] rounded-[8px] border border-[#e0e0e0] bg-white px-[16px] py-[12px] focus-within:border-[#0090ff]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Cari disini..."
              aria-label="Cari berita"
              className="min-w-0 flex-1 bg-transparent font-inter text-[16px] font-normal leading-[26px] text-[#333333] placeholder:text-[#959ea9] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                aria-label="Hapus pencarian"
                className="cursor-pointer text-[#959ea9] hover:text-[#333333]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : (
              <img
                src={FIGMA_ASSETS.iconSearch}
                alt=""
                className="block max-w-none shrink-0"
              />
            )}
          </div>
        </div>

        {/* 4x2 Card Grid matching Figma 276px cards + 64px gap inside 1296px */}
        {loading ? (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:gap-[64px]">
            {Array.from({ length: 8 }, (_, idx) => (
              <div key={idx} className="flex animate-pulse flex-col gap-[16px]">
                <div className="h-[197px] w-full rounded-[12px] bg-[#e0e0e0]" />
                <div className="space-y-2 px-2">
                  <div className="h-5 w-full rounded bg-[#f2f2f2]" />
                  <div className="h-5 w-5/6 rounded bg-[#f2f2f2]" />
                  <div className="h-5 w-2/3 rounded bg-[#f2f2f2]" />
                  <div className="pt-2 h-4 w-36 rounded bg-[#f2f2f2]" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredRecommendations.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-[16px] border border-[#f2f2f2] bg-[#f8fafc] py-16 text-center px-4">
            <p className="font-nunito text-[20px] font-bold text-[#333333]">
              Tidak ada berita yang cocok
            </p>
            <p className="font-inter text-[15px] text-[#526071]">
              {searchQuery
                ? `Tidak ditemukan hasil untuk kata kunci "${searchQuery}".`
                : 'Belum ada berita tersedia untuk kombinasi sumber & kategori ini.'}
            </p>
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="cursor-pointer mt-2 rounded-[8px] bg-[#e2f2ff] border border-[#0090ff] px-4 py-2 font-inter text-[14px] font-medium text-[#0090ff]"
              >
                Reset Pencarian
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-[64px]">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:gap-[64px]">
              {paginatedRecommendations.map((article) => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>

            <PaginationBar
              currentPage={currentPage}
              totalItems={filteredRecommendations.length}
              itemsPerPage={ITEMS_PER_PAGE}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </section>

      {/* Promotional Tour Banner matching Figma S - Ads Banner */}
      <PromoBanner />
    </main>
  );
}
