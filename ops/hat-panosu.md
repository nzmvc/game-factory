# Hat Panosu — Üretim Hattının Büyük Resmi

> **ÜRETİLMİŞ DOSYA — elle düzenleme.** Kaynak: [hat-durumu.json](hat-durumu.json) · [geri-besleme.md](geri-besleme.md) · üretim: `node tools/pano.mjs` ([ADR-0008](../docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md))

**Veri tarihi:** 2026-12-01 · **Pano tarihi:** 2026-12-02 · Görsel sürüm: [website/pano.html](../website/pano.html)

**Veri notu:** Claude Code — cleaner kaydı: Unity P4c (2026-12-01); önceki: Unity P4b (2026-12-01); önceki: K1–K3 sesli finaller + Unity P4a (2026-12-01); önceki: kreatif test paralel kararı (2026-11-30). Kuruluş notu: cleaner kaydı oyun reposundan, arrow-puzzle kaydı fabrika kayıtlarından aktarıldı (oyun klasörü ayrıca denetlenmedi). Kaydı olmayan oyunu kendi oturumu ekler

## Özet
- Aktif oyun: 2 · insan kapısında bekleyen: 2 · pazar testinden geçen: 0
- Geri besleme: yeni 66 · kabul 0 · işlendi 0 · red 0

## Hat
| Oyun | M0 | M1 | M2 | M3 | M4 | M5-Web | M6-Web | M5-Unity | M6-Unity | M7 | M8 | Sıradaki kapı | Sahip | Kapıda |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|---|---|--:|
| Arrow Puzzle | ✅ | ✅ | ✅ | [⛔] | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ | GDD onayı (M3) | Nazım | 141 gün |
| Çekçek | 🟡 | ✅ | ✅ | 🟡 | ⬜ | ✅ | [🟡] | 🟡 | ⬜ | ⬜ | ⬜ | Kreatif test bütçe + kanal onayı (M6-Web) | Nazım | 3 gün |

✅ bitti · 🟡 sürüyor · ⛔ insan kapısında · ⬜ başlamadı · ➖ atlandı · [ ] = oyunun şu anki konumu

## Bekleyen insan kapıları
1. **Arrow Puzzle** — GDD onayı (M3) · Nazım · 141 gün (2026-07-14 tarihinden beri) · ön koşul: Referans oyunları bizzat oynama (F-109)
2. **Çekçek** — Kreatif test bütçe + kanal onayı (M6-Web) · Nazım · 3 gün (2026-11-29 tarihinden beri) · ön koşul: K1–K3 videoları (game-cleaner GC-010; sesli finaller ✅ 2026-12-01, dinleme + K3 kesit bekliyor) + Cloudflare Pages yayını (GC-026)

## Oyunlar

### Arrow Puzzle — yön/ok bulmacası + kombo/shockwave
- Repo `game-arrow-puzzle` · [durum kartı](../games/arrow-puzzle/README.md) · yeşil ışık 2026-07-14 · skor 63/70 · durum aktif
- Konum: M3 (GDD) — aşamada 141 gün
- Sıradaki adım: F-109 → GDD v1.1 onayı (F-009) → M4 / M5-Web
- Öldürme koşulu: Kayıtlı değil

| Aşama | Durum | Not |
|---|---|---|
| M0 Şasi | ✅ bitti | Şasi-lite varsayımı; oyun reposunda doğrulanmadı |
| M1 Radar | ✅ bitti | Radar 2026-W29 |
| M2 Seçim | ✅ bitti · bitiş 2026-07-14 | 63/70 |
| **M3 GDD** | ⛔ insan kapısında · başladı 2026-07-14 | GDD v1.1 revize taslak hazır (kalp modeli); Nazım onayı bekliyor |
| M4 Görsel | ⬜ başlamadı |  |
| M5-Web Web prototip | ⬜ başlamadı |  |
| M6-Web Kreatif testi | ⬜ başlamadı |  |
| M5-Unity Unity port | ⬜ başlamadı |  |
| M6-Unity Mobil test | ⬜ başlamadı |  |
| M7 Karar | ⬜ başlamadı |  |
| M8 Yayın | ⬜ başlamadı |  |

