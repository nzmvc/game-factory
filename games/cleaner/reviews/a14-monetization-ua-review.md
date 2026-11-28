# A14 Monetization / UA Review — Çekçek (game-cleaner) — M6 hazırlık

- Tarih: 2026-11-27
- Uzman ajan: A14 Monetization / UA (Uzman Konseyi, game-cleaner pilot uygulaması)
- İncelenen çıktı: K1–K3 tanımı (`game-cleaner/docs/12-CPI_TEST_PLAN.md`, `docs/03-aday-karti-ve-secim.md` M6 önizleme), kayıt sahneleri (`web-prototype/src/capture/scenes.ts`, README "Kayıt modu"), GDD §5/§10 + Ek A-1/A-7, DECISIONS 2026-11-27. **Video henüz yok: "ilk 3 sn" betik zamanlarından okundu, görüntüden değil.**
- Bağlanacağı çıktı: A6 M6 kreatif brief'i ve insan test kartı. Eşikler `GameFactory/ops/esikler.md`'den okunur; bu review eşik karşılaştırması yapmaz.

## Kanıt
- Betik zamanı = `lead 1 sn` + vuruş `at`. K1 (12,2 sn): tek vuruş ekranda 2,2–8,7 sn; dökülme/PERFECT ≈ 8–9. sn. K2 (13,0 sn): düzgün çekiş 1,8–5,2 sn, "kötü" eğri çekiş 6,1–9,1 sn. K3 (14,9 sn): köpük şeritleri 1,8–5,3 sn, çekçek 5,8. sn'den sonra, ilk dökülme ≈ 8,3 sn.
- Hayalet parmak ≈ 1. sn'de belirir. Kayıt modunda HUD, yüzde ve "TANKI DOLDUR" yok (README madde 14, 17): üç videoda rewarded anı ve yazı yok.
- Varsayılan çekçek yarıçapı 2,1 hücre (`src/core/config.ts`) → tek şerit ≈ 4,2/28 ≈ halının %15'i (hesap). K1 halıyı bitirmez.
- K2 halıyı görünmeden ≈%93'e getirir (sahne yorumu); başlık "%97", aday kartı "%96". K3 sahnesi yalnız oyun (L4); karttaki bölünmüş ekran / gerçek yıkama görüntüsü yok; süre 14,9 sn, kart 10–12 sn.
- GDD: `inter_level_end` L1–3'te yok; oturum 2–4 halı; tank cömert (ort. %15–25 artan); Ek A-1 tankı yalnız köpük harcar; Ek A-7 doldurma oyuncu başlatır. Şemada `tank_empty`, `rewarded_offer_shown`, `rewarded_completed` kayıtlı.
- Rakip yorumları: ana şikâyet reklam yükü ("~2 dk reklam, 45–60 sn oyun"; 2023/2025 yorumları). https://apps.apple.com/us/app/id6443617337?l=en-us (açıldı). Carpet Cleaning ASMR 2,0/5, 32 oy (arama özeti): https://apps.apple.com/us/app/-/id6501984874
- Reklam–oyun uyumu: ASA kararları "farklı tür" ve grafik/mekanik uyumsuzluğunu yanıltıcı sayar; "Not all images represent actual gameplay" yazısı yetmemiş (22 Ağu 2024). https://www.asa.org.uk/news/don-t-hate-the-player-hate-the-game-play-misleading-gameplay-in-videogame-ads.html (açıldı). Birleşik Krallık kuralı; hedef coğrafya belli değil; Meta / Google Play metni doğrulanamadı.
- Fail-bait: yalnız satıcı yazısı, rakamsız ve kaynaksız. https://segwise.ai/blog/fail-ads-mobile-game (açıldı). Rewarded çerçevesi "bu yerleşimle hangi davranışı satın alıyorum?": https://sensortower.com/blog/best-mobile-game-monetization-retention-practices (Mart 2026, açıldı). "Sahte playable → D1 %32 vs %14" iddiası ikincil, doğrulanamadı (https://expertbeacon.com/the-deceptive-rise-of-fake-playable-ads-and-how-to-stop-them/, 403).

