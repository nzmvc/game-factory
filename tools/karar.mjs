#!/usr/bin/env node
// tools/karar.mjs — Eşik karşılaştırma ve ÖNERİ (ADR-0010). Karar vermez; nihai karar Nazım'ındır. Oyun kodu değildir.
// Okur:   ops/esikler.json (tek sayı kaynağı) · schemas/*.json · games/<oyun>/test/*.test.json
// Yazar:  yalnız --uret ile ops/esikler.md içindeki üç üretilmiş tablo
// Çalıştırma (her dizinden):
//   node tools/karar.mjs <test-sonucu.json> [--json]          eşik karşılaştırma + öneri (okunur metin ya da karar-raporu.v1 JSON)
//   node tools/karar.mjs --cetvel okunabilirlik=5,maliyet=4,juice=4,reklam=5,rekabet=1,trend=5   M2 cetvel toplamı + veto
//   node tools/karar.mjs --uret                               ops/esikler.md tablolarını esikler.json'dan yeniden yazar
//   node tools/karar.mjs --kontrol                            şema + tablo eşitliği + yerleşik senaryolar; hata varsa çıkış kodu 1
// Bağımlılık yok (Node >= 18). Betikte eşik sayısı gömülü değildir; hepsi ops/esikler.json'dandır.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { KOK, esiklerYukle, jsonOku, jsonOkuYol, kapiBul, katla, semaDogrula, testAnlamsal } from './ortak.mjs';

const KULLANIM = 'Kullanım:\n  node tools/karar.mjs <test-sonucu.json> [--json]\n  node tools/karar.mjs --cetvel kriter=puan,...\n  node tools/karar.mjs --uret\n  node tools/karar.mjs --kontrol';
const MD = join(KOK, 'ops/esikler.md');
const D = { yesil: 'yeşil', kirmizi: 'kırmızı', yok: 'veri yok' };
const hatalarMetni = (h) => h.map((x) => `${x.yol || '(kök)'}: ${x.mesaj}`);

// ---------- şablon + tablolar ----------
function sablon(s, ...kaynaklar) { // {ad} ve {ad:2} (2 ondalık) yer tutucuları; kaynaklar sırayla aranır
  return s.replace(/\{(\w+)(?::(\d))?\}/g, (_, ad, ond) => {
    const k = kaynaklar.find((x) => x && Object.hasOwn(x, ad));
    if (!k) throw new Error(`Şablonda çözülemeyen yer tutucu: {${ad}} ("${s.slice(0, 40)}")`);
    return ond !== undefined && typeof k[ad] === 'number' ? k[ad].toFixed(+ond) : String(k[ad]);
  });
}
const esikMetni = (m) => sablon(m.tablo.esik, { cizgi: m.cizgi, guclu: m.guclu });
const kapiMetni = (E, g) => sablon(g.kural, g.degerler, E.okuma_kurali.oneriler, E.okuma_kurali, E.cetvel, Object.fromEntries(E.metrikler.map((m) => [m.id, m.cizgi])));
const donusumMetni = (E, k) => k.esleme ? k.esleme.map((e) => `${e.etiket}=${e.puan}`).join(' · ') : sablon(k.donusum, E.cetvel);
export function tablolariUret(E) {
  const T = (bas, satirlar) => [`| ${bas.join(' | ')} |`, `|${bas.map(() => '---').join('|')}|`, ...satirlar.map((s) => `| ${s.map((x) => String(x).replace(/\|/g, '\\|')).join(' | ')} |`)].join('\n');
  return {
    metrikler: T(['Metrik / Kural', 'Eşik'], E.metrikler.map((m) => [m.ad, esikMetni(m)])),
    kapilar: T(['Kapı', 'Kural'], E.kapilar.map((g) => [g.ad, kapiMetni(E, g)])),
    cetvel: T(['Kriter', 'Ağırlık', 'Dönüşüm'], E.cetvel.kriterler.map((k) => [k.ad, `×${k.agirlik}`, donusumMetni(E, k)])),
  };
}
const isaret = (ad, son) => `<!-- uretilir:${ad}:${son} -->`;
function mdYenile(md, tablolar) {
  for (const [ad, tablo] of Object.entries(tablolar)) {
    const b = md.indexOf(isaret(ad, 'basla')), s = md.indexOf(isaret(ad, 'bitis'));
    if (b < 0 || s < b) throw new Error(`ops/esikler.md: ${isaret(ad, 'basla')} / ${isaret(ad, 'bitis')} işaretçileri eksik ya da ters sırada.`);
    md = `${md.slice(0, b + isaret(ad, 'basla').length)}\n\n${tablo}\n\n${md.slice(s)}`;
  }
  return md;
}

