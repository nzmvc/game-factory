# Çekçek (çalışma adı) — Durum Kartı

**Son güncelleme:** 2026-11-29 · **Durum:** 🟢 Aktif (M6-Web — his kapısı ikinci turda geçti, 2026-11-29 → K1–K3 videoları + kreatif test; Unity P2 paralel, override genişlemesi)

Köpükle + çekçekle halı yıkama; tek parmak, portre, hyper-casual. Twist: çekçeğin önünde
büyüyen **kirli su dalgası** — uzun, kesintisiz çekişle halının kenarından dökülür.

| | |
|---|---|
| Mekanik | squeegee wash (`mechanic_id: squeegee_wash`) · drag · şasi-lite |
| Oyun reposu | `game-cleaner` — doküman seti + `web-prototype/`. Git + GitHub (2026-11-26, Nazım kurdu). Unity projesi repo kökünde (2026-11-28, kısmi override; P0–P1 ✅, tam port kreatif testten sonra) |
| GameBrief v1 | [brief.md](brief.md) — completion 100; okuma notları brief §4'te |
| GDD | `game-cleaner/docs/04-GDD-v0.1.md` — taslak + karar eki (Ek A); v1.0 onayı açık |
| Web prototip | `game-cleaner/web-prototype/` — React + TypeScript + Canvas 2D; reklam yalnız stub. Araç seçimi iki düğme (`manual`); kayıt modu `?capture=k1\|k2\|k3` |
| Uzman review | [reviews/](reviews/) — EXPERT_COUNCIL §7 pilot paketi (A10–A16), 2026-11-27 |
| İnsan test kartı | `game-cleaner/docs/M5-HUMAN-FEEL-TEST.md` |
| Web ↔ Unity | Web önde, Unity izler (Nazım, 2026-11-28; pilot) — `game-cleaner/docs/09-WEB-UNITY-ESZAMANLILIK.md`, fabrika [ADR-0007](../../docs/decisions/ADR-0007-web-unity-eszamanlilik.md) (taslak), F-122 |
| Seçim kaydı | 59/70 — rekabet = 1 vetosu **bilinçli override** (Nazım, 2026-11-24); sigortası kreatif testi ([DECISIONS.md](../../DECISIONS.md)) |
| Oyun içi kararlar | `game-cleaner/DECISIONS.md` (2026-11-25: yön düzeltmesi + 8 karar) |
| Üretim aracı | Claude Code *(web spike'ını Manus yazdı)* |

## Yön (Nazım, 2026-11-25)

- Web yalnız test prototipidir (M5-Web: his onayı + 15 sn oynanış videosu). **Web'den gelir
  hedefi yok**; portal yayını ve portal SDK'sı yapılmaz.
- Gelir hedefi **Faz 2'de, mobilden** — oyun ilk çıktığında değil. *(Ajan yorumu: Faz 2 =
  M7'de BÜYÜT kararından sonraki gerçek SDK + soft launch aşaması.)*
- Sıra (güncel, 2026-11-29): telefon his testi geçmedi (27,5/40) → tek polish turu GC-024 ✅ (web) → tekrar his testi ✅ geçti → Unity P2 (override genişlemesi) ∥ ekonomi web'de (GC-017) ∥ videolar → kreatif test → Unity P3–P5. Önceki (2026-11-28): uzman paketi ✅ → eğri + kuruma ✅ → eski modların silinmesi ✅ → görsel
  geçiş (kod ✅) → ıslak-kuru makine (kod ✅) → yerel + telefon testi → Unity hazırlığı (kısmi override,
  oyun reposu DECISIONS 2026-11-28; P0–P1 ✅) ∥ videolar + kreatif test. Ekonomi sözleşmesi öne alındı ve onaylandı (GC-017, oyun reposu `docs/08`; kod Unity P2+). Önceki: telefonda his testi → görsel geçiş, yalnız kahraman an (GC-019) → 15 sn video → kreatif testi (bütçe +
  kanal onayı ayrıca) → ekonomi sözleşmesi → Unity portu.

## Hat konumu

> **Güncel aşama durumu [hat panosundadır](../../ops/hat-panosu.md)** (kaynak `ops/hat-durumu.json`; ADR-0008).
> Aşağıdaki zincir ve tablo 2026-11-28 itibarıyla panoyla birebir değildir (ör. M5-Unity hazırlığı başladı);
> karta yalnız oyuna özgü notlar kalacak şekilde sadeleştirilecek (fabrika ACTIONS F-126).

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
| M5-Web | 🟡 | Kapsam: "kahraman an + 15 sn video". Dilim 1 (çekirdek) ✅ Nazım tarayıcı + telefon testi (2026-11-26). Dilim 2 (kirli su, ses, perfect stroke, kayıt modu) kodu tamam. Telefon notlarından sonra: dokunmada araç parmağın üstünde, tank bitince isteğe bağlı doldurma, son leke işaretleri, düğmeli araç seçimi (`manual`), üç çekçek boyu, hafif zorluk eğrisi, kuruma anı; (2026-11-28) eski modlar silindi, görsel geçiş, ıslak-kuru makine (toz L4+, durulama L7+, hazne anı); 216 test. Kapı: Nazım yerel + telefon testi (F-119) |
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
| 2026-11-26 | M5-Web dilim 1 testi (tarayıcı + telefon) | ✅ Nazım |
| 2026-11-27 | Araç seçimi: `manual` (iki düğme); diğer iki mod telefon testinden sonra silinir | ✅ Nazım |
| 2026-11-27 | Çekçek üç boy, düğmeye tekrar basınca değişir | ✅ Nazım |
| — | GDD onayı (M3) | ⬜ v0.1 taslak; açık sorular bekliyor |
| — | Web his onayı (M5-Web) | ⬜ uzman paketi sonrası, telefonda (F-119) |
| — | Kreatif testi bütçe + kanal onayı (M6-Web) | ⬜ — eşik geçilmezse aday kartı koşulu: iterasyon hakkı yok, ÖLDÜR |

## Sonraki adımlar

Fabrika seviyesi: [ACTIONS.md](../../ACTIONS.md) F-113…F-119 · Oyun içi görevler: `game-cleaner/ACTIONS.md` (GC-014…GC-019)
