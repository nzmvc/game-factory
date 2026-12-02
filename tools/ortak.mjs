// tools/ortak.mjs — karar.mjs ve dogrula.mjs'in paylaştığı yardımcılar (ADR-0010). Oyun kodu değildir.
// İçerik: (1) en küçük JSON Schema doğrulayıcı  (2) katı YAML alt kümesi ayrıştırıcı  (3) eşik / tarih / test / completion yardımcıları
// Bağımlılık yok (Node >= 18). Desteklenmeyen şema anahtarı ya da YAML yapısı SESSİZCE GEÇİLMEZ; hata verir.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const KOK = join(dirname(fileURLToPath(import.meta.url)), '..');
export const jsonOkuYol = (yol, ad = yol) => {
  try { return JSON.parse(readFileSync(yol, 'utf8')); }
  catch (x) { throw new Error(`${ad} okunamadı ya da JSON değil: ${x.message}`); }
};
export const jsonOku = (goreli) => jsonOkuYol(join(KOK, goreli), goreli);
export const esiklerYukle = () => jsonOku('ops/esikler.json');
export const kapiBul = (E, id) => E.kapilar.find((k) => k.id === id);
export const gecerliTarih = (t) => {
  if (typeof t !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t)) return false;
  const [y, a, g] = t.split('-').map(Number);
  return new Date(Date.UTC(y, a - 1, g)).toISOString().slice(0, 10) === t;
};
const TR = { ı: 'i', İ: 'i', ş: 's', Ş: 's', ğ: 'g', Ğ: 'g', ü: 'u', Ü: 'u', ö: 'o', Ö: 'o', ç: 'c', Ç: 'c' };
export const katla = (s) => String(s).replace(/[ıİşŞğĞüÜöÖçÇ]/g, (c) => TR[c]).toLowerCase().trim(); // "düşük" ≡ "dusuk"

// ---------- 1. JSON Schema alt kümesi ----------
const BILINEN = new Set(['type', 'required', 'properties', 'additionalProperties', 'enum', 'const', 'items', 'minItems', 'maxItems',
  'uniqueItems', 'minimum', 'maximum', 'exclusiveMinimum', 'pattern', 'minLength', 'maxLength', 'format', 'anyOf', '$ref']);
const NOT = new Set(['$schema', '$id', 'title', 'description', 'default', 'examples', '$comment', '$defs']);
const tipUygun = (t, v) => t === 'null' ? v === null : t === 'array' ? Array.isArray(v)
  : t === 'object' ? v !== null && typeof v === 'object' && !Array.isArray(v) : t === 'integer' ? Number.isInteger(v)
  : t === 'number' ? typeof v === 'number' && Number.isFinite(v) : typeof v === t;
const tipAdi = (v) => v === null ? 'null' : Array.isArray(v) ? 'dizi' : typeof v === 'object' ? 'nesne' : typeof v === 'string' ? 'metin' : typeof v === 'number' ? 'sayı' : String(typeof v);
const goster = (v) => typeof v === 'string' ? `"${v}"` : JSON.stringify(v);