// ---------- karşılaştırma (okuma kuralı: ops/esikler.md "Okuma kuralı") ----------
const gec = (islec, v, c) => islec === '>' ? v > c : islec === '>=' ? v >= c : islec === '<' ? v < c : v <= c; // tabloda yazıldığı gibi; > katı
const yok = (v) => v === null || v === undefined;
export function metrikDurumu(E, m, deger, degerler = {}) {
  if (yok(deger)) return { durum: D.yok, guclu: false, not: 'ölçüm yok' };
  let gecti = gec(m.islec, deger, m.cizgi), not = null;
  if (!gecti && m.alternatif) {
    const a = m.alternatif, ref = degerler[a.metrik], ad = E.metrikler.find((x) => x.id === a.metrik)?.ad ?? a.metrik;
    if (yok(ref)) return { durum: D.yok, guclu: false, not: `çizgiyi geçmedi; alternatif kural (${a.islec} ${ad}) için ${a.metrik} değeri yok` };
    if (gec(a.islec, deger, ref)) { gecti = true; not = `çizgiyi geçmedi ama alternatif kural sağlandı (${a.islec} ${ad} = ${ref})`; }
  }
  return { durum: gecti ? D.yesil : D.kirmizi, guclu: gecti && !yok(m.guclu) && gec(m.islec, deger, m.guclu), not };
}
export function degerlendir(E, t, dosya = '') {
  const R = E.okuma_kurali, o = t.olcum ?? {}, dg = o.degerler ?? {}, uyarilar = [];
  const metrikler = t.plan.olculecek.map((id) => {
    const m = E.metrikler.find((x) => x.id === id);
    if (!m) throw new Error(`Bilinmeyen metrik: ${id}`);
    const d = dg[id] ?? null, s = metrikDurumu(E, m, d, dg), tah = t.plan.tahmin.find((x) => x.metrik === id);
    return { id, ad: m.ad, deger: d, durum: s.durum, guclu: s.guclu, esik: esikMetni(m), not: s.not,
      tahmin: tah ? { alt: tah.alt, ust: tah.ust, durum: d === null ? 'ölçüm yok' : d < tah.alt ? 'altında' : d > tah.ust ? 'üstünde' : 'içinde' } : null };
  });
  const say = (d) => metrikler.filter((x) => x.durum === d).length, adlar = (d) => metrikler.filter((x) => x.durum === d).map((x) => x.ad).join(', ');
  const g = say(D.yesil), k = say(D.kirmizi), y = say(D.yok), n = metrikler.length, hak = t.duzelt_hakki_kullanildi;
  const kapi = t.nokta === 'M6-Web';
  let kod, gerekce;
  if (kapi) {
    kod = k > 0 ? 'sinyal_yok' : y > 0 ? 'dogrulanamadi' : 'sinyal_var';
    gerekce = kod === 'sinyal_var' ? `Seçilen ${n} metriğin hepsi yeşil.` : kod === 'sinyal_yok' ? `${k} kırmızı metrik: ${adlar(D.kirmizi)}${y ? `; ${y} metrik için veri yok` : ''}.` : `Kırmızı yok ama ${y} metrik için veri yok: ${adlar(D.yok)}.`;
  } else if (k >= R.oldur_kirmizi_min) {
    kod = 'oldur'; gerekce = `${k} kırmızı metrik (${adlar(D.kirmizi)}); ${R.oldur_kirmizi_min} ya da daha fazla kırmızı → çoklu kırmızı${y ? `. ${y} metrik için veri yok; bu sonucu değiştirmez` : ''}.`;
  } else if (y > 0) {
    kod = 'dogrulanamadi'; gerekce = `${y} metrik için veri yok (${adlar(D.yok)}); ${k} kırmızı, ${g} yeşil. Eksik metrik "veri yok" sayılır; veri tamamlanmadan öneri verilmez.`;
  } else if (k === 0) { kod = 'buyut'; gerekce = `Seçilen ${n} metriğin hepsi yeşil.`; }
  else if (k === R.duzelt_kirmizi) {
    kod = hak ? 'oldur_tartismasi' : 'duzelt';
    gerekce = hak ? `Tek kırmızı metrik: ${adlar(D.kirmizi)}. DÜZELT hakkı daha önce kullanılmış; ikinci zayıf sonuç ÖLDÜR tartışması açar (WORKFLOW §2).` : `Tek kırmızı metrik: ${adlar(D.kirmizi)}. Oyun başına ${R.duzelt_hak} DÜZELT hakkı var; bu oyun için kullanılmadı.`;
  } else { kod = 'dogrulanamadi'; gerekce = `${k} kırmızı metrik okuma kuralındaki aralıklara oturmuyor; ops/esikler.json okuma_kurali'nı denetle.`; }
  const oneri = { kod, ad: (kapi ? R.kapi_sinyali : R.oneriler)[kod], tur: kapi ? 'kapi_sinyali' : 'karar', gerekce, duzelt_hakki_kullanildi: hak };
  if (kapi) oneri.kapi_notu = `${kapiBul(E, 'unity_port').ad}: ${kapiMetni(E, kapiBul(E, 'unity_port'))}`;
  if (!Object.keys(o).length) uyarilar.push('olcum boş: plan aşaması. Ölçüm girilince karşılaştırma yapılır; şimdilik tüm metrikler "veri yok".');
  else {
    const om = t.plan.ornek_min, tik = o.tiklama ?? (o.kreatifler ? o.kreatifler.reduce((a, c) => a + c.tiklama, 0) : undefined);
    for (const [ad, v] of [['gosterim', o.gosterim], ['tiklama', tik], ['kurulum', o.kurulum]]) {
      if (om[ad] === undefined) continue;
      if (v === undefined) uyarilar.push(`Örneklem denetlenemedi: olcum.${ad} yok (plan ≥ ${om[ad]}).`);
      else if (v < om[ad]) uyarilar.push(`Örneklem planın altında: ${ad} ${v} < ${om[ad]}. Öneri değiştirilmedi; sonucu ihtiyatla oku.`);
    }
  }
  uyarilar.push(...testAnlamsal(t, E).uyarilar);
  const kul = new Set(t.plan.olculecek.flatMap((id) => [id, E.metrikler.find((x) => x.id === id)?.alternatif?.metrik].filter(Boolean)));
  return {
    schema_version: '1.0', etiket: R.etiket, ornek: Object.hasOwn(t, 'ornek_uyarisi'), oyun: t.oyun, nokta: t.nokta, dosya,
    olcum: { tarih_araligi: o.tarih_araligi ?? null, kaynak: o.kaynak ?? null },
    esikler: { dosya: 'ops/esikler.json', guncelleme: E.guncelleme, okuma_kurali: { gecme_cizgisi: R.gecme_cizgisi, duzelt_kirmizi: R.duzelt_kirmizi, oldur_kirmizi_min: R.oldur_kirmizi_min },
      kullanilan: E.metrikler.filter((m) => kul.has(m.id)).map((m) => ({ id: m.id, ad: m.ad, yon: m.yon, islec: m.islec, cizgi: m.cizgi, guclu: m.guclu, guclu_etiket: m.guclu_etiket, birim: m.birim, alternatif: m.alternatif, esik: esikMetni(m) })) },
    metrikler, ozet: { yesil: g, kirmizi: k, veri_yok: y }, oneri, uyarilar,
  };
}
function metinUret(r, E) {
  const L = [r.etiket];
  if (r.ornek) L.push('ÖRNEK — gerçek veri değil: kurgusal dosyadan üretildi; hiçbir karara dayanak olamaz.');
  const ta = r.olcum.tarih_araligi;
  L.push('', `Oyun: ${r.oyun} · Nokta: ${r.nokta} · Dosya: ${r.dosya}`, `Eşikler: ${r.esikler.dosya} (güncelleme ${r.esikler.guncelleme})${ta ? ` · Ölçüm: ${ta.bas} → ${ta.bit}` : ''}${r.olcum.kaynak ? ` · Kaynak: ${r.olcum.kaynak}` : ''}`, '');
  const gd = (m) => { const mm = E.metrikler.find((x) => x.id === m.id), b = E.birimler[mm.birim]; return yok(m.deger) ? '—' : `${b.onek}${b.ondalik === null ? m.deger : m.deger.toFixed(b.ondalik)}${b.sonek}`; };
  L.push('| Metrik | Değer | Eşik | Durum | Tahmin |', '|---|---|---|---|---|');
  for (const m of r.metrikler) L.push(`| ${m.ad} | ${gd(m)} | ${m.esik} | ${m.durum}${m.guclu ? ` (${E.metrikler.find((x) => x.id === m.id).guclu_etiket})` : ''} | ${m.tahmin ? `${m.tahmin.alt}–${m.tahmin.ust} ${m.tahmin.durum}` : '—'} |`);
  for (const m of r.metrikler) if (m.not) L.push(`- ${m.ad}: ${m.not}`);
  L.push('', `Özet: ${r.ozet.yesil} yeşil · ${r.ozet.kirmizi} kırmızı · ${r.ozet.veri_yok} veri yok`, `Öneri${r.oneri.tur === 'kapi_sinyali' ? ' (kapı sinyali; karar değil)' : ''}: ${r.oneri.ad}`, `Gerekçe: ${r.oneri.gerekce}`);
  if (r.oneri.kapi_notu) L.push(`Kapı kuralı: ${r.oneri.kapi_notu}`);
  if (r.uyarilar.length) L.push('', 'Uyarılar:', ...r.uyarilar.map((u) => `- ${u}`));
  return L.join('\n');
}

