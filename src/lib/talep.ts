// Tiryaki CRM — tiryakiyazilim.com formuyla AYNI tabloya (`talepler`) yazar.
// 2026-11-27: Supabase yerine kendi sunucumuz. İstek sitenin KENDİ adresine gider (/rest/v1/talepler);
// Caddy (vps-sunucu/caddy/siteler/emirtiryaki-com.caddy) CRM veritabanına aktarır. Anon anahtar herkese açık; güvenlik RLS ile.
const SUPABASE_URL = "";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJ0aXJ5YWtpLWNybSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzk1NzgxNTEwLCJleHAiOjIxMTExNDE1MTB9.VwyeBO4OPBKVL4U37i40NHIz0TjK-wwrKL-lLK7AY3c";

// Basit robot filtresi: formlardaki gizli "website" alanı (insan görmez, bot doldurur)
// doluysa ya da sayfa açıldıktan 3 sn içinde gönderildiyse talep sessizce yok sayılır.
// Asıl sınır (tekrar/saatlik limit, link sayısı) Supabase tarafındaki talep_spam_guard tetikleyicisinde.
const SAYFA_ACILIS = Date.now();
function botMu(): boolean {
  if (typeof document === "undefined") return false;
  const tuzak = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="website"]'));
  return tuzak.some((i) => i.value.trim() !== "") || Date.now() - SAYFA_ACILIS < 3000;
}

export type TalepPayload = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  message: string;
  source?: string;
};

/** Web formundan gelen talebi ortak CRM'e (Supabase `talepler`) kaydeder. */
export async function talepGonder(payload: TalepPayload): Promise<void> {
  if (botMu()) return;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/talepler`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      phone: payload.phone || null,
      service: payload.service || null,
      message: payload.message,
      source: payload.source || "emirtiryaki.com",
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let mesaj = text;
    try { mesaj = JSON.parse(text).message || text; } catch { /* düz metin */ }
    throw new Error(mesaj || `Gönderim başarısız (HTTP ${res.status})`);
  }
}
