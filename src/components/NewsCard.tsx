import { Link } from 'react-router-dom';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import { formatDateShort } from '../services/newsApi';
import { NewsArticle } from '../types/news';

interface NewsCardProps {
  article: NewsArticle;
  compact?: boolean;
}

export default function NewsCard({ article, compact = false }: NewsCardProps) {
  return (
    <Link
      to={`/berita/${encodeURIComponent(article.id)}`}
      state={{ article }}
      className={`group flex flex-col items-start transition-transform duration-200 hover:-translate-y-1 ${
        compact
          ? 'gap-[15.2px] rounded-[11.4px] w-full'
          : 'gap-[16px] rounded-[12px] w-full'
      }`}
    >
      {/* Thumbnail */}
      <div
        className={`relative w-full overflow-hidden bg-[#e0e0e0] ${
          compact ? 'h-[187.15px] rounded-[8px]' : 'h-[197px] rounded-[12px]'
        }`}
      >
        <img
          src={article.thumbnail}
          alt={article.title}
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = FIGMA_ASSETS.fallbackHeadline;
          }}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute right-2.5 top-2.5 rounded-[6px] bg-[#111b26]/75 px-2 py-0.5 font-inter text-[11px] font-medium text-white backdrop-blur-xs">
          {article.portalShortName}
        </span>
      </div>

      {/* Text Content matching Figma Card */}
      <div
        className={`flex w-full flex-col items-start ${
          compact ? 'gap-[11.4px] px-[7.6px]' : 'gap-[12px] px-[8px]'
        }`}
      >
        <h3
          className={`font-inter font-semibold text-[#333333] line-clamp-3 transition-colors group-hover:text-[#0090ff] ${
            compact
              ? 'min-h-[74.1px] text-[16px] leading-[24.7px]'
              : 'min-h-[78px] text-[18px] leading-[26px]'
          }`}
        >
          {article.title}
        </h3>

        <div className="flex items-center gap-[12px]">
          <span
            className={`font-inter font-semibold text-[#0090ff] whitespace-nowrap ${
              compact ? 'text-[13.3px] leading-[24px]' : 'text-[14px] leading-[24px]'
            }`}
          >
            {article.categoryLabel}
          </span>
          <img
            src={compact ? FIGMA_ASSETS.dotRelated : FIGMA_ASSETS.dotSeparator}
            alt=""
            className="block max-w-none shrink-0"
          />
          <time
            dateTime={article.pubDate}
            className={`font-inter font-medium text-[#526071] whitespace-nowrap ${
              compact ? 'text-[13.3px] leading-[24px]' : 'text-[14px] leading-[24px]'
            }`}
          >
            {formatDateShort(article.pubDate)}
          </time>
        </div>
      </div>
    </Link>
  );
}
