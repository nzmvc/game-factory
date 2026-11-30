#!/usr/bin/env node
// tools/pano.mjs — Hat panosu üretici (ADR-0008). Oyun kodu değildir; fabrika görünürlük aracıdır.
// Okur:   ops/hat-durumu.json (hat durumunun tek kaynağı) + ops/geri-besleme.md (§4 tablosu)
// Yazar:  ops/hat-panosu.md (metin) + website/pano.html (görsel; JS'siz, kendi kendine yeten)
// Çalıştırma (her dizinden):  node tools/pano.mjs [--tarih=YYYY-AA-GG] [--kontrol]
//   --tarih   "bugün"ü ezer; aynı tarihle iki koşu bayt bayt aynı çıktıyı verir
//   --kontrol yalnız doğrular, dosya yazmaz; hata varsa çıkış kodu 1
// Bağımlılık yok (Node >= 18). Eşik uydurmaz: kapılar bekleme gününe göre sıralanır, hepsi listelenir.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
const YOL = {
  durum: join(KOK, 'ops/hat-durumu.json'), gb: join(KOK, 'ops/geri-besleme.md'),
  md: join(KOK, 'ops/hat-panosu.md'), html: join(KOK, 'website/pano.html'),
};
// Aşama durumları: emoji + md etiketi (md), kısa hücre metni (hucre), açıklama (ac), rozet (rozet)
const ASAMA = {
  bitti: { emoji: '✅', md: 'bitti', hucre: 'Bitti', rozet: 'Bitti', ac: 'Aşama tamamlandı' },
  suruyor: { emoji: '🟡', md: 'sürüyor', hucre: 'Sürüyor', rozet: 'Sürüyor', ac: 'Çalışma sürüyor' },
  kapida: { emoji: '⛔', md: 'insan kapısında', hucre: 'Kapıda', rozet: 'Kapıda', ac: 'İnsan kapısında bekliyor' },
  baslamadi: { emoji: '⬜', md: 'başlamadı', hucre: '—', rozet: 'Başlamadı', ac: 'Başlamadı' },
  atlandi: { emoji: '➖', md: 'atlandı', hucre: 'Atlandı', rozet: 'Atlandı', ac: 'Atlandı' },
};
const OYUN_DURUM = {
  aktif: 'üretimde; hat ilerliyor', buyut: 'M7 kararı BÜYÜT; yayın ve büyütme yolunda',
  duzelt: 'M7 kararı DÜZELT; tek hakla M6-Unity\'ye dönüş', olduruldu: 'M7 kararı ÖLDÜR; kapandı',
  beklemede: 'bilinçli olarak duraklatıldı',
};
const GB_DURUM = { yeni: 'yeni', kabul: 'kabul', islendi: 'işlendi', red: 'red' };
const GB_TUR = { ders: 'ders', sasi: 'şasi', sablon: 'şablon', arac: 'araç', surec: 'süreç' };

// ---------- yardımcılar ----------
const gunNo = (t) => Date.UTC(+t.slice(0, 4), +t.slice(5, 7) - 1, +t.slice(8, 10)) / 864e5;
const gecerliTarih = (t) => typeof t === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(t) && new Date(gunNo(t) * 864e5).toISOString().slice(0, 10) === t;
const gunFarki = (a, b) => gunNo(a) - gunNo(b);
const gunMetni = (n) => `${n} gün`;
const bugunYerel = () => { const d = new Date(), p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };
const tarihHatasi = (t, yer, bugun) =>
  !gecerliTarih(t) ? `${yer}: "${t}" geçerli bir tarih değil (biçim YYYY-AA-GG olmalı).`
    : t > bugun ? `${yer}: ${t} tarihi pano tarihinden (${bugun}) ileri.` : null;
const tarihEki = (a) => a.basladi && a.bitti ? `${a.basladi} → ${a.bitti}` : a.basladi ? `başladı ${a.basladi}` : a.bitti ? `bitiş ${a.bitti}` : '';
const mh = (s) => String(s ?? '').replace(/\r?\n/g, ' ').replace(/\|/g, '\\|').replace(/</g, '&lt;'); // md hücresi
const e = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
const say = (dizi, anahtar, kume) => Object.fromEntries(Object.keys(kume).map((k) => [k, dizi.filter((x) => x[anahtar] === k).length]));