// ---------- M2 cetvel ----------
function cetvelHesapla(E, arg) {
  const C = E.cetvel, yk = kapiBul(E, 'yesil_isik').degerler, girdi = new Map();
  for (const parca of arg.split(',').map((x) => x.trim()).filter(Boolean)) {
    const [ad, ...v] = parca.split('='), id = ad.trim();
    if (v.length !== 1 || !v[0].trim()) throw new Error(`"${parca}" kriter=puan biçiminde olmalı.`);
    if (!C.kriterler.some((k) => k.id === id)) throw new Error(`Bilinmeyen kriter "${id}" (kriterler: ${C.kriterler.map((k) => k.id).join(', ')}).`);
    if (girdi.has(id)) throw new Error(`"${id}" birden fazla verildi.`);
    girdi.set(id, v[0].trim());
  }
  const eksik = C.kriterler.filter((k) => !girdi.has(k.id)).map((k) => k.id);
  if (eksik.length) throw new Error(`Eksik kriter: ${eksik.join(', ')}. Altı kriterin hepsi puanlanmalı.`);
  const satirlar = C.kriterler.map((k) => {
    const ham = girdi.get(k.id), e = k.esleme?.find((x) => katla(x.etiket) === katla(ham)), p = e ? e.puan : Number(ham);
    if (!Number.isInteger(p) || p < C.puan_min || p > C.puan_max) throw new Error(`${k.id}: "${ham}" geçerli bir puan değil (${C.puan_min}–${C.puan_max}${k.esleme ? `; ya da ${k.esleme.map((x) => x.etiket).join(' / ')}` : ''}).`);
    return { id: k.id, ad: k.ad, puan: p, agirlik: k.agirlik, katki: p * k.agirlik, veto: p >= yk.veto_alt && p <= yk.veto_ust };
  });
  const toplam = satirlar.reduce((a, s) => a + s.katki, 0), vetolar = satirlar.filter((s) => s.veto);
  const esikGecti = toplam >= yk.cetvel_alt;
  const sonuc = vetolar.length ? 'veto: override yalnız Nazım' : esikGecti ? 'yeşil ışığa uygun' : 'yeşil ışığa uygun değil';
  const L = [E.okuma_kurali.etiket, '', '| Kriter | Puan | Ağırlık | Katkı | Veto |', '|---|---|---|---|---|', ...satirlar.map((s) => `| ${s.ad} | ${s.puan} | ×${s.agirlik} | ${s.katki} | ${s.veto ? `VETO (${yk.veto_alt}–${yk.veto_ust} puan)` : '—'} |`),
    '', `Toplam: ${toplam}/${yk.cetvel_tavan} (alt sınır ${yk.cetvel_alt}: ${esikGecti ? 'geçti' : 'altında'})`, `Veto: ${vetolar.length ? vetolar.map((s) => s.id).join(', ') : 'yok'}`, `Sonuç: ${sonuc}`];
  if (vetolar.length && !esikGecti) L.push('Not: toplam da alt sınırın altında; eşik altı yeşil ışık da yalnız kayıtlı override ile verilir.');
  if (vetolar.length) L.push(`Not: ${kapiBul(E, 'yesil_isik').ad} kuralı: ${kapiMetni(E, kapiBul(E, 'yesil_isik'))}.`);
  return L.join('\n');
}