### Çekçek — squeegee_wash — köpük + çekçekle halı yıkama
- Repo `game-cleaner` · [durum kartı](../games/cleaner/README.md) · yeşil ışık 2026-11-24 · skor 59/70 — rekabet vetosu override · durum aktif
- Konum: M6-Web (Kreatif testi) — aşamada 3 gün
- Sıradaki adım: GC-010: Nazım dinler (K3 gerçek kesit Nazım) ∥ Cloudflare Pages (GC-026) → Meta test günü (GC-011; bütçe + kanal onayı Nazım) → sonuç → P5. Paralel, testi beklemeden: Unity P4 tamam + P5a hazır, Nazım'ın USB Build And Run'ı ve cihaz turu (titreşim, CJK/Kiril harfleri, 60 FPS, reklamsız akış, gizlilik bağlantısı)
- Öldürme koşulu: Kreatif testi eşiği geçilmezse iterasyon hakkı yok → ÖLDÜR (aday kartı koşulu)
- Uyarılar:
  - Efor kaydı yok: M5-Web tavanıyla (ops/esikler.md) karşılaştırma yapılamıyor
  - Unity hazırlığı, P2 ve P3–P4 M6-Web sinyalinden önce başladı (kayıtlı override: 2026-11-28 kısmi, 2026-11-29 P2, 2026-11-30 P3–P4)

