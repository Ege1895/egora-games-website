# Deployment — Cloudflare + GitHub Pages Kurulumu

Bu dosya kod değildir — deploy tamamlandıktan sonra kullanıcının (manuel olarak)
Cloudflare tarafında yapması gereken adımları anlatır. GitHub Pages tarafı zaten
`.github/workflows/deploy.yml` ile otomatik: her `main` push'unda build alınıp
yayınlanıyor.

## Ön koşul

- Domain: `egoragames.com` (bkz. `public/CNAME`)
- Repo: [egora-games-website](https://github.com/Ege1895/egora-games-website)
- GitHub Pages Source: **GitHub Actions** olarak ayarlandı (Faz 6'da yapıldı)

---

## 1. Domain'i Cloudflare'e ekle

1. [Cloudflare dashboard](https://dash.cloudflare.com)'a giriş yap.
2. "Add a Site" ile `egoragames.com` domain'ini ekle.
3. Cloudflare'in verdiği nameserver'ları (örn. `xxx.ns.cloudflare.com`,
   `yyy.ns.cloudflare.com`) not al.
4. Domain'in kayıtlı olduğu registrar'a (GoDaddy, Namecheap, vb.) git ve
   domain'in nameserver ayarlarını Cloudflare'in verdiği nameserver'larla
   değiştir.
5. Nameserver değişikliğinin yayılması birkaç dakikadan 24 saate kadar
   sürebilir — Cloudflare dashboard'da "Active" durumunu bekle.

## 2. DNS kayıtlarını ekle

GitHub Pages'in kök domain için kullandığı 4 sabit A kaydı IP'si:

```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

Cloudflare DNS sekmesinde:

| Type  | Name | Content              | Proxy status   |
| ----- | ---- | --------------------- | -------------- |
| A     | @    | 185.199.108.153        | Proxied (turuncu bulut) |
| A     | @    | 185.199.109.153        | Proxied |
| A     | @    | 185.199.110.153        | Proxied |
| A     | @    | 185.199.111.153        | Proxied |
| CNAME | www  | ege1895.github.io      | Proxied |

> Not: GitHub kullanıcı adı `Ege1895` — `www` CNAME kaydı
> `ege1895.github.io` (küçük harf) şeklinde olmalı.

## 3. SSL/TLS modunu ayarla

Cloudflare dashboard → **SSL/TLS** → **Overview**:

- Mod: **Full** seç (Flexible DEĞİL).
- Flexible modu GitHub Pages ile birlikte kullanılırsa yönlendirme
  döngüsüne (redirect loop) sebep olabilir çünkü GitHub Pages zaten kendi
  HTTPS sertifikasını sunuyor.

## 4. GitHub repo tarafında custom domain doğrulaması

1. GitHub repo → **Settings** → **Pages**.
2. "Custom domain" alanına `egoragames.com` yaz ve kaydet (bu adım
   `public/CNAME` dosyası zaten repoda olduğu için otomatik doldurulmuş
   olabilir).
3. GitHub, domain'in doğru DNS'e işaret ettiğini algılayınca yeşil tik ile
   "DNS check successful" gösterir. Bu birkaç dakika sürebilir.
4. Doğrulama tamamlandıktan sonra **"Enforce HTTPS"** kutucuğunu işaretle.
   Bu kutucuk, DNS/SSL sertifikası hazır olmadan görünmeyebilir — hazır
   olunca tekrar kontrol et.

## 5. Doğrulama

- `https://egoragames.com` adresine giderek sitenin yüklendiğini kontrol et.
- `https://www.egoragames.com` adresinin de çalıştığını (veya
  `egoragames.com`'a yönlendiğini) kontrol et.
- Tarayıcıda kilit ikonunu kontrol ederek SSL sertifikasının geçerli
  olduğundan emin ol.

---

## Sorun giderme

- **"Too many redirects" hatası:** SSL/TLS modu muhtemelen "Flexible" —
  "Full" olarak değiştir (Adım 3).
- **DNS check başarısız:** A kayıtlarının doğru 4 IP'yi içerdiğinden ve
  `public/CNAME` dosyasının `egoragames.com` içerdiğinden emin ol.
- **Site eski haliyle görünüyor:** Cloudflare cache'i temizle (Caching →
  Configuration → Purge Everything) veya birkaç dakika bekle.

---

## Egoractive QR yönlendirmesi (`/games/egoractive/indir`)

Basılı QR kodlar `https://egoragames.com/games/egoractive/indir` adresini
içerir. Mağaza linkleri ve yol tek dosyada: `src/config/egoractive.mjs`.

- **Sayfa** (masaüstü/yedek): normal site build'inin parçası, `main` push'uyla
  GitHub Pages'e çıkar.
- **Worker** (`workers/app-redirect`): iPhone/Android'i 302 ile doğrudan
  mağazaya yollar. Ayrı deploy edilir:

  ```bash
  cd workers/app-redirect && npm install && npx wrangler deploy
  ```

  Önce sayfayı yayına al: Worker masaüstü isteklerini GitHub Pages'e geçirir.
  Kampanya log'ları: Cloudflare → Workers → `egora-app-redirect` → Logs
  (`qr_redirect` olayı, `kaynak` + `platform`).
- **QR kodlar**: `npm run qr` (temel) veya `npm run qr -- salon-afisi`
  (kampanya, `?k=salon-afisi`). Çıktı: `public/qr/`.
- Config'te mağaza linki/ID değişirse hem siteyi hem worker'ı yeniden deploy et.

---

## Egoractive antrenör sunumu (`/games/egoractive/antrenor`) — gizli

Sunum herkese açık değildir; yalnızca anahtarlı linkle açılır:
`https://egoragames.com/games/egoractive/antrenor?t=<anahtar>`.
Anahtarsız/yanlış anahtarlı istek sitenin normal 404 sayfasını görür.

- **Worker:** `workers/egoractive-sunum`. Sunum HTML'i worker'ın içine bayt bayt
  gömülür. Repo herkese açık olduğu için HTML (`private/`) **git'e girmez**.
- **Sunumu güncelle:** `scripts/update-egoractive-sunum.sh --deploy`
  (kaynak: `egoractive/docs/sunum/egoractive_antrenor_sunumu.html`, SHA-256'yı yazar).
- **Anahtarlar:** Worker secret'ı `ACCESS_TOKENS`, biçim `etiket:anahtar,etiket2:anahtar2`.
  ```bash
  openssl rand -base64 24 | tr '+/' '-_' | tr -d '='   # yeni anahtar
  cd workers/egoractive-sunum && npx wrangler secret put ACCESS_TOKENS
  ```
  Bir kişinin erişimini kapatmak için onun anahtarını listeden çıkarıp secret'ı
  yeniden kaydet; o anahtarla bırakılmış çerezler de geçersiz olur.
- **Erişim log'ları:** Cloudflare → Workers → `egoractive-sunum` → Logs
  (`sunum_erisim`: izin, kişi etiketi, link/çerez).
- Yerel deneme: `workers/egoractive-sunum/.dev.vars` içine
  `ACCESS_TOKENS="yerel:deneme"` yazıp `npx wrangler dev`.
