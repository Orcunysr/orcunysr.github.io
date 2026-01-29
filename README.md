# LLM · ML · Java Portfolio

Tek sayfalık portfolyo sitesi. GitHub Pages ile **username.github.io** veya **username.github.io/port** adresinde yayınlayabilirsiniz.

## Yerel çalıştırma

```bash
# Basit HTTP sunucusu (Python 3)
python3 -m http.server 8000
# Tarayıcıda: http://localhost:8000
```

Veya `index.html` dosyasını doğrudan tarayıcıda açın.

## GitHub Pages’e yükleme (git.io / github.io)

1. Bu klasörü yeni bir GitHub reposuna push edin:
   ```bash
   git init
   git add .
   git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/Orcunysr/orcunysr.github.io.git
   git push -u origin main
   ```

2. GitHub’da: **Settings → Pages**
   - **Source**: Deploy from a branch
   - **Branch**: `main`, klasör: `/ (root)`
   - Save

3. Birkaç dakika sonra site şu adreslerde açılır:
   - Repo adı `orcunysr.github.io` ise: `https://orcunysr.github.io`
   - Repo adı farklıysa (örn. `port`): `https://orcunysr.github.io/port`

**Not:** GitHub’ın eski kısa link servisi git.io kapatıldı. Artık doğrudan **github.io** adresinizi kullanıyorsunuz (örn. `orcun.github.io` veya `orcun.github.io/port`).

## Kendi bilgilerinizi girin

- **index.html** içinde ad, proje açıklamaları ve linkleri güncel tutun (şu an Orçun Yaşar / Orcunysr bilgileri kullanılıyor).

## Klasör yapısı

```
port/
├── index.html    # Ana sayfa
├── styles.css    # Stiller
├── script.js     # Menü vb.
├── .nojekyll     # GitHub Pages’in Jekyll kullanmaması için
└── README.md     # Bu dosya
```
