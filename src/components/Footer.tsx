import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { FIGMA_ASSETS } from '../assets/figmaAssets';
import { CategorySlug } from '../types/news';

interface FooterProps {
  onSelectCategory: (slug: CategorySlug) => void;
}

const FOOTER_CATEGORIES: { label: string; slug: CategorySlug }[] = [
  { label: 'Beranda', slug: 'beranda' },
  { label: 'Terbaru', slug: 'terbaru' },
  { label: 'Nasional', slug: 'nasional' },
  { label: 'Internasional', slug: 'internasional' },
  { label: 'Ekonomi', slug: 'ekonomi' },
  { label: 'Olahraga', slug: 'olahraga' },
  { label: 'Teknologi', slug: 'teknologi' },
  { label: 'Hiburan', slug: 'hiburan' },
  { label: 'Gaya Hidup', slug: 'gaya-hidup' },
];

export default function Footer({ onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribedMsg, setSubscribedMsg] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setSubscribedMsg('Masukkan alamat email yang valid.');
      return;
    }
    setSubscribedMsg('Terima kasih! Anda berhasil berlangganan berita terbaru.');
    setEmail('');
    window.setTimeout(() => setSubscribedMsg(''), 4000);
  };

  return (
    <footer className="w-full bg-[#2c3c4d] text-white">
      <div className="mx-auto max-w-[1440px] px-5 py-[56px] sm:px-10 lg:px-[72px] lg:py-[64px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-[72px]">
          {/* Brand & Social Column */}
          <div className="flex flex-1 flex-col gap-[44px] min-w-0">
            <div className="flex flex-col gap-[22px]">
              <Link
                to="/"
                onClick={() => onSelectCategory('beranda')}
                className="flex items-center gap-[18.59px] w-fit"
              >
                <div
                  className="relative h-[68.171px] w-[67.141px] shrink-0"
                  style={{
                    WebkitMaskImage: `url("${FIGMA_ASSETS.logoMaskFooter}")`,
                    maskImage: `url("${FIGMA_ASSETS.logoMaskFooter}")`,
                    WebkitMaskRepeat: 'no-repeat',
                    maskRepeat: 'no-repeat',
                    WebkitMaskSize: '67.141px 68.171px',
                    maskSize: '67.141px 68.171px',
                  }}
                >
                  <img
                    src={FIGMA_ASSETS.logoMarkFooter}
                    alt="Berita Kini"
                    className="block max-w-none"
                  />
                </div>
                <span className="font-poppins text-[28px] sm:text-[30.99px] font-semibold leading-normal text-white whitespace-nowrap">
                  Berita Kini
                </span>
              </Link>
              <p className="font-nunito text-[18px] font-normal leading-[1.6] text-[#f2f2f2]">
                © 2023 Berita Kini. All Rights Reserved.
              </p>
            </div>

            <div className="flex flex-col gap-[22px]">
              <p className="font-nunito text-[22px] font-semibold leading-[1.6] text-white">
                Ikuti Kami
              </p>
              <div className="flex items-center gap-[24px]">
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex items-center justify-center rounded-[12px] bg-[#e0e0e0] p-[8px] transition-transform hover:scale-105 hover:bg-white"
                >
                  <img
                    src={FIGMA_ASSETS.youtube}
                    alt="YouTube"
                    className="block max-w-none shrink-0"
                  />
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex items-center justify-center rounded-[12px] bg-[#e0e0e0] p-[8px] transition-transform hover:scale-105 hover:bg-white"
                >
                  <img
                    src={FIGMA_ASSETS.instagram}
                    alt="Instagram"
                    className="block max-w-none shrink-0"
                  />
                </a>
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex items-center justify-center rounded-[12px] bg-[#e0e0e0] p-[8px] transition-transform hover:scale-105 hover:bg-white"
                >
                  <img
                    src={FIGMA_ASSETS.facebook}
                    alt="Facebook"
                    className="block max-w-none shrink-0"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Telusuri Column */}
          <div className="flex flex-col gap-[22px] shrink-0">
            <p className="font-nunito text-[22px] font-semibold leading-[1.6] text-white">
              Telusuri
            </p>
            <ul className="grid grid-cols-2 sm:flex sm:flex-col gap-x-8 gap-y-[16px] pr-[28px]">
              {FOOTER_CATEGORIES.map((item) => (
                <li key={item.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(item.slug)}
                    className="cursor-pointer font-inter text-[16px] font-medium leading-[24px] text-[#f2f2f2] transition-colors hover:text-[#0090ff] whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Bantuan Column */}
          <div className="flex flex-col gap-[22px] shrink-0">
            <p className="font-nunito text-[22px] font-semibold leading-[1.6] text-white">
              Bantuan
            </p>
            <ul className="flex flex-col gap-[16px] pr-[28px]">
              <li>
                <a
                  href="#kontak"
                  onClick={(e) => e.preventDefault()}
                  className="font-inter text-[16px] font-medium leading-[24px] text-[#f2f2f2] transition-colors hover:text-[#0090ff] whitespace-nowrap"
                >
                  Kontak Kami
                </a>
              </li>
              <li>
                <a
                  href="#laporan"
                  onClick={(e) => e.preventDefault()}
                  className="font-inter text-[16px] font-medium leading-[24px] text-[#f2f2f2] transition-colors hover:text-[#0090ff] whitespace-nowrap"
                >
                  Laporan Pembajakan
                </a>
              </li>
              <li>
                <a
                  href="#kebijakan"
                  onClick={(e) => e.preventDefault()}
                  className="font-inter text-[16px] font-medium leading-[24px] text-[#f2f2f2] transition-colors hover:text-[#0090ff] whitespace-nowrap"
                >
                  Kebijakan
                </a>
              </li>
            </ul>
          </div>

          {/* Subscribe Column */}
          <div className="flex flex-col gap-[22px] w-full sm:w-[339px] shrink-0">
            <p className="font-nunito text-[22px] font-semibold leading-[1.6] text-white">
              Berlangganan Berita Terbaru
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2 w-full">
              <div className="flex items-center gap-[10px] rounded-[8px] border border-[#e0e0e0] bg-white p-[8px]">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukan email"
                  aria-label="Masukan email"
                  className="min-w-0 flex-1 bg-transparent px-2 font-inter text-[16px] font-normal leading-[26px] text-[#333333] placeholder:text-[#bdbdbd] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Berlangganan"
                  className="cursor-pointer flex shrink-0 items-center justify-center rounded-[6px] bg-[#0090ff] p-[12px] transition-colors hover:bg-[#0077d6]"
                >
                  <img
                    src={FIGMA_ASSETS.sendFill}
                    alt=""
                    className="block max-w-none shrink-0"
                  />
                </button>
              </div>
              {subscribedMsg && (
                <p className="font-inter text-[13px] text-[#e2f2ff]">
                  {subscribedMsg}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
}
