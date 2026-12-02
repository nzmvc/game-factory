# DECISIONS — Karar Günlüğü

> Fabrikanın karar hafızası. İki seviye vardır:
> 1. **Karar satırı** (aşağıdaki tablo): kapı onayları ve küçük kararlar — tek satır.
> 2. **ADR** (Architecture Decision Record, [docs/decisions/](docs/decisions/)): mimari /
>    süreç / standart kararları — kalıcı gerekçe dokümanı.
>
> Kural: Ajan karar satırını **taslak** olarak ekleyebilir; "onaylı" işaretini yalnız
> karar sahibi insan koyar. Kayıtsız karar yok sayılır.

**Son güncelleme:** 2026-12-02

---

## Karar satırları

| Tarih | Karar | Kapı/Konu | Karar sahibi | Durum | Kaynak |
|---|---|---|---|---|---|
| 2026-07-10 | Fabrika stratejisi v1.0 onayı (iş modeli, makine hattı, eşikler) | Strateji | Nazım | ✅ Onaylı | [01-analiz](docs/strategy/01-oyun-fabrikasi-analiz.md) |
| 2026-07-11 | Toy Pile yeşil ışık — 53/70 **bilinçli override**, sigortası M6 testi | M2 | Nazım | ✅ Onaylı | [main_analysis](docs/strategy/main_analysis.md) §5 |
| 2026-07-12 | main_analysis v1.1: 2 kişilik ekip, RACI, AOS↔Fabrika uzlaştırma (5 karar) | Strateji | Nazım | ✅ Onaylı | [main_analysis](docs/strategy/main_analysis.md) §1 |
| 2026-07-12 | GameFactory framework yapısı kuruldu (ADR-0001…0005) | Repo | Nazım | 🕐 Taslak — onay bekliyor | ADR'ler ↓ |
| 2026-07-12 | `game-toy-pile` reposu framework standardına hizalandı: doküman path/link düzeltmeleri, `_analiz`/`_prompt` kopyaları silindi, `AOS_ORCHESTRATOR_SPEC.md` arşive taşındı, CLAUDE/AGENTS'a Fabrika Bağlantısı eklendi | Repo hijyen | Claude (uygulama) | ✅ Uygulandı | Bu satır |
| 2026-07-14 | Web-First Prototipleme & Hibrit-Casual Monetizasyon entegrasyonu (GAME_FACTORY.md, WORKFLOW.md, ops/esikler.md, ajan spec'leri ve templates güncellendi) | Strateji | Nazım (otomatik onay) | ✅ Uygulandı | Bu satır |
| 2026-07-14 | Arrow Puzzle yeşil ışık — 63/70 puan ile yeşil ışık onaylandı | M2 | Nazım | ✅ Onaylı | [brief.md](games/arrow-puzzle/brief.md) |
| 2026-11-23 | Onaylanan V1 roadmap aksiyonları uygulandı: Toy Pile M5-Web PoC, Hybrid-Casual ekonomi sözleşmesi, A2 webpage_extract protokolü ve 2026 eşik notu | M3/M5-Web/M7/M1 | Nazım | ✅ Onaylı | [roadmap](docs/strategy/roadmap-gelistirme-v1.md) · [ekonomi](games/toy-pile/hybrid-casual-economy-v1.md) |
| 2026-11-24 | Çekçek (`squeegee_wash`) yeşil ışık — 59/70, rekabet = 1 vetosu **bilinçli override**; sigortası kreatif testi (eşik geçilmezse iterasyon hakkı yok → ÖLDÜR). Toy Pile ile paralel yürür | M2 | Nazım | 🕐 Taslak — imza oyun reposunda atıldı (2026-11-24); satırı ajan 2026-11-25'te aktardı, "onaylı" işaretini Nazım koyar | [brief.md](games/cleaner/brief.md) · `game-cleaner/docs/03-aday-karti-ve-secim.md` |
| 2026-11-28 | **Fabrika iki yönlü çalışır:** GameFactory her oyunun tabanıdır ve her oyundan beslenerek gelişir. Bir oyunda öğrenilen ya da çözülen şey başka oyunlara yarayacaksa fabrika da güncellenir; her oyun bir üretim hattı gibi izlenir ve raporlanır, büyük resim tek yerden görülür. Mekanizma (ajan önerisi): geri besleme defteri + süzgeç sorusu + kapı kapanışında ayıklama; hat durumu tek veri dosyasından üretilen panoda | Süreç / tüm hat | Nazım | 🕐 Taslak — yön Nazım'ın 2026-11-28 oturum talimatı (satırı ajan girdi); mekanizma ve "onaylı" işareti Nazım'da (F-123) | [ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md) · [geri-besleme](ops/geri-besleme.md) · [pano](ops/hat-panosu.md) |
| 2026-11-30 | **Otonomi kademeleri + Faz 3a / 3b ayrımı:** para harcamayan ve geri alınabilir otomasyon (günlük hat bekçisi rutini + karar kuyruğu, eşik karşılaştırma betiği, zamanlanmış haftalık radar, duraklatılmış kampanya taslağı) ADR-0004 kilidinden ayrılır. Uygulama Çekçek kreatif testi yayına çıkınca başlar, 2 gün tavanla. `orchestrator/` kapalı kalır; "auto-spend yok" sürer. Seçilmeyen: "3a hemen", "kilit kalsın" | Süreç / tüm hat | Nazım | 🕐 Taslak — yön Nazım'ın 2026-11-30 seçenekli oturum yanıtı ("3a: test yayınlanınca"; satırı ajan, oyun reposu oturumundan Nazım'ın "ACTIONS + ADR taslağı" yanıtıyla girdi); kademe tablosu, Kademe 1 ve "onaylı" işareti Nazım'da (F-129) | [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) · [ACTIONS](ACTIONS.md) F-129…F-141 |
| 2026-12-02 | **Faz 3a: ajanlar şimdi, zamanlama kapalı.** Çalışır ajan tanımları, komutlar ve betikler şimdi yazılır. Hat bekçisi elle çalışan `/bekci` komutudur; günlük bekçiyi ve haftalık radarı zamanlamak Nazım'ın işidir. 2026-11-30 satırındaki tetik (ilk kreatif testin yayına çıkması) yalnız zamanlama için geçerlidir. `orchestrator/` kapalı kalır; "auto-spend yok" sürer. Seçilmeyen: "hepsi şimdi, zamanlanmış", "Dalga 2 beklesin" (Dalga 2: incelemedeki ajan ve otonomi işleri) | Süreç / tüm hat | Nazım | 🕐 Taslak — yön Nazım'ın 2026-12-02 seçenekli oturum yanıtı ("ajanlar şimdi, rutin kapalı"; satırı ajan girdi); kademe tablosu, Kademe 1 (F-129) ve "onaylı" işareti Nazım'da (F-142) | [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) |
| 2026-12-02 | **Eşik okuma kuralı: alt sınır çizgidir.** Aralıkla yazılmış eşikte gevşek sınır geçme çizgisidir; öteki sınır yalnız "güçlü" etiketidir. Tam 1 kırmızı → DÜZELT; 2 ve üzeri → ÖLDÜR. Ölçülmemiş metrik "veri yok" sayılır; öneri "doğrulanamadı, insan kararı" olur. **Eşik değerleri değişmedi.** Sayıların tek kaynağı `ops/esikler.json`; karşılaştırmayı `tools/karar.mjs` yapar. Seçilmeyen: "üst sınır çizgidir", "üç durumlu", "tanım ekleme" | M6 / M7 | Nazım | 🕐 Taslak — yön Nazım'ın 2026-12-02 seçenekli oturum yanıtı ("alt sınır çizgidir"; satırı ajan girdi); betik, şema ve izin ayrıntısı ve "onaylı" işareti Nazım'da (F-142) | [ADR-0010](docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md) · [esikler](ops/esikler.md) |
| 2026-12-02 | **M5-Web çıkışı: önce kahraman an.** M5-Web'in çıkışı tam döngü değildir: his onaylı kahraman an + 15 sn oynanış kaydı (efor tavanı [ops/esikler.md](ops/esikler.md)). Kreatif testi (M6-Web) bu kayıtla yapılır; döngünün kalanı yalnız M6-Web sinyali geçerse yazılır. İstasyon id'leri ve adları değişmez. Seçilmeyen: "bugünkü sıra kalsın", "prototipsiz vaat testi" | M5-Web / M6-Web | Nazım | 🕐 Taslak — yön Nazım'ın 2026-12-02 seçenekli oturum yanıtı ("önce kahraman an"; satırı ajan girdi); şablon ve sözleşme ayrıntısı ve "onaylı" işareti Nazım'da (F-142) | [ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md) |
| 2026-12-02 | **Tek insan + ajan operatör.** "Analist" rolü canlı belgelerden kalkar. M1, M6, M7 ve M8'i ajan hazırlar, Nazım onaylar ("Çalıştıran: ajan · Onaylayan: Nazım"). "İnşa eden infaz etmez" kuralı betik + ayrı bağlamda çalışan `a7-infaz` alt ajanıyla karşılanır. 2026-07-12 satırı (2 kişilik ekip) tarihî kayıt olarak durur. Seçilmeyen: "boş ama koltuk kalsın", "dolu" | Roller / tüm hat | Nazım | 🕐 Taslak — yön Nazım'ın 2026-12-02 seçenekli oturum yanıtı ("boş: ajan hazırlar, ben imzalarım"; satırı ajan girdi); ayrıntı ve "onaylı" işareti Nazım'da (F-142) | [ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md) · [HUMAN_ROLES](HUMAN_ROLES.md) |
| — | G10 pazarlanabilirlik testi bütçesi ($100–200) | M6 | Nazım | ⬜ Bekliyor (22 Tem) | [ACTIONS.md](ACTIONS.md) F-008 |

