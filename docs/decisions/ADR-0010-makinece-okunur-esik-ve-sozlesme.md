# ADR-0010 — Makinece okunur eşik ve sözleşme

**Tarih:** 2026-12-02 · **Durum:** Taslak (yön: Nazım'ın 2026-12-02 seçenekli oturum yanıtı, "alt sınır çizgidir"; betik, şema ve izin ayrıntısı onay bekliyor) · **Karar sahibi:** Nazım

## Bağlam
Fabrika yapısının incelemesinde üç bulgu:
- **Eşikler yalnız düzyazıydı ve kopyalanmıştı.** [ops/esikler.md](../../ops/esikler.md) tek kaynak sayılıyordu; aynı sayılar üç dosyada daha yazılıydı (WORKFLOW ve `agents/_dis-araclar/` altında iki dosya). Karşılaştırmayı bir komut metni yapıyordu.
- **Karar kuralının terimleri tanımsızdı.** "Tek zayıf metrik", "çoklu kırmızı" ve aralıkla yazılmış eşikler hangi değerin geçtiğini söylemiyordu; aynı sonuç iki ayrı karara okunabiliyordu.
- **Sözleşmeler formdu, doğrulanmıyordu.** Aday kartı şeması bir form şablonuydu. Test planı, test sonucu ve karar raporu için şema yoktu. GameBrief'te kanca, tahmin, öldürme koşulu ve hedef pazar alanı yoktu. Yazma kuralları yalnız metindi; izin katmanı yoktu.

## Seçenekler
1. Düzyazı kalır. — Eksi: "deterministik" denen kural bir prompt olarak kalır; kopyalar sapar.
2. **Tek veri dosyası + ondan üretilen tablolar + bağımlılıksız betikler.** — Artı: sayı tek yerde durur; karşılaştırma tekrarlanabilir; kurulum yok. Eksi: `tools/` altına bakımı gereken betikler girer.
3. Dış doğrulama kütüphanesi ve CI. — Eksi: paket yöneticisi ve bağımlılık getirir; "önce üret, sonra otomatikleştir" ilkesine göre erken.

## Karar
**Seçenek 2.**
- **Sayıların tek kaynağı `ops/esikler.json`'dır.** `ops/esikler.md`'deki tablolar bu dosyadan üretilir (`node tools/karar.mjs --uret`); işaretler arasına elle yazılmaz. **Eşik değerleri değişmedi.** Değiştirme yetkisi yine yalnız Nazım'dadır.
- **Okuma kuralı** (Nazım, 2026-12-02): aralıkla yazılmış eşikte gevşek sınır geçme çizgisidir; öteki sınır yalnız "güçlü" etiketidir. Tam 1 kırmızı → DÜZELT; 2 ve üzeri → ÖLDÜR. Ölçülmemiş metrik "veri yok" sayılır, "geçti" sayılmaz; öneri "doğrulanamadı, insan kararı" olur.
- **Karşılaştırmayı `tools/karar.mjs` yapar.** Girdi test sonucu dosyasıdır; çıktı öneridir, karar değildir. Hangi metriklerin ölçüleceğini test planı testten önce bildirir ([ADR-0011](ADR-0011-m5-web-once-kahraman-an.md)). Aynı betik yeşil ışık cetvelini de hesaplar (`--cetvel`), tabloları üretir (`--uret`) ve veri ile tablonun eşitliğini denetler (`--kontrol`).
- **Ajan yorumu, ayrıca onay bekler** (ACTIONS F-143). Yön yanıtı bunları kapsamıyor; betik bugün bu yorumlarla çalışır: (a) LTV satırındaki "veya > CPI": çizgiyi geçemeyen LTV, ölçülen CPI'yı aşıyorsa yeşildir; (b) sayılan metrik kümesini test planı belirler; (c) M6-Web'de çıktı kapı sinyalidir: en az bir kırmızı "sinyal yok" demektir; (d) tek kırmızı ile eksik metrik birlikteyse öneri "doğrulanamadı" olur; (e) GameBrief completion puanı dört bölümün zorunlu alanlarından (15 alan) hesaplanır, 90 altı hatadır.
- **Sözleşmeler `schemas/` altındadır:** GameBrief (dört yeni alan), aday kartı, test sonucu, karar raporu ve eşik dosyası. `tools/dogrula.mjs` bunları denetler (`--hepsi`: oyun brief'leri, test dosyaları, eşik dosyası). Ortak yardımcılar `tools/ortak.mjs`'tedir.
- **İzin katmanı:** `.claude/settings.json` yalnız kısıtlar, izin vermez. Arşive yazmayı reddeder; üretilen dosyalarda, eşik, şema ve şablon dosyalarında, `orchestrator/` altında ve kendi ayar dosyasında sorar. Kurallar Claude Code'un dosya araçlarını bağlar; bir betiğin yazdığını engellemez. Üretilen dosyalar "reddet" değil "sor" kuralındadır: korumalı alan açıkken "reddet" kuralı üretici betiğin yazmasını da engelleyebilir. Oyun repoları için `templates/game-repo-settings.json` (şasi klasörüne yazmayı reddeder).

## Gerekçe
- "M7'de karar mantığı deterministik eşik tablosudur; LLM yalnız neden raporu yazar" ([AGENTS](../../AGENTS.md)) kuralı ancak karşılaştırma koda geçince sağlanır.
- Değişmez kural 9 (tek doğruluk kaynağı) ve 10 (şema disiplini).
- Değişmez kural 6 (eşikler tartışılmaz): çizgi önceden yazılıysa sonuç sonradan yorumlanamaz.
- Değişmez kural 7 (veri yoksa uydurulmaz): eksik ölçüm yeşil sayılmaz.

## Sonuçlar
- **Yetki matrisi:** CLAUDE.md'de `tools/` satırı yeni betikleri kapsar; `ops/esikler.json` ve `.claude/settings.json` için satır eklenir. "Fabrika reposunda kod yok" kuralının istisnası bu betiklerle genişler.
- **Kopyalar linke döner:** WORKFLOW ve `agents/_dis-araclar/` eşik sayısı taşımaz.
- **GameBrief'in yeni alanları şimdilik seçmelidir;** şema kilitlenirken zorunlu olur (ACTIONS F-103). Mevcut oyun kayıtları bu ADR ile değiştirilmedi; doğrulama iki mevcut brief'te bu dört alan için uyarı verir, hata vermez.
- **Kapanış ritüeli:** CLAUDE.md'ye denetim adımı eklendi (`pano.mjs --kontrol`, `dogrula.mjs --hepsi`, `karar.mjs --kontrol`).
- **Kapsam dışı kalan:** radar taramalarındaki aday kartları Markdown içinde durduğu için toplu doğrulamaya girmez; `/radar` kartları tek tek çıkarıp doğrular. Doğrulayıcı çok satırlı tırnaklı değeri okumaz: mevcut W29 taramasının 10 kartı bu yüzden geçmez (dosya değiştirilmedi; ACTIONS F-145).
- **Bilinen sınır:** betik yalnız dosyada yazanı karşılaştırır. Ölçümün doğru aktarıldığını denetlemez; test sonucu dosyasındaki `kaynak` alanı ve Nazım'ın imzası bunun içindir. İzin katmanı da Claude Code oturumlarını bağlar; başka araçla yapılan yazımı engellemez.
- **Geri alma:** ucuz. Betikler ve veri dosyası silinir; `ops/esikler.md` tabloları elle tutulan hâline döner.
