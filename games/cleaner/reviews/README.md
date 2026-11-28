# Çekçek — Uzman review paketi (M5-Web pilot)

**Tarih:** 2026-11-27 · **Kaynak:** [EXPERT_COUNCIL §7](../../../docs/EXPERT_COUNCIL.md) · **Statü:** danışma görüşü — karar, veto, eşik yok

Review'lar Nazım'ın telefon his testinden önce, testin girdisi olarak yazıldı. Hiçbir uzman oyunu
oynamadı ve gerçek oyuncu verisi yok. Davranış iddiaları "tahmin" ya da "doğrulanamadı" etiketlidir.

| Uzman | Dosya | Risk | En önemli bulgu |
|---|---|---|---|
| A10 Psikoloji | [a10-psychology-review.md](a10-psychology-review.md) | orta | Sızıntı kuralı, hedeflenen uzun çekişi hem ödüllendiriyor hem de en çok birikinti bıraktırıyor; boy büyüdükçe gerilim artıyor. "Temiz görünüp bitmiyor" anında yardım ancak 1 sn duraklamadan sonra geliyor |
| A11 Gameplay | [a11-gameplay-review.md](a11-gameplay-review.md) | orta | Büyük boy açık halıda baskın (tahmin: ≈ %33 daha az vuruş). Kirli su freni yalnız son lekede ödeniyor. L1 ÇEKÇEK seçili açıldığı için ilk basış boyu sessizce büyütüyor. Zorluk eğrisi düz (GDD §6 uygulanmamış). Deney: büyük boyda `leakMul` 2 → 3 |
| A12 Teknik | [a12-technical-review.md](a12-technical-review.md) | orta | 146/146 test, build temiz; pointer, rAF ve kayıt modu sağlam. B1: dokunma rampası tuvalin altına bağlıydı, alt çubuğu yüksek telefonlarda halının alt bandında vuruş başlamıyordu. Unity riski: su değerleri 8 bit RT'ye sığmıyor (RHalf/RFloat gerekir); "tek RT" kuralıyla çelişki insan kararı |
| A13 Ekonomi | [a13-gamification-economy-review.md](a13-gamification-economy-review.md) | orta | Coin'in harcanacağı yer, yıldızın da bir karşılığı yok. 3★ koşulu oyunda görünmüyor; sonuç ekranı 2★'ın nedenini söylemiyor |
| A14 Monetizasyon / UA | [a14-monetization-ua-review.md](a14-monetization-ua-review.md) | orta | K1–K3'ün hiçbirinde hook ilk 3 sn'de değil (K1'de dökülme ≈ 7–8. sn). K2'nin fail-bait'i oyunda olmayan bir meydan okuma vaat ediyor. Rewarded kreatifte gösterilmemeli |
| A15 Oyuncu paneli | [a15-gamer-panel-review.md](a15-gamer-panel-review.md) | orta | Gerçek panel yok. 35+ için en kırılgan iki nokta: L2'nin yoğunluğu ve "seçili ÇEKÇEK'e tekrar bas = boy değişir" gizli etkileşimi |
| A16 Trend | [a16-trend-review.md](a16-trend-review.md) | orta | K3 tür kalıbına birebir oturuyor; ayrışan tek aday K1. Twist'in farklı olduğu kanıtsız (rakipler oynanmadı, reklam kütüphanesi taranmadı) |

Ajan doğrulaması (ana oturum, 2026-11-27): A14'ün sahne zamanı bulgusu kodla tutuyor. `capture/scenes.ts`
dosyasında K1'in tek çekişi 1,2. sn'de başlıyor ve 6,5 sn sürüyor. GDD §9'daki "dalga anı kreatifin ilk
karesi" hedefi bugünkü kayıtta karşılanmıyor.

Ana oturumun A12 bulgularına yaptıkları (2026-11-27):
- **B1 düzeltildi.** Rampa artık halının alt kenarında bitiyor (`App.tsx` toGrid, `capture/ghost.ts`).
- **B3 düzeltildi.** `config.ts` yorumu README ile aynı sayıyı veriyor (≈ 2,5×).
- **Açık kalanlar:**
  - B2: boy göstergesi bayrağı sıfırlanmıyor; düşük öncelik.
  - B4: kayıt modunda FNV pin testi yok, yalnız skaler pin var.
  - B5: her hareket olayında `getBoundingClientRect` çağrılıyor; düşük öncelik.

Bu açıkların hiçbiri his testini engellemiyor.

## İnsan kapısı kartı (paket)

```text
KAPI:            M5-Web insan his kapısı (fabrika F-119 · game-cleaner GC-016)
SÜRE:            ≈ 10 dk telefonda oynama + ≈ 2 dk K1–K3 izleme
URL / BUILD:     game-cleaner web prototipi, varsayılan mod `manual` (ayrıntı: game-cleaner/docs/M5-HUMAN-FEEL-TEST.md)
SENARYO:         L1 → L2 → L3 doğal oyna; ikinci turda üç çekçek boyunu aynı halıda dene, kenarı ve son lekeleri gözle
3–6 GÖZLEM SORUSU: kartın §2 tablosu ve §3 soruları (A10, A11, A12, A13, A15 sorularından süzüldü)
CEVAP FORMATI:   her satıra 1–5 puan + en çok bir cümle; sonuç şablonu game-cleaner/DECISIONS.md'ye
GEÇERSE SONRAKİ MAKİNE: eski araç modlarının silinmesi → GC-019 görsel geçiş (M5-Web) → K1–K3 kaydı → M6 kreatif brief (A6; A14/A16 soruları girdi)
GEÇMEZSE TEK DÜZELTME: kartın "en kritik sorun" satırı tek polish turu olur; kapsam büyütülmez (05 iki tur kuralı)
```

## M6 brief'e ertelenen sorular (his testinde sorulmaz)

- A14: K2 testte nasıl yer alsın (near-miss yalnız son karede / kötü el ilk 3 sn'ye / K2 elenir)? K1'in
  ilk 3 sn'sine dalga ön-kesiti konsun mu?
- A16: K3'ün gerçek-yıkama yarısı nereden gelsin (kendi çekim / yalnız oyun / K3 elenir)? Kampanyadan önce
  harcamasız rakip reklam taraması yapılsın mı?
- A15: İlk segment turu için 18–34 ve 35+ gruplarından 3–5'er gönüllü bulunabilir mi?