## ADR kayıtları

| ADR | Başlık | Durum |
|---|---|---|
| [ADR-0001](docs/decisions/ADR-0001-iki-repo-modeli.md) | Fabrika reposu ↔ oyun repoları ayrımı | Taslak |
| [ADR-0002](docs/decisions/ADR-0002-makine-ajan-katmanlari.md) | Makine (M) ve Ajan (A) katman ayrımı ve isimlendirme | Taslak |
| [ADR-0003](docs/decisions/ADR-0003-dogruluk-hiyerarsisi.md) | Docs-as-Code + tek doğruluk kaynağı hiyerarşisi | Taslak |
| [ADR-0004](docs/decisions/ADR-0004-once-prompt-sonra-sdk.md) | Önce prompt, sonra SDK (orchestrator Faz 3 kilidi) | Taslak |
| [ADR-0005](docs/decisions/ADR-0005-sablon-tabanli-oyun-dokumantasyonu.md) | Şablon tabanlı oyun dokümantasyonu (templates/game-docs) | Taslak |
| [ADR-0006](docs/decisions/ADR-0006-tasarim-degisim-yonetimi.md) | Tasarım Değişiklik Kaydı ve Kod Senkron Durumu (04–10 dokümanları) | Taslak |
| [ADR-0007](docs/decisions/ADR-0007-web-unity-eszamanlilik.md) | Unity portundan sonra web ↔ Unity eşzamanlılığı (web önde, Unity izler; pilot: Çekçek) | Taslak |
| [ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md) | Oyun → fabrika geri besleme döngüsü ve hat panosu (defter + süzgeç + ayıklama; tek veri dosyası + üretici betik) | Taslak |
| [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md) | Otonomi kademeleri ve Faz 3a / 3b ayrımı (ADR-0004 kilidini daraltır; çalışır ajanlar ve elle çalışan hat bekçisi şimdi, zamanlama Nazım'da) | Taslak |
| [ADR-0010](docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md) | Makinece okunur eşik ve sözleşme (tek veri dosyası + üretilen tablolar + karşılaştırma ve doğrulama betikleri; okuma kuralı) | Taslak |
| [ADR-0011](docs/decisions/ADR-0011-m5-web-once-kahraman-an.md) | M5-Web çıkışı: önce kahraman an (kreatif testi 15 sn kayıtla; döngünün kalanı sinyal geçerse) | Taslak |
| [ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md) | Tek insan + ajan operatör modeli ("Analist" rolü kalkar; ajan hazırlar, Nazım imzalar) | Taslak |

## ADR süreci

1. Şablonu kopyala: [docs/decisions/_sablon.md](docs/decisions/_sablon.md) → `ADR-XXXX-kisa-baslik.md`.
2. Bağlam → seçenekler → karar → gerekçe → sonuçlar bölümlerini doldur (1 sayfa tavan).
3. Bu dosyadaki tabloya satır ekle; durum: Taslak → (insan onayı) → Onaylı / Reddedildi.
4. Bir ADR'yi değiştirme; yeni ADR yaz ve eskisini "Yerini aldı: ADR-YYYY" ile işaretle.
