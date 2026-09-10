/**
 * Formats a number to Indonesian Rupiah in a deterministic, hydration-safe way.
 * Avoids ICU locale space differences between Node.js SSR and client browsers.
 */
export function formatRupiah(price: number | null | undefined): string {
  if (price === null || price === undefined || isNaN(price)) {
    return "Rp 0";
  }
  return `Rp ${Math.round(price).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;
}

