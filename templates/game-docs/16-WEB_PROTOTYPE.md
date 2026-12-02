# <OyunAdı> — Web Prototip (M5-Web): Kahraman An

**Son güncelleme:** <YYYY-AA-GG> · **Üreten:** A5 (Web) hazırlar, Nazım onaylar · **Efor tavanı:** GameFactory `ops/esikler.md` (Kapı kuralları; buraya kopyalama)
<!-- ŞABLON sürümü: 2026-12-02 (web-önce düzeni; GameFactory ADR-0011) · kopyalarken bu yorumu sil -->

M5-Web'in çıkışı tam döngü değildir: **his onaylı kahraman an + 15 sn oynanış kaydı**. Kreatif testi (M6-Web) bu kayıtla yapılır.
Döngünün kalanı (ekonomi, ilerleme, içerik) yalnız M6-Web sinyali geçerse yazılır; o noktadan sonra "web önde, Unity izler" ([17-WEB_UNITY_PARITE.md](17-WEB_UNITY_PARITE.md)).

## 1. Kahraman an

**Tanım:** GameBrief `kanca` alanında yazılı, reklamın ilk 3 saniyesinde görünen an. Bu belge onu yeniden tanımlamaz, uygular; değişmesi gerekiyorsa önce GameBrief güncellenir.

| Alan | Değer |
|---|---|
| Kanca (GameBrief `kanca`, birebir) | <...> |
| Kahraman an, tek cümle | <...> |
| Başlangıç karesi / tetik | <...> |
| Ödül karesi (anın bittiği yer) | <...> |
| Anın süresi | <...> |
| Girdi | <tek parmak: dokunma / sürükleme / basılı tutma> |

## 2. Kapsam sınırı

- **Yapılır:** kahraman an (girdi → tepki → ödül); anı yeniden oynatan en küçük döngü; kayıt modu (§4); his testi için gereken önizleme.
- **Yapılmaz:** ekonomi (para birimi, harcama, yükseltme) · ilerleme (seviye sayacı, kayıt/ilerleme saklama, seri) · içerik (seviye seti, üretici, varyasyon) ve bunlardan türeyen her şey (menü, sonuç ve ayar akışı dahil).
- Gerçek reklam/IAP SDK'sı hiçbir aşamada yoktur (repo `CLAUDE.md`, Kapsam kilidi).
- Kapsamı büyüten her öneri "sinyal sonrası iş"tir; yalnız Nazım karar verir.
- Efor tavanına yaklaşırsan dur, kapsamı raporla; tavan GameFactory `ops/esikler.md`'dedir.

## 3. Çalıştırma

Web prototip bu reponun `web-prototype/` dizinindedir; GameFactory reposuna oyun kodu yazılmaz.

| İş | Komut | Beklenen |
|---|---|---|
| Kurulum | <...> | <...> |
| Geliştirme sunucusu | <...> | <yerel adres; telefonda aynı ağdan açılır> |
| Test | <...> | <hepsi yeşil> |
| Derleme | <...> | <hatasız> |
| Önizleme adresi | <...> | <telefonda açılır> |

Test boyutu: portre, 390×844. Girdi senaryoları: fare ve dokunma (ikisi de denenir).

## 4. Kayıt modu (K1–K3, 15 sn)

Kayıtlar kreatif testin hammaddesidir; his onayından sonra, onaylanan oynanıştan alınır.
Kayıt belirlenimlidir: aynı tohum ve sabit süre, aynı kayıt. Kayıtlar gerçek oynanıştan üretilir.

| Kayıt | Neyi gösterir (kanca varyantı) | Çağrı | Süre | Tohum | Çıktı dosyası |
|---|---|---|---|---|---|
| K1 | <...> | <örn. `?capture=k1`; farklıysa burada yaz> | 15 sn | <...> | <yol> |
| K2 | <...> | <...> | 15 sn | <...> | <yol> |
| K3 | <...> | <...> | 15 sn | <...> | <yol> |

İlk 3 saniye: metin değil aksiyon; mekanik + twist ilk karede. Kayıtların reklam planına girişi: [12-CPI_TEST_PLAN.md](12-CPI_TEST_PLAN.md) §5.

## 5. İnsan his testi

