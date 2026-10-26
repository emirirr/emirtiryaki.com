import { useState } from "react";
import { Check, Download, Globe, Linkedin, Mail, Phone, Share2, UserPlus } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

/**
 * Dijital kartvizit — /kartvizit.
 *
 * tiryakiyazilim.com/kartvizit'in emirtiryaki.com karşılığı: telefon ekranında
 * gösterilip okutulan, tek dokunuşla rehbere kaydedilen kişisel kart.
 * "Rehbere kaydet" public/emir-tiryaki.vcf dosyasını indirir; QR kod
 * (public/kartvizit-qr.svg) bu sayfanın kendisine gider.
 * Arama sonuçlarına girmesi istenmez: seo.ts'te noindex, sitemap'te yok.
 */

const SAYFA = "https://emirtiryaki.com/kartvizit";
const TELEFON = "+905434476245";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43a9.38 9.38 0 0 1 9.42 9.44c0 5.2-4.24 9.43-9.44 9.43M20.08 3.97A11.3 11.3 0 0 0 12.05.6C5.8.6.71 5.68.7 11.94c0 2 .52 3.95 1.52 5.67L.6 23.4l5.93-1.55a11.3 11.3 0 0 0 5.51 1.4h.01c6.25 0 11.34-5.08 11.35-11.34a11.27 11.27 0 0 0-3.32-8.02" />
    </svg>
  );
}

const eylemler = [
  { ad: "Ara", alt: "+90 543 447 62 45", href: `tel:${TELEFON}`, Ikon: Phone, olay: "kartvizit/ara" },
  { ad: "WhatsApp", alt: "Mesaj gönderin", href: "https://wa.me/905434476245", Ikon: WhatsAppIcon, dis: true, olay: "kartvizit/whatsapp" },
  { ad: "E-posta", alt: "info@emirtiryaki.com", href: "mailto:info@emirtiryaki.com", Ikon: Mail, olay: "kartvizit/eposta" },
  { ad: "Web sitesi", alt: "emirtiryaki.com", href: "/", Ikon: Globe, olay: "kartvizit/site" },
];

const Kartvizit = () => {
  const [kopyalandi, setKopyalandi] = useState(false);

  async function paylas() {
    trackEvent("kartvizit/paylas");
    const veri = { title: "İsmail Emir Tiryaki — Dijital Kartvizit", url: SAYFA };
    try {
      if (navigator.share) {
        await navigator.share(veri);
        return;
      }
    } catch {
      // Kullanıcı paylaşım penceresini kapattıysa kopyalamaya düşmeyelim.
      return;
    }
    try {
      await navigator.clipboard.writeText(SAYFA);
      setKopyalandi(true);
      setTimeout(() => setKopyalandi(false), 2000);
    } catch {
      window.prompt("Bağlantıyı kopyalayın:", SAYFA);
    }
  }

  return (
    <div className="flex min-h-screen justify-center bg-surface px-4 py-8 font-sans antialiased sm:py-14">
      <div className="flex w-full max-w-md flex-col gap-4">
        <section className="overflow-hidden rounded-[28px] bg-card shadow-[0_24px_48px_-28px_hsl(222_47%_9%/0.45)]">
          {/* Üst bant: koyu zemin üzerinde sitenin mavisiyle iki çapraz şerit */}
          <div className="relative overflow-hidden bg-ink px-6 pb-8 pt-7 text-white">
            <svg
              aria-hidden="true"
              viewBox="0 0 448 260"
              preserveAspectRatio="xMaxYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <polygon points="455,-10 495,-10 425,120 495,250 455,250 385,120" fill="hsl(218 92% 52%)" />
              <polygon points="495,-10 545,-10 475,120 545,250 495,250 425,120" fill="hsl(218 30% 28%)" />
            </svg>
            <img
              src="/emir-profile.jpg"
              alt="İsmail Emir Tiryaki"
              width={64}
              height={64}
              className="relative h-16 w-16 rounded-full object-cover ring-2 ring-white/80"
            />
            <h1 className="relative mt-5 pr-16 text-[1.85rem] font-extrabold leading-none tracking-[-0.02em]">
              İsmail Emir Tiryaki
            </h1>
            <p className="relative mt-2 pr-16 text-[15px] font-medium text-primary-glow">
              Full-Stack & Mobil Uygulama Geliştirici
            </p>
            <p className="relative mt-1 text-[15px] text-white/70">Web · iOS · Android · İstanbul</p>
          </div>

          <div className="flex flex-col gap-3 p-5">
            <a
              href="/emir-tiryaki.vcf"
              download="Ismail-Emir-Tiryaki.vcf"
              onClick={() => trackEvent("kartvizit/rehbere-kaydet")}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <UserPlus className="h-5 w-5" aria-hidden="true" />
              Rehbere kaydet
            </a>

            <ul className="grid grid-cols-2 gap-2.5">
              {eylemler.map(({ ad, alt, href, Ikon, dis, olay }) => (
                <li key={ad}>
                  <a
                    href={href}
                    onClick={() => trackEvent(olay)}
                    {...(dis ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex h-full min-h-[76px] flex-col gap-1.5 rounded-2xl border border-border p-3.5 transition-colors hover:border-foreground/25"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Ikon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <span className="text-[15px] font-semibold text-foreground">{ad}</span>
                    <span className="truncate text-[12.5px] text-muted-foreground">{alt}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={paylas}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-secondary text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground/[0.08]"
              >
                {kopyalandi ? <Check className="h-4 w-4" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
                {kopyalandi ? "Kopyalandı" : "Paylaş"}
              </button>
              <a
                href="https://www.linkedin.com/in/emir-tiryaki/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("kartvizit/linkedin")}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-secondary text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground/[0.08]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href="/Ismail-Emir-Tiryaki-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("kartvizit/cv")}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-secondary text-[14px] font-semibold text-foreground transition-colors hover:bg-foreground/[0.08]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                CV
              </a>
            </div>
          </div>
        </section>

        <section className="flex items-center gap-5 rounded-[28px] bg-card p-5">
          <img src="/kartvizit-qr.svg" alt="Bu kartvizitin QR kodu" width={112} height={112} className="h-28 w-28 shrink-0" />
          <div className="flex flex-col gap-1">
            <h2 className="font-semibold text-foreground">Ekranı gösterin, okutsunlar</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              QR kod bu kartı açar. Karşınızdaki kişi tek dokunuşla rehberine kaydedebilir.
            </p>
          </div>
        </section>

        <a href="/" className="py-2 text-center text-[13px] text-muted-foreground hover:text-foreground">
          emirtiryaki.com · Web ve mobil için uçtan uca ürün
        </a>
      </div>
    </div>
  );
};

export default Kartvizit;