// Dönüş: [{ yol, mesaj }]. Yol biçimi: a.b[0].c (kök = ""). Şema yapısı desteklenmiyorsa Error fırlatır.
export function semaDogrula(sema, veri) {
  const hatalar = [];
  const ekle = (yol, mesaj) => hatalar.push({ yol, mesaj });
  const git = (s, v, yol) => {
    if (s.$ref !== undefined) {
      const m = /^#\/\$defs\/([\w-]+)$/.exec(s.$ref), h = m && sema.$defs?.[m[1]];
      if (!h) throw new Error(`Şemada çözülemeyen ya da desteklenmeyen $ref: ${s.$ref}`);
      return git(h, v, yol);
    }
    for (const k of Object.keys(s)) if (!BILINEN.has(k) && !NOT.has(k) && !k.startsWith('x-')) throw new Error(`Şemada desteklenmeyen anahtar: "${k}" (${yol || 'kök'})`);
    if (s.type !== undefined) {
      const tipler = [].concat(s.type);
      if (!tipler.some((t) => tipUygun(t, v))) return ekle(yol, `tür ${tipler.join(' | ')} olmalı, ${tipAdi(v)} geldi`);
    }
    if (s.anyOf) {
      const uyar = s.anyOf.some((a) => { const n = hatalar.length; git(a, v, yol); const ok = hatalar.length === n; hatalar.length = n; return ok; });
      if (!uyar) ekle(yol, `izinli şekillerden hiçbirine uymuyor (${s.anyOf.map((a) => a.$ref?.split('/').pop() ?? a.type).join(' | ')})`);
    }
    if (s.enum && !s.enum.some((e) => e === v)) ekle(yol, `${goster(v)} izinli değil (izinli: ${s.enum.join(', ')})`);
    if (s.const !== undefined && v !== s.const) ekle(yol, `${goster(s.const)} olmalı, ${goster(v)} geldi`);
    if (typeof v === 'string') {
      if (s.minLength !== undefined && v.length < s.minLength) ekle(yol, `en az ${s.minLength} karakter olmalı`);
      if (s.maxLength !== undefined && v.length > s.maxLength) ekle(yol, `en çok ${s.maxLength} karakter olmalı`);
      if (s.pattern !== undefined && !new RegExp(s.pattern, 'u').test(v)) ekle(yol, `${goster(v)} deseni sağlamıyor: ${s.pattern}`);
      if (s.format === 'date' && !gecerliTarih(v)) ekle(yol, `${goster(v)} geçerli bir tarih değil (biçim YYYY-AA-GG)`);
      if (s.format !== undefined && s.format !== 'date') throw new Error(`Şemada desteklenmeyen format: ${s.format}`);
    }
    if (typeof v === 'number') {
      if (s.minimum !== undefined && v < s.minimum) ekle(yol, `${v} < en az ${s.minimum}`);
      if (s.maximum !== undefined && v > s.maximum) ekle(yol, `${v} > en çok ${s.maximum}`);
      if (s.exclusiveMinimum !== undefined && v <= s.exclusiveMinimum) ekle(yol, `${v} değeri ${s.exclusiveMinimum} değerinden büyük olmalı`);
    }
    if (Array.isArray(v)) {
      if (s.minItems !== undefined && v.length < s.minItems) ekle(yol, `en az ${s.minItems} öğe olmalı (${v.length} var)`);
      if (s.maxItems !== undefined && v.length > s.maxItems) ekle(yol, `en çok ${s.maxItems} öğe olmalı (${v.length} var)`);
      if (s.uniqueItems && new Set(v.map((x) => JSON.stringify(x))).size !== v.length) ekle(yol, 'öğeler benzersiz olmalı');
      if (s.items) v.forEach((x, i) => git(s.items, x, `${yol}[${i}]`));
    }
    if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
      for (const r of s.required ?? []) if (!Object.hasOwn(v, r)) ekle(yol ? `${yol}.${r}` : r, 'zorunlu alan eksik');
      const ozellik = s.properties ?? {};
      for (const [k, x] of Object.entries(v)) {
        const y = yol ? `${yol}.${k}` : k;
        if (Object.hasOwn(ozellik, k)) git(ozellik[k], x, y);
        else if (s.additionalProperties === false) ekle(y, 'şemada tanımlı olmayan alan (yazım hatası?)');
        else if (s.additionalProperties && typeof s.additionalProperties === 'object') git(s.additionalProperties, x, y);
      }
    }
  };
  git(sema, veri, '');
  return hatalar;
}

