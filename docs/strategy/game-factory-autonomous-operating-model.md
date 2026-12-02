# GameFactory — Otonom Oyun Üretim İşletim Modeli

> **2026-12-02 notu:** Bu belge tarihî kaynaktır ([ADR-0003](../decisions/ADR-0003-dogruluk-hiyerarsisi.md)). Yürürlükteki otonom çalışma kuralları, kapı kartı, ajan raporu ve durum adı eşlemesi [WORKFLOW.md](../../WORKFLOW.md) §7–§8'e terfi etti; "Analist" rolü kalktı ([ADR-0012](../decisions/ADR-0012-tek-insan-ajan-operator.md), taslak). Çelişkide kök belgeler esastır.

**Durum:** Öneri / operasyon taslağı  
**Tarih:** 2026-11-26  
**Amaç:** GameFactory’nin basit, hızlı ve küçük gelir fırsatlarını test eden tekrarlanabilir bir oyun üretim metodolojisi olarak işletilmesi.

## 1. Temel tanım

GameFactory bir doküman koleksiyonu değil, **fikirden ölçülebilir ürün denemesine giden kapı-temelli bir üretim işletim sistemidir**.

Her oyun bir ürün adayıdır. Amaç tek bir oyuna bağlanmak değil, düşük maliyetle çok sayıda adayı üretip zayıf olanları erken durdurmak, güçlü olanlara kontrollü yatırım yapmaktır.

```text
Pazar sinyali
  → kanıtlı aday
  → insan yeşil ışığı
  → kısa GDD
  → web prototipi
  → insan game-feel testi
  → kreatif test
  → deterministik karar
  → Unity/mobile yatırım
  → soft launch
  → yayın ve öğrenme
```

GameFactory’nin başarı ölçüsü “çok kod yazıldı” değil, **doğru kapıya kısa sürede kanıtla gelindi** olmalıdır.

## 2. İnsan ve ajan görev ayrımı

### Ajanların görevi

Ajanlar sıradaki operasyonu belirlenen kurallara göre yürütür:

- Pazar araştırması yapar.
- Kanıtlı aday kartı üretir.
- GDD taslağı ve test planı hazırlar.
- Web prototipi geliştirir.
- Build, test ve regresyon kontrolleri yapar.
- Gameplay capture üretir.
- Veriyi eşiklerle karşılaştırır.
- Dokümantasyonu günceller.
- Eksik dosya, test veya kanıtı raporlar.

### Nazım’ın görevi

Nazım operasyonun her satırını yönetmez. Yalnız insan kapılarında karar verir:

- Adayı üretmeye değer buluyor mu?
- GDD yönü kabul ediliyor mu?
- Prototip gerçekten iyi hissettiriyor mu?
- Para harcanacak kreatif/mobil test onaylanıyor mu?
- ÖLDÜR / DÜZELT / BÜYÜT kararı nedir?
- Yayın ve bütçe onayı var mı?

En önemli insan girdisi kod incelemesi değil, **oyunu bizzat oynayıp game feel değerlendirmesidir**.

### Uzman konseyi (A10–A16)

