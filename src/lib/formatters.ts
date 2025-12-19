export function formatPhoneNumber(value: number | string): string {
  const digits = String(value).replace(/\D/g, "");

  if (digits.length !== 10) return String(value);

  const [area, prefix, line] = [
    digits.slice(0, 3),
    digits.slice(3, 6),
    digits.slice(6),
  ];

  return `(${area}) ${prefix}-${line}`;
}
