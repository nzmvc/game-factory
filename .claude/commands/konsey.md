---
description: Uzman Konseyi — bir oyun için bir ya da birkaç uzman merceğinden (A10–A16) kısa review yazdırır. Yalnız tavsiyedir; karar vermez.
argument-hint: <A10|A11|…|A16>[,<A..>] <oyun> [makine]
---

Review'u `konsey` alt ajanına devret ([spec](../../agents/uzman-konseyi/spec.md), [konsey belgesi](../../docs/EXPERT_COUNCIL.md)). Girdi: $ARGUMENTS

Ana oturum yalnız girdiyi çözer, alt ajanı çalıştırır ve çıktıyı denetler.

1. **Girdiyi çöz:** uzman kodları (A10–A16; virgülle birden çok olabilir), oyun adı, makine (verilmediyse hat kaydındaki konumdan: `ops/hat-durumu.json`). Uzman kodu geçersizse dur ve geçerli listeyi göster
   (A10 Psikoloji · A11 Gameplay · A12 Technical · A13 Gamification/Ekonomi · A14 Monetization/UA · A15 Gamer Panel · A16 Trend). Hangi uzmanın hangi makinede anlamlı olduğu: [EXPERT_COUNCIL §4](../../docs/EXPERT_COUNCIL.md).
2. **Alt ajanı çalıştır** (Agent aracı, `subagent_type: konsey`). Birden çok uzman varsa her uzman için ayrı bir çağrı yap ve **aynı mesajda paralel** başlat. Brife: uzman kimliği, oyun, makine, incelenecek çıktının yolu
   (GDD / brief / test planı / kayıt), önceki review dosyaları.
3. **Dönüşte doğrula:** `games/<oyun>/reviews/<kod>-<ad>-review.md` oluştu mu; alanlar tam mı (gözlem, kanıt, hipotez/tahmin etiketi, risk seviyesi, önerilen deney, insan kapısı sorusu, karar sahibi);
   review'da veto, karar ya da eşik sayısı kopyası var mı (varsa düzelttir).
4. **Göster:** her review için 2–3 satır özet (risk seviyesi + önerilen deney) ve gerekiyorsa test kartı. Görüşü zorunlu gereksinime çevirme; hangi üretim çıktısına bağlanacağını söyle (brief, GDD, test planı, karar raporu).
5. CONTEXT/ACTIONS'ta review linkini ver. Değişen dosyaları listele, commit mesajı öner.

Konsey yalnız tavsiye verir: karar ve kapı insandadır.
