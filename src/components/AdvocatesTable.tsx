import type { Advocate } from "@/db/schema";
import { AdvocateRow } from "./AdvocatesRow";

type AdvocatesTableProps = {
  advocates: Advocate[];
};

export function AdvocatesTable({ advocates }: AdvocatesTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse border border-slate-200 text-sm">
        <thead className="bg-slate-100 text-left">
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
          {advocates.length === 0 ? (
            <tr>
              <td colSpan={7} className="px-3 py-6 text-center text-slate-500">
                No advocates found
              </td>
            </tr>
          ) : (
            advocates.map((advocate) => (
              <AdvocateRow key={advocate.id} advocate={advocate} />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