Uzman konseyi üretim hattına paralel çalışan bir karar katmanı değil, risk ve hipotez
katmanıdır. A10 Psikoloji, A11 Gameplay, A12 Technical, A13 Gamification/Economy,
A14 Monetization/UA, A15 Gamer Panel ve A16 Trend Researcher ilgili makine çıktısını
inceler; kaynaklı gözlem, risk, hipotez ve önerilen deney üretir. Review dosyaları
`games/<oyun>/reviews/` altında tutulur ve [EXPERT_COUNCIL.md](../EXPERT_COUNCIL.md)
ile [ortak spec'e](../../agents/uzman-konseyi/spec.md) uyar.

Uzman review'u insan kapısının girdisidir; oy verme, veto, eşik değiştirme, bütçe açma,
kampanya başlatma veya ürün gereksinimini zorunlu kılma yetkisi vermez.

## 3. Soru sormayan operasyon kuralı

Ajanlar rutin uygulama adımlarında kullanıcıya soru sormaz. Varsayılan davranış:

1. `CONTEXT.md` okunur.
2. `ACTIONS.md` içindeki ilk uygulanabilir iş seçilir.
3. Girdi belgeleri ve şema okunur.
4. İş tamamlanır.
5. Test ve build çalıştırılır.
6. Çıktı dosyaları güncellenir.
7. İlgili uzman review paketi gerekiyorsa oluşturulur veya güncellenir.
8. Sonraki insan kapısı net biçimde hazırlanır.

Ajan yalnız şu durumlarda durur:

- Para harcama veya dış kampanya başlatma izni gerekiyorsa.
- Store, hesap, satın alma veya üçüncü taraf iletişimi gerekiyorsa.
- İnsan game-feel testi olmadan ilerlenemiyorsa.
- Birbiriyle çelişen insan kararı varsa.
- Değişmez eşik veya şema değişikliği gerekiyorsa.
- Güvenli ve geri alınabilir varsayım yapılamıyorsa.

Soru biçimi açık uçlu olmamalıdır. İnsan kapısında ajan şu formatı vermelidir:

```text
KAPI: M5-Web game-feel
YAPILACAK: URL'yi aç, 3 senaryoyu oyna.
SÜRE: 10 dakika.
KAYIT: A / B / C seçeneği + kısa gözlem.
SONRAKİ İŞ: Seçime göre otomatik yürütülecek.
```

## 4. Durum makinesi

Her oyun reposunda ve GameFactory kaydında tek bir durum bulunmalıdır:

```text
RADAR
→ CANDIDATE_READY
→ GREENLIGHT_PENDING
→ BRIEF_READY
→ GDD_PENDING
→ WEB_BUILDING
→ HUMAN_FEEL_TEST
→ WEB_PASS
→ CREATIVE_TEST_PENDING
→ UNITY_GATE_PENDING
→ UNITY_BUILDING
→ MOBILE_TEST_PENDING
→ KILL / FIX / SCALE
→ ASO_READY
→ RELEASE_PENDING
→ LIVE_LEARNING
```

Durum geçişi yalnız çıktı sözleşmesi ve kapı şartı sağlanınca yapılır. `CONTEXT.md` güncel durumu, `ACTIONS.md` sıradaki işi, `DECISIONS.md` insan kararını tutar.

## 5. Her makinenin standart teslim paketi

Her M0–M8 makinesi yalnız bir dosya üretmemeli; küçük bir kanıt paketi üretmelidir:

```text
1. Çıktı dokümanı veya build
2. Test sonucu
3. Bilinen eksikler
4. Uzman review paketi (gerekiyorsa)
5. İnsan kapısı
6. Sonraki otomatik iş
```

Örneğin M5-Web teslim paketi:

```text
web-prototype/
  build sonucu
  test sonucu
  README QA listesi
  12–15 saniyelik capture URL'leri
  insan his testi kartı
  açık riskler
```

Bu sayede insan “şimdi ne yapalım?” diye sormaz; yalnızca oyunu oynar ve gözlem girer.

## 6. M5-Web için standart insan game-feel protokolü

Ajan game feel hakkında karar vermez. Ajan test ortamını hazırlar ve insanın kararını kolaylaştırır.

### Ajanın hazırladığı paket

- Çalışan preview URL veya local komut.
- 390×844 test talimatı.
- Mouse/touch senaryoları.
- `?mode=` varyantları.
- `?capture=k1|k2|k3` kayıtları.
- Build ve unit test sonucu.
- Tek sayfalık gözlem formu.

### İnsan gözlem formu

Her soru 1–5 puan ve kısa notla kaydedilir:

1. İlk 3 saniyede ne yapacağım anlaşılıyor mu?
2. Köpük, kir ve çekçek ilişkisi okunuyor mu?
3. Parmağın hareketi araçla fiziksel eşleşiyor mu?
4. Kirli su dalgası tatmin edici mi?
5. Kenardan dökülme anı ödüllendirici mi?
6. Bir sonraki halıyı oynama isteği oluşuyor mu?

Bu puanlar nihai ticari karar değildir. İnsan kapısına girdi sağlayan his kanıtıdır.

## 7. GameFactory’nin operasyon ekranı

İlk aşamada yeni bir dashboard ürünü geliştirmek yerine dosya tabanlı bir operasyon ekranı yeterlidir:

```text
GameFactory/CONTEXT.md       → fabrikanın genel durumu
GameFactory/ACTIONS.md        → fabrika sıradaki işleri
game-cleaner/CONTEXT.md       → aktif oyunun durumu
game-cleaner/ACTIONS.md       → aktif oyunun sıradaki işi
game-cleaner/DECISIONS.md     → insan kararları
ops/esikler.md                → tek eşik kaynağı
ops/kill-log.md               → durdurulan adaylar
```

İkinci aşamada bunların üzerine küçük bir `status.json` veya statik HTML pano eklenebilir. Pano karar vermez; yalnız dosyaları gösterir.

## 8. Game-Cleaner pilotu nasıl işletilmeli?

Game-Cleaner, GameFactory’nin çalışma biçimini test eden pilot üründür. Bundan sonraki akış:

### Adım 1 — Preview yayınını tamamla

Vercel veya eşdeğer statik host üzerinde `web-prototype` yayınlanır. Build ve test logları saklanır.

### Adım 2 — İnsan his testi

Nazım üç aracı/modu oynar ve tek seçim yapar. Ajan üç modu yan yana teknik olarak hazırlar; insan yalnız gözlemler.

### Adım 3 — Görsel kabul veya tek polish turu

Halı, köpük, çekçek, dalga ve dökülme hissi kabul edilmezse A5 tek bir polish turu yapar. Yeni meta, login veya leaderboard eklenmez.

### Adım 4 — Capture paketi

K1–K3 capture videoları aynı seed ve sabit sürelerle üretilir. A6 kreatif brief oluşturur.

### Adım 5 — İnsan bütçe kapısı

Kreatif test bütçesi ve kanalı insan onaylar. Ajan kampanyayı kendiliğinden başlatmaz.

### Adım 6 — Unity kapısı

Web hissi ve kreatif sinyal yeterliyse Unity portu başlar. Öncesinde ekonomi sözleşmesi, şasi dağıtım biçimi ve minimum Unity kapsamı kilitlenir.

## 9. Yeni özellik değerlendirme filtresi

Her yeni fikir şu dört filtreden geçer:

```text
1. Ana satisfying döngüyü güçlendiriyor mu?
2. İlk 3 saniyede anlaşılabilir mi?
3. 48 saat web / 2 hafta Unity tavanına sığıyor mu?
4. Bir sonraki insan kapısında ölçülebilir mi?
```

Dört sorudan ikisine “hayır” cevabı veren fikir v2 park alanına gider.

Örneğin:

- Köpük kabarcığı: evet / evet / evet / evet → M5.
- Google login: hayır / hayır / hayır / şu an ölçülemez → sonraki faz.
- Kenara dökülen dalga: evet / evet / evet / evet → M5.
- Tam fabrika tycoon: potansiyel evet / hayır / hayır / hayır → Unity sonrası v2.

## 10. Ajan raporu standardı

Her görev sonu raporu şu altı başlığı kullanır:

```text
## Tamamlanan iş
## Kanıt ve test
## Değiştirilen dosyalar
## İnsan kapısı
## Açık riskler
## Sonraki otomatik iş
```

Ajan “oyun başarılı” demez. Şunu söyler:

```text
Build geçti. İnsan game-feel testi bekleniyor.
Kritik risk: kirli su dökülme anının yeterince güçlü olup olmadığı doğrulanmadı.
Sonraki otomatik iş: K1-K3 capture çıktısını ve insan test kartını hazırlamak.
```

## 11. Önerilen çalışma ritmi

### Günlük

- Ajan mevcut durumdan sıradaki işi seçer.
- Kod veya doküman çıktısını üretir.
- Test/build çalıştırır.
- İnsan kapısı varsa kısa test kartı bırakır.

### Haftalık

- M1 radar taraması.
- Aktif oyunların durum özeti.
- Kill-log ve öğrenimler.
- İnsan kapılarının kapanması.
- Yeni adayların mevcut portföyle karşılaştırılması.

### Portföy seviyesi

Aynı anda sınırlı sayıda aktif oyun tutulur. Game-Cleaner gibi bir aday insan kapısında beklerken başka adayların M1/M2 hazırlığı devam edebilir. Ancak aynı insan game-feel kapasitesini aşacak kadar çok M5 adayı açılmaz.

## 12. GameFactory’nin geliştirilmesi gereken parçaları

### Hemen

1. Her oyun için standart `STATUS.md` veya `CONTEXT.md` durum makinesi.
2. Her M aşaması için tek sayfalık exit checklist.
3. İnsan kapısı kartları: URL, süre, senaryo, cevap formatı.
4. Ajan raporlarında “sonraki otomatik iş” zorunluluğu.
5. `ACTIONS.md` içinde `owner`, `status`, `blocked_by`, `exit_evidence` alanları.

### Sonraki aşama

1. `factory run <game>` benzeri Claude Code komutu.
2. Dosya tabanlı statik durum panosu.
3. Build/test/capture artefact arşivi.
4. Adaylar arası süre ve sonuç karşılaştırması.
5. Kill-log’dan tekrar eden dersleri radar ve GDD şablonlarına geri besleme.

### Daha sonra

1. SDK orkestrasyonu.
2. Deterministik görev kuyruğu.
3. CI ile build/test kapıları.
4. İnsan kapısında mobil cihaz test paketi.
5. M6 veri paneli ve otomatik eşik karşılaştırması.

## Son karar önerisi

GameFactory, Nazım’ın her ayrıntıyı yönettiği bir danışman değil; **Nazım’ın yalnızca pazar, game feel, para ve yayın kararlarını verdiği bir üretim sistemi** olarak kullanılmalıdır.

Game-Cleaner pilotunda hemen uygulanacak model:

```text
Ajan hazırlar → Nazım oynar → Nazım kısa form doldurur →
ajan sonucu yorumlamadan teknik düzeltmeyi yapar →
kapı sonucu insan tarafından kaydedilir → sıradaki makine çalışır.
```

Bu düzen, insanı operasyonel ayrıntıdan kurtarır fakat game feel ve ticari kararları insanda bırakır. GameFactory’nin gerçek değeri de budur: daha çok oyun üretmek değil, **yanlış oyuna harcanan zamanı ve parayı erken kesmek**.
