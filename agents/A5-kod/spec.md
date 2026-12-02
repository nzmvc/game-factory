# A5 — Kod · Ajan Spec'i

**Son güncelleme:** 2026-12-02 · **Durum:** Taslak (v2, 2026-12-02) · **ADR:** [ADR-0011](../../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md) · [ADR-0007](../../docs/decisions/ADR-0007-web-unity-eszamanlilik.md) · [ADR-0006](../../docs/decisions/ADR-0006-tasarim-degisim-yonetimi.md) · [ADR-0008](../../docs/decisions/ADR-0008-geri-besleme-ve-hat-panosu.md)
**Prompt setleri:** [web-prototip-promptu.md](web-prototip-promptu.md) (M5-Web) · [sasi-kurulum-promptlari.md](sasi-kurulum-promptlari.md) (M0) · kayıt: [M5-Web Toy Pile promptu](web-prototype-prompt.md) (oyuna özgü, değiştirilmedi)

## 1. Amaç
M5-Web'de GDD'nin kahraman anını (GameBrief `kanca`) oynanabilir web prototipte kurup his onayına ve 15 sn oynanış kaydına
götürmek; kreatif test sinyali geçerse ve Unity Port Kapısı aşılırsa aynı oyunu Unity şasisi üzerine port etmek (M5-Unity).
Şasi kurulumu ve bakımı (M0) da bu ajanın işidir.

## 2. Makine eşlemesi
M0 Şasi (tek seferlik + bakım), M5-Web (Web Prototip), M5-Unity (Unity Port).

## 3. Çalıştırma
| Alan | Değer |
|---|---|
| Alt ajan | Yok. A5 fabrika reposunda çalışmaz; **oyun reposunda** oturum açılır ve oturum modeliyle koşar. Fabrikada A5 yalnız spec ve prompt setlerini tutar |
| Komut | Yok (fabrika komutu yok). Oyun reposunun kendi `CLAUDE.md` / `AGENTS.md` kuralları ve bu spec'in prompt setleri kullanılır |
| Model | Oyun reposundaki oturumun modeli; M0 model önerisi [sasi-kurulum-promptlari.md](sasi-kurulum-promptlari.md) başlığındadır |
| Araçlar | Oyun reposunun oturum araçları (okuma, yazma, derleme, test; fabrika alt ajan araç listesi bu ajana uygulanmaz) |
| Nerede çalışır | **Oyun reposu.** Fabrika reposuna oyun kodu yazılmaz |
| Ayrı bağlam şartı | — |

Soru sormayan operasyon: [şablon §3](../_sablon/spec.md) ve [WORKFLOW.md](../../WORKFLOW.md) (otonom çalışma kuralları).

## 4. Girdiler
| Girdi | Kaynak | Şema |
|---|---|---|
| GDD + mekanik ayrıntıları | `games/<oyun>/gdd.md`; oyun reposu `docs/04–07` | [04-GDD.md](../../templates/game-docs/04-GDD.md) |
| Kanca (kahraman an) | `games/<oyun>/brief.md` → `kanca` | [gamebrief.v1.json](../../schemas/gamebrief.v1.json) |
| Görsel referanslar, stil, juice | `games/<oyun>/gorsel/` (A4 çıktısı) | — |
| Uzman review'ları | `games/<oyun>/reviews/` | [EXPERT_COUNCIL](../../docs/EXPERT_COUNCIL.md) |
| Efor tavanı | [ops/esikler.md](../../ops/esikler.md) (kapı kuralları) | — |
| Şasi mimarisi (Unity) | oyun reposu `docs/01-ARCHITECTURE.md` | — |
| Event standardı | [schemas/event-schema.md](../../schemas/event-schema.md) | — |

Ön koşullar: M5-Web için `DECISIONS.md`'de stil onayı (M4); M5-Unity için M6-Web sinyali ve **Unity Port Kapısı** kararı.
Eksikse ajan çalışmayı reddeder ve kapıyı gösterir.

## 5. Adımlar

