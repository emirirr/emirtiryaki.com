import { sites } from "@/data/liveSites";

/**
 * Canlı ekran görüntüsü servisi (sunucuda, vps-sunucu/ekran): /ekran/web/<host>.webp
 * Servis yalnız public/ekran-siteler.json'daki adresleri çeker; o dosya derlemede
 * liveSites.ts'ten üretilir (scripts/ekran-siteler.mjs). Bu yüzden burada da yalnız
 * liveSites'taki sitelere canlı adres verilir — diğerleri sabit görselde kalır.
 */
const yalin = (host: string) => host.toLowerCase().replace(/^www\./, "");

const hostlar = new Map<string, string>();
for (const s of sites) {
  try {
    const h = new URL(s.url).hostname.toLowerCase();
    hostlar.set(yalin(h), h);
  } catch {
    /* geçersiz adres: atla */
  }
}

/** Sitenin canlı ekran görüntüsü adresi; site listede değilse null. */
export function canliEkranUrl(siteUrl: string | null | undefined): string | null {
  if (!siteUrl || !/^https:\/\//i.test(siteUrl)) return null;
  try {
    const h = hostlar.get(yalin(new URL(siteUrl).hostname));
    return h ? `/ekran/web/${h}.webp` : null;
  } catch {
    return null;
  }
}
