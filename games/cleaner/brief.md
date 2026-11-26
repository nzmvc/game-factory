---
schema_version: "1.0"
brief_id: "GB-2026-11-25-001"
origin: "insan"
radar_card_id: "R-2026-11-23-01"
mekanik:
  adi: "Squeegee wash — köpükle + çekçekle halı yıkama"
  referans_oyunlar:
    - "House Makeover: ASMR Cleaning (Mad1 Games)"
    - "Perfect Makeover: Cleaning ASMR (Game District)"
    - "Clean My Carpet - ASMR Washing (Alictus)"
  kanit: "House Makeover: Ağu 2025 çıkış, 40.7M indirme. Perfect Makeover: Kas 2025 çıkış, 34M+ kurulum; Eyl 2026 hyper-casual indirme Top 15 (kaynak: AppMagic blog, 'From Scrolling to Game Ideas'). Clean My Carpet: 5M+ (mwm.ai) — appgoblin iOS için ~344K gösteriyor, ÇELİŞKİLİ. Birincil AppMagic / Sensor Tower doğrulaması YAPILMADI (aday kartı, 2026-11-23)."
  kontrol_semasi: "drag"
  icerik_uretimi: "algoritmik"
  twist: "Alet değil su kahraman: çekçeğin önünde büyüyen kirli su dalgası; uzun, düz çekişte 'perfect stroke' ve dalganın kenardan dökülmesi. Zamansız, cezasız, bölüm ortası reklamsız."
skorlar:
  cetvel_70: 59
  yesil_isik: true
  override:
    gerekce: "Toplam 59/70 eşiğin üstünde, ancak rekabet yoğunluğu = 1 olduğu için kritik zayıflık vetosu tetiklendi. Diğer beş kriter 4–5 puan ve testin maliyeti düşük; Nazım vetoyu bilinçli ve yazılı olarak aştı."
    sigorta: "Tam prototip yerine önce Sprint A çıktısı (his + 15 sn oynanış kaydı), ardından kreatif testi. Eşik geçilmezse iterasyon hakkı yok: doğrudan ÖLDÜR (vetolu aday DÜZELT hakkı kazanmaz). Reklam harcaması ayrı bütçe onayı ister."
    onaylayan: "Nazım Avcı — 2026-11-24 (imza kutusu: game-cleaner/docs/03-aday-karti-ve-secim.md)"
tasarim_cekirdegi:
  core_loop: "Kirli halı gelir → köpükle (parmağı gezdir) → çekçekle (parmağı çek; kirli su dalgasını kenara it ve dök) → %100 → parlama + önce/sonra → yıldız + coin → sonraki halı. Halı 60–90 sn; zamanlayıcı, can ve sert fail yok."
  oturum_hedefi_dk:
    - 2.0
    - 5.0
  zorluk_kurali: "Katsayılar RemoteConfig'ten; DifficultyService seviye numarasından üretir. Halı alanı, kir yoğunluğu ve inatçı leke sayısı kademeli artar (inatçı leke L5'te tanıtılır); tank cömertliği azalır. Her 4–5 seviyede nefes seviyesi; ilk 3 seviye kaybedilemez. Her kir maskesi çözülebilir; bot doğrulaması gerekmez."
  monetizasyon:
    rewarded_yerlesimler:
      - "rw_tank_refill — tank bitince: tankı doldur ve bitir"
      - "rw_special_rug — özel halıyı (her 3. halı) erken aç"
      - "rw_double_coin — sonuç ekranında 2× coin"
    interstitial_kurali: "RemoteConfig — yalnız sonuç ekranından sonra; L1–3'te yok; seviye ortasında asla"
uretim:
  tavan_gun: 14
  sasi_modu: "lite"
  arac: "claude-code"
completion:
  zorunlu_alan: 15
  dolu: 15
  score: 100
onaylar:
  secim: "2026-11-24"
  butce: null
---

# GameBrief: Çekçek (çalışma adı) — `squeegee_wash`

> **M2 Seçim Kapısı:** Koşullu yeşil ışık — 59/70; rekabet = 1 vetosu Nazım'ın yazılı override'ıyla aşıldı (2026-11-24).
> **Sözleşme Durumu:** Geçerli (Completion Score: 100) — §4'teki notlarla birlikte okunur.
> **Kaynaklar:** aday kartı `game-cleaner/docs/03-aday-karti-ve-secim.md` · GDD taslağı `game-cleaner/docs/04-GDD-v0.1.md` · eşikler [ops/esikler.md](../../ops/esikler.md)

