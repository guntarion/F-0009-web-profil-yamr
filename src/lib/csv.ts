/** Meloloskan satu sel CSV. Isian publik yang diawali = + - @ dibuat teks agar Excel tidak menjalankannya sebagai rumus. */
export function escapeCSV(value: string): string {
  const aman = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return /[,"\r\n]/.test(aman) ? `"${aman.replace(/"/g, '""')}"` : aman;
}
