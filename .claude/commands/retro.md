---
description: Bir oyunun geri besleme satırlarını ayıklamaya hazırlar (insan kapısı kapanışı / oyun kapanışı). Hazırlığı a9-dokuman yapar, karar Nazım'ındır.
argument-hint: <oyun-id>
---

Geri besleme ayıklamasını hazırla ([WORKFLOW](../../WORKFLOW.md) "Geri besleme döngüsü", [A9 spec](../../agents/A9-dokuman/spec.md) ayıklama hazırlığı). Oyun: $ARGUMENTS

Ne zaman: bir insan kapısı kapanırken ve oyun kapanırken (ÖLDÜR / BÜYÜT). `/bekci` turu `yeni` satırı olan oyunlar için bu komutu önerir.

1. **Hazırlığı alt ajana ver** (Agent aracı, `subagent_type: a9-dokuman`, salt okunur). Brife: oyun-id, `ops/geri-besleme.md`, oyun reposunun CONTEXT ve DECISIONS dosyaları. Ajan şunu döndürür:
   - Bu oyunun `yeni` satırları. Hiç satır yoksa bunu söyler ve sorar: bu aşamada gerçekten aktarılabilir hiçbir şey öğrenilmedi mi? Son kapıdan bu yana deftere girmemiş aday bulgu varsa **önerir** (eklemez).
   - Her `yeni` satır için tek satırlık öneri: **kabul** (hedef dosya + işin büyüklüğü: küçük / orta / büyük) ya da **red** (gerekçe: oyuna özgü, yinelenen, kanıtsız, kapsam dışı). Yinelenenleri birleştirmeyi önerir. Kanıtı tek oyun ve tek gözlem olan satıra "izlenim" der.
   - Önceki ayıklamalardan `kabul` durumunda bekleyen satırlar: işlenmiş mi, F-işi duruyor mu.
2. **Kararları Nazım'a seçenekli soru olarak sor** (önerin ilk sırada). Satırın durumunu kendin değiştirme.
3. **Nazım'ın kararını işle (ana oturum):** `kabul` → ACTIONS.md'ye F-işi aç, satıra F-numarasını yaz; `red` → gerekçeyi yaz. Şablon, şema, spec ya da süreç değişikliği gerektiren kabul için ADR gerekir (templates/ ve schemas/ kuralı).
4. **Oyun kapanıyorsa (ÖLDÜR / BÜYÜT):** `yeni` satır kalmadığını doğrula; kalıyorsa oyun kapanmış sayılmaz. ÖLDÜR kararında `ops/kill-log.md` ve MEMORY.md "Kill-log özeti" satırını hatırlat.
5. `node tools/pano.mjs` çalıştır. Değişen dosyaları listele, commit mesajı öner.
