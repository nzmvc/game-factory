# templates/ — Şablonlar

**Son güncelleme:** 2026-12-02 · Standartın kaynağı ([ADR-0005](../docs/decisions/ADR-0005-sablon-tabanli-oyun-dokumantasyonu.md)).
Şablon değişikliği = standart değişikliği → ADR gerekir. Web-önce düzeni: [ADR-0011](../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md), [ADR-0007](../docs/decisions/ADR-0007-web-unity-eszamanlilik.md).

| Şablon | Ne için |
|---|---|
| [game-docs/](game-docs/) | Oyun reposunun 00–17 doküman seti; hangi belge hangi istasyonda açılır: [game-docs/README.md](game-docs/README.md) |
| [game-repo-CLAUDE.md](game-repo-CLAUDE.md) | Oyun reposu Claude Code anayasası |
| [game-repo-AGENTS.md](game-repo-AGENTS.md) | Oyun reposu ajan kuralları (Claude Code dışındaki kod ajanları için) |
| [`game-repo-settings.json`](game-repo-settings.json) | Oyun reposunun `.claude/settings.json` şablonu. Tek kural: şasi klasörüne (`Assets/_Chassis`) yazmayı reddeder. Yalnız kısıtlar; izin vermez. Claude Code oturumlarını bağlar, başka aracı bağlamaz (ADR-0010) |

## Kullanım (yeni oyun açılışı)

Aşama sırası ve sahipleri GameFactory `WORKFLOW.md` §3'tedir; durum GameFactory `ops/hat-panosu.md`'dedir. Burada yalnız şablonların nasıl kullanılacağı yazılır.

1. **Açılış (web prototip reposu):** oyun reposu açılır. Web prototip `web-prototype/` dizininde yaşar; Unity projesi bu aşamada yoktur.
2. `game-docs/README.md` §1 setinden belgeler repo `docs/` klasörüne kopyalanır; her dosyadaki `<...>` alanları doldurulur, doldurulamayanlar "TBD — hangi aşamada dolacağı" notuyla bırakılır. Varsayılan değer uydurulmaz.
3. `game-repo-CLAUDE.md` → repo köküne `CLAUDE.md`, `game-repo-AGENTS.md` → `AGENTS.md` olarak kopyalanır ve oyuna uyarlanır (mekanik adı, kapsam kilidi listesi). `game-repo-settings.json` → `.claude/settings.json`.
4. **M5-Web:** yalnız kahraman an kurulur ([game-docs/16-WEB_PROTOTYPE.md](game-docs/16-WEB_PROTOTYPE.md)); çıkışı his onaylı kahraman an + 15 sn oynanış kaydıdır. **M6-Web:** kreatif testi ([game-docs/12-CPI_TEST_PLAN.md](game-docs/12-CPI_TEST_PLAN.md)); plan testten önce yazılır, bütçe ve kanal onayı Nazım'ındır.
5. **Sinyal geçerse:** `game-docs/README.md` §2 belgeleriyle döngünün kalanı web'de yazılır; Unity Port Kapısı'ndan sonra §3 belgeleri açılır ve "web önde, Unity izler" başlar ([game-docs/17-WEB_UNITY_PARITE.md](game-docs/17-WEB_UNITY_PARITE.md)).
6. Fabrika tarafında `games/<oyun>/` kaydı açılır (bkz. GameFactory `WORKFLOW.md` §3).

Eşik ve kapı sayıları şablonlarda yazılmaz; yalnız GameFactory `ops/esikler.md`'dedir. Şablonlarda oyun adı, mekanik ve sayı yoktur; oyuna özgü her şey `<...>` yer tutucusudur.

## Fabrika dosyalarına atıf

Şablonlar GameFactory dosyalarına **metin olarak** atıf verir (`GameFactory \`ops/esikler.md\``), bağlantı olarak değil; çünkü şablon fabrikada, kopya oyun reposunda yaşar ve aynı bağlantı iki yerde de çalışmaz.
Kardeş klon düzeninde (oyun reposu ve `GameFactory/` yan yana) yol, repo kökünden `../GameFactory/<yol>`, `docs/` içinden `../../GameFactory/<yol>`'dur. Şablonun kendi içindeki linkler (`16-WEB_PROTOTYPE.md` vb.) göreli ve kopyada da çalışır.

Kural: şablondan bilinçli sapma, oyun dokümanında "**Bilinçli sapma:**" notuyla kayıt edilir
(örnek: Toy Pile şasi-lite kararı). Sapma iyi çalışırsa A9 onu ADR'yle şablona geri işler.
