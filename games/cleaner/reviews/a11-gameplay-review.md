# A11 Gameplay Review — Çekçek (cleaner) — M5-Web

- Tarih: 2026-11-27
- Uzman ajan: A11 Gameplay Designer (kod okuma + saf çekirdek benzetimi, Node; telefonda oynanmadı, gerçek oyuncu verisi yok)
- İncelenen çıktı: M5-Web prototipi, game-cleaner commit 463837c (3 boy dahil): `core/config.ts`, `game.ts`, `rules.ts`, `level.ts`, `ui/App.tsx`, `Hud.tsx`, `session.ts`; GDD §3, §6, Ek A-9; README "Çekçek boyları". `manual` mod Nazım'ın kararı; mod karşılaştırması yeniden açılmadı.
- Kanıt (yollar `game-cleaner/web-prototype/` köküne göre):
  - K1 `src/core/config.ts:20-27`: küçük/orta/büyük = yarıçap 1,4/2,1/3, waveMul 0,8/1/1,25, leakMul 0,35/1/2; varsayılan orta. `README.md:117-126` ölçümü: tek çekişte temizlenen hücre 23/64/115, yanda kalan su 0,19/0,67/1,26, tam L1 halı 77/45/31 vuruş ("Nazım'ın elle doğrulaması gerekir").
  - K2 Benim yeniden üretimim (scratch betik, repoda yok; çekirdek; parmak hızı 40 hücre/sn VARSAYIMI): tek düz çekişte kalan su 0,187/0,668/1,257 (README ile tutarlı). Naif sistematik oyuncuyla L1: orta 42 vuruş ≈ 41 sn, büyük 28 vuruş ≈ 27,5 sn, ikisi de 3★; coin/sn büyük ≈ 59, orta ≈ 48. Küçük 252 vuruşta bitmedi (politika sınırı, kanıt sayılmaz). README'nin 77/45/31'ini bu politikayla yeniden üretemedim.
  - K3 `src/core/game.ts:79`, `:276`: L1'de (prefoam) ve tank boşalınca seçili araç zaten ÇEKÇEK. `src/ui/App.tsx:364-373`: seçili ÇEKÇEK'e her basış boyu döndürür (küçük → orta → büyük → küçük), titreşim 8 ms (`session.ts:30`). `game.ts:267`: vuruş sürerken seçilen boy vuruş bitince etkin; HUD noktaları seçimi hemen gösterir (`session.ts:226`). `strings.ts`/`hint.ts` içinde boy ipucu yok (arama).
  - K4 `src/core/level.ts:15-25`: `getLevel` yalnız seed + `prefoam` (L1) üretir; seviye başına ölçek/yoğunluk/leke parametresi yok. GDD §6 (satır 50-70) en-boy/ölçek kuralları ve "ilk 3 seviye ≤ 45 sn" (satır 63) ister.
  - K5 `src/core/rules.ts:164-181`, `config.ts:95,166-173`: perfect = karşılıklı iki kenar bandı (2 hücre) + sapma ≤ 1,6 + iş ≥ 1; coin 5·min(kombo, 3). Geometri boydan bağımsız. K2 benzetiminde toplam perfect: orta 34, büyük 21.
  - K6 Aynı benzetim, son leke: 3×3 kir bloğu (Σ3) halı ortasında, büyükle tek vuruşta kir biter (ilerleme 1,0) ama su 0,49 kalır (eşik `waterDoneMax` 0,05) → 4 vuruşta tamamlandı; kenara yakın 3 vuruş; köşede 1 vuruş (su 0,046). Küçük/orta için benzetim kurulumum güvenilir sonuç vermedi: README satırına (tek vuruş / ikinci geçiş) bırakıyorum.
  - K7 Dokunmada alt kenardan başlama (A12 K3, `src/ui/touch.ts:25-29`): güvenli alanlı 390×844'te en alta başlangıç satırı ≈ 36,98; perfect bandı için > 37 gerekir.
