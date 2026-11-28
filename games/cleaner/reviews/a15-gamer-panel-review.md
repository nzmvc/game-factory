# A15 Gamer Panel Review — Çekçek (cleaner) — M5-Web

- Tarih: 2026-11-27
- Uzman ajan: A15 Gamer Panel (belge okuması). **Gerçek panel yapılmadı**, hiçbir oyuncu gözlenmedi, oyun oynanmadı; aşağıdaki segment cümleleri test hipotezidir, gerçek kullanıcı görüşü değildir.
- İncelenen çıktı: M5-Web prototipi (varsayılan `manual`, KÖPÜK / ÇEKÇEK düğmeleri; çekçek 3 boy çalışma ağacında, commit'siz), GDD v0.1 + Ek A-1…A-9, `web-prototype/README.md`, `docs/M5-HUMAN-FEEL-TEST.md`, K1–K3 kayıt sahneleri. Segmentler: 18–34 ve 35+ (EXPERT_COUNCIL §7 madde 6); 8–12 ve 13–17 bu turda incelenmedi.
- Kanıt (yollar `game-cleaner/` köküne göre; yalnız dosyada yazanlar):
  - K1 `docs/EXPERT_COUNCIL.md` §3 (GameFactory): 18–34 = satisfying loop, kısa oturum, ilerleme, kişiselleştirme; 35+ = anlaşılabilirlik, rahatlatıcı ritim, düşük ceza, net sonuç. Etiket kuralı: tahmin / test hipotezi.
  - K2 `web-prototype/README.md` "Durum": his testi koşulmadı; ajan tarayıcı açmadı. Panel ya da oyuncu kaydı yok; tek veri Nazım'ın kendi notları (n=1, tasarımcı).
  - K3 `web-prototype/src/ui/strings.ts`: yalnız Türkçe; tek satır ipuçları; "KÖPÜK / ÇEKÇEK", "TANKI DOLDUR", "BÖYLE KALSIN", HUD "TEMİZ / TANK / coin". README madde 19: iki düğme ≥ 56 px, nabız dürtmesi, "hareketi azalt" desteği; madde 10: ses ilk dokunuşta açılır, sessiz düğmesi var.
  - K4 README madde 15, `config.ts` squeegeeSizes, Ek A-9: tek parmak, portre; araç dokunmada parmağın 44 px üstünde (`?touch=` 0–120); seçili ÇEKÇEK düğmesine tekrar basma boyu döndürür (düğmede boy göstergesi).
  - K5 GDD §5 + Ek A-5, A-7, A-8: tank sıfır → soft-stop, sert fail yok; kirli su yanlara taşar ve birikinti halıyı bitirtmez; %90 sonrası halka + ipucu; ödüllü doldurma isteğe bağlı (stub).
  - K6 `docs/01-psikoloji-pazar-analizi.md` §1, §3: haz hafif ve hızlı rahatlama; oyuncular kendi hızını ister; reklam yoğunluğu vaadi bozar; kir türü / kaplama toleransı kültürel [hipotez]. Yaş kırılımı yok.
  - K7 `docs/03-aday-karti-ve-secim.md` "Makine 6 önizleme": K1 "ses açık, yazı yok" kreatifi; kayıt sahneleri README "Kayıt modu".
- Gözlem (kanıttan çıkarım; davranış iddiası değil):
  - G1 Metin yükü düşük, kavram yükü var: "tank", "çekçek", iki araç + boy döngüsü, coin / yıldız. İkonla desteklendikleri doğrulanamadı.
  - G2 Boy değiştirme gizli etkileşim: seçili düğmeye tekrar basma = boy. "Tekrar bas = onayla" alışkanlığı olan oyuncu farkında olmadan boy değiştirebilir; boy göstergesinin okunurluğu doğrulanamadı.
  - G3 Cezasız vaat (sert fail, zamanlayıcı yok) K5'te yazılı; ama "TANK BİTTİ", "kir kaldı", "bitmiyor" durumları kayıp dili taşıyabilir.
  - G4 Ses ve titreşim dökülme anının yarısı; titreşim `navigator.vibrate?.` ile (README) — iOS Safari'de bu API'nin olmayabileceği bilgisi doğrulanmadı. Ortamın sessiz olması segmentlere göre değişebilir.
  - G5 44 px kayma tek değer; el / parmak / ekran boyuna duyarlılığı doğrulanamadı. Küçük etiket / ipucu kontrastı (35+) ölçülmedi.
- Hipotez / tahmin (test hipotezi; **doğrulanamadı**):
  - H1 [test hipotezi, 18–34] İlk 2 halıda döngüyü hızlı kavrar; iki düğme ve boy döngüsü sorun olmaz. 5. halı civarında coin / yıldızın anlamsızlığını ve ilerleme / kişiselleştirme yokluğunu fark eder (bkz. A13 T1). Sessiz modda da oynar.
  - H2 [test hipotezi, 35+] "Çekçek" nesnesini tanır, "köpükle → çek" mantığı gerçek hayattan geçer; L2'de araç seçimi + tank + kuru halı aynı anda "ne yapmalıyım" yaratabilir. "%96 — bir leke kaldı" net sonuç olarak olumlu, "TANK BİTTİ" ceza gibi okunabilir. "Ödüllü reklam" etiketli düğmeye güven düşük olabilir; boy etkileşimini bulmayabilir.
  - H3 [test hipotezi, ikisi] Aracın parmağı örtmemesi (44 px) iki segmentte de yardım eder; büyük parmak / küçük ekranda fazla ya da az gelebilir.
  - H4 [test hipotezi, ikisi] Dökülme anı sessiz ve titreşimsiz cihazda zayıflar; kreatif ilk karesi (K1) sessiz kaydırmada okunmayabilir (M6'ya girdi).
- Risk seviyesi: orta — segment farkına ilişkin hiçbir doğrulama yok (bilgi eksikliği riski); mekanik basit (tek parmak) olduğu için yüksek değil; L2 yoğunluğu ve gizli boy etkileşimi 35+ için en kırılgan nokta (tahmin).
- Önerilen deney (ilk tur senaryosu; panel bu review'ın dışında, insan kapısı kurar):
  - Kim: segment başına 3–5 gönüllü (18–34 ve 35+), oyunu hiç görmemiş; her segmentte en az 1 kişi "mobil oyun oynamam" diyen. Nazım yanında ama susar. n çok küçük: istatistik değil, takılma noktası avı. Rıza ve ekran kaydı izni; ad toplanmaz, yalnız yaş aralığı.
  - Ne yapar (≈ 8 dk / kişi): (1) Telefonda varsayılan adres, ses açık, hiç anlatım yok; ilk 10 sn "ne yapacağını sesli söyle". (2) L1 → L2 → L3 serbest oyun ~5 dk; takılırsa 20 sn bekle, sonra "şu an ne düşünüyorsun?". (3) K1 videosu (12 sn, ses açık, yazı yok): "Bu ne oyunu? İndirir miydin, neden?" (4) Üç soru: neyi anlamadın, neyi sevdin, bir halı daha oynar mıydın.
  - Neye bakılır (segment başına ayrı sütun): ilk dokunuşa saniye; ilk dökülme saniyesi; L2'de ilk yanlış düğme / boş tank; ÇEKÇEK'e tekrar basıp boy değiştirme (fark ettiler mi); "bitmiyor" anında bekleme; TANKI DOLDUR mu BÖYLE KALSIN mı ve gerekçe; aracı parmakla eşleştirememe; ses açık / kapalı; "SONRAKİ HALI" basıldı mı; video ilk karesinin anlaşılması.
  - Okuma: tökezleme listesi + segmentler arası fark notu. Geçti / kaldı eşiği yok; sonucu insan yorumlar.
- İnsan kapısında sorulacak soru (test kartına ek, en çok 2):
  1. Oyunu hiç görmemiş bir 18–34 ve bir 35+ kişiye versen, ilk 10 sn'de neyi anlamayacaklarını düşünürsün? (Tahminini yaz; panelle karşılaştırılacak.)
  2. İlk tur için her segmentten 3–5 gönüllü bulabilir misin? (Evet / hayır, kim.)
- Karar sahibi: insan (Nazım). A15 gerçek araştırmanın yerine geçmez; panel kurmak, bütçe ve kampanya A15'in yetkisinde değildir.
