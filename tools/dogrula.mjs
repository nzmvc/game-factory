#!/usr/bin/env node
// tools/dogrula.mjs — Sözleşme (şema) doğrulama + GameBrief completion score (ADR-0010). Oyun kodu değildir.
// Okur:   verilen dosyalar · schemas/*.json · ops/esikler.json (completion alt sınırı, cetvel eşiği)
// Yazar:  hiçbir şey (salt okunur)
// Çalıştırma (her dizinden):
//   node tools/dogrula.mjs <dosya>... [--sema=<ad>]   .json, YAML ön bilgili .md (brief.md) ve .yaml dosyaları
//   node tools/dogrula.mjs --hepsi                    games/*/brief.md · ops/esikler.json · games/*/test/*.test.json
//   şema adları: gamebrief · aday-karti · test-sonucu · karar-raporu · esikler (varsayılan: yoldan / alanlardan tanınır)
// Çıkış kodu: hata varsa 1; yalnız uyarı varsa 0. Bağımlılık yok (Node >= 18).
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { KOK, completionHesapla, esiklerYukle, jsonOku, kapiBul, onBilgi, semaDogrula, testAnlamsal, yamlAyristir } from './ortak.mjs';

const SEMALAR = { gamebrief: 'gamebrief.v1.json', 'aday-karti': 'aday-karti.v1.schema.json', 'test-sonucu': 'test-sonucu.v1.json', 'karar-raporu': 'karar-raporu.v1.json', esikler: 'esikler.v1.json' };
const KULLANIM = `Kullanım:\n  node tools/dogrula.mjs <dosya>... [--sema=${Object.keys(SEMALAR).join('|')}]\n  node tools/dogrula.mjs --hepsi`;
const goreli = (y) => { const r = relative(KOK, y); return r.startsWith('..') ? y : r; };
const liste = (d, uzanti) => (existsSync(d) ? readdirSync(d).filter((x) => x.endsWith(uzanti)).sort().map((x) => join(d, x)) : []);
const altKlasorler = (d) => (existsSync(d) ? readdirSync(d).filter((x) => statSync(join(d, x)).isDirectory()).sort().map((x) => join(d, x)) : []);