// ---------- 2. Katı YAML alt kümesi ----------
// Desteklenen: iç içe eşlemler, blok listeler ("- x", "- anahtar: x" ile eşleme öğeleri), tek satırlık [a, b] listeler, {} ,
// tırnaklı ("..." \n \t \" \\ \uXXXX; '...' ile '' kaçışı) ve düz skalerler, sayı, true/false, null/~/boş, # yorumlar.
// Desteklenmeyen (hata verir): çapa/takma ad/etiket, | > blok metin, çok satırlı skaler, akış eşlemi, iç içe liste, TAB girinti, yinelenen anahtar.
const yHata = (no, m) => new Error(`YAML satır ${no}: ${m}`);
const LISTE = /^-(\s|$)/;
const ANAHTAR = /^("(?:[^"\\]|\\.)*"|'(?:[^']|'')*'|[A-Za-z0-9_][A-Za-z0-9_. -]*?)\s*:(?:\s+(.*))?$/;
const KACIS = { n: '\n', t: '\t', '"': '"', '\\': '\\', '/': '/' };

function tirnakli(s, no) { // s[0] tırnak; [değer, bitişIndeksi]
  const q = s[0]; let out = '';
  for (let i = 1; i < s.length; i++) {
    const c = s[i];
    if (q === '"' && c === '\\') {
      const n = s[++i];
      if (n === 'u') { const h = s.slice(i + 1, i + 5); if (!/^[0-9a-fA-F]{4}$/.test(h)) throw yHata(no, 'geçersiz \\u kaçışı'); out += String.fromCharCode(parseInt(h, 16)); i += 4; }
      else if (n !== undefined && Object.hasOwn(KACIS, n)) out += KACIS[n];
      else throw yHata(no, `desteklenmeyen kaçış: \\${n ?? ''}`);
    } else if (q === "'" && c === "'" && s[i + 1] === "'") { out += "'"; i++; }
    else if (c === q) return [out, i + 1];
    else out += c;
  }
  throw yHata(no, 'kapanmamış tırnak (çok satırlı tırnaklı metin desteklenmiyor)');
}
function sonrasiBos(kalan, no) {
  const k = kalan.trim();
  if (k && !(k.startsWith('#') && /^\s/.test(kalan))) throw yHata(no, `değerden sonra beklenmeyen metin: ${k.slice(0, 30)}`);
}
function duzSkaler(s, no) {
  const c = s.search(/(^|\s)#/); if (c >= 0) s = s.slice(0, c);
  s = s.trim();
  if (/^[&*!|>%@`]/.test(s)) throw yHata(no, `desteklenmeyen YAML yapısı "${s.slice(0, 12)}" (çapa, takma ad, etiket, blok metin yok)`);
  if (/:(\s|$)/.test(s)) throw yHata(no, 'düz değerin içinde ": " var; değeri tırnağa al (iç içe eşleme tek satırda desteklenmez)');
  if (s === '' || s === 'null' || s === '~') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+$/.test(s) || /^-?\d+\.\d+$/.test(s)) return Number(s);
  return s;
}
function akisListe(s, no) { // s "[" ile başlar
  const out = []; let i = 1;
  for (;;) {
    while (s[i] === ' ') i++;
    if (s[i] === undefined) throw yHata(no, 'kapanmamış "["');
    if (s[i] === ']') { sonrasiBos(s.slice(i + 1), no); return out; }
    if (s[i] === '"' || s[i] === "'") { const [d, b] = tirnakli(s.slice(i), no); out.push(d); i += b; }
    else {
      const j = s.slice(i).search(/[,\]]/); if (j < 0) throw yHata(no, 'kapanmamış "["');
      const ham = s.slice(i, i + j); if (/[\[{]/.test(ham)) throw yHata(no, 'iç içe akış (flow) yapısı desteklenmiyor');
      out.push(duzSkaler(ham, no)); i += j;
    }
    while (s[i] === ' ') i++;
    if (s[i] === ',') i++; else if (s[i] !== ']') throw yHata(no, 'akış listesinde "," ya da "]" bekleniyordu');
  }
}
function skaler(s, no) {
  s = s.trim();
  if (s[0] === '"' || s[0] === "'") { const [d, b] = tirnakli(s, no); sonrasiBos(s.slice(b), no); return d; }
  if (s[0] === '[') return akisListe(s, no);
  if (s[0] === '{') { if (/^\{\s*\}\s*(#.*)?$/.test(s)) return {}; throw yHata(no, 'akış eşlemi ({a: b}) desteklenmiyor; blok eşleme yaz'); }
  return duzSkaler(s, no);
}

// Dönüş: { veri, satirlar: Map(yol -> satır no) }. ofset: dosya içindeki satır kayması (ön bilgi için 1).
export function yamlAyristir(metin, ofset = 0) {
  const sat = [];
  metin.split(/\r?\n/).forEach((ham, i) => {
    const no = i + 1 + ofset;
    if (/^\s*(#.*)?$/.test(ham)) return;
    if (/^ *\t/.test(ham)) throw yHata(no, 'girintide TAB var; yalnız boşluk kullanılır');
    if (/^(---|\.\.\.)\s*$/.test(ham)) throw yHata(no, 'belge ayırıcı (---, ...) desteklenmiyor; tek belge olmalı');
    const gir = ham.length - ham.trimStart().length;
    sat.push({ gir, t: ham.slice(gir).trimEnd(), no });
  });
  const satirlar = new Map();
  const alt = (yol, k) => typeof k === 'number' ? `${yol}[${k}]` : yol ? `${yol}.${k}` : k;
  let p = 0;
  const blok = (gir, yol) => LISTE.test(sat[p].t) ? liste(gir, yol) : esleme(gir, yol);
  const artik = (gir) => { if (p < sat.length && sat[p].gir > gir) throw yHata(sat[p].no, 'beklenmeyen girinti (çok satırlı değer ya da hatalı hiza)'); };
  function esleme(gir, yol) {
    const o = {};
    while (p < sat.length && sat[p].gir === gir && !LISTE.test(sat[p].t)) {
      const { t, no } = sat[p], m = ANAHTAR.exec(t);
      if (!m) throw yHata(no, `"anahtar: değer" biçimi bekleniyordu: ${t.slice(0, 40)}`);
      const k = m[1][0] === '"' || m[1][0] === "'" ? tirnakli(m[1], no)[0] : m[1].trim();
      if (Object.hasOwn(o, k)) throw yHata(no, `yinelenen anahtar: ${k}`);
      const y = alt(yol, k); satirlar.set(y, no); p++;
      const rest = (m[2] ?? '').trim();
      if (rest === '' || rest.startsWith('#')) {
        const n = sat[p];
        o[k] = n && n.gir > gir ? blok(n.gir, y) : n && n.gir === gir && LISTE.test(n.t) ? liste(gir, y) : null;
      } else o[k] = skaler(rest, no);
    }
    artik(gir);
    return o;
  }
  function liste(gir, yol) {
    const a = [];
    while (p < sat.length && sat[p].gir === gir && LISTE.test(sat[p].t)) {
      const { t, no } = sat[p], rest = t.slice(1).trimStart(), y = alt(yol, a.length);
      satirlar.set(y, no);
      if (rest === '' || rest.startsWith('#')) { p++; const n = sat[p]; a.push(n && n.gir > gir ? blok(n.gir, y) : null); }
      else if (LISTE.test(rest)) throw yHata(no, 'iç içe liste ("- - ") desteklenmiyor');
      else if (ANAHTAR.test(rest)) { const k = gir + t.length - rest.length; sat[p] = { gir: k, t: rest, no }; a.push(esleme(k, y)); }
      else { p++; a.push(skaler(rest, no)); }
    }
    artik(gir);
    return a;
  }
  if (!sat.length) return { veri: null, satirlar };
  const veri = blok(sat[0].gir, '');
  if (p < sat.length) throw yHata(sat[p].no, 'beklenmeyen satır ya da girinti');
  return { veri, satirlar };
}
export function onBilgi(md) { // "---" ile başlayan Markdown'ın YAML ön bilgisi; yoksa null
  const s = md.split(/\r?\n/);
  if (s[0].trim() !== '---') return null;
  const j = s.findIndex((x, i) => i > 0 && x.trim() === '---');
  if (j < 0) throw new Error('YAML ön bilgisi kapanmamış (ikinci "---" yok)');
  return { yaml: s.slice(1, j).join('\n'), ofset: 1 };
}

// ---------- 3. Completion score (schemas/README.md formülü) ----------
// zorunlu alan kümesi: gamebrief şemasındaki x-completion-bolumleri bölümlerinin `required` listeleri; dolu = boş olmayan.
const doluMu = (v, s) => v !== null && v !== undefined && (typeof v === 'string' ? v.trim() !== '' : Array.isArray(v) ? v.length > 0
  : typeof v === 'object' ? Object.keys(v).length > 0 && (s?.required ?? []).every((k) => doluMu(v[k], s.properties?.[k])) : true);
export function completionHesapla(brief, sema) {
  let zorunlu = 0, dolu = 0; const eksik = [];
  for (const b of sema['x-completion-bolumleri']) {
    for (const k of sema.properties[b].required) {
      zorunlu++;
      if (doluMu(brief?.[b]?.[k], sema.properties[b].properties?.[k])) dolu++; else eksik.push(`${b}.${k}`);
    }
  }
  return { zorunlu, dolu, eksik, score: Math.round((100 * dolu) / zorunlu) };
}

// ---------- 4. test-sonucu anlamsal denetimi (şemanın ifade edemediği tutarlılıklar) ----------
export function testAnlamsal(t, E) {
  const hatalar = [], uyarilar = [], idler = E.metrikler.map((m) => m.id);
  const plan = t.plan ?? {}, o = t.olcum ?? {}, olc = plan.olculecek ?? [];
  for (const [i, x] of (plan.tahmin ?? []).entries()) {
    if (!olc.includes(x.metrik)) hatalar.push(`plan.tahmin[${i}]: "${x.metrik}" plan.olculecek içinde değil.`);
    if (x.alt > x.ust) hatalar.push(`plan.tahmin[${i}]: alt (${x.alt}) üst (${x.ust}) değerinden büyük.`);
  }
  const alternatifler = E.metrikler.filter((m) => olc.includes(m.id) && m.alternatif).map((m) => m.alternatif.metrik);
  for (const [id, v] of Object.entries(o.degerler ?? {})) {
    if (!idler.includes(id)) hatalar.push(`olcum.degerler: "${id}" bilinmeyen metrik (bilinen: ${idler.join(', ')}).`);
    else if (v !== null && !olc.includes(id) && !alternatifler.includes(id)) uyarilar.push(`olcum.degerler.${id} plan.olculecek içinde yok; karara katılmaz.`);
  }
  const ta = o.tarih_araligi;
  if (ta && ta.bas > ta.bit) hatalar.push(`olcum.tarih_araligi: bas (${ta.bas}) bit (${ta.bit}) tarihinden sonra.`);
  if (ta && plan.yazildi > ta.bas) uyarilar.push(`plan.yazildi (${plan.yazildi}) ölçüm başlangıcından (${ta.bas}) sonra: plan testten ÖNCE yazılmalı (ops/esikler.md "Okuma kuralı").`);
  if (Object.values(o.degerler ?? {}).some((v) => v !== null) && !o.kaynak) uyarilar.push('olcum.kaynak yok: kaynaksız sayı karara girmemeli.');
  if (o.harcama > 0 && !t.onay?.butce) uyarilar.push('olcum.harcama > 0 ama onay.butce yok (bütçe onayı olmadan harcama başlamaz).');
  if (o.harcama > plan.butce_tavani?.tutar) uyarilar.push(`olcum.harcama (${o.harcama}) plan.butce_tavani.tutar (${plan.butce_tavani.tutar}) değerini aşıyor.`);
  for (const [i, k] of (o.kreatifler ?? []).entries()) {
    const ctr = (100 * k.tiklama) / k.gosterim;
    if (k.gosterim > 0 && Math.abs(ctr - k.ctr) > 0.05) uyarilar.push(`olcum.kreatifler[${i}] (${k.ad}): ctr ${k.ctr} ama tiklama/gosterim = ${ctr.toFixed(2)}.`);
  }
  return { hatalar, uyarilar };
}
