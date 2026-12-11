import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import { formatDateLong, upgradeImageResolution } from '../services/newsApi';
import { NewsArticle } from '../types/news';

interface HeadlineCarouselProps {
  articles: NewsArticle[];
}

export default function HeadlineCarousel({ articles }: HeadlineCarouselProps) {
  const slides = articles.slice(0, 5);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setCurrentIndex(0);
  }, [articles]);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  if (slides.length === 0) return null;

  const activeArticle = slides[currentIndex] ?? slides[0];
  const totalSlides = slides.length;

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      aria-label="Headline Berita"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="flex w-full flex-col items-center justify-center gap-[36px] lg:gap-[44px] rounded-[12px] bg-white"
    >
      <div className="flex w-full flex-col-reverse gap-8 lg:flex-row lg:items-start lg:justify-between lg:gap-[80px] xl:gap-[154px]">
        {/* Left Text Column */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-[16px]">
          <div className="flex items-center gap-2.5">
            <span className="font-inter text-[16px] font-semibold leading-[26px] text-[#526071]">
              Headline
            </span>
            <span className="rounded-[6px] bg-[#e2f2ff] px-2.5 py-0.5 font-inter text-[12px] font-semibold text-[#0090ff]">
              {activeArticle.portalName}
            </span>
          </div>

          <Link
            to={`/berita/${encodeURIComponent(activeArticle.id)}`}
            state={{ article: activeArticle }}
            className="group"
          >
            <h1 className="font-nunito text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-[1.3] text-[#333333] transition-colors group-hover:text-[#0090ff] line-clamp-3">
              {activeArticle.title}
            </h1>
          </Link>

          <p className="font-inter text-[16px] font-normal leading-[26px] text-[#4f4f4f] line-clamp-4 min-h-[78px] lg:min-h-[99px]">
            {activeArticle.description}
          </p>

          <div className="flex items-center gap-[8px]">
            <img
              src={FIGMA_ASSETS.calendarEvent}
              alt=""
              className="block max-w-none shrink-0"
            />
            <time
              dateTime={activeArticle.pubDate}
              className="font-inter text-[14px] font-medium leading-[24px] text-[#526071]"
            >
              {formatDateLong(activeArticle.pubDate)}
            </time>
          </div>

          <Link
            to={`/berita/${encodeURIComponent(activeArticle.id)}`}
            state={{ article: activeArticle }}
            className="inline-flex h-[48px] items-center gap-[8px] rounded-[8px] py-[4px] font-inter text-[16px] font-medium leading-[24px] text-[#0090ff] transition-opacity hover:opacity-80"
          >
            <span>Baca Selengkapnya</span>
            <img
              src={FIGMA_ASSETS.arrowUpRight}
              alt=""
              className="block max-w-none shrink-0"
            />
          </Link>
        </div>

        {/* Right Image Column matching Figma 637x417 rounded-[20px] */}
        <Link
          to={`/berita/${encodeURIComponent(activeArticle.id)}`}
          state={{ article: activeArticle }}
          className="group relative h-[260px] sm:h-[360px] lg:h-[417px] w-full lg:w-[540px] xl:w-[637px] shrink-0 overflow-hidden rounded-[20px] bg-[#e0e0e0]"
        >
          <img
            src={upgradeImageResolution(activeArticle.thumbnail, true)}
            alt={activeArticle.title}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = FIGMA_ASSETS.fallbackHeadline;
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
      </div>

      {/* Carousel Pagination (< 1 dari 5 >) */}
      <div className="flex items-center justify-center gap-[16px]">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Headline sebelumnya"
          className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[#f2f2f2]"
        >
          <img
            src={FIGMA_ASSETS.chevronLeft}
            alt=""
            className="block max-w-none shrink-0"
          />
        </button>

        <span className="flex h-[31.43px] w-[31.43px] items-center justify-center font-inter text-[14px] font-medium leading-[24px] text-[#526071]">
          {currentIndex + 1}
        </span>
        <span className="flex h-[31.43px] w-[31.43px] items-center justify-center font-inter text-[14px] font-medium leading-[24px] text-[#526071]">
          dari
        </span>
        <span className="flex h-[31.43px] w-[31.43px] items-center justify-center font-inter text-[14px] font-medium leading-[24px] text-[#526071]">
          {totalSlides}
        </span>

        <button
          type="button"
          onClick={goNext}
          aria-label="Headline berikutnya"
          className="cursor-pointer flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[#f2f2f2]"
        >
          <img
            src={FIGMA_ASSETS.chevronRight}
            alt=""
            className="block max-w-none shrink-0"
          />
        </button>
      </div>
    </section>
  );
}
