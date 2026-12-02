---
description: M3 GDD üretimi — yeşil ışık almış oyun için GDD (A3 GDD). GDD onayı Nazım'ındır.
argument-hint: <oyun>
---

GDD üretimini `a3-gdd` alt ajanına devret ([spec](../../agents/A3-gdd/spec.md)). Oyun: $ARGUMENTS

Ana oturum yalnız ön koşulu denetler, alt ajanı çalıştırır, kabul komutlarını koşar ve kapı kartını gösterir.

1. **Ön koşul (sağlanmıyorsa dur, eksiği ve kapı kartını ver):**
   - `node tools/dogrula.mjs games/<oyun>/brief.md` hatasız (completion alt sınırı: [ops/esikler.md](../../ops/esikler.md); altındaysa M3 çalıştırılmaz).
   - `DECISIONS.md`'de bu oyun için yeşil ışık satırı var (Grep). Yoksa insan onayı olmadan devam etme.
   - Brief'te `kanca` dolu.
2. **Alt ajanı çalıştır** (Agent aracı, `subagent_type: a3-gdd`). Brife: oyun adı, brief yolu, DECISIONS satırı, `games/<oyun>/reviews/` altındaki mevcut review linkleri (varsa).
3. **Dönüşte doğrula:**
   - `diff <(grep '^## ' templates/game-docs/04-GDD.md) <(grep '^## ' games/<oyun>/gdd.md)` boş.
   - `grep -n '<.*>' games/<oyun>/gdd.md` doldurulmamış yer tutucu göstermiyor; `grep -n 'saat\|hafta' games/<oyun>/gdd.md` kopya efor sayısı göstermiyor.
   - "Kahraman an" satırı brief `kanca`'ya link veriyor.
4. **Göster:** GDD'nin "Kapsam sınırı" ve psikoloji denetimi tablosu + **GDD onayı (M3) kapı kartı**. GDD onayı henüz onaylı olmayan Kademe 1 olduğundan insan kapısıdır; "onaylandı" diye işleme.
5. Kapanış ritüeli (CLAUDE.md): hat verisinde M3 kapısı/sıradaki adım değiştiyse `ops/hat-durumu.json`'u güncelle ve `node tools/pano.mjs` çalıştır; CONTEXT/ACTIONS güncelle. Değişen dosyaları listele, commit mesajı öner.

Sonraki adım: onay → `/gorsel <oyun>` (M4) · revize → `/gdd <oyun>` (notlarla, kapsam büyütmeden).
