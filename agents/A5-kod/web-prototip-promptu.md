# A5 — Web Prototip Promptu (M5-Web · kahraman an)

**Son güncelleme:** 2026-12-02 · **Spec:** [spec.md](spec.md) · **Şablon:** [16-WEB_PROTOTYPE.md](../../templates/game-docs/16-WEB_PROTOTYPE.md) · **Kural:** [ADR-0011](../../docs/decisions/ADR-0011-m5-web-once-kahraman-an.md)

Bu dosya oyundan ve web yığınından bağımsızdır. **Oyun reposunda** açılan bir oturuma, `<...>` yer tutucuları doldurularak
yapıştırılır. Yığın oyun reposunda seçilir ve oyunun `01-ARCHITECTURE` belgesine yazılır; burada yığın adı geçmez.
Çıkış tanımı: **his onaylı kahraman an + 15 sn oynanış kaydı** (efor tavanı: [ops/esikler.md](../../ops/esikler.md)).
Ekonomi, ilerleme ve içerik bu promptun dışındadır; yalnız M6-Web sinyali geçerse yazılır.

## Yer tutucular (yapıştırmadan önce doldur)
| Yer tutucu | Kaynak |
|---|---|
| `<OYUN>` | oyun adı (GameBrief `mekanik.adi`) |
| `<KANCA>` | GameBrief `kanca.an` ve `kanca.ilk_3_sn`, birebir |
| `<KAHRAMAN_AN_TEK_CUMLE>` | `<KANCA>`'dan türetilen tek cümle (16 §1 "Kahraman an, tek cümle") |
| `<GİRDİ>` | GDD "Kontrol" bölümü (tek parmak: dokunma / sürükleme / basılı tutma) |
| `<TEPKİ>` · `<ÖDÜL>` | GDD core loop + `games/<oyun>/gorsel/juice-rehberi.md` kahraman an satırları |
| `<GÖRSEL REFERANS>` | `games/<oyun>/gorsel/` altındaki dosyalar |
| `<TOHUM>` | kayıt için sabit tohum (oyun reposunda belirlenir) |

---

## Prompt 0 — Bağlam ve ön kontrol
```text
Bu repoda <OYUN> oyununun M5-Web aşamasını yürütüyorsun. Önce CLAUDE.md, AGENTS.md, CONTEXT.md, ACTIONS.md ve docs/04–10 oku.
04–10 başlıklarında 🔴/🟡 rozet varsa önce onu raporla ve netleştir; üstüne kod yazma.
Hedef: yalnız kahraman anı kurmak. Kahraman an (GameBrief kanca, birebir): <KANCA>.
Kapsam dışı: ekonomi (para birimi, harcama, yükseltme), ilerleme (seviye sayacı, kayıt/ilerleme saklama, seri),
içerik (seviye seti, üretici, varyasyon), menü/sonuç/ayar akışı, gerçek reklam/IAP SDK'sı. Bunlardan birini gerektiren
bir çözüm aklına gelirse yazma, "sinyal sonrası iş" olarak raporla.
Efor sayacı tut (başlangıç, bitiş, toplam). Tavana yaklaşınca dur ve kapsamı raporla.
Önce kısa bir plan sun; plan onaylanmadan kod yazma.
```

## Prompt 1 — Yığın ve iskelet
```text
Web yığınını seç ve gerekçesini bir satırla docs/01-ARCHITECTURE.md'ye yaz. Kurallar:
- Oyun kuralları (çekirdek) arayüzden ayrı bir katmandır; çekirdek test edilebilir ve tarayıcıdan bağımsızdır.
- Rastgelelik tohumludur: aynı tohum, aynı sonuç.
- Ayar değerleri (denge) tek bir yapılandırma dosyasındadır; koda gömülmez.
- web-prototype/ altında kurulum, geliştirme sunucusu, test ve derleme komutları vardır; hepsini docs/16-WEB_PROTOTYPE.md §3 tablosuna yaz.
- Test boyutu portre 390×844; girdi olarak fare ve dokunma ikisi de çalışır.
İskeleti kur, boş bir sahne aç, test ve derleme komutlarının yeşil çalıştığını göster.
```

