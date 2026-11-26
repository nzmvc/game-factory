# GameFactory metodoloji website

GameFactory'nin vizyonunu, insan/ajan/makine/sözleşme katmanlarını, M0–M8 üretim hattını,
iki-repo modelini ve çalışma şeklini anlatan bağımsız static website.

## Açma

Ek dependency gerektirmez. `index.html` dosyasını tarayıcıda doğrudan açabilir veya repo kökünden
basit bir static server çalıştırabilirsin:

```bash
cd /Users/nazimavci/dev/GitHub/GameFactory
python3 -m http.server 4173 -d website
```

Sonra `http://localhost:4173` adresini aç.

## İçerik kaynağı

Metinler `GAME_FACTORY.md`, `WORKFLOW.md` ve `AGENTS.md` içindeki mevcut GameFactory sözleşmelerinden
türetilmiştir. Site yeni bir süreç veya eşik tanımlamaz; kaynak dokümanlar değişirse bu anlatım da
manuel olarak güncellenmelidir.
