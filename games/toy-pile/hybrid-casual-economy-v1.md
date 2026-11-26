# Toy Pile — Hybrid-Casual Ekonomi v1

**Son güncelleme:** 2026-11-23 · **Üreten:** A3/A9 uygulama paketi · **Durum:** Taslak — M3/M6 insan kapıları açık

Bu belge, [gdd-lite.md](gdd-lite.md) içindeki v1 dummy monetizasyon yerleşimlerini ölçülebilir bir Hybrid-Casual ekonomi sözleşmesine çevirir. Gerçek reklam/IAP SDK entegrasyonu ve bütçeli test bu belgenin kapsamı dışındadır.

## 1. Ekonominin amacı

Core loop değişmez: oyuncu 3 eş objeyi tap ile toplar, pop/shockwave ile fizik yığını yeniden düzenlenir ve kutu temizlenir. Monetizasyon, oyuncunun doğru kararı tekrar etmesini cezalandırmadan üç noktaya bağlanır: fail kurtarma, seviye sonu ödül seçimi ve kozmetik ilerleme.

| Katman | İlk yerleşim | Oyuncu değeri | Test durumu |
|---|---|---|---|
| Rewarded | `continue_fail`, `add_slot`, `double_reward`, `shuffle` | Hata sonrası ajans veya ödül çarpanı | Web prototipte stub |
| Interstitial | `level_end` | Seviye geçişinde düşük frekanslı reklam | Web prototipte yok |
| IAP | `remove_ads`, `starter_pack`, `skin_bundle`, `skip_level` | Zaman/özelleştirme tercihi | Unity v2 / gerçek satın alma yok |

## 2. Kaynaklar ve harcama

- **Coin kazanımı:** seviye tamamlanınca skorun `score / 10` karşılığı; `double_reward` ile bir kez ikiye katlanır.
- **Coin harcaması:** `shuffle` için config'teki maliyet. Coin yetersizse rewarded alternatif sunulur.
- **Kozmetik:** skin/tema koleksiyonu yalnızca görsel fark yaratır; güç satmaz.
- **Enerji:** v1'de zorunlu ekonomi değildir. Can/enerji sistemi ancak retention verisi tekrar oynama ihtiyacını desteklerse M3 revizyonuna alınır.

Tüm değerler GameConfig/RemoteConfig'te tutulur; koda sabit gömülmez. Web prototipteki coin ve rewarded akışları yalnızca davranış testi içindir.

## 3. IAP taslağı (ölçüm öncesi fiyat kararı değildir)

| SKU adayı | İçerik | Rol | Durum |
|---|---|---|---|
| `remove_ads` | Interstitial kapatma | Sürtünme azaltma | Fiyat doğrulanmadı |
| `starter_pack` | Coin + 1 kozmetik | İlk değer teklifi | Fiyat doğrulanmadı |
| `skin_bundle_01` | 3 kozmetik tema | Koleksiyon/uzun vadeli hedef | İçerik üretimi v2 adayı |
| `skip_level_05` | 5 seviye atlama | Zor seviyede çıkış | Abuse ve retention testi gerekli |

Gacha veya gerçek para ile rastgele güç satışı bu v1 kapsamına alınmaz. Değişken ödül, oynanıştaki sürpriz/shockwave ve görünür coin ödülüyle sınırlandırılır.

## 4. Analytics sözleşmesi

Çekirdek event'ler için [schemas/event-schema.md](../../schemas/event-schema.md) tek kaynaktır. Bu tasarımda yeni event uydurulmaz.

| Olay | Placement / SKU | Başarı ölçümü |
|---|---|---|
| `ad_offer` → `ad_shown` → `ad_reward` | `continue_fail`, `add_slot`, `double_reward`, `shuffle` | Teklif → izleme → ödül dönüşümü |
| `iap_initiated` → `iap_purchase` | SKU | Satın alma dönüşümü ve net gelir |
| `level_complete` / `level_fail` | `level_id`, `fail_reason` | Ekonomi etkisi ve oyuncu sürtünmesi |

## 5. M7 eşik kullanımı

Tek doğruluk kaynağı [ops/esikler.md](../../ops/esikler.md)'dir. Mevcut hedefler: LTV `> $0.50` veya CPI üstü, ARPU `> $0.45`, IAP gelir oranı toplam gelirin `≥ %20–30`'u. Bunlar karar önerisi değil, veri geldiğinde karşılaştırılacak eşiklerdir.

- Web prototipte CPI/CTR yoksa alan `doğrulanamadı` kalır; stub etkileşimleri gelir kanıtı sayılmaz.
- LTV/ARPU yalnızca gerçek gelir olayları ve tanımlı cohort penceresi oluştuğunda hesaplanır.
- Bir eşik sonucu karar vermez; A7 ham veri + eşik tablosunu raporlar, nihai karar Nazım'a aittir.

## 6. İnsan kapıları ve v2 sınırı

1. M3: GDD ve ekonomi yerleşimleri onayı.
2. M5-Web: insanın cihaz/tarayıcıda game feel onayı.
3. M6: bütçe onayı olmadan gerçek kampanya veya SDK harcaması yok.
4. M7: LTV/ARPU/IAP oranı verisi yoksa `doğrulanamadı`; tahmin karar yerine geçmez.

Gerçek mağaza, ödeme, reklam mediation, enerji ekonomisi, canlı fiyat optimizasyonu ve koleksiyon içeriği v2/Unity soft launch kapsamındadır.
