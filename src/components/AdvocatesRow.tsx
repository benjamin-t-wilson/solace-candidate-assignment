import type { Advocate } from "@/db/schema";
import { formatPhoneNumber } from "@/lib/formatters";

type AdvocateRowProps = {
  advocate: Advocate;
};

export function AdvocateRow({ advocate }: AdvocateRowProps) {
  return (
    <>
      {/* Mobile card (shown < md) */}
      <tr className="md:hidden">
        <td colSpan={7} className="p-3">
          <div className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-base font-semibold text-slate-900">
                  {advocate.firstName} {advocate.lastName}
                </div>
                <div className="text-sm text-slate-600">
                  {advocate.city} • {advocate.degree} •{" "}
                  {advocate.yearsOfExperience} yrs
                </div>
              </div>
            </div>

            <div className="mt-3">
              <div className="text-sm font-medium text-slate-700">
                Specialties
              </div>
              <ul className="mt-1 list-disc pl-5 text-sm text-slate-700">
                {advocate.specialties.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="mt-3 text-sm text-slate-600">
              Phone:{" "}
              <a
                href={`tel:${advocate.phoneNumber}`}
                className="font-mono text-slate-700 underline-offset-2 hover:underline"
              >
                {formatPhoneNumber(advocate.phoneNumber)}
              </a>
            </div>
          </div>
        </td>
      </tr>

      {/* Desktop table row (shown >= md) */}
      <tr className="hidden border-b last:border-b-0 hover:bg-slate-50 md:table-row">
        <td className="px-3 py-2">{advocate.firstName}</td>
        <td className="px-3 py-2">{advocate.lastName}</td>
        <td className="px-3 py-2">{advocate.city}</td>
        <td className="px-3 py-2">{advocate.degree}</td>

        <td className="px-3 py-2">
          <ul className="list-disc list-inside space-y-1 text-sm text-slate-700">
            {advocate.specialties.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </td>

        <td className="px-3 py-2 text-center">{advocate.yearsOfExperience}</td>

        <td className="px-3 py-2 font-mono text-sm">
          <a
            href={`tel:${advocate.phoneNumber}`}
            className="text-slate-700 underline-offset-2 hover:underline"
          >
            {formatPhoneNumber(advocate.phoneNumber)}
          </a>
        </td>
      </tr>
    </>
  );
}