// ---------- --kontrol ----------
function anlamsal(E) {
  const h = [], tekil = (ad, dizi) => dizi.forEach((x, i) => { if (dizi.indexOf(x) !== i) h.push(`${ad}: "${x}" birden fazla tanımlı.`); });
  tekil('metrikler.id', E.metrikler.map((m) => m.id)); tekil('kapilar.id', E.kapilar.map((k) => k.id)); tekil('cetvel.kriterler.id', E.cetvel.kriterler.map((k) => k.id));
  for (const m of E.metrikler) {
    const yuksek = m.islec.startsWith('>');
    if ((m.yon === 'yuksek_iyi') !== yuksek) h.push(`metrik ${m.id}: yon (${m.yon}) ile işleç (${m.islec}) çelişiyor.`);
    if (!yok(m.guclu) && (yuksek ? m.guclu <= m.cizgi : m.guclu >= m.cizgi)) h.push(`metrik ${m.id}: güçlü uç (${m.guclu}) çizgiden (${m.cizgi}) daha sıkı olmalı.`);
    if (yok(m.guclu) !== yok(m.guclu_etiket)) h.push(`metrik ${m.id}: guclu ile guclu_etiket birlikte dolu ya da birlikte null olmalı.`);
    if (!E.birimler[m.birim]) h.push(`metrik ${m.id}: birim "${m.birim}" birimler içinde yok.`);
    if (m.alternatif && !E.metrikler.some((x) => x.id === m.alternatif.metrik)) h.push(`metrik ${m.id}: alternatif.metrik "${m.alternatif.metrik}" bilinmiyor.`);
  }
  for (const id of ['yesil_isik', 'gamebrief', 'unity_port']) if (!kapiBul(E, id)) h.push(`kapilar: "${id}" kapısı yok (betikler ona bakar).`);
  const C = E.cetvel, yk = kapiBul(E, 'yesil_isik')?.degerler ?? {};
  const tavan = C.kriterler.reduce((a, k) => a + k.agirlik * C.puan_max, 0);
  if (yk.cetvel_tavan !== tavan) h.push(`cetvel: ağırlıklı en yüksek toplam ${tavan}, kapılardaki cetvel_tavan ${yk.cetvel_tavan}.`);
  if (!(yk.cetvel_alt <= yk.cetvel_tavan)) h.push('yesil_isik: cetvel_alt cetvel_tavan değerini aşamaz.');
  if (!(C.puan_min <= yk.veto_alt && yk.veto_alt <= yk.veto_ust && yk.veto_ust < C.puan_max)) h.push('yesil_isik: veto aralığı puan_min–puan_max içinde ve puan_max altında olmalı.');
  for (const k of C.kriterler) {
    if (!k.donusum === !k.esleme) h.push(`cetvel ${k.id}: donusum ya da esleme alanlarından tam biri olmalı.`);
    for (const e of k.esleme ?? []) if (e.puan < C.puan_min || e.puan > C.puan_max) h.push(`cetvel ${k.id}: "${e.etiket}" puanı ${e.puan} aralık dışı.`);
  }
  const R = E.okuma_kurali;
  if (!(R.duzelt_kirmizi >= 1 && R.oldur_kirmizi_min > R.duzelt_kirmizi)) h.push('okuma_kurali: oldur_kirmizi_min, duzelt_kirmizi değerinden büyük olmalı.');
  return h;
}
function senaryolar(E) {
  const h = [], m = (id) => E.metrikler.find((x) => x.id === id);
  const iyi = (id) => m(id).yon === 'yuksek_iyi' ? m(id).cizgi * 1.5 : m(id).cizgi * 0.5, kotu = (id) => m(id).yon === 'yuksek_iyi' ? m(id).cizgi * 0.5 : m(id).cizgi * 1.5;
  const test = (nokta, deger, hak = false, ids = ['ctr', 'd1', 'd7']) => ({ schema_version: '1.0', oyun: 'senaryo', nokta, duzelt_hakki_kullanildi: hak, olcum: { degerler: deger },
    plan: { yazildi: '2026-01-01', olculecek: ids, tahmin: [{ metrik: ids[0], alt: 0, ust: 1, gerekce: 'senaryo' }], karar_degeri: 'senaryo', ornek_min: { gosterim: 1, tiklama: 1 }, butce_tavani: { tutar: 1, para_birimi: 'USD' }, kanal: ['x'], ulke: ['x'], kontrol_kreatifi: null } });
  const G = { ctr: iyi('ctr'), d1: iyi('d1'), d7: iyi('d7') };
  const S = [
    ['hepsi yeşil', test('M7', G), 'buyut'], ['tek kırmızı', test('M7', { ...G, ctr: kotu('ctr') }), 'duzelt'],
    ['tek kırmızı + hak kullanılmış', test('M7', { ...G, ctr: kotu('ctr') }, true), 'oldur_tartismasi'], ['iki kırmızı', test('M7', { ...G, ctr: kotu('ctr'), d1: kotu('d1') }), 'oldur'],
    ['eksik metrik', test('M7', { ...G, d7: null }), 'dogrulanamadi'], ['iki kırmızı + eksik metrik', test('M7', { ctr: kotu('ctr'), d1: kotu('d1'), d7: null }), 'oldur'],
    ['tek kırmızı + eksik metrik', test('M7', { ...G, ctr: kotu('ctr'), d7: null }), 'dogrulanamadi'], ['olcum yok (plan aşaması)', { ...test('M7', {}), olcum: {} }, 'dogrulanamadi'],
    ['M6-Web hepsi yeşil', test('M6-Web', G), 'sinyal_var'], ['M6-Web tek kırmızı', test('M6-Web', { ...G, ctr: kotu('ctr') }), 'sinyal_yok'], ['M6-Web eksik metrik', test('M6-Web', { ...G, d1: null }), 'dogrulanamadi'],
  ];
  const sema = jsonOku('schemas/test-sonucu.v1.json'), semaR = jsonOku('schemas/karar-raporu.v1.json');
  for (const [ad, t, beklenen] of S) {
    const e1 = semaDogrula(sema, t), r = degerlendir(E, t, 'senaryo'), e2 = semaDogrula(semaR, JSON.parse(JSON.stringify(r)));
    if (e1.length) h.push(`senaryo "${ad}": girdi test-sonucu şemasına uymuyor: ${hatalarMetni(e1)[0]}`);
    if (e2.length) h.push(`senaryo "${ad}": çıktı karar-raporu şemasına uymuyor: ${hatalarMetni(e2)[0]}`);
    if (r.oneri.kod !== beklenen) h.push(`senaryo "${ad}": beklenen ${beklenen}, çıkan ${r.oneri.kod}.`);
  }
  for (const x of E.metrikler) { // işleç kuralı: çizgide eşitlik > ve < için kırmızı, >= ve <= için yeşil
    const ref = x.alternatif ? { [x.alternatif.metrik]: x.alternatif.islec.startsWith('>') ? 1e9 : -1e9 } : {}, bek = x.islec.includes('=') ? D.yesil : D.kirmizi;
    const d = metrikDurumu(E, x, x.cizgi, ref).durum;
    if (d !== bek) h.push(`metrik ${x.id}: çizgide eşitlik (${x.cizgi}) ${bek} olmalı (${x.islec}), ${d} çıktı.`);
    if (!yok(x.guclu)) {
      if (!metrikDurumu(E, x, x.guclu + (x.yon === 'yuksek_iyi' ? 1 : -1), ref).guclu) h.push(`metrik ${x.id}: güçlü uç (${x.guclu}) ötesi güçlü işaretlenmedi.`);
      if (metrikDurumu(E, x, (x.cizgi + x.guclu) / 2, ref).guclu) h.push(`metrik ${x.id}: çizgi ile güçlü uç arası güçlü işaretlendi.`);
    }
    if (x.alternatif) { // çizgiyi geçemeyen ama alternatif kuralı sağlayan değer yeşil; sağlamayan kırmızı; referans yoksa veri yok
      const v = x.cizgi * 0.5, k = x.alternatif.metrik;
      if (metrikDurumu(E, x, v, { [k]: v * 0.5 }).durum !== D.yesil) h.push(`metrik ${x.id}: alternatif kural sağlandığında yeşil olmalı.`);
      if (metrikDurumu(E, x, v, { [k]: v * 2 }).durum !== D.kirmizi) h.push(`metrik ${x.id}: alternatif kural sağlanmayınca kırmızı olmalı.`);
      if (metrikDurumu(E, x, v, {}).durum !== D.yok) h.push(`metrik ${x.id}: alternatif için referans metrik yoksa "veri yok" olmalı.`);
    }
  }
  return h;
}
function kontrol() {
  const sonuc = [], ek = (ad, hatalar) => sonuc.push({ ad, hatalar });
  let E; try { E = esiklerYukle(); } catch (x) { console.error(`[HATA] ${x.message}`); process.exit(1); }
  const idler = E.metrikler.map((x) => x.id).join(',');
  ek('ops/esikler.json schemas/esikler.v1.json şemasına uyuyor', hatalarMetni(semaDogrula(jsonOku('schemas/esikler.v1.json'), E)));
  ek('ops/esikler.json anlamsal olarak tutarlı (yön/işleç, cetvel toplamı, veto, okuma kuralı)', anlamsal(E));
  let md = null; try { md = readFileSync(MD, 'utf8'); } catch (x) { ek('ops/esikler.md okunabiliyor', [x.message]); }
  if (md !== null) { try { ek('ops/esikler.md tabloları esikler.json ile eşit (--uret ile üretilmiş)', mdYenile(md, tablolariUret(E)) === md ? [] : ['tablolar bayat: node tools/karar.mjs --uret çalıştır']); } catch (x) { ek('ops/esikler.md tabloları üretilebiliyor', [x.message]); } }
  const sema = jsonOku('schemas/test-sonucu.v1.json'), brief = jsonOku('schemas/gamebrief.v1.json');
  ek('metrik id listeleri (test-sonucu şeması, gamebrief tahmin) esikler.json ile aynı', [sema.$defs.metrik_id.enum, brief.properties.tahmin.items.properties.metrik.enum].filter((l) => l.join(',') !== idler).map(() => `şemadaki liste ≠ esikler.json (${idler})`));
  try { ek('yerleşik karar senaryoları (6 zorunlu + sınır/alternatif/kapı)', senaryolar(E)); } catch (x) { ek('yerleşik karar senaryoları', [x.message]); }
  const ornekler = join(KOK, 'schemas/ornekler/ornek-m6-web.test.json');
  if (existsSync(ornekler)) { const o = jsonOkuYol(ornekler); ek('schemas/ornekler/ornek-m6-web.test.json şemaya ve anlamsal denetime uyuyor', [...hatalarMetni(semaDogrula(sema, o)), ...testAnlamsal(o, E).hatalar, ...(o.ornek_uyarisi ? [] : ['ornek_uyarisi alanı yok'])]); }
  let hata = 0;
  for (const s of sonuc) { console.log(`${s.hatalar.length ? '[HATA]' : '[tamam]'} ${s.ad}`); for (const x of s.hatalar) console.log(`        - ${x}`); hata += s.hatalar.length; }
  console.log(hata ? `\nkontrol BAŞARISIZ: ${hata} hata.` : '\nkontrol tamam.');
  process.exit(hata ? 1 : 0);
}

