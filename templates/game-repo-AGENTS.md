# <OyunAdı> — Ajan Kuralları

**Son güncelleme:** <YYYY-AA-GG>
<!-- ŞABLON: repo köküne AGENTS.md olarak kopyala (Claude Code dışındaki kod ajanları için).
     İçerik CLAUDE.md ile aynı kuralları paylaşır; iki dosyada da güncel tut ya da
     birinden diğerine link ver. Çelişkide CLAUDE.md doğrudur.
     ŞABLON sürümü: 2026-12-02 (web-önce düzeni) · bu yorumu sil. -->

## Proje
<Mekanik + twist tek cümle>. Önce web prototip (`web-prototype/`, kahraman an); Unity (LTS, URP, yalnızca portre, tek parmak)
yalnız M6-Web sinyali geçip Unity Port Kapısı aşıldıktan sonra. Aşama durumu: GameFactory `ops/hat-panosu.md` (burada tutulmaz).

## M5-Web çıkışı
- Çıkış tam döngü değildir: **his onaylı kahraman an + 15 sn oynanış kaydı** (GameFactory ADR-0011). Kahraman an = GameBrief `kanca` alanındaki an.
- Ekonomi, ilerleme, içerik ve türevleri yalnız M6-Web sinyali geçerse yazılır. Efor tavanı: GameFactory `ops/esikler.md`.
- Ayrıntı: `docs/16-WEB_PROTOTYPE.md`.

## Web önde, Unity izler (Port Kapısı'ndan sonra; GameFactory ADR-0007)
- Oynanış, ekonomi ve içerik değişikliği önce web'de, testleriyle; aynı iş C# portu ve parite testiyle kapanır.
- Unity aşaması açık değilse iş web'de biter, `docs/17-WEB_UNITY_PARITE.md` §5'e "Unity borcu" yazılır.
- Rapor satırı: "web ✅ / Unity ✅ | borç".

## Mimari kurallar (M5-Unity'den itibaren; web fazında geçerli değil)
- Klasörler: `Assets/_Chassis` (dokunulmaz) · `Assets/_Game` · `Assets/_Content`.
- Assembly definition'lar: Chassis.Core, Chassis.Juice, Chassis.UI, `Game.<Mekanik>`.
- Tip güvenli merkezi EventBus (struct event); god object yasak.
- SDK'lar interface arkasında (IAdsProvider, IAnalyticsProvider); şasi-lite'ta
  YALNIZCA Dummy/Console implementasyonları.
- IGameMechanic: Initialize(LevelData), StartLevel(), Tick(float dt), EndLevel(LevelResult).
- Dengeleme değerleri GameConfig ScriptableObject'te; koda sabit gömme.
- Analytics event'leri snake_case; `docs/02-EVENT_SCHEMA.md` dışına event yok.

## Web kuralları (`web-prototype/`)
- Yığın ve komutlar `docs/16-WEB_PROTOTYPE.md` §3'te. Oyun kodu bu repoda yazılır, GameFactory'ye değil.
- Oyun kuralları arayüzden ayrı; ayar değerleri tek yapılandırma dosyasında, koda gömülmez.
- Test ve derleme her iş paketi sonunda yeşil.

## Çalışma şekli
- Her prompt öncesi kısa plan sun, onay bekle. Onaysız geniş refactor yok.
- Bir prompt = bir iş paketi; sonunda değişen dosyalar + commit mesajı önerisi.
- Ajan hazırlar, Nazım onaylar: kapılar, test planı, bütçe ve kanal Nazım'ındır.
- Unity Editor işleri "İNSAN GÖREVİ" başlığıyla ayrı listelenir.

## Fabrikaya geri besleme (GameFactory ADR-0008)
Kuralın tamamı bu reponun CLAUDE.md'sindedir. Özet:
- Her iş paketi sonunda süzgeç: bu bulgu farklı mekanikli bir oyunda da çıkar mı? Çıkarsa
  GameFactory `ops/geri-besleme.md`'ye tek satır (şasi bulgusu dahil; şasi koduna dokunma).
- Aşama, kapı ya da sıradaki adım değişince GameFactory `ops/hat-durumu.json`'da oyunun kaydı + `node tools/pano.mjs`.
- Fabrikanın şablon, şema, spec, eşik ve kural dosyaları bu repodaki işin parçası olarak değiştirilmez.
- Rapor: "Fabrikaya: GB-0xx" ya da "Fabrikaya: yok".

## Kapsam kilidi ve yasaklar
Kilit listesi (fabrika kilidi + bu oyunun kilidi + izinli istisnalar) CLAUDE.md "Kapsam kilidi" bölümündedir; kilitteki bir madde gerekirse öner, uygulama.
- Multiplayer, meta katman, sunucu, turnuva (v2). M5-Web'de kahraman an dışındaki her şey (sinyal sonrası).
- Gerçek reklam/IAP SDK'sı (BÜYÜT kararı öncesi).
- Ajan hiçbir harcama ya da yayın adımını başlatmaz: kampanya kurmak/etkinleştirmek, bütçe ve kanal seçmek, mağaza gönderimi.
- Eşik ya da kapı sayısını bu repoya kopyalamak (yalnız GameFactory `ops/esikler.md`).
- Editor/tarayıcı dışında çalışmayan kod bırakma; Unity aşamasında her adım cihaz build'iyle uyumlu.
- `.claude/settings.json` GameFactory `templates/game-repo-settings.json` şablonundan gelir.
