/**
 * public/ekran-siteler.json üretir: sunucudaki canlı ekran görüntüsü servisi
 * (vps-sunucu/ekran) yalnız bu listedeki adresleri çeker. Kaynak src/data/liveSites.ts;
 * sitede canlı görüntü isteyen kod da aynı listeyi kullanır (src/lib/canliEkran.ts).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const kaynak = readFileSync(join(process.cwd(), "src", "data", "liveSites.ts"), "utf8");
const adresler = [...kaynak.matchAll(/^\s*url:\s*"(https:\/\/[^"]+)"/gm)].map((m) => m[1]);
const liste = [...new Set(adresler)].map((url) => ({ url, g: "web" }));
writeFileSync(join(process.cwd(), "public", "ekran-siteler.json"), JSON.stringify(liste, null, 2) + "\n");
console.log(`ekran-siteler: ${liste.length} site`);