Ajan game feel hakkında karar vermez; test ortamını hazırlar ve insanın kararını kolaylaştırır. Puanlar ticari karar değildir, insan kapısına girdi sağlayan his kanıtıdır.

**Ajanın hazırladığı paket:** çalışan önizleme adresi ya da yerel komut · 390×844 talimatı · fare ve dokunma senaryoları · varyant parametreleri · build ve test sonucu · bu form.
**Ajanın doğrulayamadıkları** (insan bakacak; ör. cihazda duyulan ses, parmak hissi): <...>

```text
KAPI: M5-Web his onayı
YAPILACAK: <adres>'i aç, <senaryo>'yu oyna.
SÜRE: <dk>
KAYIT: aşağıdaki form + geçiş kararı
SONRAKİ İŞ: geçerse K1–K3 kaydı; tek polish seçilirse kapsamı aşağıda yazılan tur
```

**Test bilgisi:** tarih <...> · cihaz <...> · tarayıcı <...> · yapılan süre <...>

Her soru 1–5 puan ve kısa notla kaydedilir (1 rahatsız edici · 3 kabul edilebilir · 5 belirgin biçimde iyi):

| # | Soru | Puan | Not |
|---|---|---|---|
| 1 | İlk 3 saniyede ne yapacağım anlaşılıyor mu? | | |
| 2 | Mekaniğin parçaları (girdi, nesne, sonuç) arasındaki ilişki okunuyor mu? | | |
| 3 | Parmağın hareketi ile ekrandaki tepki fiziksel olarak eşleşiyor mu? | | |
| 4 | Kahraman an tatmin edici mi (görsel, ses, tepki)? | | |
| 5 | Anın sonu ödüllendirici mi? | | |
| 6 | Bir daha oynama isteği oluşuyor mu? | | |
| 7 | <oyuna özgü soru; yoksa sil> | | |

**Geçiş kararı** (Nazım): [ ] geçti · [ ] tek polish (kapsam: <...>) · [ ] geçmedi.
Puanlar karar vermez; karar Nazım'ındır. Tek polish hakkı vardır: polish sonrası tekrar testte de geçilmezse yeni özellik eklenmez, adayın game-feel riski raporlanır.
En güçlü his: <...> · En kritik sorun: <...> · Reklamda en iyi an (K1–K3 notu): <...>

Sonuç DECISIONS.md'ye tarih + puanlar + geçiş kararıyla yazılır.

## 6. Çıkış kanıtı (M5-Web çıkışı)

- [ ] His onayı kaydı: DECISIONS.md satırı (§5 formu, geçiş kararı)
- [ ] Kayıt dosyaları: K1–K3, her biri 15 sn; çağrı ve tohum §4'te
- [ ] Efor kaydı: başlangıç, bitiş ve toplam efor; GameFactory `ops/esikler.md`'deki tavanla karşılaştırması. Kayıt bu belgede tutulur (hat verisinde efor alanı henüz yok: GameFactory ACTIONS F-127)
- [ ] Test ve derleme yeşil (komut çıktısı §3)
- [ ] Kapsam denetimi: §2 "Yapılmaz" listesinden hiçbiri yapılmadı
- [ ] Hat panosu güncellendi (GameFactory `ops/hat-durumu.json` + `node tools/pano.mjs`)
- [ ] Fabrikaya: GB-0xx ya da "yok"

## 7. Sonraki adım

1. **M6-Web kreatif testi:** [12-CPI_TEST_PLAN.md](12-CPI_TEST_PLAN.md) açılır; plan testten önce yazılır. Bütçe ve kanal onayı Nazım'ındır.
2. **Sinyal okuma:** GameFactory `ops/esikler.md` (Okuma kuralı; Unity Port Kapısı).
3. **Sinyal geçerse:** döngünün kalanı web'de yazılır ([02](02-EVENT_SCHEMA.md), [06](06-LEVELGEN.md), [07](07-SCORING_AND_ECONOMY.md), [08](08-SCREEN_FLOW.md)); Unity portu başlar; paritenin kaydı [17-WEB_UNITY_PARITE.md](17-WEB_UNITY_PARITE.md).
4. **Geçmezse:** döngünün kalanı yazılmaz; karar M7'ye gider (GameFactory `ops/esikler.md`, Karar mantığı).
