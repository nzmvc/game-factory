# ADR-0007 — Unity portundan sonra web ↔ Unity eşzamanlılığı

**Tarih:** 2026-11-28 · **Durum:** Taslak (pilot: Çekçek; Nazım onayı bekliyor) · **Karar sahibi:** Nazım

## Bağlam
[WORKFLOW](../../WORKFLOW.md) Aşama 7, web prototipini Unity portunun girdisi olarak tanımlıyor. Port başladıktan sonra web'in ne olacağını söylemiyor. Çekçek'te Nazım iki tarafın da birlikte gelişmesini istedi. Unity'de yapılan her geliştirme web'de de olmalı (2026-11-28). Kural yoksa iki kod tabanı sessizce ayrışır ve web prototipi, kreatif testin ve hızlı his testinin kaynağı olmaktan çıkar. [ADR-0006](ADR-0006-tasarim-degisim-yonetimi.md) doküman ↔ kod sapmasını izler. Bu ADR kod ↔ kod (web ↔ Unity) sapmasını ele alır.

## Seçenekler
1. **Web önde, Unity izler.** Değişiklik önce web'de, testleriyle yazılır. Aynı iş C# portu ve parite fikstürleriyle kapanır.
   - Artı: telefonda hızlı deneme (Vercel); Editor'süz otomatik test; fikstürlerle ölçülebilir eşitlik.
   - Eksi: görsel, ses ve UI iki kez yazılır.
2. **Unity önde, web izler.**
   - Artı: mağaza sürümü her zaman en günceldir.
   - Eksi: her deneme Editor ya da cihaz build'i ister; web ikinci sınıf kalır, kreatif test kaynağı eskir.
3. **Tek kod tabanı: web = Unity WebGL çıktısı.**
   - Artı: çift iş yok.
   - Eksi: mobil tarayıcıda ağır ve yavaş açılır; kreatif test ve paylaşım linki için riskli; web-first hızını kaybettirir.
4. **Web porttan sonra dondurulur** (bugünkü örtük durum).
   - Artı: tek iş.
   - Eksi: web prototipi hızlı his testi ve yeni kreatif için kullanılamaz.

## Karar
Çekçek'te **seçenek 1** pilot olarak uygulanır (Nazım, 2026-11-28). Kapsam: oynanış, ekonomi ve içerik iki tarafta; platforma özel olan kendi tarafında. Fabrika kuralı olup olmayacağı pilot sonucuyla belirlenir.

## Gerekçe
- Web-first ilkesi (WORKFLOW "Web-First Prototipleme") port sonrasına taşınır: en ucuz deneme yeri web kalır.
- Çekçek'te oyun kuralları kodu (`core/`) zaten C#'a birebir taşınıyor ve fikstürler bit düzeyinde eşitliği doğruluyor (P1, EditMode 41/41). Bu yüzden çekirdekte çift yazım mekanik bir işe dönüşür.

## Sonuçlar
- **"Bitti" tanımı:** bir iş ancak web testleri, fikstür ve Unity parite testleri yeşilse kapanır. Unity aşaması açık değilse iş **Unity borcu** olarak kaydedilir. Oyun reposunda: `game-cleaner/docs/09-WEB-UNITY-ESZAMANLILIK.md`.
- **Maliyet:** M5-Unity efor tavanı (≤ 2 hafta, WORKFLOW) bu kuralla zorlanabilir. Etkisi pilotta ölçülür; tahmin yazılmadı.
- **Pilot ölçütleri:** iş başına web ve Unity süresi, parite hatası sayısı, kasıtlı fark sayısı, borcun en uzun açık kaldığı süre.
- **Değerlendirme:** Çekçek Unity P4 sonunda ya da ilk 5 ortak işten sonra. Onaylanırsa WORKFLOW Aşama 7'ye "port sonrası eşzamanlılık" alt bölümü eklenir, şablona (`templates/game-docs/`) bir eşzamanlılık belgesi girer.
- **Geri alma:** ucuz. Web dondurulur (seçenek 4); Unity etkilenmez.
