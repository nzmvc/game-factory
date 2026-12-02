# <OyunAdı> — Proje Bağlamı (Claude Code)

**Son güncelleme:** <YYYY-AA-GG>
<!-- ŞABLON: repo köküne CLAUDE.md olarak kopyala, <...> alanlarını doldur.
     ŞABLON sürümü: 2026-12-02 (web-önce düzeni) · bu yorumu sil. -->

## Amaç
Hyper/hybrid-casual mobil oyun: **<mekanik adı + twist>**.
Bu repo önce web prototiptir (`web-prototype/`, kahraman an); M6-Web sinyali geçip Unity Port Kapısı aşılınca
GameFactory şasisi + tek mekanik modülü + görsel kaplama da bu repoda yaşar.
Şasi oyun DEĞİLDİR; oyundan bağımsız her şey (reklam, analytics, IAP, kayıt, UI, juice) şasidedir.
Tasarımın kanonik kaynağı `docs/04-GDD.md`'dir. GDD ile çelişen istek gelirse dur ve sor.

## Aşama ve bölüm geçerliliği
Aşama durumu bu dosyada tutulmaz: GameFactory `ops/hat-panosu.md` (kaynak `ops/hat-durumu.json`).
Bu tablo yalnız hangi bölümün hangi aşamada bağlayıcı olduğunu söyler.

| Bölüm | M5-Web / M6-Web (web fazı) | M5-Unity'den itibaren |
|---|---|---|
| M5-Web çıkışı | geçerli | tamamlanmış olmalı |
| Web önde, Unity izler | Port Kapısı'na kadar yok; yalnız web | geçerli |
| Teknik kurallar: web | geçerli | geçerli |
| Teknik kurallar: Unity | **geçerli değil** (Unity projesi yok) | geçerli |
| Event şeması (`docs/02`), şasi kuralları | **geçerli değil** (sinyal sonrası web'de yazılır) | geçerli |
| Kapsam kilidi, Yasaklar | geçerli | geçerli |
| Fabrikaya geri besleme | geçerli | geçerli |

## M5-Web çıkışı
M5-Web'in çıkışı tam döngü değildir: **his onaylı kahraman an + 15 sn oynanış kaydı** (GameFactory ADR-0011).
- **Kahraman an** = GameBrief `kanca` alanında yazılı, reklamın ilk 3 saniyesinde görünen an.
- Sıra: kahraman an → Nazım'ın his onayı → K1–K3 kaydı → kreatif testi (M6-Web, `docs/12-CPI_TEST_PLAN.md`; plan testten önce yazılır) → sinyal okuma.
- Ekonomi, ilerleme, içerik ve bunlardan türeyen her şey (menü, sonuç, ayar akışı dahil) yalnız M6-Web sinyali geçerse yazılır. Daha erken yazma; öner ama uygulama.
- Efor tavanı: GameFactory `ops/esikler.md` (Kapı kuralları). Tavana yaklaşırsan dur ve kapsamı raporla; sayı bu dosyaya kopyalanmaz.
- Ayrıntı, çıkış kanıtı listesi ve his testi formu: `docs/16-WEB_PROTOTYPE.md`.

## Web önde, Unity izler (GameFactory ADR-0007)
M6-Web sinyali geçip Unity Port Kapısı aşıldıktan sonra geçerlidir; öncesinde yalnız web vardır.
- Oynanış, ekonomi ve içerik değişikliği **önce web'de**, testleriyle yazılır.
- Aynı iş **C# portu ve parite testiyle** kapanır. Unity'nin ilgili aşaması açık değilse iş web'de biter ve
  `docs/17-WEB_UNITY_PARITE.md` §5'e **Unity borcu** olarak yazılır.
- Oyun kuralları (çekirdek) arayüzden ayrı tutulur; ayar değerleri tek yapılandırma dosyasındadır.
- Her iş raporu iki tarafın durumunu tek satırla yazar: "web ✅ / Unity ✅ | borç".

## Teknik kurallar: web (`web-prototype/`)
- Web yığını ve komutları `docs/16-WEB_PROTOTYPE.md` §3'e yazılır: <yığın; test / derleme / önizleme komutları>. Fabrika yığın dayatmaz.
- Oyun kodu bu repoda yazılır; GameFactory reposuna oyun kodu yazılmaz.
- Test ve derleme her iş paketi sonunda yeşil bırakılır. Test boyutu: portre, 390×844; fare ve dokunma ikisi de denenir.
- Ayar değerleri koda gömülmez; tek yapılandırma dosyasından okunur.

## Teknik kurallar: Unity (M5-Unity'den itibaren; web fazında geçerli değil)
- Unity LTS, URP, yalnızca portre, tek parmak input varsayımı.
- Klasörler: `Assets/_Chassis` (dokunulmaz çekirdek) · `Assets/_Game` (aktif mekanik
  modülü) · `Assets/_Content` (level data, ScriptableObject'ler).
- Assembly definition'lar: Chassis.Core, Chassis.Juice, Chassis.UI (+ tam şaside
  Chassis.Ads, Chassis.Analytics, Chassis.IAP) ve `Game.<Mekanik>`.
- God object yasak; sistemler arası iletişim tip güvenli merkezi EventBus (struct event).
- Üçüncü parti SDK'lar interface arkasında (IAdsProvider, IAnalyticsProvider) —
  SDK değişimi tek dosya işi. Şasi modu: <lite (Dummy/Console) | full>.
- IGameMechanic sözleşmesi: Initialize(LevelData) · StartLevel() · Tick(float dt) · EndLevel(LevelResult).
- Tüm dengeleme değerleri GameConfig/RemoteConfig'ten; koda sabit gömme.
- Analytics event'leri snake_case; `docs/02-EVENT_SCHEMA.md`'de kayıtlı olmayan event gönderilemez
  (fabrika standardı: GameFactory `schemas/event-schema.md`). Yeni event gerekiyorsa ÖNCE şemaya ekle, sonra kodla.

## Çalışma şekli
- Her prompt öncesi kısa plan sun, onay bekle. Onaysız geniş refactor yok.
- Bir prompt = bir iş paketi; sonunda değişen dosya listesi + commit mesajı önerisi.
- Kapıların, test planının, bütçenin ve kanalın onayı Nazım'ındır. Ajan hazırlar, Nazım onaylar.
- Unity Editor'de yapılacakları (M5-Unity'den itibaren) "**İNSAN GÖREVİ**" başlığıyla ayrı listele.
- Unity derleme hataları Unity Console'dan yapıştırılır; minimal diff'le düzelt.
- Kapsam büyüten öneri = "bu v2 işi" (efor tavanı: GameFactory `ops/esikler.md`).

