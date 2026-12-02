# agents/ — Ajan Spec'leri (klasör rehberi)

**Son güncelleme:** 2026-12-02 · Mimari ve yetki matrisi: [AGENTS.md](../AGENTS.md) · Ajan dizini (hangi ajan, hangi makine, hangi çalışır tanım): [AGENT_ROLES.md](../AGENT_ROLES.md)

Bu klasör her ajanın **çalışır prosedürünü** tutar. Ajan tablosu burada tekrarlanmaz; tek yeri [AGENT_ROLES.md](../AGENT_ROLES.md)'dir.

## Klasör düzeni

| Yol | Ne tutar |
|---|---|
| `A<numara>-<isim>/spec.md` | Ajanın prosedürü: amaç, girdiler, numaralı adımlar, çıktılar, kabul komutları, yetki sınırları, kapı kartı. Yanında varsa işletim promptları. |
| [_sablon/spec.md](_sablon/spec.md) | **Spec şablonu v2.** Yeni ya da değişen her spec buradaki 10 başlıkla yazılır. |
| [uzman-konseyi/spec.md](uzman-konseyi/spec.md) | A10–A16 uzmanları için ortak spec; tek alt ajan (`konsey`) girdideki uzman kimliğiyle çalışır. |
| [_dis-araclar/](_dis-araclar/) | Fabrika dışı araçlara (sohbet asistanları, otonom görev aracı, sayfa çıkarım aracı) yapıştırılan talimatlar. Araç adı geçen yönergelerin **tek yeri** burasıdır. |

A0 orchestrator kilitlidir: [orchestrator/README.md](../orchestrator/README.md).

## Üçlü: spec ↔ alt ajan ↔ komut

Bir ajanın üç yüzü vardır ve her biri ayrı bir yerde yaşar:

1. **Spec** (`agents/A<n>-*/spec.md`): ne yapılır, hangi sırayla, hangi kabul denetimiyle. Tek doğruluk kaynağı budur.
2. **Alt ajan** (`.claude/agents/<ad>.md`): spec'i ayrı bağlamda koşan çalışır tanım. Kısa bir gövdedir: "önce spec'i oku", asla-sınırları, çıktı yeri, kabul komutları, altı başlıklı kapanış raporu. Spec'in içeriğini kopyalamaz. Araç listesi (frontmatter `tools`) ajanın en az yetkisini belirler; web okuyan ajanda Bash yoktur.
3. **Komut** (`.claude/commands/<ad>.md`): ana oturumun girişi. Girdiyi toplar, ilgili alt ajanı **çalıştırır**, betik denetimini koşar, kapı kartını gösterir. İşi kendisi yapmaz.

Bir spec değiştiğinde alt ajan ve komut aynı iş içinde gözden geçirilir. Hangi komutun hangi alt ajana bağlandığı komut dosyasının ilk satırında yazılıdır; ajan dizini [AGENT_ROLES.md](../AGENT_ROLES.md)'dedir.

## Spec yazım kuralları (şablon v2 özeti)

- Bölüm sırası sabit, boş bölüm "—" ile bırakılır; adımlar numaralı ve doğrulanabilir eylemlerdir.
- Eşik, tavan ve skor **sayısı kopyalanmaz**; [ops/esikler.md](../ops/esikler.md)'ye link verilir. Eşik okuma kuralı da orada yazılıdır.
- Araç ve yığın adı yazılmaz; "web prototip", "görsel üretim aracı" gibi yansız adlar kullanılır. Araca özgü yönerge yalnız [_dis-araclar/](_dis-araclar/) altında yaşar.
- Kaynağı olmayan adım, araç ya da rakam yazılmaz; bilinmeyen "doğrulanamadı" kalır.
- Süreç belgesine atıf bölüm numarasıyla değil adıyla yapılır.
- Para harcayan ya da yayına giden adımı hiçbir ajan başlatmaz; durma koşulunda açık soru yerine kapı kartı verilir ([WORKFLOW.md](../WORKFLOW.md) otonom çalışma kuralları, [ADR-0009](../docs/decisions/ADR-0009-otonomi-kademeleri.md)).

## Dış araç yönergeleri nerede durur

Dış araçlar yalnız taslak ve araştırma yardımcısıdır ([AGENTS.md](../AGENTS.md) çapraz doğrulama bölümü). Onların yapıştırılmaya hazır talimatları, araç → görev eşlemesi ve ortak değişmez kuralları [_dis-araclar/README.md](_dis-araclar/README.md)'dedir. Spec'ler bu araçları adıyla anmaz; gerekiyorsa o klasöre link verir.

## Yeni ajan ekleme

Prosedür: [AGENTS.md](../AGENTS.md) "Yeni ajan ekleme" · Şablon: [_sablon/spec.md](_sablon/spec.md) · Spec, alt ajan ve komut birlikte eklenir; dizin satırı [AGENT_ROLES.md](../AGENT_ROLES.md)'ye yazılır.
