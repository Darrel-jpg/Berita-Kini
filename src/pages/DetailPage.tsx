import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import CommentSection from '../components/CommentSection';
import NewsCard from '../components/NewsCard';
import PopularNewsSection from '../components/PopularNewsSection';
import {
  formatDateLong,
  formatDateShort,
  resolveArticleById,
  upgradeImageResolution,
} from '../services/newsApi';
import { CategorySlug, NewsArticle } from '../types/news';

interface DetailPageProps {
  onSelectCategory: (slug: CategorySlug) => void;
}

export default function DetailPage({ onSelectCategory }: DetailPageProps) {
  const { id = '' } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  const passedArticle = (location.state as { article?: NewsArticle } | null)?.article ?? null;

  const [article, setArticle] = useState<NewsArticle | null>(passedArticle);
  const [related, setRelated] = useState<NewsArticle[]>([]);
  const [popular, setPopular] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(!passedArticle);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    if (passedArticle && passedArticle.id === id) {
      setArticle(passedArticle);
      setLoading(false);
    } else {
      setLoading(true);
    }

    resolveArticleById(decodeURIComponent(id))
      .then((res) => {
        if (cancelled) return;
        if (res.article) {
          setArticle(res.article);
        }
        setRelated(res.related);
        setPopular(res.popular);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id, passedArticle]);

  const handleCategoryClick = (slug: CategorySlug) => {
    onSelectCategory(slug);
    navigate('/');
  };

  if (loading && !article) {
    return (
      <main className="mx-auto max-w-[1440px] px-5 py-12 sm:px-10 lg:px-[72px]">
        <div className="animate-pulse space-y-8">
          <div className="h-6 w-64 rounded bg-[#f2f2f2]" />
          <div className="flex flex-col gap-10 lg:flex-row">
            <div className="flex-1 space-y-6">
              <div className="h-12 w-full rounded bg-[#f2f2f2]" />
              <div className="h-12 w-3/4 rounded bg-[#f2f2f2]" />
              <div className="h-6 w-48 rounded bg-[#f2f2f2]" />
              <div className="h-[360px] lg:h-[535px] w-full rounded-[16px] bg-[#e0e0e0]" />
              <div className="space-y-3 pt-4">
                <div className="h-5 w-full rounded bg-[#f2f2f2]" />
                <div className="h-5 w-full rounded bg-[#f2f2f2]" />
                <div className="h-5 w-4/5 rounded bg-[#f2f2f2]" />
              </div>
            </div>
            <div className="w-full lg:w-[419px] space-y-6">
              <div className="h-8 w-52 rounded bg-[#f2f2f2]" />
              <div className="h-36 w-full rounded-[12px] bg-[#f2f2f2]" />
              <div className="h-36 w-full rounded-[12px] bg-[#f2f2f2]" />
              <div className="h-36 w-full rounded-[12px] bg-[#f2f2f2]" />
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-4 px-5 py-24 text-center">
        <h1 className="font-nunito text-[26px] font-bold text-[#333333]">
          Berita Tidak Ditemukan
        </h1>
        <p className="font-inter text-[16px] text-[#526071]">
          Artikel yang Anda cari tidak tersedia atau telah diperbarui oleh portal sumber.
        </p>
        <Link
          to="/"
          onClick={() => onSelectCategory('beranda')}
          className="mt-2 rounded-[8px] bg-[#0090ff] px-5 py-3 font-inter text-[16px] font-medium text-white hover:bg-[#0077d6]"
        >
          Kembali ke Beranda
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-[72px]">
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-[12px] pb-8 pt-8 lg:pb-[64px] lg:pt-[66px]"
      >
        <Link
          to="/"
          onClick={() => onSelectCategory('beranda')}
          className="inline-flex items-center gap-[12px] font-inter text-[16px] sm:text-[18px] font-normal leading-[26px] text-[#333333] transition-colors hover:text-[#0090ff]"
        >
          <img
            src={FIGMA_ASSETS.house}
            alt=""
            className="block max-w-none shrink-0"
          />
          <span>Beranda</span>
        </Link>

        <img
          src={FIGMA_ASSETS.breadcrumbChevron}
          alt=""
          className="block max-w-none shrink-0"
        />

        <button
          type="button"
          onClick={() => handleCategoryClick(article.categorySlug)}
          className="cursor-pointer font-inter text-[16px] sm:text-[18px] font-normal leading-[26px] text-[#333333] transition-colors hover:text-[#0090ff]"
        >
          {article.categoryLabel}
        </button>

        <img
          src={FIGMA_ASSETS.breadcrumbChevron}
          alt=""
          className="block max-w-none shrink-0"
        />

        <span className="font-inter text-[16px] sm:text-[18px] font-normal leading-[26px] text-[#333333]">
          Detail
        </span>
      </nav>

      <div className="flex w-full flex-col items-stretch gap-14 pb-16 lg:flex-row lg:items-start lg:justify-between lg:gap-[22px] lg:pb-[96px]">
        <div className="flex w-full min-w-0 flex-1 flex-col gap-16 lg:gap-[120px] xl:gap-[140px]">
          <article className="flex w-full flex-col gap-8 lg:gap-[56px]">
            <div className="flex w-full flex-col gap-[36px]">
              <div className="flex w-full flex-col items-start gap-[24px]">
                <h1 className="font-sora text-[26px] sm:text-[32px] lg:text-[36px] font-semibold leading-[1.35] text-[#333333]">
                  {article.title}
                </h1>

                <div className="flex flex-wrap items-center gap-[12px]">
                  <span className="font-inter text-[16px] font-semibold leading-[24px] text-[#0090ff]">
                    {article.categoryLabel}
                  </span>
                  <img
                    src={FIGMA_ASSETS.dotSeparator}
                    alt=""
                    className="block max-w-none shrink-0"
                  />
                  <time
                    dateTime={article.pubDate}
                    className="font-inter text-[16px] font-medium leading-[24px] text-[#526071]"
                  >
                    {formatDateShort(article.pubDate)}
                  </time>
                  <img
                    src={FIGMA_ASSETS.dotSeparator}
                    alt=""
                    className="block max-w-none shrink-0"
                  />
                  <span className="rounded-[6px] bg-[#e2f2ff] px-2.5 py-0.5 font-inter text-[13px] font-semibold text-[#0090ff]">
                    {article.portalName}
                  </span>
                </div>
              </div>

              {/* Foto unggulan + Caption */}
              <figure className="flex w-full flex-col gap-[12px]">
                <div className="h-[240px] sm:h-[400px] lg:h-[535px] w-full overflow-hidden rounded-[16px] bg-[#e0e0e0]">
                  <img
                    src={upgradeImageResolution(article.thumbnail, true)}
                    alt={article.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        FIGMA_ASSETS.fallbackHeadline;
                    }}
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="font-inter text-[14px] sm:text-[16px] font-medium leading-[24px] text-[#959ea9]">
                  {article.title}. ({article.portalName})
                </figcaption>
              </figure>
            </div>

            {/* Paragraf artikel + original portal link */}
            <div className="flex flex-col gap-6 font-inter text-[16px] font-medium leading-[26px] text-[#526071]">
              <p>
                Jakarta, {article.portalName} -- {article.description}
              </p>
              <p>
                Laporan dalam kanal {article.categoryLabel} ini dihimpun langsung dari
                umpan berita resmi {article.portalName} yang diterbitkan pada{' '}
                {formatDateLong(article.pubDate)}. Perkembangan informasi terkait topik
                ini terus diperbarui secara berkala seiring keterangan resmi dari
                pihak-pihak terkait.
              </p>
              <p>
                Pembaca Berita Kini dapat menyimak artikel selengkapnya beserta kutipan
                wawancara dan liputan mendalam langsung melalui laman resmi{' '}
                {article.portalName} lewat tautan sumber di bawah ini.
              </p>

              {article.link && (
                <div className="mt-2 flex w-full flex-col gap-3 rounded-[12px] border border-[#e0e0e0] bg-[#f8fafc] p-4 sm:p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-inter text-[14px] font-semibold text-[#333333]">
                      Sumber Resmi: {article.portalName}
                    </span>
                    <span className="font-inter text-[13px] font-normal text-[#526071] break-all line-clamp-1">
                      {article.link}
                    </span>
                  </div>
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[8px] border border-[#0090ff] bg-[#e2f2ff] px-[20px] py-[12px] font-inter text-[15px] font-medium text-[#0090ff] transition-colors hover:bg-[#0090ff] hover:text-white"
                  >
                    <span>Baca Artikel Asli</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </article>

          <CommentSection
            articleId={article.id}
            categorySlug={article.categorySlug}
          />

          {/* Berita terkait section */}
          <section aria-label="Berita Terkait" className="flex w-full flex-col gap-[24px]">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-[16px] py-[12px]">
                <div className="h-[34px] w-[4px] shrink-0 rounded-[200px] bg-[#0090ff]" />
                <h2 className="font-nunito text-[24px] font-bold leading-[1.4] text-black">
                  Berita Terkait
                </h2>
              </div>

              <button
                type="button"
                onClick={() => handleCategoryClick(article.categorySlug)}
                className="cursor-pointer rounded-[8px] border border-[#0090ff] bg-[#e2f2ff] px-[20px] py-[14px] font-inter text-[16px] font-medium leading-[24px] text-[#0090ff] transition-colors hover:bg-[#0090ff] hover:text-white whitespace-nowrap"
              >
                Lihat Semua
              </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:gap-[36px]">
              {related.slice(0, 3).map((item) => (
                <NewsCard key={item.id} article={item} compact />
              ))}
            </div>
          </section>
        </div>

        {/* Right sidebar: Berita Terpopuler */}
        <PopularNewsSection articles={popular} variant="sidebar" />
      </div>
    </main>
  );
}