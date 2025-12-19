"use client";

type PaginationBarProps = {
  totalItems: number;
  startNum: number;
  endNum: number;

  page: number;
  totalPages: number;

  canPrev: boolean;
  canNext: boolean;

  first: () => void;
  prev: () => void;
  next: () => void;
  last: () => void;
};

export function PaginationBar({
  totalItems,
  startNum,
  endNum,
  page,
  totalPages,
  canPrev,
  canNext,
  first,
  prev,
  next,
  last,
}: PaginationBarProps) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-sm text-slate-600">
        {totalItems === 0
          ? "Showing 0 results"
          : `Showing ${startNum}-${endNum} of ${totalItems}`}
      </p>

      <nav aria-label="Pagination" className="flex items-center gap-2">
        <button
          type="button"
          onClick={first}
          disabled={!canPrev}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          First
        </button>
        <button
          type="button"
          onClick={prev}
          disabled={!canPrev}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm text-slate-700">
          Page <span className="font-medium">{page}</span> of{" "}
          <span className="font-medium">{totalPages}</span>
        </span>

        <button
          type="button"
          onClick={next}
          disabled={!canNext}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
        <button
          type="button"
          onClick={last}
          disabled={!canNext}
          className="rounded-md border border-slate-300 bg-white px-2 py-1 text-sm shadow-sm hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Last
        </button>
      </nav>
    </div>
  );
}
