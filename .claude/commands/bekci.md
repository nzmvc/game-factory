---
description: Bekçi turu — elle çalıştırılan, zararsız ve geri alınabilir kontrol + hazırlık turu; sonunda en çok 3 maddelik "Karar kuyruğu" verir. Zamanlanmaz.
---

Bekçi turunu çalıştır ([ADR-0009](../../docs/decisions/ADR-0009-otonomi-kademeleri.md) Kademe 0 işleri, [WORKFLOW](../../WORKFLOW.md) "Otonom çalışma kuralları"). Bu komut **elle** çalıştırılır; hiçbir yerde zamanlanmış görev olarak kurma.

**Bekçi yapmaz:** oyun reposunda kod değiştirmez, kampanya başlatmaz, yayın yapmaz, para harcayan adım başlatmaz, eşik ya da karar yazmaz, kapı onayı vermez. Yalnız denetler, panoyu üretir, geri alınabilir hazırlık yapar ve kararı Nazım'a kuyruklar.

## 1. Denetimler (hata varsa raporla, düzeltmeyi uydurma)

Sırayla koş ve çıkış kodu/özetini kaydet:
- `node tools/pano.mjs --kontrol`
- `node tools/dogrula.mjs --hepsi`
- `node tools/karar.mjs --kontrol`

Uyarıları ve hataları ayrı say. Bilinen uyarı (ör. brief'te `kanca`/`tahmin`/`oldurme_kosulu`/`hedef_pazar` eksik, `kapi.sure` eksik) tekrar sayılır ama kuyruğun önüne geçmez.

## 2. Panoyu tazele

`node tools/pano.mjs` (denetim 1 hatasızsa). Hata varsa panoyu elle düzeltme; hatayı kuyruğa "hat verisi hatası" olarak koy.

## 3. Hat verisini oku

`ops/hat-durumu.json` ve üretilen [hat panosu](../../ops/hat-panosu.md): her oyunun konumu, bekleyen kapı (`kapi.yapilacak`, `kapi.sure`, `kapi.kayit`), kaç gündür beklediği.

## 4. Zararsız, geri alınabilir hazırlıklar

Yalnız aşağıdakileri çalıştır ya da listele; her biri okuma ya da yeni (üzerine yazmayan) dosya üretir:
- **a9-dokuman tutarlılık denetimi** (salt okunur): `subagent_type: a9-dokuman`; rapor ana oturuma döner, dosya değiştirmez.
- **a7-infaz hazırlığı:** `games/<oyun>/test/*.test.json` dosyalarından aynı tarihli `karar-raporu-<YYYY-AA-GG>.md` karşılığı olmayanı bul. Varsa **hazırlığı başlat** (`subagent_type: a7-infaz`, ayrı bağlam; `/karar <oyun>` ile aynı yol). Rapor taslaktır; karar Nazım'ındır. `plan.olculecek` boş ya da `olcum` boşsa **çalıştırma**, kuyruğa "ölçüm bekleniyor" yaz.
- **Defter ön ayıklaması:** `ops/geri-besleme.md`'de `yeni` satırı olan oyunları listele; her biri için `/retro <oyun>` önerisini kuyruğa koy. Satırın durumunu değiştirme.
- Radar: son tarama dosyası bayatsa (en son `radar/taramalar/` tarihi) yalnız "taramayı `/radar` ile başlat" notu düş; tarama başlatma (web gezer, bağlam şişirir).

Hazırlık üretemediğini ya da çalıştırmadığını gerekçesiyle yaz.

## 5. Karar kuyruğu (en çok 3 madde)

Bekleyen insan kapılarından **en uzun bekleyeni başa** koyarak en çok 3 madde seç. Her madde bir ekranı geçmesin:

```
<sıra>. <oyun> — <kapı>  (<N> gündür bekliyor)
   Kapı kartı: <pano "Kapı kartları" bölümündeki kartı aynen; elle yeniden yazma>
   Varsayılan öneri: <hazırlığın ya da ilgili belgenin önerisi; yoksa "öneri yok: <neden>">
   Senin yapman gereken: <tek cümle, somut: "şunu oku, şu kararı yaz">
```

Kapı kartı panoda eksikse (`kapi.yapilacak` boş) kartı uydurma; "kart eksik: hat verisine yazılmalı" yaz. Üçten fazla bekleyen varsa kalanını tek satırda say ("+N kapı daha: pano").

## Çıktı

1. Denetim özeti (üç betik: tamam / uyarı sayısı / hata sayısı).
2. Hazırlık özeti (neyi çalıştırdın, neyi çalıştırmadın ve neden, hangi dosyalar oluştu).
3. **Karar kuyruğu** (yukarıdaki biçim).
4. Değişen dosyaları listele (pano, üretilen taslaklar) ve commit mesajı öner; commit atma.
