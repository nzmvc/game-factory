# <OyunAdı> — Ekran Tasarımı (Portre Layout)

**Son güncelleme:** <YYYY-AA-GG> · **Üreten:** A4 · İlke: okunabilirlik > gerçekçilik; aşırı tasarım yapma — bu hyper-casual.
**Kod Senkron Durumu:** 🟢 Senkron | 🟡 Kısmi | 🔴 Bekliyor *(ADR-0006)*
<!-- ŞABLON sürümü: 2026-12-02 (web-önce düzeni) · kopyalarken bu yorumu sil -->

## 1. Genel kurallar

- Yalnız portre; safe-area uyumlu (çentik/home bar); tek el erişim bölgesi altta.
- Touch target ≥ <44pt/48dp>; kritik butonlar başparmak yayında.
- Sıfır metin hedefi: ikon + animasyon anlatır; zorunlu metin <2 kelime.
- Stil: <pastel arka plan + yüksek kontrast objeler / ...> — paused karede bile mekanik okunmalı.

## 2. Layout şablonları

| Ekran | Üst bölge | Orta | Alt bölge |
|---|---|---|---|
| HUD | <level no, ayar> | <oyun alanı> | <bar + booster'lar> |
| Win | | <ödül animasyonu> | <Next + 2x> |

## 3. Renk / font / ikon

- Palet: <ana, vurgu, uyarı — hex> · Font: <tek font ailesi, 2 ağırlık>
- İkon seti: <kaynak> — store görselleri M8 işidir, şimdi üretme.

## 4. Arayüz referansı (web önce)

Arayüz referansı, onaylanan bu belgeden (§1–§3) türetilir. M5-Web'de yalnız kahraman anın ihtiyacı olan ekran(lar) çizilir; menü, sonuç ve ayar ekranları M6-Web sinyali geçerse yazılır ([16-WEB_PROTOTYPE.md](16-WEB_PROTOTYPE.md) §2).

- **Referans türü** (birini seç): [ ] çalışan web ekranı (`web-prototype/`) · [ ] statik mockup (JPG/PNG)
- **Yapım notu:** referans araç ya da üretim yöntemi serbesttir; çıktı bu belgenin kurallarına (portre, safe-area, dokunma hedefi, palet) uymak zorundadır. Prompt kullanılıyorsa buraya yapıştır:
  ```text
  [Portre mod, buton renk paleti, safe-area mesafeleri, geçiş davranışı ve responsive kuralları; yoksa bu bloğu sil.]
  ```
- **Referans dosyaları:** <yol(lar); oyun reposunda `web-prototype/` ya da `docs/` altında>

## 5. Asset listesi (M4 çıktısı)

| # | Asset | Tip | Kaynak | Durum |
|---|---|---|---|---|
| 1 | <10–12 low-poly obje> | 3D | <Asset Store / Meshy> | ⬜ |
| 2 | <bar UI> | 2D | | ⬜ |
| 3 | <pop + konfeti partikülleri> | VFX | | ⬜ |
| 4 | <6–8 SFX> | Ses | | ⬜ |

Tavan ~10–15 kalem; üstü kapsam alarmı.

## 6. Değişiklik Geçmişi
*Yalnız kodu zaten yazılmış bir bölüm değişince satır ekle (ADR-0006). Kod Etkisi
"Var" ise `14-BACKLOG.md` → Tasarım Senkron Görevleri'ne T-xxx aç, rozeti 🔴/🟡 yap.*

| Tarih | Değişen bölüm | Özet | Kod Etkisi | Backlog | Durum |
|---|---|---|---|---|---|
| | | | | | |