- Gözlem (kanıttan çıkarım):
  - G1 Büyük boy açık halıda baskın: K2'de ≈ %33 az vuruş/süre, ≈ %22 yüksek coin/sn, yıldız aynı (A13 G9: yıldız tanka bağlı, boyu görmez). Tek fren (kirli su, K1) açık halıda hissedilmiyor, yalnız son lekelerde ödeniyor (K6). A13 T5 ("kolay mod baskın seçim") için sayısal destek; hâlâ tahmin.
  - G2 Küçük boy açık halıda tuzak: yol uzunluğundan, 40 hücre/sn varsayımıyla L1 ≈ 75 sn (küçük) / 44 (orta) / 30 sn (büyük) [tahmin]. GDD §6 "≤ 45 sn" sınırında yalnız orta (sınırda) ve büyük kalır.
  - G3 Akıllı strateji "büyükle sür, son lekede küçüğe in". Büyük → küçük 1 basış, küçük → büyük 2 basış: inmek kolay, çıkmak zor. Boy yalnız halının sonunda gerçek bir ödünleşim; başı ve ortası tek cevaplı.
  - G4 `manual` riski: araç zaten ÇEKÇEK iken "seçili mi?" diye ya da alışkanlıkla dokunan oyuncu boyu sessizce orta → büyük yapar (K3). Gözün halıda olduğu anda 8 ms titreşim ve düğmedeki üç nokta kolay kaçar; ipucu yok. Geri dönüş 2 basış. İki düğme ve araç seçimi kendi başına düşük risk görünüyor (tahmin).
  - G5 Zorluk eğrisi düz (K4): L1..Ln aynı 40×28 halı; seed dışında tek değişken oyuncunun boy seçimi. GDD §6 eğrisi uygulanmamış, bilinçli erteleme kaydı bulunamadı. Düz eğri + baskın boy = ilk 3 halıdan sonra çözülmüş strateji [tahmin].
  - G6 Son leke akışı konuma bağlı (K6): köşe/kenarda su dışarı taşar, ortada iç alana yayılıp ek vuruş ister. Beceri (lekeye kenardan yaklaşmak) maliyeti düşürür: iyi; ama bunu oyuncuya söyleyen hiçbir şey yok.
  - G7 Perfect erişimi: geometri boydan bağımsız; büyükte vuruş az olduğundan toplam perfect az (K5), vuruş başına oran doğrulanamadı. A13 T5'in "büyükte kombo coin'i şişer" ucunu benzetimim desteklemedi. Alttan başlayan dikey perfect güvenli alanlı telefonlarda ulaşılamıyor (K7).
  - G8 Birikinti büyüklüğü boyla 6–7× (0,19 → 1,26, K1/K2): büyükte halının görünür parçası. "Ustalık mı angarya mı" A10 T4 ve A10 sorusu 1'de; burada tekrar sorulmuyor.
- Hipotez / tahmin (hepsi **doğrulanamadı**):
  - T1 [tahmin] Oyuncu orta boyla başlar, 1–2 halıda tekrar basmayı yanlışlıkla bulur, büyüğe geçince "daha hızlı" hisseder ve orada kalır. Küçüğü yalnız son lekede seçen az olur.
  - T2 [tahmin] Büyükte yan şeritlere yayılan su ilk halılarda "temizlik hissini" bozar; sonra son leke angaryası baskın duygu olur.
  - T3 [tahmin] 390×844'te büyük fırçanın alt kenarı (yarıçap ≈ 42 px) 44 px kaymayla parmak ucuna değer; büyükte aracın ucunu görmek zorlaşabilir.
  - T4 [tahmin] A10 T5'e ("boyla agency artar") kısmen katılmıyorum: G1–G3'e göre açık halıda tek baskın seçim var, agency yalnız son lekede. Test sınar.
- Risk seviyesi: orta — mekanik his büyük ihtimalle sağlam (tahmin); boy dengesi (G1–G3), gizli boy döngüsü (G4) ve düz eğri (G5) his kapısında "anlamsız seçenek" bulgusu üretebilir. Hiçbiri oynanarak doğrulanmadı.
- Önerilen deney (Nazım'ın 10 dk'lık testi içinde; ek iş ≤ 5 dk):
  - D1 Tek ayar: büyük boyun `leakMul` değeri 2 → 3 (`config.ts:26`), L2'de aynı halı iki tur (2, sonra 3). Neden: baskınlığın tek freni açık halıda hissedilmiyor (G1); sızıntıyı artırmak maliyeti halının ortasına çeker. Bak: (a) büyükle başlayıp kendiliğinden orta/küçüğe indin mi, kaçıncı vuruşta; (b) halı başına boy değiştirme sayısı; (c) yan suyu "bedel" mi "angarya" mı saydın. Sonuç karar değil, denge girdisi.
  - D2 Boy günlüğü: her halıda hangi boyla başladın, kaç kez döndürdün, istemeden döndüğün oldu mu (G4).
  - D3 Süre: L1'i orta ve büyükle ikişer kez kronometre/ekran kaydıyla oyna; GDD §6 ≤ 45 sn ile karşılaştır (G2). Küçüğü yalnız bir kez dene.
  - D4 Güvenli alanlı telefonda alt kenardan başlayıp yukarı çek: perfect çıkıyor mu (G7, A12 D1).
- İnsan kapısında sorulacak soru (test kartına ek, en çok 2):
  1. Üç boydan hangisini ikinci turda hiç seçmedin, neden (çok yavaş / çok su bırakıyor / farkı anlamadım)? Boyu kaç kez, hangi anda değiştirdin; istemeden değiştiği oldu mu?
  2. Halının sonunda son lekeye yaklaşırken boyu sen mi küçülttün, yoksa büyükle ısrar mı ettin? Küçültmek aklına geldi mi?
- Karar sahibi: insan (Nazım). Boy değerleri fabrika eşiği değil oyun dengesidir; GDD §6 ve Ek A-9 kararı GDD sahibinde. A11'in veto, eşik, bütçe yetkisi yok (EXPERT_COUNCIL §6); review üretim ajanına girdidir, zorunlu gereksinim değildir.