// ---------- 1. oku ----------
function argumanlar(argv) {
  const a = { kontrol: false, tarih: null };
  for (const x of argv) {
    if (x === '--kontrol') a.kontrol = true;
    else if (x.startsWith('--tarih=')) a.tarih = x.slice(8);
    else throw new Error(`Bilinmeyen argüman: ${x}\nKullanım: node tools/pano.mjs [--tarih=YYYY-AA-GG] [--kontrol]`);
  }
  if (a.tarih !== null && !gecerliTarih(a.tarih)) throw new Error(`--tarih="${a.tarih}" geçerli bir tarih değil (biçim YYYY-AA-GG olmalı).`);
  return a;
}
function oku() {
  let veri;
  try { veri = JSON.parse(readFileSync(YOL.durum, 'utf8')); }
  catch (x) { throw new Error(`ops/hat-durumu.json okunamadı ya da JSON değil: ${x.message}`); }
  let gb;
  try { gb = readFileSync(YOL.gb, 'utf8'); }
  catch (x) { throw new Error(`ops/geri-besleme.md okunamadı: ${x.message}`); }
  return { veri, gb };
}

// ---------- 2. doğrula ----------
function gbAyristir(metin, bugun) {
  const satirlar = [], hatalar = [];
  for (const ham of metin.split(/\r?\n/)) {
    if (!ham.startsWith('| GB-')) continue;
    const c = ham.trim().replace(/^\|/, '').replace(/\|$/, '').split(/(?<!\\)\|/).map((s) => s.trim()); // \| kaçışı bölmez
    if (c.length !== 8) { hatalar.push(`Geri besleme ${c[0]}: 8 sütun olmalı, ${c.length} bulundu (hücre içinde "|" yerine "\\|" yaz).`); continue; }
    const [id, tarih, oyun, tur0, bulgu, hedef, kanit, durum0] = c;
    const tur = tur0.replace(/`/g, ''), durum = durum0.replace(/`/g, '').split(/\s+/)[0];
    const t = tarihHatasi(tarih, `Geri besleme ${id}: tarih`, bugun);
    if (t) hatalar.push(t);
    if (!Object.hasOwn(GB_TUR, tur)) hatalar.push(`Geri besleme ${id}: tür "${tur}" geçersiz (izinli: ${Object.keys(GB_TUR).join(', ')}).`);
    if (!Object.hasOwn(GB_DURUM, durum)) hatalar.push(`Geri besleme ${id}: durum "${durum}" geçersiz (izinli: ${Object.keys(GB_DURUM).join(', ')}).`);
    if (satirlar.some((s) => s.id === id)) hatalar.push(`Geri besleme ${id}: ID benzersiz değil.`);
    satirlar.push({ id, tarih, oyun, tur, bulgu, hedef, kanit, durum });
  }
  return { satirlar, hatalar };
}
function dogrula(v, gbMetin, bugun) {
  const h = [];
  const t = (deger, yer) => { const m = tarihHatasi(deger, yer, bugun); if (m) h.push(m); };
  const dolu = (x, yer) => { if (typeof x !== 'string' || !x.trim()) h.push(`${yer}: boş olamaz.`); };
  t(v.guncelleme, 'guncelleme');
  if (!Array.isArray(v.hat) || !v.hat.length) return [...h, 'hat: en az bir aşama içeren dizi olmalı.'];
  if (!Array.isArray(v.oyunlar)) return [...h, 'oyunlar: dizi olmalı.'];
  const hatId = v.hat.map((a) => a.id);
  hatId.forEach((id, i) => { if (hatId.indexOf(id) !== i) h.push(`hat: "${id}" birden fazla tanımlı.`); });
  const kullanilan = new Set();
  for (const o of v.oyunlar) {
    const y = `Oyun "${o.id}"`;
    if (kullanilan.has(o.id)) h.push(`${y}: id benzersiz değil.`);
    kullanilan.add(o.id);
    for (const alan of ['id', 'ad', 'mekanik', 'repo', 'kart', 'skor', 'sonraki_adim', 'oldurme_kosulu']) dolu(o[alan], `${y}.${alan}`);
    if (!Object.hasOwn(OYUN_DURUM, o.durum)) h.push(`${y}.durum: "${o.durum}" geçersiz (izinli: ${Object.keys(OYUN_DURUM).join(', ')}).`);
    t(o.yesil_isik, `${y}.yesil_isik`);
    if (!hatId.includes(o.konum)) h.push(`${y}.konum: "${o.konum}" hat'ta yok (hat: ${hatId.join(', ')}).`);
    if (o.uyari !== undefined && !Array.isArray(o.uyari)) h.push(`${y}.uyari: dizi olmalı.`);
    const as = o.asamalar ?? {};
    for (const id of hatId) if (!Object.hasOwn(as, id)) h.push(`${y}.asamalar: "${id}" için aşama kaydı yok.`);
    for (const [id, a] of Object.entries(as)) {
      if (!hatId.includes(id)) { h.push(`${y}.asamalar: "${id}" bilinmeyen aşama (hat'ta tanımlı değil).`); continue; }
      if (!Object.hasOwn(ASAMA, a.durum)) h.push(`${y}.asamalar.${id}.durum: "${a.durum}" geçersiz (izinli: ${Object.keys(ASAMA).join(', ')}).`);
      for (const alan of ['basladi', 'bitti']) if (a[alan] !== undefined) t(a[alan], `${y}.asamalar.${id}.${alan}`);
    }
    if (o.kapi) { dolu(o.kapi.ad, `${y}.kapi.ad`); dolu(o.kapi.sahip, `${y}.kapi.sahip`); t(o.kapi.bekleyen, `${y}.kapi.bekleyen`); }
  }
  return [...h, ...gbAyristir(gbMetin, bugun).hatalar];
}