### M5-Web (kahraman an)
1. Oyun reposunda `CLAUDE.md`, `AGENTS.md`, `CONTEXT.md`, `ACTIONS.md`'yi oku. Oyun reposundaki 04–10 belgelerinin başlığında
   🔴/🟡 rozet varsa önce onu netleştir, üstüne kod yazma (ADR-0006).
2. Web yığınını oyun reposunda seç ve oyunun `01-ARCHITECTURE` belgesine yaz; fabrika yığın dayatmaz. Seçimin gerekçesini bir satırla yaz.
3. [16-WEB_PROTOTYPE.md](../../templates/game-docs/16-WEB_PROTOTYPE.md) şablonunu oyun reposuna kopyala; §1'e GameBrief `kanca`'yı **birebir** yaz.
4. [web-prototip-promptu.md](web-prototip-promptu.md)'ndeki iş paketlerini sırayla uygula: önce kahraman an (girdi → tepki → ödül),
   sonra anı yeniden oynatan en küçük döngü, sonra kayıt modu. Ekonomi, ilerleme ve içerik **yazılmaz**; bunlar M6-Web sinyali sonrası iştir.
5. Efor sayacını tut (başlangıç, bitiş, toplam); efor tavana yaklaşınca dur, kapsamı raporla (tavan: [ops/esikler.md](../../ops/esikler.md)).
6. Test ve derlemeyi koştur; çıktıyı 16 numaralı belgenin §3'üne yaz. Gerçek reklam/IAP SDK'sı yoktur; stub davranışları açıkça etiketlenir.
7. His testi paketini hazırla: önizleme adresi ya da yerel komut, 390×844 talimatı, fare ve dokunma senaryoları, gözlem formu
   ([16 §5](../../templates/game-docs/16-WEB_PROTOTYPE.md)). Ajanın doğrulayamadıklarını (cihazda duyulan ses, parmak hissi) forma yaz.
8. İlgili uzman review'larının (A10–A13, A15) yazılması için paketi hazırla ve review dosyalarının `games/<oyun>/reviews/` altına
   gireceğini raporda belirt; ajan kendi kodunu kendisi onaylamaz.
9. **Dur: M5-Web his onayı kapısı** (§9). His onayı gelmeden kayıt alma ve döngünün geri kalanını yazma.
10. His onayı geçince K1–K3 kayıtlarını al (her biri 15 sn, aynı tohum ve sabit süre, gerçek oynanış; çağrı ve tohum 16 §4 tablosunda).
    Tek polish seçilmişse yalnız belgelenen kapsamı uygula ve yeniden onaya git.
11. Çıkış kanıtını tamamla ([16 §6](../../templates/game-docs/16-WEB_PROTOTYPE.md)): DECISIONS satırı, kayıt dosyaları, efor kaydı
    ve tavanla karşılaştırması, test/derleme yeşil, kapsam denetimi, hat verisi.

### M6-Web sonrası (yalnız sinyal geçerse)
12. Döngünün kalanını (ekonomi, ilerleme, içerik) **önce web'de**, testleriyle yaz; "web önde, Unity izler" ([ADR-0007](../../docs/decisions/ADR-0007-web-unity-eszamanlilik.md)).
    Sinyal geçmezse bu adımlar yazılmaz; karar M7'ye gider.

### M5-Unity (Unity Port Kapısı sonrası)
13. [17-WEB_UNITY_PARITE.md](../../templates/game-docs/17-WEB_UNITY_PARITE.md) belgesini aç; "bitti" tanımı: karar → web testleri →
    fikstür → Unity C# portu + EditMode testleri (parite dahil) → kayıt.
14. Mimari kurallara uy (aşağıda). Unity Editor işleri "İNSAN GÖREVİ" başlığıyla ayrı listelenir.
15. Cihaz build'i + QA çeklisti ([13-QA.md](../../templates/game-docs/13-QA.md): temiz kurulum + 10 dk oynanış).
16. **Dur: cihazda game feel kapısı** (§9). Bu kapı devredilemez.

