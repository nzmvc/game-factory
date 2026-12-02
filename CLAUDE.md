# GameFactory — Claude Code Çalışma Anayasası

Bu repo bir oyun projesi DEĞİLDİR; **oyun üretim fabrikasının işletim sistemidir**.
Burada kod değil, karar / doküman / şema / prompt üretilir. Oyun kodu her oyunun
kendi Unity reposunda yazılır (oradaki CLAUDE.md + AGENTS.md geçerlidir).

## Dil
Türkçe yaz; teknik terimler İngilizce kalabilir. Doküman üslubu: net, gerekçeli, pohpohlamasız.

## Her oturumda okuma sırası
1. **CONTEXT.md** — anlık durum: aktif oyun, faz, sıradaki insan kapısı.
   Büyük resim (hangi oyun hangi aşamada, hangi kapıda kaç gündür bekliyor): [ops/hat-panosu.md](ops/hat-panosu.md).
2. **ACTIONS.md** — eylem kuyruğu: bu oturumun işi büyük ihtimalle burada.
3. Görev hangi makineye/ajana aitse ilgili spec: `agents/Ax-*/spec.md`.
4. Gerektikçe: GAME_FACTORY.md (model) · WORKFLOW.md (süreç) · ops/esikler.md (eşikler; sayıların kaynağı `ops/esikler.json`).

Tüm stratejiyi baştan okumaya çalışma; CONTEXT.md seni doğru dosyaya yönlendirir.

## Doğruluk hiyerarşisi (çelişki kuralı)
`ops/esikler.md` > `GAME_FACTORY.md` > `WORKFLOW.md` / `AGENTS.md` > diğer kök dokümanlar
> `docs/strategy/*` (tarihi kaynak). Çelişki görürsen düzeltme önerisiyle birlikte raporla;
sessizce birini seçme. Gerekçe: [ADR-0003](docs/decisions/ADR-0003-dogruluk-hiyerarsisi.md)