function tani(yol, veri, zorla) {
  if (zorla) { if (!SEMALAR[zorla]) throw new Error(`--sema="${zorla}" bilinmiyor (${Object.keys(SEMALAR).join(', ')}).`); return zorla; }
  const ad = basename(yol);
  if (ad === 'esikler.json') return 'esikler';
  if (ad.endsWith('.test.json')) return 'test-sonucu';
  if (veri && typeof veri === 'object') {
    if (Object.hasOwn(veri, 'brief_id')) return 'gamebrief';
    if (Object.hasOwn(veri, 'plan') && Object.hasOwn(veri, 'nokta')) return 'test-sonucu';
    if (Object.hasOwn(veri, 'oneri') && Object.hasOwn(veri, 'etiket')) return 'karar-raporu';
    if (Object.hasOwn(veri, 'mekanik_adi')) return 'aday-karti';
    if (Object.hasOwn(veri, 'metrikler') && Object.hasOwn(veri, 'kapilar')) return 'esikler';
  }
  return null;
}
function oku(yol) { // { veri, satirlar } — satirlar: yol -> dosya içi satır no (YAML kaynaklarında)
  const metin = readFileSync(yol, 'utf8');
  if (yol.endsWith('.json')) { try { return { veri: JSON.parse(metin), satirlar: new Map() }; } catch (x) { throw new Error(`geçerli JSON değil: ${x.message}`); } }
  if (yol.endsWith('.md')) {
    const ob = onBilgi(metin);
    if (!ob) throw new Error('YAML ön bilgisi yok (dosya "---" satırıyla başlamalı).');
    return yamlAyristir(ob.yaml, ob.ofset);
  }
  if (/\.ya?ml$/.test(yol)) return yamlAyristir(metin, 0);
  throw new Error('desteklenmeyen dosya türü (.json, .md ön bilgisi ya da .yaml olmalı).');
}
function briefAnlamsal(b, sema, E, h, u) {
  const c = completionHesapla(b, sema), alt = kapiBul(E, 'gamebrief').degerler.completion_alt, yk = kapiBul(E, 'yesil_isik').degerler;
  const eksik = c.eksik.length ? `; eksik: ${c.eksik.join(', ')}` : '';
  if (b.completion) {
    for (const [alan, hesap] of [['score', c.score], ['zorunlu_alan', c.zorunlu], ['dolu', c.dolu]]) {
      if (b.completion[alan] !== hesap) h.push({ yol: `completion.${alan}`, mesaj: `brief'te ${b.completion[alan]} yazıyor, hesaplanan ${hesap} (${c.dolu}/${c.zorunlu} dolu${eksik})` });
    }
  }
  if (c.score < alt) h.push({ yol: 'completion.score', mesaj: `GameBrief kapısı KAPALI: hesaplanan skor ${c.score} < ${alt}; M3 çalıştırılmaz${eksik}` });
  if (b.origin === 'radar' && !b.radar_card_id) h.push({ yol: 'radar_card_id', mesaj: 'origin=radar ise aday kartı id\'si zorunlu' });
  const s = b.skorlar;
  if (s?.yesil_isik && s.cetvel_70 < yk.cetvel_alt && !s.override) h.push({ yol: 'skorlar.override', mesaj: `cetvel_70 (${s.cetvel_70}) < ${yk.cetvel_alt} iken yeşil ışık yalnız kayıtlı override ile verilir` });
  for (const [k, v] of Object.entries(sema.properties)) if (v['x-zorunlu-olacak'] && !Object.hasOwn(b, k)) u.push({ yol: k, mesaj: `isteğe bağlı tasarım alanı yok; şema kilitlenirken zorunlu olur (${v['x-zorunlu-olacak']})` });
  return `completion hesaplanan ${c.score} (${c.dolu}/${c.zorunlu}), brief'te ${b.completion?.score ?? 'yok'}, alt sınır ${alt}`;
}
function dosyaDogrula(yol, zorla, E) {
  const r = { ad: goreli(yol), sema: null, hatalar: [], uyarilar: [], bilgi: '' };
  let o;
  try { o = oku(yol); } catch (x) { r.hatalar.push({ yol: '', mesaj: x.message }); return r; }
  try {
    r.sema = tani(yol, o.veri, zorla);
    if (!r.sema) { r.hatalar.push({ yol: '', mesaj: `şema tanınamadı; --sema=<${Object.keys(SEMALAR).join('|')}> ver.` }); return r; }
    const sema = jsonOku(`schemas/${SEMALAR[r.sema]}`);
    r.hatalar.push(...semaDogrula(sema, o.veri));
    r.bilgi = sema.$id ?? SEMALAR[r.sema];
    if (r.sema === 'gamebrief' && !r.hatalar.length) r.bilgi += ` · ${briefAnlamsal(o.veri, sema, E, r.hatalar, r.uyarilar)}`;
    if (r.sema === 'test-sonucu' && !r.hatalar.length) {
      const a = testAnlamsal(o.veri, E);
      r.hatalar.push(...a.hatalar.map((m) => ({ yol: '', mesaj: m }))); r.uyarilar.push(...a.uyarilar.map((m) => ({ yol: '', mesaj: m })));
      if (Object.hasOwn(o.veri, 'ornek_uyarisi')) { r.bilgi += ' · ÖRNEK dosyası (gerçek veri değil)'; if (/(^|[\\/])games[\\/]/.test(goreli(yol))) r.hatalar.push({ yol: 'ornek_uyarisi', mesaj: 'ÖRNEK dosyası games/ altında gerçek veri sayılamaz' }); }
    }
    if (r.sema === 'esikler') r.bilgi += ' · anlamsal denetim için: node tools/karar.mjs --kontrol';
  } catch (x) { r.hatalar.push({ yol: '', mesaj: x.message }); }
  r.satirlar = o.satirlar;
  return r;
}
function satirNo(satirlar, yol) { // yol bulunamazsa en yakın üst yolun satırı
  for (let y = yol; y; y = y.replace(/(\.[^.[\]]+|\[\d+\])$/, '')) { if (satirlar?.has(y)) return satirlar.get(y); if (!/[.[]/.test(y)) break; }
  return satirlar?.get(yol) ?? null;
}
const bicim = (r, tur, x) => { const n = x.yol ? satirNo(r.satirlar, x.yol) : null; return `        ${tur} ${x.yol ? `${x.yol}${n ? ` (satır ${n})` : ''}: ` : ''}${x.mesaj}`; };

function main() {
  const dosyalar = []; let zorla = null, hepsi = false;
  for (const x of process.argv.slice(2)) {
    if (x === '--hepsi') hepsi = true;
    else if (x.startsWith('--sema=')) zorla = x.slice(7);
    else if (x.startsWith('--')) throw new Error(`Bilinmeyen argüman: ${x}\n${KULLANIM}`);
    else dosyalar.push(resolve(x));
  }
  const notlar = [];
  if (hepsi) {
    for (const d of altKlasorler(join(KOK, 'games'))) {
      if (existsSync(join(d, 'brief.md'))) dosyalar.push(join(d, 'brief.md'));
      const t = liste(join(d, 'test'), '.test.json'); dosyalar.push(...t);
    }
    dosyalar.push(join(KOK, 'ops/esikler.json'));
    if (!dosyalar.some((y) => y.endsWith('.test.json'))) notlar.push('games/*/test/*.test.json: henüz test dosyası yok.');
    const radar = liste(join(KOK, 'radar/taramalar'), '.md');
    if (radar.length) notlar.push(`radar/taramalar/*.md: ${radar.length} dosya atlandı — kartlar yapılandırılmış (YAML ön bilgili) dosya değil, Markdown içinde yaml blokları (aday-karti.v1.schema.json elle: node tools/dogrula.mjs <kart.yaml> --sema=aday-karti).`);
    notlar.push('schemas/ornekler/: kurgusal örnekler gerçek veri sayılmaz, --hepsi bunlara bakmaz.');
  }
  if (!dosyalar.length) throw new Error(KULLANIM);
  const E = esiklerYukle(), sonuc = [...new Set(dosyalar)].map((y) => dosyaDogrula(y, zorla, E));
  let hata = 0, uyari = 0;
  for (const r of sonuc) {
    hata += r.hatalar.length; uyari += r.uyarilar.length;
    console.log(`${r.hatalar.length ? '[HATA]  ' : '[tamam] '} ${r.ad}${r.bilgi ? ` — ${r.bilgi}` : ''}${r.uyarilar.length ? ` · ${r.uyarilar.length} uyarı` : ''}`);
    for (const x of r.hatalar) console.log(bicim(r, 'HATA  ', x));
    for (const x of r.uyarilar) console.log(bicim(r, 'UYARI ', x));
  }
  for (const n of notlar) console.log(`[not]    ${n}`);
  console.log(`\n${sonuc.length} dosya: ${sonuc.filter((r) => !r.hatalar.length).length} geçerli, ${sonuc.filter((r) => r.hatalar.length).length} hatalı · ${hata} hata · ${uyari} uyarı`);
  process.exit(hata ? 1 : 0);
}
try { main(); } catch (x) { console.error(`Hata: ${x.message}`); process.exit(1); }