// ---------- 3. hesapla ----------
function hesapla(v, gbMetin, bugun) {
  const gb = gbAyristir(gbMetin, bugun).satirlar;
  const oyunlar = v.oyunlar.map((o) => {
    const k = o.asamalar[o.konum];
    return {
      ...o, konumAd: v.hat.find((a) => a.id === o.konum).ad,
      kapidaGun: o.kapi ? gunFarki(bugun, o.kapi.bekleyen) : null,
      asamadaGun: k.basladi ? gunFarki(bugun, k.basladi) : null,
    };
  });
  const kapilar = oyunlar.filter((o) => o.kapi).sort((a, b) => b.kapidaGun - a.kapidaGun); // en uzun bekleyen üstte
  const adlar = [...new Set([...oyunlar.map((o) => o.ad), ...gb.map((g) => g.oyun)])];
  const gbOyun = adlar.map((ad) => { const s = gb.filter((g) => g.oyun === ad); return { ad, ...say(s, 'durum', GB_DURUM), toplam: s.length }; });
  const ozet = {
    aktif: oyunlar.filter((o) => o.durum === 'aktif').length, kapida: kapilar.length,
    pazar: oyunlar.filter((o) => ['M6-Web', 'M6-Unity'].some((id) => o.asamalar[id]?.durum === 'bitti')).length,
    gbToplam: gb.length, gbDurum: say(gb, 'durum', GB_DURUM), gbTur: say(gb, 'tur', GB_TUR),
  };
  return { v, bugun, oyunlar, kapilar, gbOyun, ozet };
}
const gbDurumMetni = (d) => Object.entries(GB_DURUM).map(([k, ad]) => `${ad} ${d[k]}`).join(' · ');
const gbTurMetni = (d) => Object.entries(GB_TUR).map(([k, ad]) => `${ad} ${d[k]}`).join(' · ');
const gbToplamSatiri = (m) => ({ ad: 'Toplam', ...m.ozet.gbDurum, toplam: m.ozet.gbToplam });

// Alan sözlüğü (md ve html ortak)
function sozluk(v) {
  return [
    ['guncelleme · guncelleyen', 'Verinin en son elle güncellendiği gün ve güncellemeyi yapan; veri neye dayanıyor (not).'],
    ['hat[] {id, ad}', `Hattın sıralı aşamaları: ${v.hat.map((a) => `${a.id} ${a.ad}`).join(' → ')}. Her oyunda hepsinin kaydı bulunur.`],
    ['oyunlar[] id · ad · mekanik · repo · kart', 'Oyunun kimliği, görünen adı, mekanik özeti, oyun reposu adı ve fabrikadaki durum kartının yolu.'],
    ['durum', `Oyunun genel durumu: ${Object.entries(OYUN_DURUM).map(([k, a]) => `${k} (${a})`).join(' · ')}.`],
    ['yesil_isik · skor', 'M2 yeşil ışık tarihi ve aday kartı skoru (varsa override notuyla).'],
    ['konum', 'Oyunun şu an bulunduğu aşama (hat id\'lerinden biri). Panoda çerçeveli hücredir.'],
    ['asamalar{<hat id>}', `Aşama kaydı: durum (${Object.entries(ASAMA).map(([k, a]) => `${k} = ${a.ac.toLocaleLowerCase('tr')}`).join(' · ')}), isteğe bağlı not, basladi, bitti.`],
    ['kapi {ad, sahip, bekleyen, onkosul}', 'Oyunu durduran insan kapısı: adı, sahibi, beklemeye başladığı gün ve açılması için ön koşul. Kapı yoksa boş.'],
    ['sonraki_adim · oldurme_kosulu · uyari[]', 'Oyunun sıradaki adımı, kayıtlı öldürme koşulu ve dikkat edilecek uyarılar.'],
    ['Hesaplanan: kapıda gün', 'Pano tarihi − kapi.bekleyen. Kapı yoksa boş.'],
    ['Hesaplanan: aşamada gün', 'Pano tarihi − konumdaki aşamanın basladi tarihi. basladi yoksa yazılmaz.'],
    ['Pazar testinden geçen', 'M6-Web ya da M6-Unity durumu "bitti" olan oyun sayısı.'],
  ];
}