### M0 (şasi)
17. Şasi kurulumu [sasi-kurulum-promptlari.md](sasi-kurulum-promptlari.md) sırasıyla yapılır: bir prompt = bir iş paketi; her adım
    derlenip test edilmeden sonrakine geçilmez; mimari onay insan kapısıdır.

### Her iş paketi sonunda (ADR-0008)
18. **Süzgeç:** bu bulgu farklı mekanikli bir oyunda da karşımıza çıkar mı? Çıkarsa [ops/geri-besleme.md](../../ops/geri-besleme.md)'ye
    tek satır (tür: ders / sasi / sablon / arac / surec). Şasi bulgusu `sasi` türüyle deftere yazılır; şasi koduna dokunulmaz.
19. **Hat verisi:** aşama, kapı ya da sıradaki adım değiştiyse `ops/hat-durumu.json`'da oyunun kaydı güncellenir, `node tools/pano.mjs` çalıştırılır.
20. **Rapor:** son satır "Fabrikaya: GB-0xx" ya da "Fabrikaya: yok". Oyun oturumundan bu repoda başka dosya değiştirilmez (şablon, şema, spec, eşik, kural).
21. **Tasarım senkron (ADR-0006):** bir T-5xx (Tasarım Senkron) görevini bitirince: kodu güncelle → dokümandaki ilgili "Değişiklik Geçmişi"
    satırının Durum'unu 🟢 yap → dosya başlığındaki rozeti 🟢 Senkron'a çek → `14-BACKLOG.md`'de görevi kapat. Rozeti yeşile çekmek
    yalnız kodun gerçekten güncellendiği doğrulandıktan sonra yapılır.

**Mimari kurallar (Unity reposunda zorunlu):**
- `Assets/_Chassis` dokunulmaz; yeni oyun = `_Game` modülü + `_Content` level data.
- `IGameMechanic` sözleşmesi: Initialize(LevelData) · StartLevel() · Tick(dt) · EndLevel(LevelResult).
- Sistemler arası iletişim tip güvenli EventBus (struct event); god object yasak.
- SDK'lar interface arkasında (IAdsProvider, IAnalyticsProvider); şasi-lite'ta Dummy/Console.
- Dengeleme değerleri config'te (GameConfig/RemoteConfig), koda gömülmez.
- EventSchema dışında event gönderilemez (tip güvenli sabitler).
- Editor dışında çalışmayan kod bırakılmaz; her adım cihaz build'iyle uyumlu.

## 6. Çıktılar
| Çıktı | Konum | Şema | Tüketen |
|---|---|---|---|
| Web prototip belgesi | oyun reposu `docs/16-WEB_PROTOTYPE.md` | [16-WEB_PROTOTYPE.md](../../templates/game-docs/16-WEB_PROTOTYPE.md) | Nazım, A6 |
| Oynanabilir web prototip (kahraman an) | oyun reposu `web-prototype/` | — | Nazım (his onayı), A10–A15 |
| K1–K3 kayıtları (15 sn, belirlenimli) | oyun reposu (yol 16 §4 tablosunda) | — | A6 (M6-Web kreatif test) |
| Teslim paketi (build sonucu, test sonucu, QA listesi, kayıt adresleri, his testi kartı, açık riskler) | oyun reposu + kapanış raporu | [otonomi modeli §5](../../docs/strategy/game-factory-autonomous-operating-model.md) | Nazım |
| Parite belgesi | oyun reposu `docs/17-WEB_UNITY_PARITE.md` | [17](../../templates/game-docs/17-WEB_UNITY_PARITE.md) | A9, insan |
| Oynanabilir Unity build (APK/TestFlight) | oyun reposu | — | Cihazda game feel testi, A6 |
| Belge güncellemeleri (ARCHITECTURE, LEVELGEN, QA) | oyun reposu `docs/` | — | A9, insan |

Çıktı şablonu: [16-WEB_PROTOTYPE.md](../../templates/game-docs/16-WEB_PROTOTYPE.md).

