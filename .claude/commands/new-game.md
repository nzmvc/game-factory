---
description: Yeşil ışık almış aday için yeni oyun kaydı açar (WORKFLOW "Yeni oyun başlatma" prosedürü). Brief'i doğrular.
argument-hint: <oyun-adi>
---

Yeni oyun başlatma prosedürünü uygula ([WORKFLOW](../../WORKFLOW.md) "Yeni oyun başlatma"). Oyun adı: $ARGUMENTS

Ön koşul kontrolü (sağlanmıyorsa DURDUR ve eksiği raporla):
1. Bu oyun için yeşil ışık kararı var mı? DECISIONS.md'de kayıt ara; yoksa insan
   onayı olmadan devam etme (değişmez kural 3–4). Yeşil ışık hazırlığı için `/secim`.
2. `games/<oyun-adi>/` zaten var mı? Varsa (ör. `/secim`'in ürettiği `brief.md` ve `m2-karar-paketi.md`) üzerine yazma; var olan dosyaları koru, yalnız eksik olanları ekle ve raporda "klasör önceden vardı" yaz.

Adımlar:
1. `games/<oyun-adi>/` klasörünü aç: `README.md` (durum kartı — games/toy-pile/README.md
   formatında), `brief.md` (schemas/gamebrief.v1.json şemasına uygun iskelet; bilinen
   alanları aday kartından doldur, bilinmeyenlere "TBD" yaz ve completion score'u dürüst hesapla).
   **Kahraman an (`kanca`) alanı ilk dolacak alandır:** GDD ve tüm M5-Web işi buradan türer; boş bırakma, bilinmiyorsa "TBD" ve ACTIONS'a "kanca netleştir" işi aç.
   Ardından `node tools/dogrula.mjs games/<oyun-adi>/brief.md` koş; hata varsa düzelt, uyarıları (`kanca`/`tahmin`/`oldurme_kosulu`/`hedef_pazar` eksik) raporla.
2. `games/README.md` kayıt defterine satır ekle. `ops/hat-durumu.json`'a oyun kaydını ekle (yeşil ışık
   tarihi, skor, konum, öldürme koşulu, ilk insan kapısı; bilinmeyen alana "Kayıtlı değil" yaz) ve
   `node tools/pano.mjs` çalıştır. Aşama durumunu durum kartında tekrarlama; panoya link ver.
3. CONTEXT.md'yi güncelle (aktif oyun / hat konumu) ve ACTIONS.md'ye açılış işlerini ekle.
   **Sıra (web önde, Unity izler):** GDD üretimi (`/gdd`) → görsel paket (`/gorsel`) → web prototip, kahraman an (M5-Web) → his onayı + 15 sn kayıt → M6-Web → ancak sinyal geçerse Unity Port Kapısı.
   Unity repo kurulumu bu sıranın **sonunda**, M6-Web sinyali geçerse açılır; şimdi açma, yalnız "Unity borcu" olarak not et.
4. Web prototip reposu/klasörü için insan görevlerini listele (oluşturma, nereye konacağı Nazım'ın kararıdır; kopyalanacak belgeler: templates/game-docs/ + game-repo-CLAUDE.md/AGENTS.md talimatı,
   "Fabrikaya geri besleme" bölümü dahil; `<oyun-id>` hat verisindeki id ile aynı olmalı). Prototip promptu: [web-prototip-promptu.md](../../agents/A5-kod/web-prototip-promptu.md).
5. Değişen dosyaları listele, commit mesajı öner. Sonraki somut adımı ve hangi
   makinede olduğunu söyle (normalde: M3 — `/gdd <oyun-adi>`, GDD onay kapısına hazırlık).