## Gözlem
1. İlk 3 sn K1: 1 sn durağan kirli halı + parmak + vuruşun ilk ~0,8 sn'si; dev dalga ve dökülme 5–9. sn. GDD §9 "dalga anı kreatifin ilk karesi" ve kartın "dev kahverengi dalga" hook'u betikte ilk 3 sn'de yok.
2. K2'nin ilk 3 sn'si düzgün çekiş; "kötü el" 6. sn'den sonra. Kartın fail-bait hook'u ilk 3 sn'de değil, son karede (kalan birikinti).
3. K3'ün ilk 3 sn'si köpük; twist (çekçek + dalga) 5,8. sn'den sonra. Gerçek yıkama yarısı betikte yok.
4. K1–K3'te hook ve son kare birlikte değişiyor (K1 dökülme/PERFECT, K2 kalan birikinti, K3 temiz desen + ×2): CTR farkı hook'a atfedilemez (karışık etki).
5. Yanıltıcı reklam riski: K1 düşük–orta ("3 çekişte bitir" kart metni oyunla uyuşmaz: bir şerit ≈ %15, halı 60–90 sn; 12 sn'lik tek çekiş hız yanılsaması verir). K2 orta–yüksek (vaat beceri/meydan okuma, oyun zamansız, cezasız, ilk 3 seviye kaybedilemez; tür uyumsuzluğu). K3 orta (gerçek yıkama ↔ 2D ızgara görsel uçurum; GC-019 görsel geçişi sonrası ölçülebilir).
6. Rewarded kreatifte gösterilmemeli: (a) tank yalnız köpükle boşalır ve L1 köpüklü açılır, ilk halılarda anlamlı değil; (b) K2'nin kalan birikintisi bedava itilir (A-1), reklam kurtarmaz; "reklamla bitir" izlenimi yanlış olur; (c) rakip şikâyeti reklam yükü, reklam anı görmek kitleyi o yöne süzebilir (hipotez); (d) "reklamsız" da denmemeli, `inter_level_end` var. Doğru ayrım ("zorla reklam yok, doldurma oyuncunun seçimi") store/ASO işidir (M8).
7. CTR/CPI'nin hangi hedefe (mağaza, web prototip, CTR-proxy) gideceği planda yazılı değil (Açık soru 6). "İndir" CTA'sı olan, mağazada olmayan bir ürün ayrı yanıltma riskidir.
8. Ses: tür sesli izleniyor ve oyunun ASMR'si prosedürel WebAudio. README'deki macOS Shift+Cmd+5 kaydının sistem sesini aldığı doğrulanamadı; sessiz video riski.

## Hipotez / tahmin
- [Tahmin] K1'de dalga ilk 3 sn'de görünmezse thumb-stop düşer; kendi verimiz yok, doğrulanamadı.
- [Hipotez] K2 CTR'ı yükseltir ama beklenti uyumsuzluğu D1'i düşürür; satıcı iddiaları doğrulanamadı.
- [Hipotez] Faz 2'de gelir tek başına rewarded + 4. halıdan sonraki interstitial'a yaslanır: ilk oturumda reklam envanteri ≈ 0–1 gösterim, `rw_tank_refill` fırsatı seyrek. Ölçülmeden bilinemez.
- [Tahmin] Betikteki PERFECT'ler tasarım gereği garantili; gerçek oyuncuda oran doğrulanamadı.

## Risk seviyesi
orta (K1 düşük–orta · K2 orta–yüksek · K3 orta · rewarded'ı kreatifte göstermek orta; göstermemek düşük)

## Önerilen deney
- Matris (bütçe değil, tasarım önerisi): hook H1 = dalga ön-kesiti, H2 = near-miss/kötü el, H3 = gerçek→oyun; son kare S1 = aynı halı kirli|temiz, S2 = dökülme + PERFECT, S3 = kalan birikinti. Tur 1: 3 hook × S1 (tek değişken). Tur 2: kazanan hook × {S2, S3}. Son kare = sahnelerdeki 1,5 sn tutuş.
- Kreatif metni: "3 çekişte bitir", "reklamsız", "meydan okuma" iddiası yok; yazı yok. K2 near-miss'i "bitirmek seninle" tonu yerine ASMR tonunda bırak.
- Kayıttan önce 10 sn'lik deneme çek, ses var mı doğrula.
- Faz 2 için şimdiden ölçülecek (prototip konsolu; gelir kanıtı değildir): `tank_empty` oranı/halı ve `progress_pct` dağılımı; `rewarded_offer_shown` → `rewarded_completed` oranı (stub niyet vekili); L1–L4 tamamlama süresi ve oturum başına halı sayısı; ilk dökülme süresi, `perfect_count`. Şemada olmayan teklif reddi ve oturum başlangıcı için önce `docs/02-EVENT_SCHEMA.md`'ye kayıt gerekir.

## İnsan kapısında sorulacak soru (M6 brief'e eklenebilir)
1. K2 testte nasıl yer alsın? (a) şimdiki sıra: near-miss yalnız son karede [öneri] (b) kötü el ilk 3 sn'ye alınır (gerçek fail-bait, vaat riski yüksek) (c) K2 elenir.
2. K1'in ilk 3 sn'sine dalga/dökülme ön-kesiti (0,5–1 sn) konsun mu? (a) evet, GC-019 sonrası kurguda [öneri] (b) hayır, vuruş olduğu gibi.

## Karar sahibi
İnsan (Nazım): kreatif seçimi, bütçe ve kanal onayı. Eşik karşılaştırması M7'de A7, eşik tablosundan. A14 veto veremez, kampanya başlatamaz.