| Aşama | Durum | Not |
|---|---|---|
| M0 Şasi | 🟡 sürüyor | Şasi kopyası (d10cc4b) oyun reposunda derleniyor; sözleşme farkları açık (F-117) |
| M1 Radar | ✅ bitti · bitiş 2026-11-23 | Birincil kaynak doğrulaması yapılmadı |
| M2 Seçim | ✅ bitti · bitiş 2026-11-24 | 59/70; rekabet vetosu override |
| M3 GDD | 🟡 sürüyor · başladı 2026-11-23 | GDD v0.1 + karar eki (Ek A); v1.0 onayı açık (GC-004) |
| M4 Görsel | ⬜ başlamadı | Web prototipte yüzey prosedürel |
| M5-Web Web prototip | ✅ bitti · 2026-11-24 → 2026-11-29 | His kapısı ikinci turda geçti (2026-11-29; ilk tur geçmedi → polish GC-024). Ekonomi (GC-017) web kodu tamam, telefon testi ✅ (2026-11-30); kapı değildir. Dil desteği (GC-025, 9 dil, EN varsayılan) web kodu tamam (2026-11-30); telefon testi ✅; anadili gözden geçirme bekliyor; Unity P4 borcu |
| **M6-Web Kreatif testi** | 🟡 sürüyor · başladı 2026-11-29 | kreatif test protokolü onaylı 2026-11-30 (CTR-proxy Meta TR, 10k gösterim/kreatif, tavan $100, en iyi ≥ %1.5); kreatifler ve yayın bekliyor (GC-010, GC-026); sonuç = Unity Port Kapısı (P3–P5); kreatifler web kayıt modundan + ses katmanıyla, test bu hafta; Unity P3–P4 paralel sürer (Nazım, 2026-11-30 ikinci karar; önceki plan: P3–P4 sonrasında Unity Recorder ile); K1–K3 sesli finaller ✅ (2026-12-01, web kayıt modu + oyunun kendi sesi, −14 LUFS, 10,1/10,0/12,6 sn; sessiz kuyruk kısaldı; kulakla dinleme Nazım'da; K3 gerçek kesit bekliyor) |
| M5-Unity Unity port | 🟡 sürüyor · başladı 2026-11-28 | Override genişledi (2026-11-29): P2 (oyun mantığı C# portu) kreatif testle paralel; P3–P5 test sonucunu bekler. P0–P1 tamam (EditMode 41/41); P2a (belirlenimci matematik) + P2b (rules + spots) ✅ EditMode 79/79; P2c (game + ekonomi çekirdeği) ✅ EditMode 101/101 (2026-11-30); P2d (K1–K3 pinleri C#'ta) + P2e (EventBus) + level_accepted eki ✅ EditMode 131/131 (2026-11-30); P2f ekonomi mantığı ✅ EditMode 151/151 (2026-11-30); override (Nazım, 2026-11-30): P3–P4 kreatif testten önce, nihai K1–K3 videoları Unity Recorder ile; P3a çizim temeli ✅ EditMode 171/171 (GPU paritesi dahil, 2026-11-30); P3b sabit çizim ✅ EditMode 194/194 (web çiziminden PNG, 2026-11-30); P3c dokunma + alt çubuk ✅ EditMode 233/233 (P3 tamam); P4a ses ✅ EditMode 259/259 (2026-12-01; web sesi WAV klip, dinleme Nazım'da); P4b bitiş sırası + sonuç + üst gösterge ✅ EditMode 294/294 (2026-12-01); P4c efektler + titreşim ✅ EditMode 354/354 (2026-12-01); P4d ekonomi arayüzü + giriş/ipucu + sahte reklam ekranı ✅ EditMode 399/399 (2026-12-01); P4e 9 dil ✅ EditMode 442/442 (2026-12-01; CJK harfleri cihazda doğrulanacak); P4 tamam; P5a cihaz build'i hazırlığı ✅ EditMode 469/469 (2026-12-01; menü, BuildGuard, 60 FPS, geliştirme FPS sayacı; USB, mağaza sonra); GC-027 reklam anahtarı (her yerde varsayılan kapalı) + oyun içi gizlilik bağlantısı ✅ web + Unity, EditMode 488/490 (2026-12-02; kırmızı iki GPU renk testi bu işle ilgisiz, aktif hedefin Android'e geçmesinden şüpheleniliyor, doğrulanmadı); sırada Nazım'ın Build And Run'ı ve cihaz turu (ajan bekler); kreatif test P3–P4'ü beklemez, web videosuyla paralel yürür (Nazım, 2026-11-30 ikinci karar) |
| M6-Unity Mobil test | ⬜ başlamadı |  |
| M7 Karar | ⬜ başlamadı |  |
| M8 Yayın | ⬜ başlamadı |  |

## Geri besleme (oyun × durum)
| Oyun | yeni | kabul | işlendi | red | toplam |
|---|--:|--:|--:|--:|--:|
| Arrow Puzzle | 0 | 0 | 0 | 0 | 0 |
| Çekçek | 66 | 0 | 0 | 0 | 66 |
| **Toplam** | **66** | **0** | **0** | **0** | **66** |

Tür: ders 20 · şasi 10 · şablon 8 · araç 20 · süreç 8

## Alan sözlüğü
- `guncelleme · guncelleyen` — Verinin en son elle güncellendiği gün ve güncellemeyi yapan; veri neye dayanıyor (not).
- `hat[] {id, ad}` — Hattın sıralı aşamaları: M0 Şasi → M1 Radar → M2 Seçim → M3 GDD → M4 Görsel → M5-Web Web prototip → M6-Web Kreatif testi → M5-Unity Unity port → M6-Unity Mobil test → M7 Karar → M8 Yayın. Her oyunda hepsinin kaydı bulunur.
- `oyunlar[] id · ad · mekanik · repo · kart` — Oyunun kimliği, görünen adı, mekanik özeti, oyun reposu adı ve fabrikadaki durum kartının yolu.
- `durum` — Oyunun genel durumu: aktif (üretimde; hat ilerliyor) · buyut (M7 kararı BÜYÜT; yayın ve büyütme yolunda) · duzelt (M7 kararı DÜZELT; tek hakla M6-Unity'ye dönüş) · olduruldu (M7 kararı ÖLDÜR; kapandı) · beklemede (bilinçli olarak duraklatıldı).
- `yesil_isik · skor` — M2 yeşil ışık tarihi ve aday kartı skoru (varsa override notuyla).
- `konum` — Oyunun şu an bulunduğu aşama (hat id'lerinden biri). Panoda çerçeveli hücredir.
- `asamalar{<hat id>}` — Aşama kaydı: durum (bitti = aşama tamamlandı · suruyor = çalışma sürüyor · kapida = insan kapısında bekliyor · baslamadi = başlamadı · atlandi = atlandı), isteğe bağlı not, basladi, bitti.
- `kapi {ad, sahip, bekleyen, onkosul}` — Oyunu durduran insan kapısı: adı, sahibi, beklemeye başladığı gün ve açılması için ön koşul. Kapı yoksa boş.
- `sonraki_adim · oldurme_kosulu · uyari[]` — Oyunun sıradaki adımı, kayıtlı öldürme koşulu ve dikkat edilecek uyarılar.
- `Hesaplanan: kapıda gün` — Pano tarihi − kapi.bekleyen. Kapı yoksa boş.
- `Hesaplanan: aşamada gün` — Pano tarihi − konumdaki aşamanın basladi tarihi. basladi yoksa yazılmaz.
- `Pazar testinden geçen` — M6-Web ya da M6-Unity durumu "bitti" olan oyun sayısı.
