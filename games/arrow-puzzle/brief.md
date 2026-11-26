---
schema_version: "1.0"
brief_id: "GB-2026-07-14-001"
origin: "radar"
radar_card_id: "R-2026-07-14-01"
mekanik:
  adi: "Yön/Ok Bulmacası"
  referans_oyunlar:
    - "Arrow Puzzle: Tap Puzzle Games"
    - "Arrows Puzzle Escape"
    - "Arrows GO!"
  kanit: "Haziran 2026 Sensor Tower global top-10 indirme listesinde Arrow Puzzle: Tap Puzzle Games; Arrows Puzzle Escape ve Arrows GO! aynı raporda 'yükselen yön bulmacası trendi' örnekleri (sensortower.com blog, Haziran 2026; mgoddess.com aktarımı)."
  kontrol_semasi: "tap"
  icerik_uretimi: "algoritmik"
  twist: "zincirleme uçuş kombosu + son ok 'shockwave' bitirişi — Toy Pile'ın combo/haptik altyapısı doğrudan taşınır"
skorlar:
  cetvel_70: 63
  yesil_isik: true
  override: null
tasarim_cekirdegi:
  core_loop: "Izgarada/yığında farklı yönlere bakan ok şeklindeki taşların önü açık olanlarına tıklayarak onları sahneden uçurmak ve tüm sahneyi temizlemek. Yanlış oklar diğerlerine çarpıp yolu kapatabilir."
  oturum_hedefi_dk:
    - 2.0
    - 5.0
  zorluk_kurali: "Seviye ilerledikçe okların dizilim karmaşıklığı artar. Çözülebilirlik DifficultyService tarafından algoritmik olarak kontrol edilir. Kilitli oklar ve engeller eklenir."
  monetizasyon:
    rewarded_yerlesimler:
      - "Ek hamle/can hakkı alma"
      - "Zor seviyelerde ipucu (hint) alma"
      - "Bölüm sonu coin çarpanı (x2)"
    interstitial_kurali: "RemoteConfig"
uretim:
  tavan_gun: 14
  sasi_modu: "lite"
  arac: "antigravity"
completion:
  zorunlu_alan: 15
  dolu: 15
  score: 100
onaylar:
  secim: "2026-07-14"
  butce: null
---

# GameBrief: Yön/Ok Bulmacası (Arrow Puzzle)

> **M2 Seçim Kapısı:** Yeşil Işık Onaylandı (Skor: 63/70)
> **Sözleşme Durumu:** Geçerli (Completion Score: 100)

---

## 1. Mekanik Tanımı

Oyuncu, 3D/2.5D bir ızgara veya yığın üzerine yerleştirilmiş ve her biri belirli bir yönü (Yukarı, Aşağı, Sol, Sağ vb.) işaret eden ok şeklindeki taşları temizlemeye çalışır.
* **Serbest Uçuş:** Bir taşa tıklandığında, işaret ettiği yönde önünde başka bir taş yoksa sahneden uçarak ayrılır.
* **Tıkanma (Jam):** Eğer bir ok uçarken başka bir oka çarparsa, hareket edemez ve sarsılarak geri döner. Bu durum oyuncuya bir hamle kaybettirir veya tahtanın kilitlenmesine yol açabilir.

## 2. Twist Fikri: Zincirleme Uçuş Kombosu & Shockwave Bitirişi

Geleneksel ok bulmacalarından ayrışacağımız reklam ve oynanış unsuru:
1. **Kombo Akışı:** Peş peşe hızlıca temizlenen oklar ekranın köşesinde bir kombo sayacı artırır. Her kombo ses perdesini (pitch) yükseltir ve hafif ekran sarsıntısı (haptik/juice) verir (Toy Pile altyapısı).
2. **Shockwave Bitirişi:** Seviyedeki son ok temizlendiğinde, sahnede dairesel bir şok dalgası yayılır ve geriye kalan tüm dekoratif arka plan öğelerini fiziksel olarak savurur. Bu anlık görsel tatmin (ASMR juice) reklamda ilk 3 saniyede gösterilmeye çok uygundur.

## 3. Geliştirme Yaklaşımı

* **Süre Sınırı:** En fazla 14 gün (Geliştirme tavanı).
* **Şasi Entegrasyonu:** `Chassis.Core` ve `DifficultyService` yapısı doğrudan kullanılacaktır. Seviye üretimi algoritmiktir; bu yüzden el işçiliği gerektiren sahne çizimleri minimumda tutulacaktır.