## Prompt 2 — Kahraman an (girdi → tepki → ödül)
```text
Kahraman anı kur: <KAHRAMAN_AN_TEK_CUMLE>.
- Girdi: <GİRDİ> (tek parmak; fare ve dokunma).
- Tepki: <TEPKİ> (girdiye ekranda ilk karede karşılık verir).
- Ödül: <ÖDÜL> (anın bittiği kare).
- İlk 3 saniye: metin değil aksiyon; mekanik + twist ilk karede görünür.
- Görsel referans: <GÖRSEL REFERANS>. Stil ve palet bu referanstan alınır; stili yeniden tasarlama.
Çekirdeği önce test et (girdi dizisi → durum → ödül koşulu), sonra arayüzü bağla.
docs/16-WEB_PROTOTYPE.md §1 tablosunu doldur (kanca birebir, başlangıç karesi, ödül karesi, anın süresi).
```

## Prompt 3 — Yeniden oynatma döngüsü
```text
Kahraman anı yeniden oynatan en küçük döngüyü ekle: an biter, kısa bir geçişle yeniden başlar. Seviye sayacı, skor kaydı,
ilerleme saklama, menü ve ayar ekranı ekleme. Gerçek reklam/IAP yok; gerekiyorsa açıkça etiketli stub kullan.
Döngünün ilk 3 saniyesini 390×844'te hem fare hem dokunmayla dene; sonucu raporla.
```

## Prompt 4 — Juice (yalnız kahraman an)
```text
games/<oyun>/gorsel/juice-rehberi.md içindeki kahraman an satırlarını (partikül, ses, haptik) uygula.
Object pool kullan (çalışma anında oluştur/yok et yok). Haptik ve cihaz sesi web'de doğrulanamıyorsa o satırı
"cihazda doğrulanacak" diye işaretle. Parametreleri yapılandırmaya taşı; son değerler insan his testinde ayarlanır.
```

## Prompt 5 — Kayıt modu (K1–K3, 15 sn)
```text
Kayıt modunu ekle (çağrı örneği `?capture=k1`; farklıysa docs/16 §4 tablosuna yaz):
- Kayıt belirlenimlidir: sabit tohum <TOHUM>, sabit süre 15 sn; aynı çağrı, aynı kayıt.
- Kayıtlar gerçek oynanıştan üretilir (senaryolu sahte animasyon değil).
- K1–K3 aynı kahraman anın kanca varyantlarıdır; aralarındaki tek fark docs/16 §4 tablosunda yazılır.
- Kayıtlar insan his onayından SONRA, onaylanan oynanıştan alınır. Onay gelmeden kayıt alma.
Kayıt çağrılarını ve çıktı dosyası yollarını docs/16 §4 tablosuna yaz.
```

## Prompt 6 — Teslim paketi ve his testi hazırlığı
```text
Aşağıdaki paketi hazırla ve docs/16-WEB_PROTOTYPE.md'yi doldur:
1. Çalışan önizleme adresi ya da yerel komut (telefonda aynı ağdan açılır).
2. 390×844 test talimatı ve fare/dokunma senaryoları.
3. Varyant parametreleri (varsa).
4. Build ve test sonucu (komut çıktısı).
5. QA listesi (temiz kurulum + 10 dk oynanış).
6. Tek sayfalık his testi gözlem formu (docs/16 §5) ve "ajanın doğrulayamadıkları" listesi.
7. Açık riskler ve efor kaydı (tavanla karşılaştırma; sayı kopyalama, ops/esikler.md'ye link).
Karar verme: "geçti" deme. Rapor: "build geçti; insan game-feel testi bekleniyor" biçiminde yazılır.
Raporun sonunda kapı kartı ver: KAPI / YAPILACAK / SÜRE / KAYIT / SONRAKİ İŞ.
```

## Kabul kriterleri
- [ ] Kahraman an, GameBrief `kanca` ile birebir tutarlı; ilk 3 saniyede mekanik + twist görünür.
- [ ] Tek parmak, portre 390×844; fare ve dokunma ikisi de çalışır.
- [ ] Çekirdek testleri ve derleme yeşil; aynı tohumla aynı sonuç.
- [ ] Ekonomi, ilerleme, içerik ve gerçek SDK yok; stub'lar etiketli.
- [ ] Kayıt modu belirlenimli; K1–K3 her biri 15 sn ve his onayından sonra alındı.
- [ ] Efor kaydı var ve tavanla karşılaştırıldı.
- [ ] Teslim paketi tam; rapor başarı ilan etmiyor, açık riskleri yazıyor.

## Yasaklar
- Kapsamı büyütmek (menü, ekonomi, ilerleme, içerik) · his onayını "geçti" diye işlemek · fabrikanın şablon, şema, eşik ve kural
  dosyalarını değiştirmek · gerçek reklam/IAP SDK'sı eklemek.