// ---------- 4. markdown üret ----------
function mdUret(m) {
  const { v, bugun, oyunlar, kapilar, gbOyun, ozet } = m;
  const L = [];
  L.push('# Hat Panosu — Üretim Hattının Büyük Resmi', '',
    '> **ÜRETİLMİŞ DOSYA — elle düzenleme.** Kaynak: [hat-durumu.json](hat-durumu.json) · [geri-besleme.md](geri-besleme.md) · üretim: `node tools/pano.mjs` ([ADR-0008](../docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md))', '',
    `**Veri tarihi:** ${v.guncelleme} · **Pano tarihi:** ${bugun} · Görsel sürüm: [website/pano.html](../website/pano.html)`, '',
    `**Veri notu:** ${v.guncelleyen}`, '',
    '## Özet',
    `- Aktif oyun: ${ozet.aktif} · insan kapısında bekleyen: ${ozet.kapida} · pazar testinden geçen: ${ozet.pazar}`,
    `- Geri besleme: ${gbDurumMetni(ozet.gbDurum)}`, '',
    '## Hat',
    `| Oyun | ${v.hat.map((a) => a.id).join(' | ')} | Sıradaki kapı | Sahip | Kapıda |`,
    `|---|${v.hat.map(() => ':-:').join('|')}|---|---|--:|`);
  for (const o of oyunlar) {
    const hucre = v.hat.map((a) => { const s = ASAMA[o.asamalar[a.id].durum].emoji; return a.id === o.konum ? `[${s}]` : s; });
    L.push(`| ${mh(o.ad)} | ${hucre.join(' | ')} | ${o.kapi ? `${mh(o.kapi.ad)} | ${mh(o.kapi.sahip)} | ${gunMetni(o.kapidaGun)}` : '— | — | —'} |`);
  }
  L.push('', `${Object.values(ASAMA).map((a) => `${a.emoji} ${a.md}`).join(' · ')} · [ ] = oyunun şu anki konumu`, '',
    '## Bekleyen insan kapıları');
  if (!kapilar.length) L.push('Bekleyen insan kapısı yok.');
  kapilar.forEach((o, i) => L.push(`${i + 1}. **${mh(o.ad)}** — ${mh(o.kapi.ad)} · ${mh(o.kapi.sahip)} · ${gunMetni(o.kapidaGun)} (${o.kapi.bekleyen} tarihinden beri)${o.kapi.onkosul ? ` · ön koşul: ${mh(o.kapi.onkosul)}` : ''}`));
  L.push('', '## Oyunlar');
  for (const o of oyunlar) {
    L.push('', `### ${mh(o.ad)} — ${mh(o.mekanik)}`,
      `- Repo \`${o.repo}\` · [durum kartı](../${o.kart}) · yeşil ışık ${o.yesil_isik} · skor ${mh(o.skor)} · durum ${o.durum}`,
      `- Konum: ${o.konum} (${mh(o.konumAd)})${o.asamadaGun !== null ? ` — aşamada ${o.asamadaGun} gün` : ''}`,
      `- Sıradaki adım: ${mh(o.sonraki_adim)}`, `- Öldürme koşulu: ${mh(o.oldurme_kosulu)}`);
    if (o.uyari?.length) L.push('- Uyarılar:', ...o.uyari.map((u) => `  - ${mh(u)}`));
    L.push('', '| Aşama | Durum | Not |', '|---|---|---|');
    for (const a of v.hat) {
      const k = o.asamalar[a.id], ek = tarihEki(k), ad = `${a.id} ${a.ad}`;
      L.push(`| ${a.id === o.konum ? `**${mh(ad)}**` : mh(ad)} | ${ASAMA[k.durum].emoji} ${ASAMA[k.durum].md}${ek ? ` · ${ek}` : ''} | ${mh(k.not ?? '')} |`);
    }
  }
  L.push('', '## Geri besleme (oyun × durum)', '| Oyun | yeni | kabul | işlendi | red | toplam |', '|---|--:|--:|--:|--:|--:|');
  for (const g of [...gbOyun, gbToplamSatiri(m)]) {
    const r = [g.yeni, g.kabul, g.islendi, g.red, g.toplam].map((n) => (g.ad === 'Toplam' ? `**${n}**` : n));
    L.push(`| ${g.ad === 'Toplam' ? '**Toplam**' : mh(g.ad)} | ${r.join(' | ')} |`);
  }
  L.push('', `Tür: ${gbTurMetni(ozet.gbTur)}`, '', '## Alan sözlüğü');
  for (const [alan, aciklama] of sozluk(v)) L.push(`- \`${alan}\` — ${mh(aciklama)}`);
  return L.join('\n') + '\n';
}

