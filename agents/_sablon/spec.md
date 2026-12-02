# A<numara> — <İsim> · Ajan Spec'i (şablon v2)

**Son güncelleme:** YYYY-AA-GG · **Durum:** Taslak (v2, YYYY-AA-GG) | Aktif · **ADR:** ADR-XXXX

> **Şablon notu (bu kutuyu kopyada sil).** Spec bir rol kartı değil, çalışır bir prosedürdür: alt ajan bu
> dosyayı okuyup adımları sırayla uygular. Yazım kuralları:
> - Bölüm sırası sabittir (aşağıdaki 10 başlık); boş bölüm "—" ile bırakılır, silinmez.
> - Adımlar numaralıdır ve her biri doğrulanabilir bir eylemdir ("dosyayı oku", "betiği çalıştır", "tabloyu yaz");
>   "değerlendir", "göz önünde bulundur" gibi doğrulanamaz fiiller yazılmaz.
> - Eşik, tavan ve skor sayıları buraya **kopyalanmaz**; [ops/esikler.md](../../ops/esikler.md)'ye link verilir.
>   Eşik okuma kuralı da orada yazılıdır; spec onu yeniden anlatmaz.
> - Araç ve yığın adı yazılmaz ("web prototip", "görsel üretim aracı" gibi yansız adlar). Araca özgü yönerge
>   yalnız [_dis-araclar/](../_dis-araclar/) altında yaşar.
> - Kaynağı olmayan adım, araç, veri kaynağı ya da rakam yazılmaz; bilinmeyen "doğrulanamadı" kalır.
> - Süreç belgesine atıf bölüm numarasıyla değil adıyla yapılır: "WORKFLOW.md (istasyon çıkış koşulları)".

## 1. Amaç
<Tek cümle: bu ajan neden var?>

## 2. Makine eşlemesi
<Hangi makinenin (M0–M8) otomasyon kabuğu? Yatay hizmetse "—" yaz ve kapsamı tanımla.>

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | `.claude/agents/<ad>.md` (alt ajan tanımı yoksa nedeni) |
| Komut | `/<komut> <argümanlar>` (`.claude/commands/<komut>.md`) |
| Model | `sonnet` \| `inherit` \| <oyun reposunda oturumun modeli> |
| Araçlar | <yalnız şunlardan: Read, Write, Edit, Glob, Grep, Bash, WebSearch, WebFetch> |
| Nerede çalışır | fabrika reposu \| oyun reposu \| ikisi (hangi adım nerede) |
| Ayrı bağlam şartı | <varsa; yoksa "—"> |

Soru sormayan operasyon: ajan rutin adımlarda soru sormaz; yalnız para ya da dış kampanya, store/hesap/satın alma,
üçüncü taraf iletişimi, insan his testi, çelişen insan kararı, değişmez eşik ya da şema değişikliği ve güvenli
biçimde geri alınamayan varsayım durumlarında durur ve açık uçlu soru yerine **kapı kartı** verir (§9).
Kural: [otonomi modeli §3](../../docs/strategy/game-factory-autonomous-operating-model.md) ·
[WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| | | |

Ön koşul: <girdi eksikse ya da şemaya uymuyorsa ajan çalışmayı reddeder ve eksikleri listeler.>

## 5. Adımlar
1. <Girdiyi oku / doğrula — hangi dosya, hangi komut.>
2. <...>
3. <Çıktıyı yaz — hangi konuma, hangi şemaya.>
4. <Kabul denetimini çalıştır (§7).>
5. <Kapanış raporunu ve kapı kartını yaz (§9).>

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| | | | |

### Çıktı şablonu
```markdown
# <Çıktı adı> — <oyun> — <tarih>

## <bölüm 1>
## <bölüm 2>
```

## 7. Kabul denetimi
Çıkış koşulu: tüm kutular işaretlenmeden çıktı "tamamlandı" sayılmaz. Mümkün olan satırda betik komutu verilir.
- [ ] <Betikle denetlenen koşul> — `node tools/dogrula.mjs <dosya>`
- [ ] <Elle denetlenen koşul>
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)):
  Tamamlanan iş · Kanıt ve test · Değiştirilen dosyalar · İnsan kapısı · Açık riskler · Sonraki otomatik iş

## 8. Yetki sınırları
- **Okur:** <yollar>
- **Yazar:** <yollar>
- **Asla:** <yasaklar — [AGENTS.md](../../AGENTS.md) yetki matrisiyle tutarlı olmalı>

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: <kapı adı | "kapı yok">.

Ajan kapıda açık uçlu soru sormaz; kartı doldurur ve kapanış raporunun "İnsan kapısı" başlığına aynen koyar:
```text
KAPI: <kapı adı>
YAPILACAK: <insanın yapacağı tek iş; tıklanabilir yol ya da dosya>
SÜRE: <tahmini dakika>
KAYIT: <kararın nereye ve hangi biçimde yazılacağı: A / B / C seçeneği + kısa gözlem, DECISIONS.md satırı…>
SONRAKİ İŞ: <seçime göre otomatik yürüyecek iş>
```
Kartın verisi `ops/hat-durumu.json`'dadır: `kapi.yapilacak`, `kapi.sure`, `kapi.kayit` (KAPI kapı adından, SONRAKİ İŞ
oyunun `sonraki_adim` alanından gelir); pano kartı bu veriden üretir ([WORKFLOW.md](../../WORKFLOW.md) otonom çalışma
kuralları). Hat kaydı olan oyunda bu alanlar kartla aynı metni taşır. Alt ajan bu dosyayı kendisi yazmaz (tek kaynak,
`node tools/pano.mjs --kontrol` ile denetlenir); kartı raporuna koyar, kaydı komutun kapanış ritüeli işler ve
`node tools/pano.mjs` çalıştırır ([CLAUDE.md](../../CLAUDE.md)).

## 10. Diğer ajanlarla ilişki
<Kimden alır, kime verir; çakışma durumunda kim önceliklidir? Ajan tablosu burada tekrarlanmaz:
[AGENT_ROLES.md](../../AGENT_ROLES.md).>
