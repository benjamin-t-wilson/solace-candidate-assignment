import type { Advocate } from "@/db/schema";
import { formatPhoneNumber } from "@/lib/formatters";

type AdvocateRowProps = {
  advocate: Advocate;
};

export function AdvocateRow({ advocate }: AdvocateRowProps) {
  return (
    <tr className="border-b last:border-b-0 hover:bg-slate-50">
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
          className="text-slate-700 hover:underline"
        >
          {formatPhoneNumber(advocate.phoneNumber)}
        </a>
      </td>
    </tr>
  );
}
