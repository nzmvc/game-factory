# A3 — GDD · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md) · [ADR-0006](../../docs/decisions/ADR-0006-tasarim-degisim-yonetimi.md) · [ADR-0011](../../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md)

## 1. Amaç
Yeşil ışık almış GameBrief'ten, üretime doğrudan girebilecek 2–3 sayfalık GDD'yi çıkarmak: core loop, kontrol, zorluk
eğrisi kuralları, seviye üretim algoritması, oturum hedefi, Hybrid-Casual monetizasyon ve ekonomi tasarımı
(reklam + IAP, skins/koleksiyon, enerji, skip-level, Gacha/kutular). Kahraman an GDD'de yeniden yazılmaz; GameBrief `kanca`
alanına bağlanır.

## 2. Makine eşlemesi
M3 Mekanik/GDD.

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a3-gdd`](../../.claude/agents/a3-gdd.md) |
| Komut | `/gdd <oyun>` ([gdd.md](../../.claude/commands/gdd.md)) |
| Model | `inherit` (GDD tasarım yargısı ister; ana oturumun modeli kullanılır) |
| Araçlar | Read, Write, Edit, Glob, Grep, Bash |
| Nerede çalışır | fabrika reposu (`games/<oyun>/gdd.md`); oyun reposu `docs/04–07` ayrı bir oturumda, oyun reposunda işlenir |
| Ayrı bağlam şartı | — |

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| GameBrief | `games/<oyun>/brief.md` | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) |
| Yeşil ışık kaydı | `DECISIONS.md` (oyun için yeşil ışık satırı) | — |
| GDD şablonu | [04-GDD.md](../../templates/game-docs/04-GDD.md) (+ destek şablonları 05, 06, 07) | — |
| Kalite standardı | [GAME_FACTORY.md](../../GAME_FACTORY.md) (kalite standardı: psikoloji spesifikasyonu) | — |
| Kapsam filtresi | [otonomi modeli §9](../../docs/strategy/game-factory-autonomous-operating-model.md) (dört filtre) | — |
| Efor tavanı | [ops/esikler.md](../../ops/esikler.md) (kapı kuralları) | — |

Ön koşul (üçü de sağlanmazsa ajan çalışmayı reddeder ve eksikleri listeler):
1. `node tools/dogrula.mjs games/<oyun>/brief.md` hatasız ve completion eşiği geçilmiş (eşik: [ops/esikler.md](../../ops/esikler.md)).
2. `DECISIONS.md`'de bu oyun için yeşil ışık (M2) satırı var.
3. Brief'te `kanca` alanı dolu (M5-Web çıkışı ona bağlıdır); boşsa "TBD" ile devam edilmez, A1'e iade edilir.

## 5. Adımlar
1. `CONTEXT.md`, `ACTIONS.md` ve `games/<oyun>/brief.md`'yi oku; ön koşulları (§4) sırayla denetle. Biri sağlanmıyorsa dur, eksikleri raporla.
2. Brief'in `mekanik`, `skorlar`, `tasarim_cekirdegi`, `uretim` bölümlerini, `kanca`, `tahmin`, `oldurme_kosulu` ve
   `hedef_pazar` alanlarını oku. Brief'te olmayan varsayımı GDD'ye yazma; eksik bilgi "TBD (brief'te yok)" kalır.
3. [04-GDD.md](../../templates/game-docs/04-GDD.md) şablonunu `games/<oyun>/gdd.md` olarak kopyala; şablon notlarını ve
   `ŞABLON sürümü` yorumunu sil.
4. Bölümleri sırayla doldur: Tek cümle · Core loop · Kontrol · Win/Fail/Near-miss · Zorluk eğrisi kuralları · Seviye
   üretim algoritması (özet) · Zeigarnik/dönüş tasarımı · Hybrid-Casual monetizasyon ve ekonomi.
   - "Kahraman an" satırı yalnız GameBrief `kanca` alanına link verir; yeniden yazılmaz, değişmesi gerekiyorsa önce brief güncellenir.
   - Seviye üretimi **algoritmik** yazılır (elle seviye tasarımı önerilmez).
   - Her dengeleme değeri bir config anahtarına (RemoteConfig/GameConfig) işaret eder; GDD'ye sabit sayı gömülmez.
5. Dört filtreyi her özellik satırına uygula: (1) ana satisfying döngüyü güçlendiriyor mu, (2) ilk 3 saniyede anlaşılır mı,
   (3) efor tavanına sığıyor mu (tavan: [ops/esikler.md](../../ops/esikler.md)), (4) bir sonraki insan kapısında ölçülebilir mi.
   İkisine "hayır" alan özelliği GDD gövdesinden çıkar ve "Kapsam sınırı" bölümüne "v2 işi" etiketiyle yaz. Meta katman,
   çoklu mekanik ve elle seviye tasarımı otomatik v2 etiketlidir.
6. "Psikoloji spesifikasyonu denetimi" tablosunu madde madde doldur: her ilke için GDD'deki yerini yaz (3 saniye kuralı,
   değişken ödül, sıfır bilişsel yük, juice üretim değeri, near-miss, Zeigarnik, oturum ritmi). Karşılığı olmayan ilke
   için "bu oyunda yok — gerekçe" yaz; satır boş bırakılmaz.
7. Kod zaten yazılmış bir bölümü değiştiriyorsan (oyun reposunda 04/05/06/07) **Değişiklik Kaydı** adımlarını uygula (ADR-0006):
   a. Dosyanın "Değişiklik Geçmişi" tablosuna satır ekle (tarih, değişen bölüm, özet).
   b. Kod Etkisi'ni dürüstçe işaretle: Var/Yok. Var ise `14-BACKLOG.md` → "Tasarım Senkron Görevleri"ne T-5xx görevi aç.
   c. Dosya başlığındaki Kod Senkron Durumu rozetini 🔴 (tam etkiliyorsa) veya 🟡 (kısmen) yap.
   d. Rozeti asla kendin 🟢 yapma; yeşile çekmek kodu güncelleyen tarafın (A5) işidir.
8. Kabul denetimini çalıştır (§7).
9. Kapı kartını (§9) ve kapanış raporunu yaz.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| GDD | `games/<oyun>/gdd.md` (oyun reposunda `docs/04`) | [04-GDD.md](../../templates/game-docs/04-GDD.md) başlıkları | A4, A5, Nazım |
| Mekanik, levelgen ve ekonomi ayrıntıları | oyun reposu `docs/05–07` | [05](../../templates/game-docs/05-GAME_MECHANICS.md) · [06](../../templates/game-docs/06-LEVELGEN.md) · [07](../../templates/game-docs/07-SCORING_AND_ECONOMY.md) şablonları | A5 |

Çıktı şablonu: [04-GDD.md](../../templates/game-docs/04-GDD.md) (tavan: 2–3 sayfa; uzuyorsa kapsam alarmı).

## 7. Kabul denetimi
- [ ] Ön koşullar sağlandı: `node tools/dogrula.mjs games/<oyun>/brief.md` hatasız; `DECISIONS.md`'de yeşil ışık satırı var.
- [ ] GDD başlıkları şablonla aynı: `diff <(grep '^## ' templates/game-docs/04-GDD.md) <(grep '^## ' games/<oyun>/gdd.md)` boş.
- [ ] Şablonda kalan yer tutucu yok: `grep -n '<.*>' games/<oyun>/gdd.md` içinde doldurulmamış yer tutucu çıkmıyor.
- [ ] "Kahraman an" satırı `kanca` alanına link veriyor; GDD'de ayrı bir kanca tarifi yok.
- [ ] Psikoloji spesifikasyonu tablosunun her satırı dolu (yer, ya da "yok — gerekçe").
- [ ] Her dengeleme değeri config anahtarına işaret ediyor; GDD'de sabit denge sayısı yok.
- [ ] Efor tavanı sayısı GDD'ye kopyalanmadı; [ops/esikler.md](../../ops/esikler.md)'ye link var (`grep -n 'saat\|hafta' games/<oyun>/gdd.md` kontrolü).
- [ ] Dört filtreden ikisini kaybeden özellik gövdede yok, "v2 işi" altında.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** `games/<oyun>/`, `DECISIONS.md`, `templates/game-docs/`, `schemas/`, `ops/esikler.md`, strateji belgeleri.
- **Yazar:** `games/<oyun>/gdd.md`. Oyun reposu belgeleri (`docs/04–07`) yalnız oyun reposunda açılan oturumda.
- **Asla:** kapsamı efor tavanının üstüne çıkarmak · brief'te olmayan varsayım uydurmak · GDD onayını "verildi" diye işlemek ·
  eşik ya da tavan sayısı kopyalamak · Değişiklik Kaydı rozetini 🟢 yapmak · kanca'yı GDD'de yeniden tanımlamak.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **GDD onayı (M3)**. Onaysız GDD M4/M5'e teslim edilmez ([WORKFLOW.md](../../WORKFLOW.md) otonom çalışma
kuralları: bu onay ONAYLI olmayan Kademe 1 olduğundan şimdilik insan kapısıdır).
```text
KAPI: GDD onayı (M3) — <oyun>
YAPILACAK: games/<oyun>/gdd.md'yi oku (2–3 sayfa); "Kapsam sınırı" ve psikoloji denetimi tablosuna bak; onay / revize iste.
SÜRE: ~10 dk
KAYIT: DECISIONS.md'ye tarih + "GDD onayı" + gerekçe satırı
SONRAKİ İŞ: onay → /gorsel <oyun> (M4, A4) · revize → /gdd <oyun> (notlarla; kapsam büyütülmeden)
```

## 10. Diğer ajanlarla ilişki
A1'den brief alır → onaydan sonra A4 ve A5'e teslim eder. A5'ten "uygulanamaz" geri bildirimi gelirse GDD kapsam
büyütülmeden revize edilir. A10–A16 review'ları (varsa) `games/<oyun>/reviews/` altında okunur, GDD'ye bağlanır; görüş
zorunlu kılmaz ([EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md)). Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
