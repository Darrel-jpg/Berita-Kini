import { PORTALS, portalSupportsCategory } from '../services/newsApi';
import { CategorySlug, PortalId } from '../types/news';

interface PortalFilterBarProps {
  selectedPortal: PortalId;
  activeCategory: CategorySlug;
  onSelectPortal: (portal: PortalId) => void;
  activePortalsCount?: number;
}

export default function PortalFilterBar({
  selectedPortal,
  activeCategory,
  onSelectPortal,
}: PortalFilterBarProps) {
  return (
    <div className="w-full border-b border-[#f2f2f2]">
      <div className="flex items-center justify-between gap-4">
        {/* Single-row horizontal scrollable tabs on mobile/tablet, clean underline tabs on desktop */}
        <div
          role="tablist"
          aria-label="Filter Sumber Portal Berita"
          className="no-scrollbar flex w-full items-center gap-1.5 sm:gap-2 overflow-x-auto scroll-smooth pb-3"
        >
          <span className="hidden lg:inline-block mr-2 shrink-0 font-inter text-[13px] font-medium text-[#959ea9]">
            Sumber:
          </span>

          <button
            type="button"
            role="tab"
            aria-selected={selectedPortal === 'all'}
            onClick={() => onSelectPortal('all')}
            className={`cursor-pointer shrink-0 rounded-full px-4 py-1.5 font-inter text-[14px] whitespace-nowrap transition-all ${
              selectedPortal === 'all'
                ? 'bg-[#0090ff] font-semibold text-white shadow-xs'
                : 'bg-[#f5f7fa] font-medium text-[#526071] hover:bg-[#e2f2ff] hover:text-[#0090ff]'
            }`}
          >
            Semua Portal
          </button>

          {PORTALS.map((portal) => {
            const isSelected = selectedPortal === portal.id;
            const supported = portalSupportsCategory(portal.id, activeCategory);

            return (
              <button
                key={portal.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectPortal(portal.id)}
                title={
                  supported
                    ? `Tampilkan berita dari ${portal.name}`
                    : `Kategori ini tidak tersedia di ${portal.name} (akan dialihkan ke Terbaru)`
                }
                className={`cursor-pointer shrink-0 rounded-full px-4 py-1.5 font-inter text-[14px] whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-[#0090ff] font-semibold text-white shadow-xs'
                    : supported
                    ? 'bg-[#f5f7fa] font-medium text-[#526071] hover:bg-[#e2f2ff] hover:text-[#0090ff]'
                    : 'bg-[#f8fafc] font-normal text-[#959ea9] hover:bg-[#f2f2f2] hover:text-[#526071]'
                }`}
              >
                {portal.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