## 7. Kabul denetimi
M5-Web çıkışı ([WORKFLOW.md](../../WORKFLOW.md) istasyon çıkış koşulları; ayrıntı 16 §6):
- [ ] His onayı kaydı `DECISIONS.md`'de (puanlar + geçiş kararı).
- [ ] K1–K3 kayıt dosyaları var, her biri 15 sn; çağrı ve tohum 16 §4'te.
- [ ] Build ve teknik QA sonucu yeşil (komut çıktısı 16 §3'te).
- [ ] Efor kaydı yazılı ve tavanla karşılaştırılmış (tavan: [ops/esikler.md](../../ops/esikler.md)); sayı kopyalanmadı.
- [ ] Kapsam denetimi: 16 §2 "Yapılmaz" listesinden hiçbiri yapılmadı (ekonomi, ilerleme, içerik yok).
- [ ] Uzman review paketi hazır (review dosyaları `games/<oyun>/reviews/` altında ya da raporda "review bekleniyor").
- [ ] `node tools/pano.mjs --kontrol` hatasız (hat verisi güncel).
- [ ] M5-Unity için ek: cihaz build'i, QA çeklisti, parite testleri yeşil; EditMode/web test komut çıktıları raporda.
- [ ] "Fabrikaya: …" satırı raporda.
- [ ] Kapanış raporu altı başlıkla yazıldı ([otonomi modeli §10](../../docs/strategy/game-factory-autonomous-operating-model.md)).

## 8. Yetki sınırları
- **Okur:** oyun reposu, fabrika `games/<oyun>/`, şablonlar, şemalar.
- **Yazar:** oyun reposu. Fabrikada yalnız: `ops/geri-besleme.md` satırı ve `ops/hat-durumu.json` içindeki oyun kaydı.
- **Asla:** şasiyi oyuna göre değiştirmek · efor tavanını aşan iş planlamak · gerçek SDK entegrasyonu (BÜYÜT kararı öncesi) ·
  onaysız geniş refactor · fabrikanın şablon, şema, spec, eşik ve kural dosyalarını oyun işinin parçası olarak değiştirmek ·
  his onayını ya da cihaz game feel'ini kendisi "geçti" diye işlemek · M6-Web sinyali olmadan döngünün kalanını yazmak.

## 9. İnsan kapısı ve kapı kartı
Kapılar: **M5-Web his onayı** (his kapısı devredilemez; ajan karar vermez, ortam hazırlar) ve **cihazda game feel** (M5-Unity).
Mimari onay (M0) da insan kapısıdır.
```text
KAPI: M5-Web his onayı — <oyun>
YAPILACAK: <önizleme adresi>'ni aç; <senaryolar>'ı oyna; gözlem formunu doldur; geçti / tek polish / geçmedi seç.
SÜRE: ~10 dk
KAYIT: 16 §5 formu + geçiş kararı → DECISIONS.md satırı (tarih + puanlar + karar)
SONRAKİ İŞ: geçti → K1–K3 kaydı, ardından /test-paketi <oyun> (M6-Web, A6) · polish → kapsamı yazılan tek tur · geçmedi → game-feel riski raporlanır
```
```text
KAPI: Cihazda game feel (M5-Unity) — <oyun>
YAPILACAK: build'i cihaza kur; juice rehberi satırlarını tek tek oyna; "hissettiriyor mu?" notu al; scope freeze.
SÜRE: ~30 dk (oyun reposundaki QA çeklistine göre)
KAYIT: DECISIONS.md satırı + juice rehberi satır durumları
SONRAKİ İŞ: geçerse A6 gameplay kaydından kreatifleri hazırlar (M6-Unity)
```

## 10. Diğer ajanlarla ilişki
A3'ten GDD, A4'ten görsel referanslar alır; A10–A15 review'ları kodu inceler (kod yazmazlar). A6'ya K1–K3 kayıtlarını teslim
eder. A3'e "uygulanamaz" geri bildirimi gönderebilir; GDD kapsam büyütülmeden revize edilir. Üretim aracı karşılaştırması
(hangi araç `uretim.arac` varsayılanı olsun) Faz 2 işidir ve Nazım'a aittir (F-105, [ACTIONS.md](../../ACTIONS.md)). Ajan listesi:
[AGENT_ROLES.md](../../AGENT_ROLES.md).