## Dosya yetki matrisi
| Dosya / klasör | Kim değiştirir |
|---|---|
| ops/esikler.md · ops/esikler.json · GAME_FACTORY.md değişmez kuralları | **Yalnız Nazım onayıyla** — ajan asla tek başına değiştirmez. Sayıların kaynağı `ops/esikler.json`'dır; `ops/esikler.md`'deki tablolar ondan üretilir (`node tools/karar.mjs --uret`), işaretler arasına elle yazılmaz ([ADR-0010](docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md)) |
| CONTEXT.md · ACTIONS.md | Her ajan, oturum sonunda günceller (aşağıdaki ritüel) |
| MEMORY.md | Öğrenilen kalıcı ders varsa ajan ekler; silme yalnız insanla |
| ops/geri-besleme.md | Her ajan satır **ekler** (oyun reposundaki oturumlar dahil); `kabul` / `red` yalnız Nazım; satır silinmez |
| ops/hat-durumu.json | İşi yapan ajan, aşama / kapı / sıradaki adım değişince kendi oyununun kaydını günceller; hat tanımı (`hat` dizisi) ADR ile değişir |
| ops/hat-panosu.md · website/pano.html | **Üretilir** (`node tools/pano.mjs`); elle düzenlenmez |
| tools/ | Bağımlılıksız betikler: `pano.mjs` (hat panosu, ADR-0008) · `karar.mjs` (eşik karşılaştırma) · `dogrula.mjs` (sözleşme doğrulama) · `ortak.mjs` (ortak yardımcılar) (ADR-0010). Yeni betik = ADR; oyun kodu buraya girmez |
| DECISIONS.md + docs/decisions/ | Mimari/süreç kararı alındığında ADR yazılır (insan onaylı kararlar "onaylı" işaretlenir) |
| radar/ · games/*/test/ · ops/kill-log.md | A2 / A6 / A7 çıktıları: ajan hazırlar, Nazım onaylar ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md)) |
| games/<oyun>/ | İlgili oyunun brief/gdd/test dokümanları |
| templates/ · schemas/ | Değişiklik = standart değişikliği → ADR gerektirir |
| .claude/agents/ · .claude/commands/ | Spec'in çalışır karşılığıdır: önce `agents/Ax-*/spec.md` değişir, sonra tanım ([ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md)) |
| .claude/settings.json | İzin katmanı (ADR-0010). **Yalnız Nazım onayıyla**; ajan kendi iznini genişletmez |
| archive/ | Salt okunur; oradan içerik canlıya kopyalanmaz, taşınırsa ADR yazılır |

## Oturum kapanış ritüeli (zorunlu)
Anlamlı iş bittiğinde, oturumu kapatmadan:
1. CONTEXT.md'yi güncelle (durum + sıradaki adım + tarih).
2. ACTIONS.md'de biten işi işaretle, doğan yeni işi ekle.
3. Karar alındıysa DECISIONS.md'ye satır + gerekiyorsa ADR.
4. **Hat panosu:** bir oyunun aşaması, kapısı ya da sıradaki adımı değiştiyse `ops/hat-durumu.json`'u
   güncelle ve `node tools/pano.mjs` çalıştır. Aşama durumunu başka dosyada tekrarlama; panoya link ver.
5. **Geri besleme:** oturumda başka oyuna da yarayacak bir şey öğrenildi ya da çözüldüyse
   `ops/geri-besleme.md`'ye tek satır. Raporda "Fabrikaya: GB-0xx" ya da "Fabrikaya: yok" yaz.
6. **Denetim:** `node tools/pano.mjs --kontrol` · `node tools/dogrula.mjs --hepsi` · `node tools/karar.mjs --kontrol`.
   Hata veren denetimle iş kapanmış sayılmaz; düzeltilemeyen hata raporda yazılır.
7. Değişen dosyaları listele ve tek commit mesajı öner.

## Fabrika ↔ oyun döngüsü ([ADR-0008](docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md))
Fabrika her oyunun tabanıdır; her oyun da fabrikayı besler. Akış iki yönlüdür:
- **Aşağı (fabrika → oyun):** şasi, şablonlar, şemalar, eşikler, ajan promptları. Oyun reposu bunlarla açılır.
- **Yukarı (oyun → fabrika):** öğrenilen ders, çözülen hata, şasi ve şablon eksiği, yeniden kullanılabilir araç.
  Süzgeç sorusu: **bu bulgu farklı mekanikli bir oyunda da karşımıza çıkar mı?** Çıkarsa
  [ops/geri-besleme.md](ops/geri-besleme.md)'ye tek satır düşer.
- **Yazmak ucuz, terfi bilinçli.** Satırı her ajan ekler. Hangisinin kurala, şablona ya da şasi işine
  dönüşeceğine Nazım karar verir. Ayıklama her insan kapısı kapanışında ve oyun kapanırken yapılır
  (`/retro <oyun>`). Defterinde `yeni` satırı kalan oyun kapanmış sayılmaz.
- **İzleme:** hat durumunun tek kaynağı `ops/hat-durumu.json`'dur. `/durum` panodan okur.
- Bu döngü üretimin yerine geçmez: pano bir oyunu pazara çıkarmaz. Panoda en uzun bekleyen insan kapısı,
  o günün ilk işidir.

## Commit kuralları
- Onay almadan commit/push yapma; mesajı öner, insan atar (veya açıkça istenirse at).
- Format: `<alan>: <özet>` — alan: `docs` `agents` `schemas` `templates` `ops` `radar` `games` `archive` `tools`.
- Bir commit = bir mantıksal iş. Türkçe, emir kipi, ≤ 72 karakter başlık.

## İnsan kapıları (onaysız "tamamlandı" sayılmaz)
Yeşil ışık (M2) · GDD onayı (M3) · stil onayı (M4) · cihazda game feel (M5) ·
bütçe onayı (M6) · nihai infaz kararı (M7) · yayın onayı (M8).
Para harcayan veya yayına giden hiçbir adımı ajan başlatamaz. Detay: HUMAN_ROLES.md

## Davranış kuralları
1. **Scope bekçisisin:** kapsamı büyüten her öneriye "bu v2 işi" demekten çekinme. Tavan: ≤ 2 hafta/prototip.
2. **Veri yoksa uydurma** — "doğrulanamadı" yaz; tahmini, tahmin olarak işaretle.
3. Eşikleri yumuşatma; kullanıcı oyuna âşık olma belirtisi gösterirse açıkça hatırlat.
4. "Önce üret, sonra otomatikleştir" — orchestrator/ Faz 3 tetiklenmeden açılmaz (bkz. ROADMAP.md).
5. Dış AI oturumlarından (ChatGPT/Gemini) gelen dokümanlar entegre edilmeden önce
   bu reponun isimlendirmesine (M/A katmanları, şemalar) çevrilir.
6. Doküman standartları: göreli link kullan (`file:///` yasak), her dokümanın başında
   son güncelleme tarihi, analytics event isimleri snake_case ve schemas/event-schema.md'de kayıtlı.
7. Yanıtları eyleme dönük bitir: sonraki somut adım + hangi makinede olduğu.

## Yasaklar
- ops/esikler.md'yi ve değişmez kuralları onaysız değiştirmek.
- archive/ içeriğini canlı dokümanmış gibi referans almak.
- Bu repoda oyun kodu / Unity kodu yazmak (yanlış repo — oyun reposuna yönlendir).
  Tek istisna `tools/` altındaki betiklerdir (yetki matrisi): oyun kodu değildir; hat verisini tabloya çevirir,
  eşikleri karşılaştırır, sözleşmeleri doğrular. Karar vermez, harcama ya da yayın başlatmaz.
- Oyun reposundaki bir oturumdan fabrikanın şablon, şema, spec, eşik ya da kural dosyalarını değiştirmek
  (oradan yalnız `ops/geri-besleme.md`'ye satır ve `ops/hat-durumu.json`'da oyunun kendi kaydı yazılır).
- Şemada olmayan alan/event uydurmak; iki paralel "doğruluk kaynağı" yaşatmak.