---

## 1. Mekanik Tanımı

Oyuncu üstten görünen kirli bir halıyı tek parmakla yıkar.

* **Köpük:** Parmak basılı gezdirilir; altına köpük basılır, köpük kiri emer. Köpük tank harcar.
* **Çekçek:** Parmak basılı çekilir; çekçek hareket yönüne dik döner, geçtiği şeritte köpüğü ve kiri siler,
  önünde kirli su biriktirir.
* **Bitiş:** Halı tamamen temizlenince parlama + önce/sonra + yıldız ve coin. Tank biterse seviye bitmez;
  mevcut yüzdeyle sonuç ekranı ve "tankı doldur" teklifi gelir (sert fail yok).

## 2. Twist Fikri: Kirli Su Dalgası

1. **Dalga:** Çekçeğin önünde, silinen kir miktarıyla büyüyen ve koyulaşan bir dalga oluşur. Halının kenarına
   ulaşınca dökülür — kazanç anı budur ve reklamın ilk karesidir.
2. **Yarım bırakma:** Parmak kalkarsa dalga halının üstünde birikinti olarak kalır; tekrar itilmesi gerekir.
   Doğal beceri: uzun, kesintisiz, kenara kadar çekiş.
3. **Perfect stroke:** Kenardan kenara, sapması düşük tek çekiş → ekstra parlama, yükselen ses, küçük bonus;
   üst üste perfect kombo yapar.

## 3. Geliştirme Yaklaşımı

* **Sıra (Nazım, 2026-11-25):** M5-Web'de "kahraman an + 15 sn video" → web his onayı → kreatif testi →
  (eşik geçilirse) ekonomi sözleşmesi → Unity portu. Web'den gelir hedefi yok; gelir Faz 2'de mobilden.
* **Süre sınırı:** Web prototip ve Unity tavanları [ops/esikler.md](../../ops/esikler.md) "Kapı kuralları"ndadır;
  bu brief'teki `tavan_gun: 14` Unity geliştirmesi içindir.
* **Teknik çekirdek:** Tek durum dokusu (kir · köpük · ıslaklık · sertlik); prosedürel kir maskesi + desen
  havuzu. Seviye tasarımı el işi gerektirmez.
* **Şasi:** `Chassis.Core` sözleşmesi (`IGameMechanic`, `EventBus`, `LevelData` / `LevelResult`) kullanılacak.
  Şasi şu an `game-toy-pile` içinde; uyum farkları [durum kartında](README.md).
* **Tasarım kararları (2026-11-25):** tek tank, yalnız köpük harcar; araç seçimi için üç mod web'de denenir;
  ilk halı köpüklenmiş açılır. Ayrıntı: GDD Ek A.

## 4. Okuma notları (completion hesabı)

* **Sayım:** 15 zorunlu alan = mekanik 6 + skorlar 2 + tasarım çekirdeği 4 + üretim 3 (Arrow Puzzle brief'iyle
  aynı sayım; kural şemada yazılı değil — [ACTIONS.md](../../ACTIONS.md) F-103). 15/15 dolu → 100.
* **`kanit` dolu ama ikincil kaynaklı:** birincil AppMagic / Sensor Tower doğrulaması yapılmadı; Clean My Carpet
  rakamları kaynaklar arasında çelişiyor. Referans oyunlar henüz bizzat oynanmadı.
* **`radar_card_id`:** fikir radardan değil insandan geldi. Kart fabrikanın `radar/taramalar/` klasöründe değil,
  oyun reposundadır.
* **`arac`:** şema enum'unda Manus yok. Web spike'ını Manus yazdı; devamı ve Unity promptları Claude Code içindir.
  Fabrika varsayılanı F-105'te açık.
* **Tasarım çekirdeği taslaktan geliyor:** alanlar GDD v0.1 taslağından ve Nazım'ın 2026-11-25 kararlarından
  dolduruldu; GDD v1.0 onaylanmadı.
* **Sıra geriye dönük düzeltildi:** GDD taslağı (2026-11-23) bu brief'ten önce yazılmıştı; brief 2026-11-25'te
  kayıt açılırken oluşturuldu.
