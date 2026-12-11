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

  const buildPageNumbers = (): (number | 'ellipsis')[] => {
    if (totalPages <= 6) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage <= 3) {
      return [1, 2, 3, 'ellipsis', totalPages - 1, totalPages];
    }
    if (currentPage >= totalPages - 2) {
      return [1, 2, 'ellipsis', totalPages - 2, totalPages - 1, totalPages];
    }
    return [1, 'ellipsis', currentPage - 1, currentPage, currentPage + 1, 'ellipsis', totalPages];
  };

  const pages = buildPageNumbers();

  return (
    <div className="flex min-h-[68px] w-full flex-col gap-4 sm:flex-row sm:items-center sm:justify-between bg-white px-[16px] py-[16px]">
      <p className="font-inter text-[15px] sm:text-[16px] font-normal leading-[26px] text-[#333333] whitespace-nowrap">
        Showing {startItem} to {endItem} of {totalItems} results
      </p>

      <div className="flex flex-wrap items-center gap-2 sm:gap-[16px]">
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

        {pages.map((page, idx) =>
          page === 'ellipsis' ? (
            <span
              key={`ellipsis-${idx}`}
              className="flex h-[40px] w-[36px] items-center justify-center font-inter text-[16px] font-medium leading-[24px] text-[#526071]"
            >
              ...
            </span>
          ) : (
            <button
              key={page}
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
  );
}
