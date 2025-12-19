"use client";

import type { Advocate } from "@/db/schema";
import { AdvocateRow } from "./AdvocatesRow";
import { usePagination } from "@/lib/hooks/usePagination";
import { PaginationBar } from "./PaginationBar";

type AdvocatesTableProps = {
  advocates: Advocate[];
  pageSize?: number;
  resetKey?: unknown;
};

export function AdvocatesTable({
  advocates,
  pageSize = 10,
  resetKey,
}: AdvocatesTableProps) {
  const {
    page,
    totalPages,
    totalItems,
    pageItems,
    startNum,
    endNum,
    canPrev,
    canNext,
    first,
    last,
    prev,
    next,
  } = usePagination({
    items: advocates,
    pageSize,
    resetKey,
  });

  return (
    <div className="space-y-3">
      <PaginationBar
        totalItems={totalItems}
        startNum={startNum}
        endNum={endNum}
        page={page}
        totalPages={totalPages}
        canPrev={canPrev}
        canNext={canNext}
        first={first}
        prev={prev}
        next={next}
        last={last}
      />

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-slate-200 text-sm">
          <thead className="hidden bg-slate-100 text-left md:table-header-group">
            <tr>
              <th className="px-3 py-2 font-medium">First Name</th>
              <th className="px-3 py-2 font-medium">Last Name</th>
              <th className="px-3 py-2 font-medium">City</th>
              <th className="px-3 py-2 font-medium">Degree</th>
              <th className="px-3 py-2 font-medium">Specialties</th>
              <th className="px-3 py-2 font-medium text-center">Years</th>
              <th className="px-3 py-2 font-medium">Phone</th>
            </tr>
          </thead>

          <tbody>
            {totalItems === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-3 py-6 text-center text-slate-500"
                >
                  No advocates found
                </td>
              </tr>
            ) : (
              pageItems.map((advocate: Advocate) => (
                <AdvocateRow key={advocate.id} advocate={advocate} />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
