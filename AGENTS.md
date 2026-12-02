# AGENTS — Ajan Mimarisi

**Son güncelleme:** 2026-12-02 · Rol kartları ve ajan dizini: [AGENT_ROLES.md](AGENT_ROLES.md) · Spec'ler: [agents/](agents/) · Aşama kuralları ve otonom çalışma: [WORKFLOW.md](WORKFLOW.md)

Bu dosya ajanların **nasıl çalıştığını** tanımlar: organizasyon, haberleşme, yetki
sınırları, doğrulama. Kim olduklarını AGENT_ROLES.md tanımlar.

> **Claude dışı bir kod ajanı bu repoda çalışıyorsa:** bu dosya senin giriş noktan.
> Operasyonel kurallar (okuma sırası, dosya yetkileri, kapanış ritüeli, yasaklar)
> [CLAUDE.md](CLAUDE.md)'de tanımlıdır ve araçtan bağımsız geçerlidir — onu da uygula.

---

## 1. Temel ilkeler

1. **Ajan = makinenin otomasyon kabuğu.** Her ajan M0–M8 hattındaki bir adımı işletir;
   süreci değiştirmez. Süreç değişikliği = ADR + insan onayı.
2. **Önce prompt, sonra kod.** Her ajanın tanımı bir talimat dosyasıdır (`agents/Ax-*/spec.md` + promptlar).
   Faz 3a'da aynı tanım repo içinde çalışır alt ajana (`.claude/agents/`) ve komuta bağlanır; Faz 3b'de
   (kendiliğinden başlatan her şey, SDK orkestrasyonu) aynı spec'ler orkestrasyona taşınır — spec değişmez,
   işletim değişir ([ADR-0004](docs/decisions/ADR-0004-once-prompt-sonra-sdk.md), [ADR-0009](docs/decisions/ADR-0009-otonomi-kademeleri.md), taslak).
3. **İnsanla konuşan tek ajan A1 Producer'dır** (otomasyon fazında geçerli kural;
   bugün her oturum fiilen A1 şapkasıyla açılır). Fabrikada tek insan vardır: ajan hazırlar,
   Nazım karar verir ve imzalar ([ADR-0012](docs/decisions/ADR-0012-tek-insan-ajan-operator.md), taslak; kapılar: [HUMAN_ROLES.md](HUMAN_ROLES.md)).
4. **Karar ajanı yoktur.** Ajanlar rapor, öneri ve skor üretir; ✔ kapılarında karar insanındır.
   M7'de karar mantığı deterministik eşik karşılaştırmasıdır (`tools/karar.mjs`) — LLM yalnız "neden" raporu yazar;
   inşa eden infaz etmez: rapor ayrı bağlamdaki `a7-infaz` alt ajanından çıkar.
5. **Yatay uzman konseyi** (A10–A16) üretim ajanlarına danışmanlık yapar; karar, veto, bütçe,
   kampanya, store ve eşik yetkisi taşımaz. Ayrıntılı rol ve review formatı:
   [docs/EXPERT_COUNCIL.md](docs/EXPERT_COUNCIL.md).

## 2. Haberleşme: dosya-tabanlı sözleşmeler

Ajanlar birbirine mesaj atmaz; **repo üzerinden, şemalı dosyalarla** konuşur.
Git = mesaj kuyruğu, dosya = mesaj, şema = protokol.

```
A2 Radar ──aday kartı (schemas/aday-karti.v1.yaml)──▶ radar/taramalar/
                                                          │
A1 Producer ──GameBrief (schemas/gamebrief.v1.json)──▶ games/<oyun>/brief.md
                                                          │
A3 GDD ──gdd.md (templates/game-docs/04-GDD.md)──▶ games/<oyun>/
                                                          │
A10–A16 ──uzman review paketi──────────────────────▶ games/<oyun>/reviews/
                                                          │
A4 Görsel ──stil + asset listesi──▶ games/<oyun>/   A5 Kod ──build──▶ oyun reposu
                                                          │
A6 Test ──kreatif brief + test planı + test sonucu (schemas/test-sonucu.v1.json)──▶ games/<oyun>/test/
                                                          │
A7 İnfaz ──karar raporu (schemas/karar-raporu.v1.json)──▶ games/<oyun>/test/ + ops/kill-log.md
                                                          │
A8 ASO ──store paketi──▶ games/<oyun>/aso/

Geri dönüş kanalı (her ajan, her aşama — ADR-0008):
işi yapan ajan ──aktarılabilir bulgu (tek satır)──▶ ops/geri-besleme.md ──Nazım ayıklar──▶ MEMORY · templates · şasi işi
işi yapan ajan ──aşama / kapı / sıradaki adım──▶ ops/hat-durumu.json ──tools/pano.mjs──▶ ops/hat-panosu.md
```

Kural: bir ajanın çıktısı, sonraki ajanın **girdi şemasına** uymuyorsa hat durur;
uymayan çıktı "tamamlandı" sayılmaz.

## 3. Yetki sınırları (okuma/yazma matrisi)

