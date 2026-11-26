# Çekçek (çalışma adı) — Durum Kartı

**Son güncelleme:** 2026-11-25 · **Durum:** 🟢 Aktif (M5-Web — web prototip)

Köpükle + çekçekle halı yıkama; tek parmak, portre, hyper-casual. Twist: çekçeğin önünde
büyüyen **kirli su dalgası** — uzun, kesintisiz çekişle halının kenarından dökülür.

| | |
|---|---|
| Mekanik | squeegee wash (`mechanic_id: squeegee_wash`) · drag · şasi-lite |
| Oyun reposu | `game-cleaner` — doküman seti + `web-prototype/`. **Unity projesi yok; git deposu değil** (Nazım, 2026-11-25: şimdilik kurulmayacak) |
| GameBrief v1 | [brief.md](brief.md) — completion 100; okuma notları brief §4'te |
| GDD | `game-cleaner/docs/04-GDD-v0.1.md` — taslak + 2026-11-25 karar eki (Ek A); v1.0 onayı açık |
| Web prototip | `game-cleaner/web-prototype/` — React + TypeScript + Canvas 2D; reklam yalnız stub |
| Seçim kaydı | 59/70 — rekabet = 1 vetosu **bilinçli override** (Nazım, 2026-11-24); sigortası kreatif testi ([DECISIONS.md](../../DECISIONS.md)) |
| Oyun içi kararlar | `game-cleaner/DECISIONS.md` (2026-11-25: yön düzeltmesi + 8 karar) |
| Üretim aracı | Claude Code *(web spike'ını Manus yazdı)* |

## Yön (Nazım, 2026-11-25)

- Web yalnız test prototipidir (M5-Web: his onayı + 15 sn oynanış videosu). **Web'den gelir
  hedefi yok**; portal yayını ve portal SDK'sı yapılmaz.
- Gelir hedefi **Faz 2'de, mobilden** — oyun ilk çıktığında değil. *(Ajan yorumu: Faz 2 =
  M7'de BÜYÜT kararından sonraki gerçek SDK + soft launch aşaması.)*
- Sıra: web his onayı → 15 sn video → kreatif testi (bütçe + kanal onayı ayrıca) →
  ekonomi sözleşmesi → Unity portu.

## Hat konumu

```
M0 🟡 → M1 ✅ → M2 ✅ → M3 🟡 → M4 🔴 → M5-Web 🟡 → M6-Web 🔴 → M5-Unity 🔴 → M6 🔴 → M7 🔴 → M8 🔴
```

| Makine | Durum | Not |
|---|---|---|
| M0 | 🟡 | Şasi `game-toy-pile/Assets/_Chassis` altında bulundu (2026-11-25); sözleşme uyumu ve dağıtım biçimi açık — aşağıda |
| M1 | ✅ | Analiz, panel, aday kartı. Birincil kaynak (AppMagic / Sensor Tower) doğrulaması yapılmadı |
| M2 | ✅ | 59/70; rekabet vetosu override (2026-11-24) |
| M3 | 🟡 | GDD v0.1 taslak + karar eki. GameBrief bu kayıtla geriye dönük açıldı |
| M4 | 🔴 | Başlamadı; web prototipte yüzey prosedürel |
| M5-Web | 🟡 | Çalışan spike var. Kapsam kararı: "kahraman an + 15 sn video"; dilim 1 planı Nazım onayı bekliyor |
| M6-Web | 🔴 | Kreatif testi — Unity Port Kapısı'nın dayanağı; bütçe + kanal onayı ayrıca |
| M5-Unity → M8 | 🔴 | Unity kapısından sonra |

## Şasi uyumu (M0 bulgusu — karar değil)

Şasi kodu fabrikada değil, `game-toy-pile/Assets/_Chassis` altında: 23 C# dosyası,
assembly'ler `Chassis.Core` · `Chassis.Juice` · `Chassis.UI`; proje Unity `6000.5.3f1`
(LTS olup olmadığı doğrulanmadı). `game-cleaner/CLAUDE.md`'deki şasi sözleşmesiyle gerçek API
birebir örtüşmüyor: olay adları farklı, `JuicePlayer.Play(preset, position)` yok, RemoteConfig
yok, `EventBus` ve `GameConfig` içinde Toy Pile'a özgü parçalar var. Dosyalar okundu; Unity'de
derlenip çalıştırılmadı. Karşılaştırma tablosu:
`game-cleaner/docs/strategy/web-first-analiz-ve-aksiyon.md` §4.4.

Açık kararlar (Unity kapısında, şasi sahibinin): dağıtım biçimi (kopya / Unity package),
Toy Pile'a özgü parçaların ayrılması, juice için genel çağrı → [ACTIONS.md](../../ACTIONS.md) F-117.

## Kapı geçmişi

| Tarih | Kapı | Sonuç |
|---|---|---|
| 2026-11-24 | Yeşil ışık (M2) | ✅ Override ile (59/70; rekabet = 1 vetosu) — imza: `game-cleaner/docs/03-aday-karti-ve-secim.md` |
| 2026-11-24 | Portföy: Toy Pile ile paralel devam | ✅ Nazım |
| 2026-11-25 | M5-Web kapsamı + tasarım kararları (tank, araç denemesi, L1 açılışı, Unity kapısı, ekonomi sırası) | ✅ Nazım — kayıt: `game-cleaner/DECISIONS.md` |
| — | GDD onayı (M3) | ⬜ v0.1 taslak; açık sorular ve araç modu seçimi bekliyor |
| — | Web his onayı (M5-Web) | ⬜ |
| — | Kreatif testi bütçe + kanal onayı (M6-Web) | ⬜ — eşik geçilmezse aday kartı koşulu: iterasyon hakkı yok, ÖLDÜR |

## Sonraki adımlar

Fabrika seviyesi: [ACTIONS.md](../../ACTIONS.md) F-113…F-118 · Oyun içi görevler: `game-cleaner/ACTIONS.md` (GC-014…GC-018)
