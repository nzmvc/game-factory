# A5 — M5-Web Toy Pile Prompt Paketi

**Son güncelleme:** 2026-11-23 · **Hedef:** 48 saatlik web-playable dikey dilim

## Girdi

- [Toy Pile GameBrief](../../games/toy-pile/gdd-lite.md)
- [Hybrid-Casual ekonomi](../../games/toy-pile/hybrid-casual-economy-v1.md)
- [Event standardı](../../schemas/event-schema.md)

## Uygulama promptu

> Babylon.js + React + TypeScript ile ayrı bir `web-prototype/` dizininde Toy Pile'ın tek seviyelik, portre odaklı web dikey dilimini oluştur. Core loop: 18 obje / 6 tür / tap ile seçim / üçlü eşleşmede pop / shockwave feedback / 7-slot bar / near-miss ve fail-kurtarma. Gerçek reklam veya IAP SDK bağlama; `rewarded_stub` davranışını UI'da açıkça göster. Coin, streak, `double_reward`, `shuffle` ve `add_slot` yalnızca ölçüm öncesi prototip davranışını kanıtlasın.
>
> 3 saniye okunabilirlik, düşük asset maliyeti, mobil touch input ve responsive portre görünümü önceliklidir. React yalnız HUD/ekran durumunu, Babylon.js yalnız 3D sahne ve picking'i yönetir. Oyun kodunu GameFactory repo'suna yazma; oyun reposunda yaşat. Teslimde kurulum, build, test ve insanın tarayıcıda oynayacağı kontrol listesini markdown olarak ekle.

## Kabul kriterleri

- [ ] Temiz kurulumda `npm install` ve `npm run build` çalışır.
- [ ] Tap ile üçlü eşleşme, bar doluluğu, near-miss, pop/shockwave ve win akışı görünür.
- [ ] `shuffle` ve `+1 slot` gerçek para harcamadan stub olarak çalışır.
- [ ] Web prototip süresi 48 saat tavanını aşmaz.
- [ ] Web onayı ve CPI/CTR verisi olmadan Unity portu tetiklenmez.