// ---------- ana akış ----------
function argumanlar(a) {
  const r = { json: false, uret: false, kontrol: false, cetvel: null, dosya: null };
  for (let i = 0; i < a.length; i++) {
    const x = a[i];
    if (x === '--json') r.json = true;
    else if (x === '--uret') r.uret = true;
    else if (x === '--kontrol') r.kontrol = true;
    else if (x === '--cetvel') r.cetvel = a[++i] ?? '';
    else if (x.startsWith('--cetvel=')) r.cetvel = x.slice(9);
    else if (x.startsWith('--')) throw new Error(`Bilinmeyen argüman: ${x}\n${KULLANIM}`);
    else if (r.dosya === null) r.dosya = x;
    else throw new Error(`Birden fazla dosya verildi: ${r.dosya}, ${x}\n${KULLANIM}`);
  }
  if (r.cetvel === '') throw new Error(`--cetvel için kriter=puan listesi ver.\n${KULLANIM}`);
  return r;
}
function main() {
  const arg = argumanlar(process.argv.slice(2));
  if (arg.kontrol) return kontrol();
  const E = esiklerYukle();
  if (arg.uret) {
    const md = readFileSync(MD, 'utf8'), yeni = mdYenile(md, tablolariUret(E));
    if (yeni !== md) writeFileSync(MD, yeni);
    console.log(yeni !== md ? 'ops/esikler.md tabloları güncellendi (metrikler, kapılar, cetvel).' : 'ops/esikler.md tabloları zaten güncel; dosya değişmedi.');
    return;
  }
  if (arg.cetvel !== null) { console.log(cetvelHesapla(E, arg.cetvel)); return; }
  if (!arg.dosya) throw new Error(KULLANIM);
  const yol = resolve(arg.dosya), t = jsonOkuYol(yol, arg.dosya);
  const hatalar = hatalarMetni(semaDogrula(jsonOku('schemas/test-sonucu.v1.json'), t));
  if (!hatalar.length) hatalar.push(...testAnlamsal(t, E).hatalar);
  if (hatalar.length) throw new Error(`${arg.dosya} test-sonucu.v1 sözleşmesine uymuyor (${hatalar.length} hata):\n${hatalar.map((x) => `  - ${x}`).join('\n')}`);
  const goreli = relative(KOK, yol), r = degerlendir(E, t, goreli.startsWith('..') ? arg.dosya : goreli);
  console.log(arg.json ? JSON.stringify(r, null, 2) : metinUret(r, E));
}
try { main(); } catch (x) { console.error(`Hata: ${x.message}`); process.exit(1); }
