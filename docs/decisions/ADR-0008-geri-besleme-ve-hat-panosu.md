# ADR-0008 — Oyun → fabrika geri besleme döngüsü ve hat panosu

**Tarih:** 2026-11-28 · **Durum:** Taslak (yön: Nazım'ın 2026-11-28 oturum talimatı; mekanizma ayrıntısı onay bekliyor) · **Karar sahibi:** Nazım

## Bağlam
Nazım'ın talimatı (2026-11-28): fabrika her oyunun tabanıdır ve her oyundan beslenerek gelişir; bir oyunda öğrenilen ya da çözülen şey başka oyunlara yarayacaksa fabrika da güncellenir. Her oyun bir üretim hattı gibi izlenip raporlanabilmeli, büyük resim tek yerden görülebilmelidir.

Üç bulgu:
- **Döngü kâğıtta vardı, tetiği yoktu.** [MEMORY.md](../../MEMORY.md) "her oyun buraya ders bırakır" diyor; A9 spec'inde "iyi pratiklerin şablona geri işlenmesi" görevi var. İkisi de fabrika reposunda. İşin yapıldığı oyun reposunun kuralları bunu söylemiyordu. Sonuç: MEMORY'nin son satırı 2026-07-14; Çekçek'in 2026-11-23…28 üretiminden tek ders düşmedi.
- **"Raporla"nın adresi yoktu.** Oyun reposu "şaside eksik görürsen raporla" diyor. Çekçek'in şasi bulguları yalnız oyun reposunda (`game-cleaner/docs/07-UNITY-PORT.md` §5) duruyordu.
- **Hat durumu beş yerde tutuluyordu ve ayrıştı:** fabrika CONTEXT, `games/README.md`, oyun durum kartı, oyun reposu CONTEXT, oyun reposu AGENTS. Örnek: kayıt defteri Arrow Puzzle için "M3 🔴" derken CONTEXT "M3 🟡" diyordu; `game-cleaner/AGENTS.md` "M2 veto açık" derken karar dört gün önce verilmişti.

## Seçenekler
**Geri besleme**
1. Kural yalnız CLAUDE.md'ye; dersler doğrudan MEMORY.md'ye. — Artı: yeni dosya yok. Eksi: şasi, şablon ve araç bulguları "ders" değil iştir; hangisinin kurala dönüştüğü izlenemez.
2. **Defter + süzgeç + ayıklama.** Oyun oturumu tek satırı `ops/geri-besleme.md`'ye yazar; kapı kapanışında ayıklanır; kabul edilen MEMORY, şablon, spec ya da şasi işine işlenir. — Artı: yazmak ucuz, terfi bilinçli, sayılabilir. Eksi: bir dosya ve bir ritüel daha.
3. Otomatik eşitleme (orchestrator). — Eksi: Faz 3 kilidi ([ADR-0004](ADR-0004-once-prompt-sonra-sdk.md)), değişmez kural 1.

**Pano**
- (a) Elle tutulan tablo. — Eksi: bugünkü ayrışmanın aynısı.
- (b) **Tek veri dosyası + üretici betik.** — Artı: tek kaynak; bekleme günleri hesaplanır. Eksi: repoya ilk betik girer.
- (c) Canlı servis. — Eksi: Faz 3 işi.

## Karar
Geri besleme için **seçenek 2**, pano için **(b)**:
- Oyun reposunda çalışan her ajan, iş paketi sonunda süzgeç sorusunu sorar ve aktarılabilir bulguyu [ops/geri-besleme.md](../../ops/geri-besleme.md)'ye tek satır yazar. Fabrikanın şablon, şema, spec, eşik ve kural dosyalarını oyun oturumu değiştirmez.
- Ayıklama her insan kapısı kapanışında ve oyun kapanırken yapılır; `kabul` / `red` Nazım'ın kararıdır.
- Hat durumunun tek kaynağı [ops/hat-durumu.json](../../ops/hat-durumu.json)'dır. [ops/hat-panosu.md](../../ops/hat-panosu.md) ve `website/pano.html` bundan `node tools/pano.mjs` ile üretilir, elle düzenlenmez. Diğer dosyalar aşama durumunu tekrarlamaz, panoya link verir.

## Gerekçe
- Değişmez kural 9 (tek doğruluk kaynağı): aşama durumu tek dosyaya iner.
- "Önce üret, sonra otomatikleştir": betik karar vermez, veri toplamaz; yalnız elle yazılan veriyi tabloya çevirir. Darboğaz sorusunun yanıtı panonun kendisidir: hangi oyun hangi insan kapısında kaç gündür bekliyor.
- Mevcut hafıza kuralı korunur: ajan ekler, hangisinin kurala dönüşeceğine insan karar verir.

## Sonuçlar
- **Yeni dosyalar:** `ops/geri-besleme.md`, `ops/hat-durumu.json`, `tools/pano.mjs`; üretilen `ops/hat-panosu.md`, `website/pano.html`. Komut: `/retro <oyun>`.
- **Standart değişikliği:** `templates/game-repo-CLAUDE.md` ve `game-repo-AGENTS.md`'ye geri besleme bölümü girer; CLAUDE.md kapanış ritüeli iki adım uzar; WORKFLOW §5 eklenir. A5 artık fabrika reposunda iki dosyaya yazabilir (defter + kendi oyununun hat kaydı).
- **İstisna:** "bu repoda kod yok" kuralına tek istisna `tools/pano.mjs`'dir. Oyun kodu değildir; bağımlılığı yoktur.
- **Oyun kapanış kuralı:** defterinde `yeni` satırı kalan oyun kapanmış sayılmaz.
- **Ölçütler (ilk değerlendirme: Çekçek'in bir sonraki kapı kapanışı):** oyun başına satır sayısı; `yeni` satırın ayıklanana kadar beklediği süre; `islendi` oranı; panonun veri tarihi ile bugün arasındaki fark.
- **Mevcut oyunlar:** Çekçek'e uygulandı (kural + hat kaydı). Arrow Puzzle'ın hat kaydı fabrika kayıtlarından açıldı; oyun klasörüne kural kopyası ayrı iştir (F-124). Pano yalnız hat verisinde kaydı olan oyunu gösterir: kaydı ve kural kopyasını oyunun kendi oturumu açar, o zamana kadar o oyunun durum kartı geçerlidir. Kaydı olan oyunların durum kartlarındaki aşama tabloları henüz panoya indirilmedi; kartlara pano işareti kondu (F-126).
- **Bilinen sınır:** hat verisi elle güncellenir; güncellenmezse pano da bayatlar. Karşı önlem: pano veri tarihini gösterir, `/durum` her koşuda tazeler ve çelişkiyi raporlar. Efor kaydı henüz yok (F-127).
- **Geri alma:** ucuz. Betik ve pano silinir, durum kartları eski tablolarına döner; defter MEMORY'ye taşınır.
