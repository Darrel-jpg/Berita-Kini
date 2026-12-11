import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import { formatDateShort } from '../services/newsApi';
import { NewsArticle } from '../types/news';

interface PopularNewsSectionProps {
  articles: NewsArticle[];
  variant?: 'horizontal' | 'sidebar';
}

export default function PopularNewsSection({
  articles,
  variant = 'horizontal',
}: PopularNewsSectionProps) {
  const items = articles.slice(0, 3);
  if (items.length === 0) return null;

  const isSidebar = variant === 'sidebar';

  return (
    <section
      aria-label="Berita Terpopuler"
      className={`flex flex-col items-start gap-[32px] ${
        isSidebar ? 'w-full lg:w-[419px] shrink-0' : 'w-full'
      }`}
    >
      {/* Section Header matching Figma */}
      <div className="flex items-center gap-[16px] py-[12px]">
        <div className="h-[34px] w-[4px] shrink-0 rounded-[200px] bg-[#0090ff]" />
        <h2 className="font-nunito text-[24px] font-bold leading-[1.4] text-black whitespace-nowrap">
          Berita Terpopuler
        </h2>
      </div>

      {/* Items List */}
      <div
        className={
          isSidebar
            ? 'flex w-full flex-col items-start justify-center gap-[24px]'
            : 'flex w-full flex-col lg:flex-row lg:items-center gap-6 lg:gap-[24px]'
        }
      >
        {items.map((article, index) => (
          <Fragment key={article.id}>
            <Link
              to={`/berita/${encodeURIComponent(article.id)}`}
              state={{ article }}
              className={`group relative flex items-start gap-[16px] rounded-[12px] p-[16px] transition-colors hover:bg-[#f8fafc] ${
                isSidebar ? 'w-full min-h-[160px]' : 'flex-1 min-w-0 min-h-[160px]'
              }`}
            >
              {/* Number Badge (#1f2b39 pill at top-left overlapping thumbnail) */}
              <div className="absolute left-[5px] top-0 z-10 flex h-[37px] w-[35px] items-center justify-center rounded-[200px] bg-[#1f2b39]">
                <span className="font-nunito text-[18px] font-bold leading-[1.4] text-white">
                  {index + 1}
                </span>
              </div>

              {/* Thumbnail 147x128 */}
              <div className="relative h-[128px] w-[130px] sm:w-[147px] shrink-0 overflow-hidden rounded-[12px] bg-[#e0e0e0]">
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      FIGMA_ASSETS.fallbackHeadline;
                  }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Text Content */}
              <div className="flex min-w-0 flex-1 flex-col items-start justify-between gap-[16px] self-stretch">
                <h3 className="font-nunito text-[16px] font-bold leading-[1.4] text-[#333333] line-clamp-3 min-h-[67px] transition-colors group-hover:text-[#0090ff]">
                  {article.title}
                </h3>

                <div className="flex flex-wrap items-center gap-[10px]">
                  <span className="font-inter text-[14px] font-semibold leading-[24px] text-[#0090ff] whitespace-nowrap">
                    {article.categoryLabel}
                  </span>
                  <img
                    src={FIGMA_ASSETS.dotSeparator}
                    alt=""
                    className="block max-w-none shrink-0"
                  />
                  <time
                    dateTime={article.pubDate}
                    className="font-inter text-[14px] font-medium leading-[24px] text-[#526071] whitespace-nowrap"
                  >
                    {formatDateShort(article.pubDate)}
                  </time>
                </div>
              </div>
            </Link>

            {/* Figma Divider between items */}
            {index < items.length - 1 &&
              (isSidebar ? (
                <div className="w-full overflow-hidden">
                  <img
                    src={FIGMA_ASSETS.lineDividerDetail}
                    alt=""
                    className="block max-w-full"
                  />
                </div>
              ) : (
                <div className="hidden lg:flex h-[100px] w-px shrink-0 items-center justify-center">
                  <div className="rotate-90">
                    <img
                      src={FIGMA_ASSETS.lineDividerHome}
                      alt=""
                      className="block max-w-none"
                    />
                  </div>
                </div>
              ))}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
