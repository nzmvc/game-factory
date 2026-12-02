# ADR-0009 — Otonomi kademeleri ve Faz 3a / 3b ayrımı

**Tarih:** 2026-11-30 (güncelleme: 2026-12-02) · **Durum:** Taslak (yön: Nazım'ın 2026-11-30 ve 2026-12-02 seçenekli oturum yanıtları; kademe tablosu ve Kademe 1 ayrıca onay bekliyor) · **Karar sahibi:** Nazım

## Bağlam
Fabrika yapısının incelemesinde (2026-11-30, yapı odağıyla yeniden 2026-12-02) dört bulgu:
- **Ajan katmanı rol kartıydı, prosedür değildi.** Dokuz ajan spec'inden yalnız ikisinin `.claude/agents/` altında çalışır tanımı vardı. Spec'lerde adım, çıktı şablonu ve kabul denetimi yoktu. Komutlar ana oturumu ajan gibi davrandırıyordu; "inşa eden infaz etmez" kuralı ayrı bağlam ister.
- **"Deterministik" denen karşılaştırma bir prompttu.** `/karar` bir komut metniydi; `tools/` altında yalnız `pano.mjs` vardı.
- **Otonom çalışma kuralları terfi etmemişti.** Soru sormayan operasyon, kapı kartı ve ajan raporu standardı [strateji belgesinde](../strategy/game-factory-autonomous-operating-model.md) duruyordu; doğruluk hiyerarşisinde orası tarihî kaynaktır ([ADR-0003](ADR-0003-dogruluk-hiyerarsisi.md)).
- **[ADR-0004](ADR-0004-once-prompt-sonra-sdk.md) tetiği çözeceği sorunu bekliyordu.** "≥ 2 prototip hattan geçti" koşulu, insanın elle yaptığı hazırlık kısalmadan sağlanamıyor: [panodaki](../../ops/hat-panosu.md) her oyun insan kapısında, `radar/taramalar/` altında tek tarama var.

## Seçenekler
1. Kilit olduğu gibi kalır. — Artı: fabrika tuzağına karşı tam koruma. Eksi: radar, karar paketi ve test hazırlığı elle kalır; insan kuyruğu büyür.
2. **Kilidi ikiye böl.** Faz 3a (para harcamaz, geri alınabilir, repo içi) şimdi; Faz 3b (kendiliğinden başlatan, harcayan, SDK orkestrasyonu) ADR-0004 tetiğiyle. — Artı: otomasyon insan yükünü azaltan yere gider; `orchestrator/` kapalı kalır. Eksi: `tools/` ve `.claude/` altına bakımı gereken dosyalar girer.
3. Kilidi kaldır, orkestratörü kur. — Eksi: ADR-0004'ün gerekçesi geçerli; pazar verisi olmayan bir hat otomatikleşir.

## Karar
**Seçenek 2.** Otonomi istasyona göre değil, geri alınabilirliğe ve paraya göre dört kademede tanımlanır:

| Kademe | Kural | Ne girer |
|---|---|---|
| 0 — Otomatik | Sormaz, kayıt düşer | Pano üretimi, tutarlılık denetimi, sözleşme doğrulama, eşik karşılaştırma, defter ön ayıklaması, radar taraması |
| 1 — Bildir ve ilerle | 48 saat itiraz yoksa yürür | Mimari, GDD ve stil onayı; ADR taslakları. **Onaylı değil:** onaylanana kadar bunlar insan kapısıdır |
| 2 — Hazırla, insan başlatır | Ajan hazırlar, başlatmaz | Test paketi ve kampanya taslağı belgesi; yayın paketi |
| 3 — Yalnız insan | Devredilmez | Cihazda his testi, yeşil ışık, bütçe ve kanal, ÖLDÜR / DÜZELT / BÜYÜT, eşik değişikliği, zamanlama |

**Faz 3a** (Nazım, 2026-12-02: "ajanlar şimdi, rutin kapalı"):
- Ajanlar çalışır tanım olur: spec şablonu v2 (adımlar, çıktı şablonu, kabul denetimi, kapı kartı), `.claude/agents/` altında alt ajanlar, komutlar işi alt ajana devreder.
- Karşılaştırma ve doğrulama betikle yapılır ([ADR-0010](ADR-0010-makinece-okunur-esik-ve-sozlesme.md)).
- Otonom çalışma kuralları, istasyon çıkış koşulları ve kapı kartı [WORKFLOW](../../WORKFLOW.md)'a terfi eder; kartı pano üretir.
- **Hat bekçisi** `/bekci` komutudur: denetimleri koşar, Kademe 0 işlerini çalıştırır, en çok 3 maddelik karar kuyruğu üretir. Elle çalışır.
- **Zamanlanmış çalışma kapalıdır.** Bekçiyi ve haftalık radarı zamanlamak Nazım'ın işidir. 2026-11-30 yanıtındaki tetik (ilk kreatif testin yayına çıkması) yalnız zamanlama için geçerlidir.

**Faz 3b** (SDK orkestrasyonu, kendiliğinden başlatan her şey) ADR-0004 tetiğini bekler.

## Gerekçe
- "Önce üret, sonra otomatikleştir" korunur: 3a oyun üretmez, karar vermez, harcamaz; insanın elle yaptığı hazırlığı kısaltır.
- Değişmez kural 4 (para harcanan ya da yayına giden her adım açık insan onayıdır) ve ADR-0004'teki "auto-spend yok": Kademe 2'de ajan belgeyi hazırlar; kampanyayı kurmak, etkinleştirmek ve bütçe insandadır.
- "M7'de karar mantığı deterministik eşik tablosudur; LLM yalnız neden raporu yazar" ([AGENTS](../../AGENTS.md)) kuralı ilk kez betikle karşılanır.
- Değişmez kural 8 ("inşa eden infaz etmez"): infaz raporu ayrı bağlamda çalışan alt ajanla, inşa oturumundan ayrılır ([ADR-0012](ADR-0012-tek-insan-ajan-operator.md)).

## Sonuçlar
- **ADR-0004 yürürlükte kalır.** Bu ADR onaylanırsa ona "Daraltan: ADR-0009" notu düşülür. [ROADMAP](../../ROADMAP.md) Faz 3 ve `orchestrator/README.md` 3a / 3b ayrımıyla güncellendi; 3a `.claude/` ve `tools/` içinde yaşar.
- **Kademe 1 ayrı onay ister.** Bugün insan kapısı sayılan üç olağan onayı itiraz penceresine çevirir. Yön yanıtları bunu kapsamıyor; onaylanana kadar [HUMAN_ROLES](../../HUMAN_ROLES.md) ve CLAUDE.md "İnsan kapıları" listesi değişmez.
- **Yazılmayan:** efor kaydı (aşama başına saat; ACTIONS F-127) ve kapı yaşı sınırı (F-134). Pano sınır uydurmaz.
- **Hat verisi genişledi:** kapı kartı alanları (`kapi.yapilacak`, `kapi.sure`, `kapi.kayit`), oyun başına `override`, `cetvel` ve `pazar` kayıtları eklendi; pano bunlardan "Kapı kartları" ve "Cetvel kalibrasyonu" bölümlerini üretir. Bu, [ADR-0008](ADR-0008-geri-besleme-ve-hat-panosu.md)'in tanımladığı veri dosyasını genişletir; `hat` dizisi ve durum adları değişmedi (ACTIONS F-146).
- **Fren:** 3a bakımı 2 günü aşarsa durur ve raporlanır.
- **Ölçütler** (ilk değerlendirme: ilk pazar testinden 4 hafta sonra): insan kapısında ortalama bekleme; karar kuyruğundaki madde sayısı; yeşil ışıktan ilk pazar sinyaline gün; override sayısı (panoda).
- **Geri alma:** ucuz. Alt ajan tanımları ve komutlar silinir; spec'ler kalır, elle işletilir.