| Ajan | Okur | Yazar | Asla yapamaz |
|---|---|---|---|
| A1 Producer | Tüm repo | games/*/brief.md · DECISIONS.md taslağı · CONTEXT/ACTIONS | Karar vermek; eşik değiştirmek |
| A2 Radar | ops/esikler.md · schemas/ | radar/taramalar/ | Aday kartına kanıtsız veri yazmak |
| A3 GDD | brief + strateji + templates | games/*/gdd.md | Kapsamı efor tavanının üstüne çıkarmak ([ops/esikler.md](ops/esikler.md)) |
| A4 Görsel | gdd.md | games/*/stil-rehberi.md, asset listesi, games/*/gorsel/ (görsel referanslar HTML/JPG ve görsel üretim aracı promptları) | Store asset'ine CPI testinden önce efor |
| A5 Kod | gdd + şablon promptlar | **Oyun reposu** & **Web Prototip** (web yığını oyun reposunda seçilir) · bu repoda yalnız: `ops/geri-besleme.md`'ye satır, `ops/hat-durumu.json`'da kendi oyununun kaydı | Bu repoda Unity kodu yazmak; şasiyi oyuna göre değiştirmek; oyun oturumundan şablon/şema/spec/kural değiştirmek |
| A6 Test | gdd + kreatif analiz | games/*/test/ | Kampanyayı bütçe onayı olmadan başlatmak |
| A7 İnfaz | test verileri + ops/esikler.md | karar raporu · ops/kill-log.md | Eşik yumuşatmak; karar vermek |
| A8 ASO | oyun + karar raporu | games/*/aso/ | Yayın onayı olmadan store işlemi |
| A9 Doküman | Tüm repo | CONTEXT/ACTIONS/MEMORY · docs/ · link/şema bakımı · geri besleme ayıklama hazırlığı · hat panosu tutarlılığı | İçerik kararı almak; eşik/kural değiştirmek; geri besleme satırını `kabul` / `red` yapmak |
| A10–A16 Uzman Konseyi | İlgili makine çıktısı · GDD · capture · test verisi · önceki review'lar | `games/*/reviews/<uzman>-review.md` | Karar/veto vermek; eşik değiştirmek; bütçe/kampanya/store işlemi başlatmak |

Ortak sınır: `ops/esikler.md`, `GAME_FACTORY.md` değişmez kuralları ve `schemas/`
yalnız insan onaylı ADR ile değişir. Para harcayan ya da yayına giden hiçbir adımı ajan başlatmaz;
otonomi kademeleri, soru sormayan operasyon, ajan raporu ve kapı kartı: [WORKFLOW.md](WORKFLOW.md) §8.

Ortak yetki (tüm ajanlar): `ops/geri-besleme.md`'ye satır **ekleyebilir** (durum `yeni`); satır silemez,
durumunu `kabul` / `red` yapamaz. Aşamasını değiştirdiği oyunun `ops/hat-durumu.json` kaydını günceller.
Süreç: [WORKFLOW.md](WORKFLOW.md) §5–§6.

## 4. Çapraz doğrulama

- **Şema kontrolü:** Her teslimde alıcı ajan, girdiyi şemaya karşı doğrular
  (GameBrief completion kapısını geçmeden A3 çalışmaz; kapı: [ops/esikler.md](ops/esikler.md)).
  Doğrulama betikle yapılır: `node tools/dogrula.mjs <dosya>`.
- **Eşik bekçisi:** A7 raporu her zaman ham veri + eşik tablosu karşılaştırması içerir;
  yorum ve veri ayrı bölümlerde yazılır (kaynağı karışmaz). Karşılaştırma `tools/karar.mjs` ile yapılır.
- **Kalite denetimi:** A3/A4 çıktıları GAME_FACTORY.md §6 psikoloji spesifikasyonuna
  karşı madde madde denetlenir; A9 doküman tutarlılığını (link, tarih, şema) denetler.
- **Uzman review denetimi:** A10–A16 çıktıları gözlem, kanıt, hipotez/tahmin, risk ve
  önerilen deneyi ayrı yazar; gerçek kullanıcı verisi yoksa `doğrulanamadı` veya `tahmin` etiketi kullanır.
- **Dış oturum kuralı:** ChatGPT/Gemini oturumlarından gelen her doküman entegre
  edilmeden önce bu reponun isimlendirmesine çevrilir (denetim: A9).

## 5. Yeni ajan ekleme

1. `agents/_sablon/spec.md` kopyalanır → `agents/A<n>-<isim>/spec.md` doldurulur.
2. Hangi makineye hizmet ettiği, girdi/çıktı şemaları ve yetki satırı (bu dosya §3) tanımlanır.
3. AGENT_ROLES.md'ye rol kartı özeti eklenir; ADR yazılır (yeni ajan = mimari karar).
4. İnsan onayı → CONTEXT.md güncellenir. Numara çakışması yasak; makine eşlemesi
   olmayan ajanlar A9'dan sonra numara alır.

## 6. Claude Code entegrasyonu

- Bu repoda oturum açan Claude Code, [CLAUDE.md](CLAUDE.md) anayasasına tabidir ve
  görev hangi ajana aitse o spec'i yükler.
- `.claude/commands/` sık akışları kısayola bağlar (`/new-game`, `/radar`, `/durum`, `/retro`, `/karar`, `/bekci`).
  Komut dosyaları geçerli listedir.
- `.claude/agents/` ajanların Claude Code subagent tanımlarını içerir; her biri ayrı bağlamda koşar
  (ör. A2 radar taraması arka planda, `a7-infaz` inşadan ayrı bağlamda). Hangi ajanın tanımı olduğu o dizinde görülür.
- `/bekci` elle çalışır, zamanlanmaz; zamanlamak Nazım'ın kararıdır ([WORKFLOW.md](WORKFLOW.md) §8).
- Faz 3b'de orkestrasyon SDK'sı seçilir (bkz. [ROADMAP.md](ROADMAP.md)); ajan spec'leri aynen taşınır.
