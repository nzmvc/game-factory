---
description: Bir oyunun geri besleme satırlarını ayıklamaya hazırlar (insan kapısı kapanışı / oyun kapanışı)
argument-hint: <oyun-id>
---

Geri besleme ayıklamasını hazırla (WORKFLOW.md §5, agents/A9-dokuman/spec.md görev 5). Oyun: $ARGUMENTS

Ne zaman: bir insan kapısı kapanırken ve oyun kapanırken (ÖLDÜR / BÜYÜT).

1. `ops/geri-besleme.md`'de bu oyunun `yeni` satırlarını listele. Hiç satır yoksa bunu söyle ve şunu sor:
   bu aşamada gerçekten aktarılabilir hiçbir şey öğrenilmedi mi? Oyun reposunun CONTEXT ve DECISIONS
   dosyalarına son kapıdan bu yana bak; deftere girmemiş aday bulgu varsa öner (ekleme, yalnız öner).
2. Her `yeni` satır için tek satırlık öneri hazırla: **kabul** (hedef dosya + işin büyüklüğü: küçük / orta / büyük)
   ya da **red** (gerekçe: oyuna özgü, yinelenen, kanıtsız, kapsam dışı). Yinelenen satırları birleştirmeyi öner.
   Kanıtı tek oyun ve tek gözlem olan satırı "izlenim" diye işaretle.
3. Kararları Nazım'a **seçenekli soru** olarak sor (önerin ilk sırada). Satırın durumunu kendin değiştirme.
4. Nazım'ın kararını işle: `kabul` → ACTIONS.md'ye F-işi aç, satıra F-numarasını yaz; `red` → gerekçeyi yaz.
   Şablon, şema, spec ya da süreç değişikliği gerektiren kabul için ADR gerekir (templates/ ve schemas/ kuralı).
5. Önceki ayıklamalardan `kabul` durumunda bekleyen satırları da listele: işlenmiş mi, F-işi duruyor mu?
6. Oyun kapanıyorsa (ÖLDÜR / BÜYÜT): `yeni` satır kalmadığını doğrula; kalıyorsa oyun kapanmış sayılmaz.
   ÖLDÜR kararında ops/kill-log.md ve MEMORY.md "Kill-log özeti" satırını hatırlat.
7. `node tools/pano.mjs` çalıştır. Değişen dosyaları listele, commit mesajı öner.
