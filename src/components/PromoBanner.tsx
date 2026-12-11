import { PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { FIGMA_ASSETS } from '../assets/figmaAssets';

interface PromoSlide {
  id: number;
  bgColor: string;
  title: string;
  subtitle: string;
  cardLeft: { image: string; label: string };
  cardCenter: { image: string; label: string };
  cardRight: { image: string; label: string };
}

const PROMO_SLIDES: PromoSlide[] = [
  {
    id: 0,
    bgColor: '#00caa3',
    title: 'Petualangan Edukatif bersama Malang Mbois City Tour!',
    subtitle: 'Petualangan Edukatif bersama Malang Mbois City Tour!',
    cardLeft: {
      image: FIGMA_ASSETS.adMuseumBrawijaya,
      label: 'Musium Brawijaya',
    },
    cardCenter: {
      image: FIGMA_ASSETS.adKayoetangan,
      label: 'Kayoetangan',
    },
    cardRight: {
      image: FIGMA_ASSETS.adKebunBinatang,
      label: 'Kebun Binatang',
    },
  },
  {
    id: 1,
    bgColor: '#0090ff',
    title: 'Jelajahi Pesona Klasik di Kawasan Heritage Kayoetangan!',
    subtitle: 'Nikmati suasana kota tua Malang bersama tur edukatif pilihan.',
    cardLeft: {
      image: FIGMA_ASSETS.adKebunBinatang,
      label: 'Kebun Binatang',
    },
    cardCenter: {
      image: FIGMA_ASSETS.adMuseumBrawijaya,
      label: 'Musium Brawijaya',
    },
    cardRight: {
      image: FIGMA_ASSETS.adKayoetangan,
      label: 'Kayoetangan',
    },
  },
  {
    id: 2,
    bgColor: '#0d9488',
    title: 'Wisata Sejarah & Edukasi Keluarga di Musium Brawijaya!',
    subtitle: 'Kenali jejak sejarah perjuangan bangsa lewat koleksi bersejarah.',
    cardLeft: {
      image: FIGMA_ASSETS.adKayoetangan,
      label: 'Kayoetangan',
    },
    cardCenter: {
      image: FIGMA_ASSETS.adKebunBinatang,
      label: 'Kebun Binatang',
    },
    cardRight: {
      image: FIGMA_ASSETS.adMuseumBrawijaya,
      label: 'Musium Brawijaya',
    },
  },
];

// Clone last slide at index 0 and first slide at end for seamless infinite swipe in both directions
const EXTENDED_SLIDES: PromoSlide[] = [
  PROMO_SLIDES[PROMO_SLIDES.length - 1],
  ...PROMO_SLIDES,
  PROMO_SLIDES[0],
];

export default function PromoBanner() {
  // trackIndex 1..PROMO_SLIDES.length corresponds to real slides 0..PROMO_SLIDES.length-1
  const [trackIndex, setTrackIndex] = useState<number>(1);
  const [enableTransition, setEnableTransition] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [dragOffset, setDragOffset] = useState<number>(0);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number>(0);
  const dragStartTimeRef = useRef<number>(0);
  const activePointerIdRef = useRef<number | null>(null);

  const realActiveIndex =
    ((trackIndex - 1) % PROMO_SLIDES.length + PROMO_SLIDES.length) %
    PROMO_SLIDES.length;

  const normalizeCloneIndex = useCallback((idx: number) => {
    if (idx === 0) return PROMO_SLIDES.length;
    if (idx === EXTENDED_SLIDES.length - 1) return 1;
    return idx;
  }, []);

  // Auto-advance every 4.5s when not hovered or dragged
  useEffect(() => {
    if (isPaused || isDragging) return;
    const interval = window.setInterval(() => {
      setEnableTransition(true);
      setTrackIndex((prev) => {
        if (prev >= EXTENDED_SLIDES.length - 1) return 1;
        return prev + 1;
      });
    }, 4500);
    return () => window.clearInterval(interval);
  }, [isPaused, isDragging]);

  const handleTransitionEnd = () => {
    if (trackIndex === 0) {
      setEnableTransition(false);
      setTrackIndex(PROMO_SLIDES.length);
    } else if (trackIndex === EXTENDED_SLIDES.length - 1) {
      setEnableTransition(false);
      setTrackIndex(1);
    }
  };

  // Re-enable smooth transition on next animation frame after silent snap
  useEffect(() => {
    if (!enableTransition) {
      const raf1 = window.requestAnimationFrame(() => {
        const raf2 = window.requestAnimationFrame(() => {
          setEnableTransition(true);
        });
        return () => window.cancelAnimationFrame(raf2);
      });
      return () => window.cancelAnimationFrame(raf1);
    }
  }, [enableTransition]);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    // If user grabs during an edge clone transition, snap immediately first
    const normalized = normalizeCloneIndex(trackIndex);
    if (normalized !== trackIndex) {
      setEnableTransition(false);
      setTrackIndex(normalized);
    }

    activePointerIdRef.current = e.pointerId;
    dragStartXRef.current = e.clientX;
    dragStartTimeRef.current = Date.now();
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return;
    const deltaX = e.clientX - dragStartXRef.current;
    setDragOffset(deltaX);
  };

  const finishDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging || activePointerIdRef.current !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const deltaX = e.clientX - dragStartXRef.current;
    const elapsed = Math.max(1, Date.now() - dragStartTimeRef.current);
    const velocity = Math.abs(deltaX) / elapsed;
    const containerWidth = viewportRef.current?.offsetWidth ?? 600;
    const threshold = Math.min(70, containerWidth * 0.14);

    setIsDragging(false);
    setDragOffset(0);
    activePointerIdRef.current = null;
    setEnableTransition(true);

    if (deltaX < -threshold || (deltaX < -20 && velocity > 0.4)) {
      setTrackIndex((prev) => Math.min(EXTENDED_SLIDES.length - 1, prev + 1));
    } else if (deltaX > threshold || (deltaX > 20 && velocity > 0.4)) {
      setTrackIndex((prev) => Math.max(0, prev - 1));
    }
  };

  return (
    <section
      aria-label="Banner Promosi Wisata"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="flex w-full flex-col items-center gap-[24px] py-[24px] lg:py-[44px]"
    >
      {/* Swipeable / Draggable Carousel Viewport */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className="w-full overflow-hidden rounded-[24px] select-none touch-pan-y cursor-grab active:cursor-grabbing"
      >
        <div
          onTransitionEnd={handleTransitionEnd}
          className={`flex w-full ${
            enableTransition && !isDragging
              ? 'transition-transform duration-500 ease-out'
              : ''
          }`}
          style={{
            transform: `translate3d(calc(-${trackIndex * 100}% + ${dragOffset}px), 0, 0)`,
          }}
        >
          {EXTENDED_SLIDES.map((slide, idx) => (
            <div
              key={`${slide.id}-${idx}`}
              style={{ backgroundColor: slide.bgColor }}
              className="relative flex w-full shrink-0 flex-col lg:flex-row lg:items-center lg:justify-between overflow-hidden rounded-[24px] px-6 py-10 sm:px-12 lg:h-[407px] lg:px-[92px] lg:py-0"
            >
              {/* Left Copy matching Figma Montserrat SemiBold 46.39px & Medium 19.882px */}
              <div className="z-10 flex max-w-[440px] flex-col gap-[8.28px] text-white">
                <h2 className="font-montserrat text-[28px] sm:text-[36px] lg:text-[46.39px] font-semibold leading-normal">
                  {slide.title}
                </h2>
                <p className="font-montserrat text-[15px] sm:text-[18px] lg:text-[19.88px] font-medium leading-normal text-white/95">
                  {slide.subtitle}
                </p>
              </div>

              {/* Right Collage matching Figma coordinates & assets */}
              <div className="relative mx-auto mt-6 lg:mx-0 lg:mt-0 h-[300px] sm:h-[378.76px] w-full max-w-[583.85px] shrink-0 overflow-visible pointer-events-none">
                <div className="relative h-full w-full scale-[0.68] xs:scale-[0.8] sm:scale-100 origin-center lg:origin-right">
                  {/* Background Circle */}
                  <div className="absolute left-[70.12px] top-[96.24px]">
                    <img
                      src={FIGMA_ASSETS.adEllipse}
                      alt=""
                      draggable={false}
                      className="block max-w-none"
                    />
                  </div>

                  {/* Dashed Vector 2 (Top-Left Flight Path) */}
                  <div className="absolute left-[23.71px] top-[1.59px]">
                    <img
                      src={FIGMA_ASSETS.adVector2}
                      alt=""
                      draggable={false}
                      className="block max-w-none"
                    />
                  </div>

                  {/* Dashed Vector 3 (Bottom-Right Path) */}
                  <div className="absolute left-[409.7px] top-[205.66px]">
                    <img
                      src={FIGMA_ASSETS.adVector3}
                      alt=""
                      draggable={false}
                      className="block max-w-none"
                    />
                  </div>

                  {/* Paper Plane */}
                  <div className="absolute left-[271.1px] top-[21.22px]">
                    <img
                      src={FIGMA_ASSETS.adPaperPlane}
                      alt=""
                      draggable={false}
                      className="block max-w-none"
                    />
                  </div>

                  {/* Decorative Rotated Squares */}
                  <div className="absolute left-[89.58px] top-[269.08px] flex h-[18.83px] w-[18.83px] items-center justify-center">
                    <div className="h-[15.21px] w-[15.21px] rotate-[16.07deg] rounded-[4.72px] bg-[#f1f5fc]" />
                  </div>
                  <div className="absolute left-[557.51px] top-[22.68px] flex h-[25.38px] w-[24.89px] items-center justify-center">
                    <div className="h-[20.55px] w-[19.82px] -rotate-[16.69deg] rounded-[4.72px] bg-[#f1f5fc]" />
                  </div>
                  <div className="absolute left-[207.71px] top-[320.65px] flex h-[12.11px] w-[11.14px] items-center justify-center">
                    <div className="h-[10.39px] w-[9.13px] -rotate-[12.37deg] rounded-[3.14px] bg-[#f5bf17]" />
                  </div>

                  {/* Card 1 (Left Tilted Polaroid) */}
                  <div className="absolute left-[36.9px] top-[76.93px] flex h-[167.59px] w-[207.56px] items-center justify-center">
                    <div className="rotate-[4.45deg] rounded-[11.22px] bg-white p-[5.61px] shadow-md w-[196.3px] h-[152.84px]">
                      <div className="h-[141.62px] w-full overflow-hidden rounded-[5.61px] bg-[#e0e0e0]">
                        <img
                          src={slide.cardLeft.image}
                          alt={slide.cardLeft.label}
                          draggable={false}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-[72.06px] top-[216.76px] z-10 flex h-[40.32px] w-[125.41px] items-center justify-center">
                    <div className="rotate-[4.45deg] flex h-[30.85px] min-w-[96px] px-[10px] items-center justify-center rounded-[5.61px] bg-[#f1f5fc] shadow-xs">
                      <span className="font-montserrat text-[11.22px] font-semibold leading-normal text-[#333333] whitespace-nowrap">
                        {slide.cardLeft.label}
                      </span>
                    </div>
                  </div>

                  {/* Card 2 (Center Polaroid) */}
                  <div className="absolute left-[189.01px] top-[145.46px] z-10 h-[152.84px] w-[196.3px] rounded-[11.22px] bg-white p-[5.61px] shadow-md">
                    <div className="h-[141.62px] w-full overflow-hidden rounded-[5.61px] bg-[#e0e0e0]">
                      <img
                        src={slide.cardCenter.image}
                        alt={slide.cardCenter.label}
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="absolute left-[220px] top-[282.87px] z-20 flex h-[30.85px] min-w-[94px] px-[10px] items-center justify-center rounded-[5.61px] bg-[#f1f5fc] shadow-xs">
                    <span className="font-montserrat text-[11.22px] font-semibold leading-normal text-[#333333] whitespace-nowrap">
                      {slide.cardCenter.label}
                    </span>
                  </div>

                  {/* Card 3 (Top-Right Featured Polaroid) */}
                  <div className="absolute left-[325.37px] top-[8.93px] z-10 flex h-[195.63px] w-[239.13px] items-center justify-center">
                    <div className="-rotate-[6.22deg] h-[172.64px] w-[221.74px] overflow-hidden rounded-[12.67px] bg-white p-[6.34px] shadow-[0px_3.143px_7.072px_1.572px_rgba(0,0,0,0.25)]">
                      <div className="h-[159.97px] w-full overflow-hidden rounded-[6.34px] bg-[#e0e0e0]">
                        <img
                          src={slide.cardRight.image}
                          alt={slide.cardRight.label}
                          draggable={false}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="absolute left-[389.8px] top-[168.42px] z-20 flex h-[48.27px] w-[132px] items-center justify-center">
                    <div className="-rotate-[6.22deg] flex h-[34.84px] min-w-[112px] px-[10px] items-center justify-center rounded-[6.34px] bg-[#f1f5fc] shadow-xs">
                      <span className="font-montserrat text-[12.67px] font-semibold leading-normal text-[#333333] whitespace-nowrap">
                        {slide.cardRight.label}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 3-dot Indicator matching Figma geometry */}
      <div
        className="flex items-center justify-center gap-[16px]"
        role="tablist"
        aria-label="Slide Banner Promosi"
      >
        {PROMO_SLIDES.map((slide, index) => {
          const isActive = realActiveIndex === index;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Tampilkan slide promosi ${index + 1}`}
              onClick={() => {
                setEnableTransition(true);
                setTrackIndex(index + 1);
              }}
              className={`cursor-pointer h-[9.29px] w-[9.29px] rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-[#136EF0] scale-110'
                  : 'bg-[#ADB5BD] hover:bg-[#828282]'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
