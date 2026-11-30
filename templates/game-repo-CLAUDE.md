# <OyunAdı> — Proje Bağlamı (Claude Code)

<!-- ŞABLON: repo köküne CLAUDE.md olarak kopyala, <...> alanlarını doldur. -->

## Amaç
Hyper/hybrid-casual mobil oyun: **<mekanik adı + twist>**.
Bu repo GameFactory şasisi + tek mekanik modülü + görsel kaplamadır.
Şasi oyun DEĞİLDİR; oyundan bağımsız her şey (reklam, analytics, IAP, kayıt, UI, juice) şasidedir.

## Teknik kurallar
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
  (fabrika standardı: GameFactory `schemas/event-schema.md`).

## Çalışma şekli
- Her prompt öncesi kısa plan sun, onay bekle. Onaysız geniş refactor yok.
- Bir prompt = bir iş paketi; sonunda değişen dosya listesi + commit mesajı önerisi.
- Unity Editor'de yapılacakları "**İNSAN GÖREVİ**" başlığıyla ayrı listele.
- Derleme hataları Unity Console'dan yapıştırılır; minimal diff'le düzelt.
- Geliştirme tavanı: **≤ 2 hafta efor** — kapsam büyüten öneri = "bu v2 işi".

## Yasaklar
- Multiplayer, meta katman, sunucu, turnuva (v2).
- Gerçek reklam/IAP SDK'sı (BÜYÜT kararı öncesi; interface + dummy kullan).
- Banner reklam varsayılan kapalı.
- Editor dışında çalışmayan kod bırakma; her adım cihaz build'iyle uyumlu.
- `Assets/_Chassis` içeriğini oyuna göre değiştirmek.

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
