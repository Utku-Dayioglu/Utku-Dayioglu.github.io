/* =====================================================================
   carousel.js — Proje detay penceresindeki sonsuz döngülü galeri
   ---------------------------------------------------------------------
   Kütüphane yok, saf JavaScript.
   • Sonsuz döngü: şeridin başına son görselin, sonuna ilk görselin bir
     kopyası konur. Kopyaya kayınca animasyonsuz olarak gerçeğine atlanır,
     böylece "başa sarma" görünmez.
   • Renk: aktif görsel küçültülüp canvas'a çizilir, piksellerden baskın
     renk bulunur ve galerinin arkasındaki ışımaya yumuşakça uygulanır.
   ===================================================================== */
(function () {
  "use strict";

  var DURATION = 500;                 // kayma süresi (CSS ile aynı)
  var colorCache = new Map();         // her görselin rengi bir kez hesaplanır
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Renk yardımcıları ---------- */
  function hexToRgb(hex) {
    var m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex).trim());
    if (!m) return null;
    var h = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
    return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16) };
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, h = 0, s = 0;
    if (max !== min) {
      var d = max - min;
      s = l > .5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return { h: h, s: s, l: l };
  }

  function hslToCss(c) {
    return "hsl(" + Math.round(c.h * 360) + " " + Math.round(c.s * 100) + "% " + Math.round(c.l * 100) + "%)";
  }

  // Tema rengini (vurgu rengi) CSS değişkeninden oku
  function themeColor() {
    var v = getComputedStyle(document.documentElement).getPropertyValue("--accent");
    return hexToRgb(v) || { r: 184, g: 74, b: 34 };
  }

  // Ham rengi temaya uygun hale getir: çok soluksa tema rengine yaklaştır,
  // çok parlak/koyuysa sınırla. Böylece metin okunabilirliği bozulmaz.
  function adjust(rgb) {
    var dark = document.documentElement.getAttribute("data-theme") === "dark";
    var base = themeColor();
    if (!rgb) rgb = base;
    var c = rgbToHsl(rgb.r, rgb.g, rgb.b);
    if (c.s < .06) {
      // neredeyse gri: tema rengiyle karıştır
      var t = rgbToHsl(base.r, base.g, base.b);
      c = { h: t.h, s: t.s * .55 + c.s * .45, l: t.l * .5 + c.l * .5 };
    }
    c.s = Math.min(c.s, .7);
    var minL = dark ? .32 : .5, maxL = dark ? .55 : .72;
    c.l = Math.min(Math.max(c.l, minL), maxL);
    return hslToCss(c);
  }

  // Baskın rengi bul: pikselleri kaba renk kutularına ayır, en yoğun kutuyu seç.
  // Canlı ve orta tonlu renkler daha ağırlıklı sayılır ki beyaz/gri zemin kazanmasın.
  function dominant(data) {
    var buckets = new Map(), best = null;
    for (var i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 125) continue;               // saydam pikselleri atla
      var r = data[i], g = data[i + 1], b = data[i + 2];
      var hsl = rgbToHsl(r, g, b);
      // Çok açık (beyaza yakın) ve çok koyu pikseller neredeyse sayılmaz
      // Koyu tema ekranlarının siyah zemini de uygulamanın canlı rengini bastırmasın
      var w = hsl.l < .2 ? .002 : .05 + hsl.s * (hsl.l < .86 ? 1 : .08);
      var key = (r >> 4) << 8 | (g >> 4) << 4 | (b >> 4);
      var k = buckets.get(key);
      if (!k) { k = { r: 0, g: 0, b: 0, w: 0 }; buckets.set(key, k); }
      k.r += r * w; k.g += g * w; k.b += b * w; k.w += w;
      if (!best || k.w > best.w) best = k;
    }
    return best ? { r: best.r / best.w, g: best.g / best.w, b: best.b / best.w } : null;
  }

  // Görselin rengini hesapla (Promise döner). Okunamazsa null → varsayılan renk.
  // Not: dosya doğrudan açıldığında (file://) tarayıcı okumayı engeller; o yüzden try/catch.
  function sampleColor(src) {
    if (colorCache.has(src)) return colorCache.get(src);
    var p = new Promise(function (resolve) {
      var img = new Image();
      img.decoding = "async";
      img.onload = function () {
        try {
          var size = 40, canvas = document.createElement("canvas");
          canvas.width = canvas.height = size;
          var ctx = canvas.getContext("2d", { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, size, size);
          resolve(dominant(ctx.getImageData(0, 0, size, size).data));
        } catch (e) {
          resolve(null);
        }
      };
      img.onerror = function () { resolve(null); };
      img.src = src;
    });
    colorCache.set(src, p);
    return p;
  }

  /* ---------- Galeriyi oluştur ----------
     images: [{ src, alt, color }]   opts: { autoplay, interval, labels, srcOf, renderMedia } */
  function create(root, images, opts) {
    opts = opts || {};
    var L = opts.labels || {};
    var n = images.length;
    var loop = n > 1;
    // Sonsuz döngü için baş ve sona kopya ekle
    var slides = loop ? [images[n - 1]].concat(images, [images[0]]) : images.slice();
    var index = loop ? 1 : 0;
    var busy = false, timer = null, autoTimer = null, colorToken = 0;

    root.innerHTML =
      '<div class="gallery-glow" aria-hidden="true"></div>' +
      '<div class="gallery-viewport" tabindex="0" role="group" aria-roledescription="carousel" aria-label="' + (L.gallery || "") + '">' +
        '<div class="gallery-track">' +
          slides.map(function (img, i) {
            var clone = loop && (i === 0 || i === slides.length - 1);
            return '<figure class="gallery-slide"' + (clone ? ' aria-hidden="true"' : "") + ">" +
              opts.renderMedia(img) + "</figure>";
          }).join("") +
        "</div>" +
      "</div>" +
      (loop
        ? '<button type="button" class="gallery-btn prev" aria-label="' + L.prev + '">' + opts.icons.left + "</button>" +
          '<button type="button" class="gallery-btn next" aria-label="' + L.next + '">' + opts.icons.right + "</button>" +
          '<div class="gallery-footer"><div class="gallery-dots">' +
            images.map(function (_, i) {
              return '<button type="button" aria-label="' + L.goTo + " " + (i + 1) + '"></button>';
            }).join("") +
          '</div><span class="gallery-count" aria-live="polite"></span></div>'
        : '<div class="gallery-footer"></div>');

    var viewport = root.querySelector(".gallery-viewport");
    var track = root.querySelector(".gallery-track");
    var glow = root.querySelector(".gallery-glow");
    var dots = root.querySelectorAll(".gallery-dots button");
    var count = root.querySelector(".gallery-count");

    // Şeridi konumlandır (animasyonlu ya da anında)
    function setPos(animate, dragPx) {
      track.classList.toggle("is-animating", !!animate);
      track.style.transform = "translate3d(calc(" + (-index * 100) + "% + " + (dragPx || 0) + "px),0,0)";
      if (!animate) void track.offsetWidth; // tarayıcıyı hemen uygulamaya zorla
    }

    function realIndex() { return loop ? ((index - 1) % n + n) % n : 0; }

    function update() {
      var r = realIndex();
      dots.forEach(function (d, i) { d.setAttribute("aria-current", i === r ? "true" : "false"); });
      if (count) count.textContent = (r + 1) + " / " + n;
      applyColor(r);
    }

    // İlk renk geçişsiz konur, ışıma sonra belirir; sonraki renkler yumuşakça değişir
    function setGlow(rgb) {
      glow.style.backgroundColor = adjust(rgb);
      if (glow.classList.contains("is-ready")) return;
      void glow.offsetWidth;               // rengi sınıf eklenmeden önce uygulat
      glow.classList.add("is-ready");
    }

    function applyColor(r) {
      var item = images[r], token = ++colorToken;
      if (item.color) { setGlow(hexToRgb(item.color)); return; }
      var src = opts.srcOf ? opts.srcOf(item) : item.src;   // temaya göre değişen görsel olabilir
      if (!src) { setGlow(null); return; }
      sampleColor(src).then(function (rgb) {
        if (token === colorToken) setGlow(rgb);
      });
    }

    function go(to) {
      if (!loop || busy) return;
      index = to;
      var instant = reducedMotion.matches;
      busy = !instant;
      setPos(!instant);
      update();
      // Kopyaya geldiysek animasyon bitince gerçeğine atla
      var settle = function () {
        if (index > n) index = 1;
        if (index < 1) index = n;
        setPos(false);
        busy = false;
      };
      if (instant) settle(); else timer = setTimeout(settle, DURATION + 20);
    }
    function next() { go(index + 1); }
    function prev() { go(index - 1); }

    /* Butonlar ve noktalar */
    if (loop) {
      root.querySelector(".prev").addEventListener("click", function () { prev(); restartAuto(); });
      root.querySelector(".next").addEventListener("click", function () { next(); restartAuto(); });
      dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i + 1); restartAuto(); }); });
    }

    /* Klavye: sol/sağ ok (form alanlarında değilken) */
    function onKey(e) {
      if (!loop || /input|textarea|select/i.test(e.target.tagName)) return;
      if (e.key === "ArrowRight") { e.preventDefault(); next(); restartAuto(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); restartAuto(); }
    }
    document.addEventListener("keydown", onKey);

    /* Sürükleme: fare ve parmak (pointer events ikisini de kapsar) */
    var startX = 0, startY = 0, dx = 0, dragging = false, pointerId = null, startT = 0;
    viewport.addEventListener("pointerdown", function (e) {
      if (!loop || busy || (e.pointerType === "mouse" && e.button !== 0)) return;
      dragging = true; pointerId = e.pointerId;
      startX = e.clientX; startY = e.clientY; dx = 0; startT = Date.now();
      stopAuto();
    });
    viewport.addEventListener("pointermove", function (e) {
      if (!dragging || e.pointerId !== pointerId) return;
      dx = e.clientX - startX;
      if (Math.abs(dx) > 6 && !viewport.classList.contains("is-dragging")) {
        // Gerçekten yatay kaydırıyorsa sürüklemeyi devral
        if (Math.abs(e.clientY - startY) > Math.abs(dx)) { dragging = false; return; }
        viewport.classList.add("is-dragging");
        try { viewport.setPointerCapture(pointerId); } catch (err) {}
      }
      if (viewport.classList.contains("is-dragging")) setPos(false, dx);
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      var wasDragging = viewport.classList.contains("is-dragging");
      viewport.classList.remove("is-dragging");
      if (!wasDragging) { startAuto(); return; }
      var w = viewport.clientWidth;
      var fast = Math.abs(dx) / Math.max(1, Date.now() - startT) > .5;   // hızlı fiske
      if (dx < -Math.min(80, w * .18) || (fast && dx < -20)) next();
      else if (dx > Math.min(80, w * .18) || (fast && dx > 20)) prev();
      else setPos(true);                                                 // yerine geri dön
      startAuto();
    }
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    viewport.addEventListener("dragstart", function (e) { e.preventDefault(); });

    /* Otomatik oynatma: ayardan açılır, fare üstündeyken durur, hareket azaltmada kapalı */
    var canAuto = loop && opts.autoplay && !reducedMotion.matches;
    function startAuto() {
      if (!canAuto || autoTimer) return;
      autoTimer = setInterval(next, Math.max(2000, opts.interval || 5000));
    }
    function stopAuto() { clearInterval(autoTimer); autoTimer = null; }
    function restartAuto() { stopAuto(); if (!root.matches(":hover")) startAuto(); }
    root.addEventListener("mouseenter", stopAuto);
    root.addEventListener("mouseleave", startAuto);
    root.addEventListener("focusin", stopAuto);
    root.addEventListener("focusout", startAuto);

    setPos(false);
    update();
    startAuto();

    return {
      refreshColor: function () { applyColor(realIndex()); },   // tema değişince
      destroy: function () {
        stopAuto();
        clearTimeout(timer);
        document.removeEventListener("keydown", onKey);
      }
    };
  }

  window.Carousel = { create: create };
})();