## Kapsam kilidi — bunları YAPMA
Aşağıdakilerden birini gerektiren bir çözüm aklına gelirse öner ama uygulama.

**Fabrika kilidi (her oyun için):**
- Multiplayer, meta katman, sunucu, turnuva (v2).
- Gerçek reklam/IAP SDK'sı (BÜYÜT kararı öncesi; interface + dummy kullan).
- M5-Web'de kahraman an dışındaki her şey: ekonomi, ilerleme, içerik ve türevleri (sinyal sonrası).

**Bu oyunun kilidi** (`docs/04-GDD.md` kapsam bölümünden doldur; yoksa "TBD (GDD onayı)" yaz):
- <yasak 1>
- <yasak 2>

**İzinli istisnalar** (kilidin dışında, kayıtlı; yoksa bu satırı sil):
- <istisna: neye izin, hangi karar kaydı, hangi tarih>

## Yasaklar
- Ajan hiçbir harcama ya da yayın adımını başlatmaz: reklam kampanyası kurmak ya da etkinleştirmek, bütçe ve kanal seçmek,
  mağaza gönderimi, yayın. Bunlar Nazım'ındır.
- Gerçek reklam/IAP SDK'sı (BÜYÜT kararı öncesi; interface + dummy kullan).
- Banner reklam varsayılan kapalı.
- Onaylanmış test planını (`docs/12-CPI_TEST_PLAN.md` §2–§7) sonuç görüldükten sonra değiştirmek.
- Eşik ya da kapı sayısını bu repoya kopyalamak (yalnız GameFactory `ops/esikler.md`).
- Editor/tarayıcı dışında çalışmayan kod bırakma; Unity aşamasında her adım cihaz build'iyle uyumlu.
- `Assets/_Chassis` içeriğini oyuna göre değiştirmek (M5-Unity'den itibaren).

## Claude Code ayarları
`.claude/settings.json`: GameFactory `templates/game-repo-settings.json` şablonundan kopyalanır.
Değişiklik gerekiyorsa Nazım'a sor; şablonun kendisi fabrikada değişir (aşağıdaki "Fabrikaya geri besleme" kuralı).

## Fabrika bağlantısı
Süreç/karar/eşik soruları bu repoda çözülmez → GameFactory reposu
(CONTEXT.md, ops/esikler.md, WORKFLOW.md). Oyunun hat durumu: GameFactory `ops/hat-panosu.md`
(kaynak `ops/hat-durumu.json`); bu repoda aşama durumu tablosu tutulmaz.

## Fabrikaya geri besleme (GameFactory ADR-0008)
GameFactory bu oyunun tabanıdır; bu oyun da fabrikayı besler. Burada öğrenilen ya da çözülen şey
başka bir oyunda da işe yarayacaksa bu repoda kalmaz.
- **Süzgeç (her iş paketi sonunda sor):** bu bulgu farklı mekanikli bir oyunda da karşımıza çıkar mı?
  Çıkarsa → GameFactory `ops/geri-besleme.md`'ye **tek satır** (tür: ders / şasi / şablon / araç / süreç;
  bulgu → öneri, hedef dosya, kanıt). Çıkmazsa (denge sayısı, bu oyuna özgü hata) yalnız bu repoda kalır.
- **Yalnız deftere yaz.** Fabrikanın şablon, şema, spec, eşik ve kural dosyalarını bu repodaki işin
  parçası olarak değiştirme; terfi fabrikada, insan onayıyla olur. İstisna: bu oyunun kendi kaydı
  (`games/<oyun>/`) ve hat verisindeki kendi kaydı.
- **Şasi bulgusu** da deftere gider (tür: şasi). Şasi koduna yine dokunma.
- **Hat panosu:** aşama, kapı ya da sıradaki adım değişince GameFactory `ops/hat-durumu.json`'da
  `<oyun-id>` kaydını güncelle, orada `node tools/pano.mjs` çalıştır.
- **Rapor:** her oturum raporunda tek satır: "Fabrikaya: GB-0xx" ya da "Fabrikaya: yok".
- Fabrika reposuna erişim yoksa satırı raporda "Fabrikaya taşınacak" başlığıyla ver ve iş kuyruğuna ekle.
