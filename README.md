# Portfolyo sitesi

Düz HTML, CSS ve JavaScript ile yazılmış, tek sayfalık kişisel portfolyo.
Framework, npm ya da build adımı yok; GitHub Pages'te olduğu gibi çalışır.

## Klasör yapısı

```
index.html        Sayfa iskeleti ve SEO etiketleri
404.html          "Sayfa bulunamadı" sayfası
css/style.css     Tüm tasarım (renkler en üstte, açık/koyu tema)
js/content.js     ⭐ TÜM İÇERİK — siteyi doldurmak için düzenleyeceğin tek dosya
js/main.js        İçeriği sayfaya yerleştirir; dil, tema, menü, filtre, pencere, form
js/carousel.js    Proje galerisi (sonsuz döngü + görselden renk)
assets/images/    Görseller (profil fotoğrafı, proje ekran görüntüleri, og-image)
assets/icons/     favicon.svg
```

## Siteyi doldurmak (js/content.js)

1. `js/content.js` dosyasını aç. Dosyanın başında her alanın ne işe yaradığı yazıyor.
2. `[BURAYA: ...]` yazan her yeri kendi bilginle değiştir. Örnek:
   ```js
   name: "[BURAYA: ad soyad]",      // önce
   name: "Ayşe Yılmaz",              // sonra
   ```
3. İki dilli alanlar `{ tr: "...", en: "..." }` biçimindedir. İkisini de doldur.
4. **Bölüm gizlemek:** `sections` içinde ilgili satırı `false` yap:
   ```js
   blog: false,
   ```
5. **Seviye noktalarını kapatmak:** `settings.showSkillLevels: false`
6. **Galeri otomatik kaysın:** `settings.galleryAutoplay: true`
7. **Eğitim çubuğu:** `about.progress.start` ve `end` alanlarına `"YYYY-AA-GG"` biçiminde tarih yaz.
   Yüzde ve kalan gün kendiliğinden hesaplanır.
8. **Sayaçlar:** `about.stats` içinde `value: "12"` ya da `"12+"` yazarsan kaydırınca sayarak artar.
9. **Proje kategorileri:** `projects.categories` filtre butonlarını oluşturur. Her projenin
   `category` alanı buradaki bir `id` ile aynı olmalı.

> Dikkat: Tırnak (`"`) ya da virgül (`,`) eksik kalırsa sayfa boş görünür.
> Öyle olursa tarayıcıda F12 → Console sekmesi hatanın satırını gösterir.

## Görseller

- Görselleri `assets/images/` klasörüne koy ve content.js'te yolunu yaz:
  `photo: "assets/images/profil.jpg"`
- Yol boş (`""`) bırakılırsa o görsel sitede hiç görünmez.
- Önerilen oranlar: profil fotoğrafı **4:5** (dikey), proje görselleri **16:9**.
- Görselleri yüklemeden önce küçült (genişlik ~1600 px, JPG/WebP). Site zaten `loading="lazy"` kullanıyor.
- **Galeri arka plan rengi** görselden otomatik hesaplanır. Beğenmezsen o görsele elle renk ver:
  ```js
  { src: "assets/images/proje1-1.jpg", alt: { tr: "...", en: "..." }, color: "#2F6F73" }
  ```
- Dikey telefon ekran görüntüleri için projeye `galleryStyle: "phone"` ekle; kırpılmadan gösterilir.
- Tüm görselleri birden gizlemek için `content.js` → `settings.showImages: false` yap.

## SEO ve paylaşım önizlemesi

Arama motorları ve WhatsApp/LinkedIn önizlemeleri JavaScript çalıştırmaz. Bu yüzden
`index.html` dosyasının `<head>` kısmındaki şu satırları **elle** doldur:
`<title>`, `description`, `og:title`, `og:description`, `og:url`, `og:image`.
Paylaşım görseli için 1200×630 boyutunda `assets/images/og-image.png` ekle.

## Siteyi yerelde açmak

`index.html` dosyasına çift tıklayarak da açılır ama galeri rengi o şekilde hesaplanamaz
(tarayıcı `file://` ile açılan dosyalarda resim okumayı engeller; site o zaman varsayılan rengi kullanır).
Doğrusu küçük bir yerel sunucu açmak. Python yüklüyse:

```powershell
cd yol\to\site-klasoru
python -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` adresini aç. Durdurmak için terminalde `Ctrl + C`.

## İletişim formu (Formspree)

1. [formspree.io](https://formspree.io) adresinde ücretsiz hesap aç.
2. **New Form** ile bir form oluştur; mesajların geleceği e-postayı seç.
3. Sana `https://formspree.io/f/xyzabcd` gibi bir adres verir. Sondaki kodu (`xyzabcd`) kopyala.
4. `content.js` → `contact.formspreeId: "xyzabcd"` olarak yaz.
5. Siteden bir deneme mesajı gönder. İlk mesajda Formspree e-postanı doğrulamanı isteyebilir.

Form bağlanmadan gönderilirse sayfada "Form henüz bağlanmadı" uyarısı çıkar; hata vermez.

## GitHub Pages ile yayınlama

1. GitHub'da `kullaniciadi.github.io` adında **public** bir repo aç
   (adres o zaman `https://kullaniciadi.github.io` olur).
2. Bu klasördeki dosyaları reponun köküne koy (index.html en üstte olmalı) ve gönder:
   ```powershell
   git add .
   git commit -m "Portfolyo sitesi"
   git push
   ```
3. Repo → **Settings → Pages** → *Source*: "Deploy from a branch", *Branch*: `main`, klasör `/ (root)` → **Save**.
4. 1-2 dakika sonra site `https://kullaniciadi.github.io` adresinde yayında olur.

> Not: Repo adı `kullaniciadi.github.io` değil de başka bir şeyse site
> `https://kullaniciadi.github.io/repo-adi/` adresinde açılır. Bu durumda `404.html` içindeki
> `/css/...`, `/js/...` ve `/` ile başlayan yolların başına `/repo-adi` eklemen gerekir.
