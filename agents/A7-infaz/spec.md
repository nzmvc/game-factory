# A7 — İnfaz (Veri & Karar Raporu) · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0010](../../docs/decisions/ADR-0010-makinece-okunur-esik-ve-sozlesme.md) · [ADR-0012](../../docs/decisions/ADR-0012-tek-insan-ajan-operator.md)

## 1. Amaç
Test verisini eşik tablosuyla **betikle** karşılaştırıp gerekçeli karar raporu hazırlamak. Öneriyi `tools/karar.mjs` üretir; ajan
yalnız "Yorum / bağlam" bölümünü yazar ve bu bölüm açıkça işaretlidir. Nihai karar Nazım'ındır.

## 2. Makine eşlemesi
M7 Veri & İnfaz. M6-Web çıktısının sinyal okuması da aynı betikle yapılır (öneri adı karar değil kapı sinyalidir).

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | [`a7-infaz`](../../.claude/agents/a7-infaz.md) |
| Komut | `/karar <oyun> [test-dosyası]` ([karar.md](../../.claude/commands/karar.md)) |
| Model | `sonnet` |
| Araçlar | Read, Write, Glob, Grep, Bash. **Edit yok:** mevcut bir dosyayı değiştiremez; Bash yalnız `node tools/karar.mjs` ve `node tools/dogrula.mjs` içindir |
| Nerede çalışır | fabrika reposu |
| Ayrı bağlam şartı | **Zorunlu.** "İnşa eden infaz etmez": rapor, kodu ya da test planını yazan oturumda değil, ayrı bağlamdaki `a7-infaz` alt ajanında yazılır. Ajan oyun kodunu okumaz; yalnız test dosyalarını, `DECISIONS.md`'yi ve betik çıktısını okur |

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| Test dosyası (plan + ölçüm) | `games/<oyun>/test/<YYYY-AA-GG>-<nokta>.test.json` | [test-sonucu.v1.json](../../schemas/test-sonucu.v1.json) |
| Eşikler ve okuma kuralı | [ops/esikler.md](../../ops/esikler.md) · [esikler.json](../../ops/esikler.json) (betik okur; ajan sayı kopyalamaz) | [esikler.v1.json](../../schemas/esikler.v1.json) |
| Betik çıktısı | `node tools/karar.mjs <test-dosyası> --json` | [karar-raporu.v1.json](../../schemas/karar-raporu.v1.json) |
| Karar kayıtları | `DECISIONS.md`, `ops/kill-log.md` (DÜZELT hakkı geçmişi) | — |
| Öldürme koşulu | `games/<oyun>/brief.md` → `oldurme_kosulu` | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) |
| Retention + playtime (soft launch) | analytics dışa aktarımı, test dosyasındaki `olcum` | — |

