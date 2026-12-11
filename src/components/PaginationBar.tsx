import { FIGMA_ASSETS } from '../assets/figmaAssets';

interface PaginationBarProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export default function PaginationBar({
  currentPage,
  totalItems,
  itemsPerPage,
  onPageChange,
}: PaginationBarProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  const buildDesktopPages = (): (number | 'ellipsis')[] => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return [1, 2, 3, 'ellipsis', totalPages - 1, totalPages];
    }
    if (currentPage >= totalPages - 2) {
      return [1, 2, 'ellipsis', totalPages - 2, totalPages - 1, totalPages];
    }
    return [
      1,
      'ellipsis',
      currentPage - 1,
      currentPage,
      currentPage + 1,
      'ellipsis',
      totalPages,
    ];
  };

  const buildMobilePages = (): (number | 'ellipsis')[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 2) {
      return [1, 2, 3, 'ellipsis', totalPages];
    }
    if (currentPage >= totalPages - 1) {
      return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, 'ellipsis', currentPage, 'ellipsis', totalPages];
  };

  const desktopPages = buildDesktopPages();
  const mobilePages = buildMobilePages();

  return (
    <div className="w-full bg-white py-3 sm:px-[16px] sm:py-[16px]">
      <div className="flex flex-col items-center gap-3.5 sm:hidden">
        <p className="font-inter text-[14px] font-normal leading-[22px] text-[#526071]">
          Showing {startItem} to {endItem} of {totalItems} results
        </p>

        <div className="flex w-full items-center justify-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
            className="cursor-pointer flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] border border-[#e0e0e0] bg-white transition-colors hover:border-[#0090ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <img
              src={FIGMA_ASSETS.arrowLeftShort}
              alt=""
              className="block max-w-none shrink-0"
            />
          </button>

          {mobilePages.map((page, idx) =>
            page === 'ellipsis' ? (
              <span
                key={`m-ellipsis-${idx}`}
                className="flex h-[38px] w-[26px] items-center justify-center font-inter text-[14px] font-medium text-[#526071]"
              >
                ...
              </span>
            ) : (
              <button
                key={`m-${page}`}
                type="button"
                onClick={() => onPageChange(page)}
                className={`cursor-pointer flex h-[38px] min-w-[38px] items-center justify-center rounded-[8px] px-2.5 font-inter text-[14px] font-medium transition-colors ${
                  page === currentPage
                    ? 'bg-[#0090ff] text-white shadow-xs'
                    : 'text-[#526071] hover:bg-[#f2f2f2] hover:text-[#333333]'
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
            className="cursor-pointer flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[8px] border border-[#e0e0e0] bg-white transition-colors hover:border-[#0090ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <img
              src={FIGMA_ASSETS.arrowRightShort}
              alt=""
              className="block max-w-none shrink-0"
            />
          </button>
        </div>
      </div>

      {/* Tablet & Desktop Layout: Exact Figma Pagination */}
      <div className="hidden sm:flex min-h-[52px] w-full flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p className="font-inter text-[16px] font-normal leading-[26px] text-[#333333] whitespace-nowrap">
          Showing {startItem} to {endItem} of {totalItems} results
        </p>

        <div className="flex items-center gap-2 lg:gap-[16px]">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            className="cursor-pointer inline-flex items-center gap-[6px] px-2 py-1.5 font-inter text-[16px] font-normal leading-[26px] text-[#526071] transition-colors hover:text-[#0090ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <img
              src={FIGMA_ASSETS.arrowLeftShort}
              alt=""
              className="block max-w-none shrink-0"
            />
            <span>Previous</span>
          </button>

          {desktopPages.map((page, idx) =>
            page === 'ellipsis' ? (
              <span
                key={`d-ellipsis-${idx}`}
                className="flex h-[40px] w-[34px] items-center justify-center font-inter text-[16px] font-medium leading-[24px] text-[#526071]"
              >
                ...
              </span>
            ) : (
              <button
                key={`d-${page}`}
                type="button"
                onClick={() => onPageChange(page)}
                className={`cursor-pointer flex items-center justify-center rounded-[8px] font-inter text-[16px] font-medium leading-[24px] transition-colors ${
                  page === currentPage
                    ? 'bg-[#0090ff] px-[16px] py-[8px] text-white'
                    : 'h-[40px] w-[39px] text-[#526071] hover:bg-[#f2f2f2] hover:text-[#333333]'
                }`}
              >
                {page}
              </button>
            )
          )}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            className="cursor-pointer inline-flex items-center gap-[6px] px-2 py-1.5 font-inter text-[16px] font-normal leading-[26px] text-[#526071] transition-colors hover:text-[#0090ff] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>Next</span>
            <img
              src={FIGMA_ASSETS.arrowRightShort}
              alt=""
              className="block max-w-none shrink-0"
            />
          </button>
        </div>
      </div>
    </div>
  );
}