// ---------- 5. html üret ----------
const CSS = `
:root{--p-ink:var(--ink,#0b1114);--p-paper:var(--paper,#f7f8f0);--p-mono:var(--mono,"DM Mono",ui-monospace,Menlo,monospace);--p-sans:"Manrope",system-ui,-apple-system,"Segoe UI",sans-serif;--p-amber:var(--amber,#e9a63b);--amber-dk:#8a5a16;--sage:#edf1e8;--card:#fdfefb;--line:#ccd7ca;--muted:#566660;--rust:#9a3a22}
*{box-sizing:border-box}html{color-scheme:light;-webkit-text-size-adjust:100%}
body{margin:0;background:var(--p-paper);color:var(--p-ink);font:14px/1.55 var(--p-sans)}
a{color:inherit}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.wrap{max-width:1240px;margin:0 auto;padding:0 16px}
.pano-top{background:var(--p-ink);color:var(--p-paper)}.pano-top .wrap{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:56px}
.pano-brand{display:flex;align-items:center;gap:10px;font:800 15px var(--p-sans);letter-spacing:.08em;text-decoration:none}.pano-brand b{color:var(--p-amber);font-weight:800}
.mark{display:flex;gap:3px;align-items:flex-end;height:18px}.mark i{display:block;width:4px;background:var(--p-amber)}.mark i:nth-child(1){height:10px}.mark i:nth-child(2){height:18px}.mark i:nth-child(3){height:14px}
.back{font:500 12px var(--p-mono);letter-spacing:.04em;text-decoration:none;border:1px solid #3b4b4f;padding:6px 10px;border-radius:3px;white-space:nowrap}.back:hover{border-color:var(--p-amber)}
.head{padding:28px 0 4px}.head h1{margin:0;font:800 30px/1.1 var(--p-sans);letter-spacing:-.04em}
.meta{margin:10px 0 0;font:12px/1.6 var(--p-mono);color:var(--muted)}.meta b{color:var(--p-ink);font-weight:500}.note{margin:4px 0 0;font-size:12px;color:var(--muted);max-width:90ch}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:22px 0 8px}
.stat{background:var(--card);border:1px solid var(--line);padding:16px 18px;min-width:0}.stat-n{display:block;font:500 40px/1 var(--p-mono);letter-spacing:-.04em}
.stat-l{display:block;margin-top:10px;font-weight:700;font-size:13px}.stat-s{display:block;margin-top:2px;font:11px/1.5 var(--p-mono);color:var(--muted)}.stat.warn .stat-n{color:var(--rust)}
section{margin:34px 0 0}h2{margin:0 0 4px;font:800 20px/1.2 var(--p-sans);letter-spacing:-.03em}.idx{display:block;font:11px var(--p-mono);letter-spacing:.12em;color:var(--amber-dk);margin-bottom:4px}.sub{margin:0 0 12px;font-size:13px;color:var(--muted)}
.board{position:relative;overflow-x:auto;max-width:100%;border:1px solid var(--line);background:var(--card)}
.board table{border-collapse:separate;border-spacing:0;width:100%;min-width:1180px}
.board th,.board td{padding:6px 4px;vertical-align:middle}.board thead th{padding:10px 4px;border-bottom:1px solid var(--line);font:500 11px var(--p-mono);text-align:center;white-space:nowrap}
.board thead th small{display:block;margin-top:2px;font:600 10px var(--p-sans);color:var(--muted)}
.board tbody tr+tr>*{border-top:1px solid var(--sage)}
.board th[scope=row],.board thead th:first-child{position:sticky;left:0;z-index:1;background:var(--card);text-align:left;padding-left:12px;min-width:128px;border-right:1px solid var(--line)}
.board th[scope=row] a{font-weight:800;font-size:14px;text-decoration:none}.board th[scope=row] small{display:block;font:11px var(--p-mono);color:var(--muted)}
.cell{display:grid;place-items:center;height:42px;min-width:64px;border:1px solid transparent;border-radius:4px;font:700 11.5px var(--p-sans);text-align:center}
.cell.konum{box-shadow:0 0 0 2px var(--p-ink);position:relative}
.s-bitti{background:#dcebd9;color:#25512f;border-color:#9fc19c}.s-suruyor{background:#f8e7bd;color:#6e4408;border-color:#d6aa55}
.s-kapida{background:var(--rust);color:#fff8ee;border-color:var(--rust)}.s-baslamadi{background:#eef1e8;color:var(--muted);border-color:#d5ddd1;font-weight:500}
.s-atlandi{background:repeating-linear-gradient(135deg,#e2e5dd 0 5px,#eceee7 5px 10px);color:#46534e;border:1px dashed #98a39b}
.kapi{min-width:230px;padding:6px 12px 6px 10px!important;border-left:1px solid var(--sage)}.k-ad{display:block;font-size:12px;font-weight:600;line-height:1.35}.k-alt{display:block;margin-top:2px;font:11px var(--p-mono);color:var(--muted)}.k-alt b{color:var(--rust);font-weight:500;font-size:12px}
.legend{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-top:12px;font:12px var(--p-mono);color:var(--muted)}
.chip{display:inline-block;padding:2px 8px;border:1px solid transparent;border-radius:3px;font:700 11px var(--p-sans);white-space:nowrap}.chip.konum{background:var(--card);border:2px solid var(--p-ink);color:var(--p-ink)}
.gates{list-style:none;margin:0;padding:0;display:grid;gap:8px}.gates li{display:grid;grid-template-columns:104px 1fr;gap:14px;background:var(--card);border:1px solid var(--line);padding:12px 16px}
.g-days{font:500 34px/1 var(--p-mono);letter-spacing:-.04em;color:var(--rust)}.g-days small{display:block;margin-top:4px;font:11px var(--p-mono);letter-spacing:0;color:var(--muted)}
.g-body{min-width:0}.g-body strong{font-weight:800}.g-body p{margin:3px 0 0;font-size:12.5px;color:var(--muted)}.bar{display:block;height:4px;background:var(--sage);margin-top:8px}.bar i{display:block;height:100%;background:var(--rust)}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:12px}
.card{background:var(--card);border:1px solid var(--line);padding:18px;min-width:0}.card h3{margin:0;font:800 18px/1.2 var(--p-sans);letter-spacing:-.03em}.card .mek{margin:2px 0 10px;font-size:12.5px;color:var(--muted)}
.card dl{display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:0 0 10px;font-size:12.5px}.card dt{font:11px var(--p-mono);color:var(--muted);padding-top:1px}.card dd{margin:0;min-width:0;overflow-wrap:anywhere}
.card h4{margin:12px 0 2px;font:500 11px var(--p-mono);letter-spacing:.08em;text-transform:uppercase;color:var(--amber-dk)}.card p{margin:0;font-size:13px}
.card ul{margin:2px 0 0;padding:0;list-style:none}.card li{margin-top:4px;padding:5px 9px;border-left:3px solid var(--p-amber);background:#fbf3e0;font-size:12.5px}
details{margin-top:12px;border-top:1px solid var(--sage);padding-top:8px}summary{cursor:pointer;font:500 12px var(--p-mono);color:var(--muted)}
.mini{width:100%;border-collapse:collapse;margin-top:6px;font-size:12px}.mini td{padding:5px 6px 5px 0;vertical-align:top;border-top:1px solid var(--sage)}.mini td:first-child{white-space:nowrap;font:500 11px var(--p-mono)}.mini .konum td:first-child{font-weight:700}
.tbl{position:relative;overflow-x:auto;max-width:100%;border:1px solid var(--line);background:var(--card)}.tbl table{width:100%;border-collapse:collapse}
.tbl th,.tbl td{padding:8px 12px;text-align:right;border-top:1px solid var(--sage);font:13px var(--p-mono)}.tbl thead th{border-top:0;font-weight:500;color:var(--muted);border-bottom:1px solid var(--line)}.tbl th:first-child,.tbl td:first-child{text-align:left;font-family:var(--p-sans);font-weight:700}.tbl tfoot td{font-weight:500;border-top:1px solid var(--line);background:var(--sage)}
.tur{margin:10px 0 0;font:12px var(--p-mono);color:var(--muted)}
.soz dl{display:grid;grid-template-columns:minmax(150px,max-content) 1fr;gap:6px 18px;margin:8px 0 0;font-size:12.5px}.soz dt{font:11.5px var(--p-mono);color:var(--amber-dk);overflow-wrap:anywhere}.soz dd{margin:0}
footer{margin-top:44px;background:var(--p-ink);color:#9ba8a6}footer .wrap{padding-top:18px;padding-bottom:18px;font:11px/1.6 var(--p-mono)}
@media(max-width:900px){.stats{grid-template-columns:repeat(2,1fr)}.soz dl{grid-template-columns:1fr;gap:0}.soz dd{margin-bottom:8px}}
@media(max-width:480px){.tbl th,.tbl td{padding:8px 6px;font-size:12px}.head h1{font-size:25px}.stat{padding:12px 14px}.stat-n{font-size:32px}.gates li{grid-template-columns:1fr;gap:8px}.card{padding:14px}}
`;