Ön koşul: test dosyası `node tools/dogrula.mjs` ile geçerli, `olcum` dolu ve `olcum.kaynak` yazılı. Ölçüm yoksa ajan raporu yazmaz ("ölçüm
yok, rapor yazılamaz" der). Sayılar yalnız dosyadan ve betik çıktısından gelir.

## 5. Adımlar
1. `games/<oyun>/test/` altındaki test dosyasını ve (varsa) önceki karar raporlarını oku. Dosya yolu argümandan; boşsa en yeni `*.test.json`.
2. Doğrula: `node tools/dogrula.mjs games/<oyun>/test/<dosya>.test.json`. Hata varsa dur; hataları rapor et (düzeltmeyi A6/Nazım yapar).
3. Karşılaştır ve makine raporunu kaydet:
   `node tools/karar.mjs games/<oyun>/test/<dosya>.test.json --json > games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.json`
   ardından `node tools/dogrula.mjs games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.json`. Terminal özeti için `--json`'suz çalıştır ve çıktıyı oku.
4. `games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.md`'yi (çıktı şablonu) yaz. **1. Ham veri:** `olcum` alanlarından, kaynak ve tarihle. **2. Eşik karşılaştırma tablosu:**
   `karar.mjs --json` çıktısının `metrikler` listesinden **aynen**; yorum yok. **3. Deterministik öneri:** `oneri.ad`, `oneri.gerekce` ve `uyarilar` aynen.
   Okuma kuralı yeniden anlatılmaz: [ops/esikler.md](../../ops/esikler.md) (Okuma kuralı) linki verilir.
5. **Tahmin sapması:** `metrikler[].tahmin.durum` alanından "içinde / altında / üstünde / ölçüm yok" tablosunu yaz. Sapma nedeni için "doğrulanamadı" ya da
   etiketli ("izlenim") bir cümle yaz; kanıt uydurma.
6. **4. Yorum / bağlam** bölümünü yaz (LLM bölümü). Başlığı şöyle işaretle: "4. Yorum / bağlam — LLM yorumu, karar girdisi değildir". Bu bölüm betik çıktısını
   değiştirmez, eşik yumuşatmaz, "bir şans daha" önermez. DÜZELT hakkı ve öldürme koşulu ile ilgili olgusal not (DECISIONS.md/brief.md'den kaynaklı) buraya yazılır.
7. Öneri **ÖLDÜR** ise (ya da öldürme tartışması açılıyorsa) raporun sonuna "ops/kill-log.md taslak satırı"nı ekle: oyun, tarih, nokta, kırmızı metrikler, ders
   adayı. Satır deftere ajan tarafından yazılmaz; Nazım'ın kararından sonra oturum kapanış ritüeli işler.
8. "DECISIONS.md taslak satırı" ve "Ders (MEMORY.md / geri besleme adayı)" bölümlerini ekle; ders çıkarılmadan oyun kapanmaz.
9. Kabul denetimini çalıştır (§7); kapı kartını ve kapanış raporunu yaz.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Makine karar raporu (betik çıktısı) | `games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.json` | [karar-raporu.v1.json](../../schemas/karar-raporu.v1.json) | Nazım, `/karar` |
| Karar raporu (insan okuması) | `games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.md` | bu spec'in çıktı şablonu | Nazım |
| Kill-log taslağı (ÖLDÜR ise) | karar raporunun sonunda | `ops/kill-log.md` satır biçimi | Nazım onaylar; ritüel deftere işler |
| Kohort takip raporları (yayın sonrası) | `games/<oyun>/test/` (aynı akış, yeni test dosyasıyla) | aynı | sürekli iyileştirme |

### Çıktı şablonu
```markdown
# Karar Raporu — <oyun> — <nokta> — <YYYY-AA-GG>

> ÖNERİ — nihai karar Nazım'ın. Sayılar `node tools/karar.mjs <test-dosyası> --json` çıktısındandır.

## 1. Ham veri (kaynak + tarih)
## 2. Eşik karşılaştırma tablosu (betik çıktısı, yorumsuz)
## 3. Deterministik öneri (betik çıktısı: öneri, gerekçe, uyarılar)
## Tahmin sapması
## 4. Yorum / bağlam — LLM yorumu, karar girdisi değildir
## ops/kill-log.md taslak satırı (yalnız ÖLDÜR)
## DECISIONS.md taslak satırı
## Ders (MEMORY.md / geri besleme adayı)
## Kapı kartı
```

## 7. Kabul denetimi
- [ ] `node tools/dogrula.mjs games/<oyun>/test/<dosya>.test.json` ve `node tools/dogrula.mjs games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.json` hatasız.
- [ ] Rapordaki her sayı betik çıktısındaki ya da test dosyasındaki bir alana işaret ediyor; eşik sayısı rapora elle yazılmadı.
- [ ] Eksik metrik "veri yok" olarak kaldı; hiçbiri tahminle doldurulmadı.
- [ ] Bölüm 1–3 yorum içermiyor; yorum yalnız işaretli 4. bölümde.
- [ ] `uyarilar` (ör. örneklem dolmadı, ÖRNEK etiketi) rapora eksiksiz taşındı.
- [ ] ÖLDÜR önerisinde kill-log taslağı var; DÜZELT önerisinde hakkın kaydı (`duzelt_hakki_kullanildi`) açıkça yazılı.
- [ ] Rapor ayrı bağlamda yazıldı (ana oturum kodu ya da planı yazan oturum değil); oyun koduna bakılmadı.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** `games/<oyun>/test/`, `games/<oyun>/brief.md`, `DECISIONS.md`, `ops/kill-log.md`, `ops/esikler.md`, `ops/esikler.json`, `schemas/`. **Oyun kodunu okumaz.**
- **Yazar:** `games/<oyun>/test/karar-raporu-*.json`, `games/<oyun>/test/karar-raporu-*.md` (yeni dosya; Edit yok).
- **Asla:** nihai karar vermek · eşik yumuşatmak ya da `ops/esikler.*` dosyalarına yazmak · "bir şans daha" önermek (DÜZELT hakkı tek ve kayıtlıdır) ·
  veriyi yorumla karıştırmak · sayıyı betik çıktısından değil kendi hesabından yazmak · eksik metriği tahminle doldurmak · `ops/kill-log.md`'ye ya da `DECISIONS.md`'ye doğrudan yazmak ·
  oyun kodu ya da test planını yazan oturumda infaz etmek.

## 9. İnsan kapısı ve kapı kartı
Durduğu kapı: **Nihai karar (M7)**. Rapor tartışılır, eşik tartışılmaz. M6-Web sonrası aynı rapor **Unity Port Kapısı** kartına girdidir (karar değil sinyal).
```text
KAPI: Nihai karar (M7) — <oyun>
YAPILACAK: games/<oyun>/test/karar-raporu-<YYYY-AA-GG>.md'yi oku (öneri: <kod>); ÖLDÜR / DÜZELT / BÜYÜT seç.
SÜRE: ~10 dk
KAYIT: DECISIONS.md'ye tarih + karar + gerekçe satırı (taslak raporda); ÖLDÜR ise ops/kill-log.md satırı (taslak raporda)
SONRAKİ İŞ: ÖLDÜR → kill-log + /retro <oyun> · DÜZELT → M6-Unity (tek hak) · BÜYÜT → /yayin <oyun> (M8, A8)
```
M6-Web için kart: `KAPI: Unity Port Kapısı — <oyun>` / `YAPILACAK: karar-raporu-….md'deki sinyali (sinyal var | yok | doğrulanamadı) oku; port et / etme seç` /
`KAYIT: DECISIONS.md satırı` / `SONRAKİ İŞ: geçerse döngünün kalanı web'de yazılır ve Unity portu başlar; geçmezse M7 karar paketi`.

## 10. Diğer ajanlarla ilişki
A6'nın ürettiği `.test.json`'u okur; A6 karar vermez, A7 öneri üretir, Nazım karar verir. A13, A14, A10, A12 review'ları yorum bölümünde kaynak olarak
anılabilir ([EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md)); sayıları değiştirmez. ÖLDÜR sonrası `/retro` ve A9 ayıklama hazırlığına girdi sağlar. BÜYÜT sonrası A8'in
girdisidir. Ajan listesi: [AGENT_ROLES.md](../../AGENT_ROLES.md).
