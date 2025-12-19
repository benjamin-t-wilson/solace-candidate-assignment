import { useEffect, useMemo, useState } from "react";

// Configuration options for the pagination hook.
// The hook itself is generic and works with any item type.

type UsePaginationOptions<T> = {
  // The full list of items to paginate
  items: T[];

  // Number of items per page (defaults to 10)
  pageSize?: number;

  // Starting page (1-based, defaults to page 1)
  initialPage?: number;

  // A value that, when changed, forces pagination to reset to page 1.
  // Useful for search terms, filters, or sorting changes.
  //
  // Example:
  //resetKey={searchTerm}
  resetKey?: unknown;
};

// Generic client-side pagination hook.
// Responsibilities:
// - Track the current page
// - Calculate total pages and display ranges
// - Slice items for the current page
// - Expose safe navigation helpers (next, prev, first, last)
// This hook intentionally contains no UI logic.

export function usePagination<T>({
  items,
  pageSize = 10,
  initialPage = 1,
  resetKey,
}: UsePaginationOptions<T>) {
  // Current page (1-based for human readability)
  const [page, setPage] = useState(initialPage);

  // Total number of items
  const totalItems = items.length;

  // Total number of pages (always at least 1)
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // If the total number of pages shrinks (for example, after filtering),
  // ensure the current page never points past the end.

  useEffect(() => {
    setPage((p) => Math.min(p, totalPages));
  }, [totalPages]);

  // Reset back to page 1 when the reset key changes.
  // This keeps pagination intuitive when the dataset meaningfully changes.
  useEffect(() => {
    if (resetKey !== undefined) setPage(1);
  }, [resetKey]);

  // Items to display on the current page.
  // Memoized so slicing only recalculates when inputs change.
  const pageItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  // Human-friendly range numbers for UI:
  // e.g. "Showing 11–20 of 47"
  const startNum = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;

  const endNum = Math.min(page * pageSize, totalItems);

  // Whether navigation backward / forward is possible
  const canPrev = page > 1;
  const canNext = page < totalPages;

  // Navigation helpers (clamped to valid page bounds)
  const first = () => setPage(1);
  const last = () => setPage(totalPages);
  const prev = () => setPage((p) => Math.max(1, p - 1));
  const next = () => setPage((p) => Math.min(totalPages, p + 1));
  const goTo = (p: number) => setPage(Math.min(Math.max(1, p), totalPages));

  return {
    // pagination state
    page,
    pageSize,
    totalItems,
    totalPages,

    // derived values for display
    pageItems,
    startNum,
    endNum,
    canPrev,
    canNext,

    // navigation actions
    setPage: goTo,
    first,
    last,
    prev,
    next,
  };
}