function htmlUret(m) {
  const { v, bugun, oyunlar, kapilar, gbOyun, ozet } = m;
  const enUzun = Math.max(1, ...kapilar.map((o) => o.kapidaGun));
  const stat = (n, l, s, sinif = '') => `<div class="stat ${sinif}"><span class="stat-n">${n}</span><span class="stat-l">${e(l)}</span><span class="stat-s">${e(s)}</span></div>`;
  const baslik = (idx, ad, alt = '') => `<span class="idx">${idx}</span><h2>${e(ad)}</h2>${alt ? `<p class="sub">${e(alt)}</p>` : ''}`;
  const rozet = (d) => `<span class="chip s-${d}">${ASAMA[d].rozet}</span>`;

  const hucre = (o, a) => {
    const k = o.asamalar[a.id], s = ASAMA[k.durum], konum = a.id === o.konum;
    const ipucu = [`${a.id} ${a.ad}: ${s.ac}`, tarihEki(k), k.not].filter(Boolean).join(' — ');
    return `<td><div class="cell s-${k.durum}${konum ? ' konum' : ''}" title="${e(ipucu)}"><span aria-hidden="true">${s.hucre}</span><span class="sr">${e(s.ac)}${konum ? ', güncel konum' : ''}</span></div></td>`;
  };
  const satir = (o) => `<tr><th scope="row"><a href="#oyun-${e(o.id)}">${e(o.ad)}</a><small>${e(o.durum)} · ${e(o.konum)}</small></th>${v.hat.map((a) => hucre(o, a)).join('')}` +
    `<td class="kapi">${o.kapi ? `<span class="k-ad">${e(o.kapi.ad)}</span><span class="k-alt">${e(o.kapi.sahip)} · <b>${gunMetni(o.kapidaGun)}</b></span>` : '<span class="k-alt">Kapıda değil</span>'}</td></tr>`;
  const tahta = `<div class="board" tabindex="0" role="region" aria-label="Hat tahtası (yatay kaydırılabilir)"><table><caption class="sr">Oyun × aşama durumu</caption>` +
    `<thead><tr><th scope="col">Oyun</th>${v.hat.map((a) => `<th scope="col">${e(a.id)}<small>${e(a.ad)}</small></th>`).join('')}<th scope="col">Sıradaki kapı</th></tr></thead>` +
    `<tbody>${oyunlar.map(satir).join('')}</tbody></table></div>`;
  const lejant = `<div class="legend">${Object.keys(ASAMA).map(rozet).join('')}<span><span class="chip konum">Çerçeveli</span> oyunun şu anki konumu</span><span>Hücre üstüne gelince not görünür; tüm notlar oyun kartlarında.</span></div>`;

  const kapiListesi = kapilar.length ? `<ol class="gates">${kapilar.map((o) => `<li><div class="g-days">${o.kapidaGun}<small>gün bekliyor</small></div><div class="g-body">` +
    `<strong>${e(o.ad)}</strong> — ${e(o.kapi.ad)} · ${e(o.kapi.sahip)} · ${e(o.kapi.bekleyen)} tarihinden beri` +
    `${o.kapi.onkosul ? `<p>Ön koşul: ${e(o.kapi.onkosul)}</p>` : ''}<span class="bar"><i style="width:${Math.round((o.kapidaGun / enUzun) * 100)}%"></i></span></div></li>`).join('')}</ol>` : '<p class="sub">Bekleyen insan kapısı yok.</p>';

  const kart = (o) => {
    const dl = [['repo', `<code>${e(o.repo)}</code>`], ['kart', `<a href="../${e(o.kart)}">${e(o.kart)}</a>`], ['yeşil ışık', e(o.yesil_isik)], ['skor', e(o.skor)], ['durum', `${e(o.durum)} — ${e(OYUN_DURUM[o.durum])}`],
      ['konum', `<b>${e(o.konum)}</b> (${e(o.konumAd)})${o.asamadaGun !== null ? ` — aşamada ${o.asamadaGun} gün` : ''}`]];
    const notlar = v.hat.map((a) => { const k = o.asamalar[a.id], ek = tarihEki(k);
      return `<tr${a.id === o.konum ? ' class="konum"' : ''}><td>${e(a.id)} ${e(a.ad)}</td><td>${rozet(k.durum)}</td><td>${[ek, k.not].filter(Boolean).map(e).join(' — ')}</td></tr>`; }).join('');
    return `<article class="card" id="oyun-${e(o.id)}"><h3>${e(o.ad)}</h3><p class="mek">${e(o.mekanik)}</p>` +
      `<dl>${dl.map(([k, d]) => `<dt>${k}</dt><dd>${d}</dd>`).join('')}</dl>` +
      `<h4>Sıradaki adım</h4><p>${e(o.sonraki_adim)}</p><h4>Öldürme koşulu</h4><p>${e(o.oldurme_kosulu)}</p>` +
      `${o.uyari?.length ? `<h4>Uyarılar</h4><ul>${o.uyari.map((u) => `<li>${e(u)}</li>`).join('')}</ul>` : ''}` +
      `<details><summary>Aşama notları (${v.hat.length})</summary><table class="mini"><tbody>${notlar}</tbody></table></details></article>`;
  };

  const gbSatir = (g, ilk = 'td') => `<tr><${ilk === 'th' ? 'th scope="row"' : 'td'}>${e(g.ad)}</${ilk === 'th' ? 'th' : 'td'}>${[g.yeni, g.kabul, g.islendi, g.red, g.toplam].map((n) => `<td>${n}</td>`).join('')}</tr>`;
  const gbTablo = `<div class="tbl"><table><thead><tr><th scope="col">Oyun</th>${Object.values(GB_DURUM).map((d) => `<th scope="col">${d}</th>`).join('')}<th scope="col">toplam</th></tr></thead>` +
    `<tbody>${gbOyun.map((g) => gbSatir(g, 'th')).join('')}</tbody><tfoot>${gbSatir(gbToplamSatiri(m))}</tfoot></table></div><p class="tur">Tür: ${e(gbTurMetni(ozet.gbTur))}</p>`;

  const enUzunKapi = kapilar[0];
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#0b1114">
<meta name="description" content="GameFactory hat panosu: hangi oyun hangi aşamada, hangi insan kapısında kaç gündür bekliyor.">
<title>Hat Panosu — GameFactory üretim hattı · ${e(bugun)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./styles.css">
<style>${CSS}</style>
</head>
<body>
<header class="pano-top"><div class="wrap">
<a class="pano-brand" href="./index.html" aria-label="GameFactory metodoloji sayfası"><span class="mark"><i></i><i></i><i></i></span><span>GAME<b>FACTORY</b></span></a>
<a class="back" href="./index.html">← Metodoloji</a>
</div></header>
<main class="wrap">
<div class="head"><h1>Hat Panosu</h1>
<p class="meta"><b>Veri tarihi</b> ${e(v.guncelleme)} · <b>Pano tarihi</b> ${e(bugun)} · <a href="../ops/hat-panosu.md">metin sürümü</a></p>
<p class="note">Veri notu: ${e(v.guncelleyen)}</p></div>
<div class="stats">
${stat(ozet.aktif, 'Aktif oyun', `toplam ${oyunlar.length} oyun`)}
${stat(ozet.kapida, 'İnsan kapısında bekleyen', enUzunKapi ? `en uzun: ${enUzunKapi.ad}, ${gunMetni(enUzunKapi.kapidaGun)}` : 'bekleyen kapı yok', ozet.kapida ? 'warn' : '')}
${stat(ozet.pazar, 'Pazar testinden geçen', 'M6-Web ya da M6-Unity bitti')}
${stat(`${ozet.gbDurum.yeni}<span style="font-size:.55em;color:var(--muted)"> / ${ozet.gbToplam}</span>`, 'Geri besleme: yeni / toplam', gbDurumMetni(ozet.gbDurum))}
</div>
<section>${baslik('01 / HAT', 'Hat tahtası', 'Satır oyun, sütun aşama. Durum hem renk hem metinle yazılır.')}${tahta}${lejant}</section>
<section>${baslik('02 / KAPILAR', 'Bekleyen insan kapıları', 'En uzun bekleyen üstte; eşik yok, hepsi listelenir.')}${kapiListesi}</section>
<section>${baslik('03 / OYUNLAR', 'Oyunlar')}<div class="cards">${oyunlar.map(kart).join('')}</div></section>
<section>${baslik('04 / GERİ BESLEME', 'Geri besleme (oyun × durum)', 'Kaynak: ops/geri-besleme.md')}${gbTablo}</section>
<section class="soz"><details><summary>Alan sözlüğü</summary><dl>${sozluk(v).map(([a, d]) => `<dt>${e(a)}</dt><dd>${e(d)}</dd>`).join('')}</dl></details></section>
</main>
<footer><div class="wrap">Üretilmiş sayfa — kaynak ops/hat-durumu.json · pano tarihi ${e(bugun)}</div></footer>
</body>
</html>
`;
}

// ---------- 6. yaz + ana akış ----------
function main() {
  const arg = argumanlar(process.argv.slice(2));
  const bugun = arg.tarih ?? bugunYerel();
  const { veri, gb } = oku();
  const hatalar = dogrula(veri, gb, bugun);
  if (hatalar.length) {
    console.error(`Doğrulama başarısız (${hatalar.length} hata); hiçbir dosya yazılmadı:\n${hatalar.map((x) => `  - ${x}`).join('\n')}`);
    process.exit(1);
  }
  const m = hesapla(veri, gb, bugun), z = m.ozet, uzun = m.kapilar[0];
  const satirlar = [
    `Aktif oyun ${z.aktif} · kapıda bekleyen ${z.kapida} · pazar testinden geçen ${z.pazar} (pano tarihi ${bugun})`,
    `Geri besleme ${z.gbToplam}: ${gbDurumMetni(z.gbDurum)}`,
    uzun ? `En uzun bekleyen kapı: ${uzun.ad} — ${uzun.kapi.ad} · ${gunMetni(uzun.kapidaGun)}` : 'Bekleyen insan kapısı yok.',
  ];
  if (arg.kontrol) { console.log(['Doğrulama tamam; dosya yazılmadı (--kontrol).', ...satirlar].join('\n')); return; }
  writeFileSync(YOL.md, mdUret(m));
  writeFileSync(YOL.html, htmlUret(m));
  console.log(['Hat panosu üretildi.', ...satirlar, 'Yazıldı: ops/hat-panosu.md · website/pano.html'].join('\n'));
}
try { main(); } catch (x) { console.error(`Hata: ${x.message}`); process.exit(1); }
