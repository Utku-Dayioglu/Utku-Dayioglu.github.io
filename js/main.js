/* =====================================================================
   main.js — content.js'teki bilgileri sayfaya yerleştirir ve
   etkileşimleri çalıştırır. İçeriği değiştirmek için bu dosyaya
   dokunmana gerek yok; content.js yeterli.
   İçindekiler:
   1. Yardımcılar (çeviri, güvenli metin, ikonlar)
   2. Bölümleri çizen fonksiyonlar
   3. Dil ve tema
   4. Menü, aktif bölüm, görünme animasyonu
   5. Sayaçlar, eğitim çubuğu, proje filtresi, detay penceresi, form
   ===================================================================== */
(function () {
  "use strict";

  var C = window.CONTENT;
  var root = document.documentElement;
  var isNotFound = document.body.getAttribute("data-page") === "404";
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var KEYS = { lang: "site-lang", theme: "site-theme" };
  var lang = "tr";
  var currentFilter = "all";
  var activeCarousel = null;
  var firstRender = true;

  /* ---------- 1. YARDIMCILAR ---------- */

  // localStorage bazı gizli modlarda hata verebilir: güvenli kaydet/oku
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  // { tr, en } nesnesinden aktif dildeki metni seç; düz metni olduğu gibi döndür
  function t(v) {
    if (v == null) return "";
    if (typeof v === "object") return v[lang] != null ? v[lang] : (v.tr || "");
    return String(v);
  }
  function ui(key) { return t(C.ui[key]); }

  // "[BURAYA" ile başlıyorsa yer tutucudur
  function isPh(v) { return typeof v === "string" && v.trim().indexOf("[BURAYA") === 0; }
  function filled(v) { return !!v && !isPh(v); }

  // HTML'e güvenli metin (özel karakterleri kaçır); yer tutucuları işaretle
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function h(v) {
    var s = t(v);
    return isPh(s) ? '<span class="ph">' + esc(s) + "</span>" : esc(s);
  }

  // Link: yer tutucuysa tıklanmayan link (kırık link oluşmaz)
  function link(url, inner, cls, extra) {
    cls = cls || "";
    if (!filled(url)) {
      return '<a href="#" class="' + cls + ' is-ph-link" aria-disabled="true" title="' + esc(url || "") + '"' + (extra || "") + ">" + inner + "</a>";
    }
    var ext = /^https?:/i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : "";
    return '<a href="' + esc(url) + '" class="' + cls + '"' + ext + (extra || "") + ">" + inner + "</a>";
  }

  // Görsel yolu düz metin ya da { light, dark } olabilir: aktif temanın yolunu döndür
  function themeSrc(src) {
    if (!src || typeof src !== "object") return src;
    return root.getAttribute("data-theme") === "dark" ? (src.dark || src.light) : (src.light || src.dark);
  }

  // Görsel: yol doluysa <img>, boşsa hiçbir şey
  var showImages = C.settings.showImages !== false;
  function media(src, alt) {
    if (!showImages) return "";                       // ayarlardan görseller kapalı
    var now = themeSrc(src);
    if (filled(now)) {
      // İki temalı görselde yollar saklanır; tema değişince applyTheme src'yi değiştirir
      var both = typeof src === "object" ? ' data-light="' + esc(src.light || now) + '" data-dark="' + esc(src.dark || now) + '"' : "";
      return '<div class="media"><img src="' + esc(now) + '"' + both + ' alt="' + esc(t(alt)) + '" loading="lazy" decoding="async"></div>';
    }
    return "";                                        // görsel eklenmemişse hiçbir şey gösterme
  }

  // Satır içi SVG ikonlar (Feather tarzı çizgi ikonlar)
  var ICONS = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    arrowRight: '<path d="M5 12h14M12 5l7 7-7 7"/>',
    arrowUp: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    left: '<path d="m15 18-6-6 6-6"/>',
    right: '<path d="m9 18 6-6-6-6"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
    code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
    tool: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
    award: '<circle cx="12" cy="8" r="7"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/>',
    star: '<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>',
    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M12 18v-6M9 15l3 3 3-3"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || ICONS.star) + "</svg>";
  }

  function tags(list) {
    return '<ul class="tags">' + (list || []).map(function (x) { return '<li class="tag">' + h(x) + "</li>"; }).join("") + "</ul>";
  }

  function sectionHead(id) {
    var head = C.ui.heads[id];
    return '<header class="section-head reveal"><p class="eyebrow">' + h(head.eyebrow) + "</p>" +
      '<h2 id="' + id + '-title">' + h(head.title) + "</h2></header>";
  }

  // Sıralı gecikme: kartlar arka arkaya belirsin
  function delay(i) { return ' style="--d:' + Math.min(i, 6) * 0.06 + 's"'; }

  /* ---------- 2. BÖLÜMLERİ ÇİZ ---------- */
  var P = C.profile;

  function renderHero() {
    var hasPhoto = showImages && filled(P.photo);
    var cv = filled(P.cv) ? link(P.cv, icon("file") + "<span>" + esc(ui("downloadCv")) + "</span>", "btn") : "";
    return '<div class="hero-grid' + (hasPhoto ? "" : " single") + '">' +
      '<div class="hero-text">' +
        (t(P.status) ? '<p class="status reveal"><span class="status-dot" aria-hidden="true"></span>' + h(P.status) + "</p>" : "") +
        '<p class="hero-greeting reveal">' + h(P.greeting) + "</p>" +
        '<h1 id="hero-title" class="reveal"' + delay(1) + ">" + h(P.name) + "</h1>" +
        '<p class="hero-title reveal"' + delay(2) + ">" + h(P.title) + "</p>" +
        '<p class="hero-intro reveal"' + delay(3) + ">" + h(P.intro) + "</p>" +
        '<div class="hero-actions reveal"' + delay(4) + ">" +
          '<a class="btn btn-primary" href="#projects">' + esc(ui("seeProjects")) + icon("arrowRight") + "</a>" +
          '<a class="btn" href="#contact">' + esc(ui("getInTouch")) + "</a>" + cv +
        "</div>" +
        '<div class="hero-social reveal"' + delay(5) + ">" +
          link(P.github, icon("github") + "<span>GitHub</span>", "btn btn-sm") +
          link(P.linkedin, icon("linkedin") + "<span>LinkedIn</span>", "btn btn-sm") +
        "</div>" +
      "</div>" +
      (hasPhoto ? '<div class="hero-photo reveal"' + delay(2) + ">" + media(P.photo, P.photoAlt) + "</div>" : "") +
    "</div>";
  }

  function renderAbout() {
    var A = C.about;
    var list = function (arr) {
      return '<ul class="check-list">' + arr.map(function (x) { return "<li>" + icon("check") + "<span>" + h(x) + "</span></li>"; }).join("") + "</ul>";
    };
    var stats = (A.stats || []).map(function (s, i) {
      return '<li class="card stat card-hover reveal"' + delay(i) + '><span class="stat-value" data-count="' + esc(t(s.value)) + '">' + h(s.value) + '</span><span class="stat-label">' + h(s.label) + "</span></li>";
    }).join("");
    var progress = A.progress && A.progress.show !== false
      ? '<div class="card progress-card reveal">' +
          '<div class="progress-top"><h3>' + h(A.progress.label) + '</h3><span class="progress-percent" id="edu-percent"></span></div>' +
          '<div class="progress" id="edu-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" id="edu-fill"></div></div>' +
          '<div class="progress-bottom meta"><span id="edu-dates"></span><span id="edu-remaining"></span></div>' +
        "</div>"
      : "";
    var hasStats = (A.stats || []).length > 0;
    return sectionHead("about") +
      '<div class="about-grid' + (hasStats ? "" : " single") + '">' +
        '<div class="bio reveal">' + A.bio.map(function (p) { return "<p>" + h(p) + "</p>"; }).join("") +
          // İlgi alanları / hedefler: liste boşsa hiç gösterilmez
          ((A.interests || []).length || (A.goals || []).length
            ? '<div class="about-lists">' +
                ((A.interests || []).length ? '<div><h3 class="subhead">' + esc(ui("interests")) + "</h3>" + list(A.interests) + "</div>" : "") +
                ((A.goals || []).length ? '<div><h3 class="subhead">' + esc(ui("goals")) + "</h3>" + list(A.goals) + "</div>" : "") +
              "</div>"
            : "") +
        "</div>" +
        (hasStats ? '<ul class="stats">' + stats + "</ul>" : "") +
      "</div>" + progress;
  }

  function renderSkills() {
    var showLevel = C.settings.showSkillLevels;
    return sectionHead("skills") + '<div class="skills-grid">' +
      C.skills.map(function (cat, i) {
        return '<article class="card card-hover reveal"' + delay(i) + ">" +
          '<div class="skill-head"><span class="card-icon">' + icon(cat.icon) + "</span><h3>" + h(cat.category) + "</h3></div>" +
          '<ul class="skill-list">' + cat.items.map(function (s) {
            var lv = "";
            if (showLevel && s.level) {
              lv = '<span class="level" role="img" aria-label="' + esc(ui("levelLabel")) + " " + s.level + '/5">';
              for (var k = 1; k <= 5; k++) lv += "<i" + (k <= s.level ? ' class="on"' : "") + "></i>";
              lv += "</span>";
            }
            return '<li class="skill-item"><span>' + h(s.name) + "</span>" + lv + "</li>";
          }).join("") + "</ul>" +
        "</article>";
      }).join("") + "</div>";
  }

  function renderExperience() {
    return sectionHead("experience") + '<ol class="timeline">' +
      C.experience.map(function (x, i) {
        return '<li class="tl-item reveal"' + delay(i) + ">" +
          '<p class="tl-date">' + h(x.date) + "</p>" +
          '<article class="card tl-card card-hover">' +
            "<h3>" + h(x.role) + "</h3>" +
            '<p class="tl-company"><strong>' + h(x.company) + "</strong>" + (t(x.location) ? "<span>" + h(x.location) + "</span>" : "") + "</p>" +
            '<ul class="bullets">' + x.bullets.map(function (b) { return "<li>" + h(b) + "</li>"; }).join("") + "</ul>" +
            '<h4 class="subhead">' + esc(ui("techUsed")) + "</h4>" + tags(x.tech) +
          "</article>" +
        "</li>";
      }).join("") + "</ol>";
  }

  function renderEducation() {
    return sectionHead("education") + C.education.map(function (e) {
      var gpa = e.gpa ? '<div class="fact"><span class="fact-label">' + esc(ui("gpa")) + "</span>" + h(e.gpa) + "</div>" : "";
      var thesis = e.thesis && e.thesis.show !== false
        ? '<div class="thesis"><h3 class="subhead">' + esc(ui("thesis")) + "</h3><h4>" + h(e.thesis.title) + "</h4><p>" + h(e.thesis.text) + "</p>" +
          (e.thesis.link ? '<p style="margin-top:.75rem">' + link(e.thesis.link, esc(ui("readMore")) + icon("arrowRight"), "more-hint") + "</p>" : "") + "</div>"
        : "";
      var hasCourses = (e.courses || []).length > 0;
      return '<article class="card edu-card reveal">' +
        '<div class="edu-main' + (hasCourses ? "" : " single") + '">' +
          '<div class="edu-school"><span class="card-icon">' + icon("book") + "</span><div>" +
            "<h3>" + h(e.school) + '</h3><p class="edu-dept">' + h(e.department) + '</p><p class="meta">' + h(e.degree) + "</p>" +
            '<div class="edu-facts"><div class="fact"><span class="fact-label">' + esc(ui("period")) + "</span>" + h(e.period) + "</div>" + gpa + "</div>" +
          "</div></div>" +
          (hasCourses ? '<div><h4 class="subhead">' + esc(ui("courses")) + "</h4>" + tags(e.courses) + "</div>" : "") +
        "</div>" + thesis +
      "</article>";
    }).join("");
  }

  function categoryLabel(id) {
    var c = C.projects.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }

  // "Tamamlandı" / "Devam ediyor" rozeti
  function statusBadge(p) {
    if (p.status !== "done" && p.status !== "ongoing") return "";
    return '<span class="badge badge-' + p.status + '">' + esc(ui(p.status === "done" ? "statusDone" : "statusOngoing")) + "</span>";
  }

  function renderProjects() {
    var cats = [{ id: "all", label: C.ui.filterAll }].concat(C.projects.categories);
    var filters = '<div class="filters reveal" role="group" aria-label="' + esc(ui("filterLabel")) + '">' +
      cats.map(function (c) {
        return '<button type="button" class="filter-btn" data-filter="' + esc(c.id) + '" aria-pressed="' + (c.id === currentFilter) + '">' + h(c.label) + "</button>";
      }).join("") + "</div>";
    var cards = C.projects.items.map(function (p, i) {
      var hide = currentFilter !== "all" && p.category !== currentFilter;
      return '<article class="card card-hover project-card reveal"' + delay(i % 3) + ' data-category="' + esc(p.category) + '"' + (hide ? " hidden" : "") + ">" +
        media(p.image, p.title) +
        '<div class="project-body">' +
          '<div class="project-top"><p class="project-cat">' + h(categoryLabel(p.category)) + "</p>" + statusBadge(p) + "</div>" +
          '<h3><button type="button" class="stretch" data-project="' + i + '">' + h(p.title) + "</button></h3>" +
          '<p class="project-summary">' + h(p.summary) + "</p>" +
          tags(p.tech) +
          (t(p.note) ? '<p class="project-note">' + icon("lock") + "<span>" + h(p.note) + "</span></p>" : "") +
          '<div class="project-links">' +
            (p.github ? link(p.github, icon("github") + "<span>" + esc(ui("code")) + "</span>", "btn btn-sm") : "") +
            (p.demo ? link(p.demo, icon("external") + "<span>" + esc(ui("demo")) + "</span>", "btn btn-sm") : "") +
            '<span class="more-hint" aria-hidden="true">' + esc(ui("details")) + icon("arrowRight") + "</span>" +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");
    return sectionHead("projects") + filters + '<div class="project-grid">' + cards + "</div>";
  }

  function renderAchievements() {
    return sectionHead("achievements") + '<ul class="cert-grid">' +
      C.achievements.map(function (a, i) {
        return '<li class="card card-hover cert reveal"' + delay(i) + ">" +
          '<span class="card-icon">' + icon(a.icon || "award") + "</span>" +
          "<h3>" + h(a.title) + "</h3>" +
          '<p class="meta">' + h(a.issuer) + "<br>" + h(a.date) + "</p>" +
          (a.verify ? link(a.verify, esc(ui("verify")) + icon("external"), "btn btn-sm") : "") +
        "</li>";
      }).join("") + "</ul>";
  }

  function renderBlog() {
    return sectionHead("blog") + '<div class="blog-grid">' +
      C.blog.map(function (b, i) {
        return '<article class="card card-hover post reveal"' + delay(i) + ">" +
          media(b.image, b.title) +
          '<div class="post-body">' +
            '<p class="meta">' + h(b.date) + "</p>" +
            "<h3>" + link(b.link, h(b.title)) + "</h3>" +
            '<p class="project-summary">' + h(b.excerpt) + "</p>" + tags(b.tags) +
            '<span class="more-hint" aria-hidden="true">' + esc(ui("readMore")) + icon("arrowRight") + "</span>" +
          "</div>" +
        "</article>";
      }).join("") + "</div>";
  }

  function renderContact() {
    var mail = filled(P.email) ? "mailto:" + P.email : P.email;
    var item = function (ic, label, valueHtml, extra) {
      return '<li class="card contact-item"><span class="card-icon">' + icon(ic) + '</span><div><span class="meta">' + esc(label) + "</span>" + valueHtml + "</div>" + (extra || "") + "</li>";
    };
    // Formspree bağlanmadıysa form hiç gösterilmez
    var hasForm = filled(C.contact.formspreeId);
    var short = function (url) { return filled(url) ? url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") : url; };
    return sectionHead("contact") +
      '<div class="contact-grid' + (hasForm ? "" : " single") + '">' +
        '<div class="reveal">' +
          '<p class="contact-intro">' + h(C.contact.intro) + "</p>" +
          '<ul class="contact-list">' +
            item("mail", ui("email"), link(mail, h(P.email), "value"),
              '<button type="button" class="icon-btn" id="copy-email" aria-label="' + esc(ui("copyEmail")) + '" title="' + esc(ui("copyEmail")) + '">' + icon("copy") + "</button>") +
            item("github", "GitHub", link(P.github, h(short(P.github)), "value")) +
            item("linkedin", "LinkedIn", link(P.linkedin, h(short(P.linkedin)), "value")) +
            (t(P.location) ? item("pin", ui("location"), '<span class="value">' + h(P.location) + "</span>") : "") +
          "</ul>" +
        "</div>" +
        (hasForm ? '<form class="card form reveal" id="contact-form" novalidate>' +
          '<div class="form-row">' +
            '<div class="field"><label for="f-name">' + esc(ui("formName")) + '</label><input id="f-name" name="name" autocomplete="name" required></div>' +
            '<div class="field"><label for="f-email">' + esc(ui("formEmail")) + '</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>' +
          "</div>" +
          '<div class="field"><label for="f-msg">' + esc(ui("formMessage")) + '</label><textarea id="f-msg" name="message" required></textarea></div>' +
          '<button type="submit" class="btn btn-primary">' + esc(ui("formSend")) + icon("arrowRight") + "</button>" +
          '<p class="form-status" id="form-status" role="status" aria-live="polite"></p>' +
        "</form>" : "") +
      "</div>";
  }

  function renderFooter() {
    var links = visibleSections().map(function (id) {
      return '<li><a href="#' + id + '">' + esc(t(C.ui.nav[id])) + "</a></li>";
    }).join("");
    return '<div class="footer-grid">' +
        '<div><p class="footer-brand">' + h(P.name) + '</p><p class="meta">' + h(P.title) + "</p></div>" +
        '<nav aria-label="' + esc(ui("quickLinks")) + '"><h2 class="subhead">' + esc(ui("quickLinks")) + '</h2><ul class="footer-links">' + links + "</ul></nav>" +
        '<div><h2 class="subhead">' + esc(ui("elsewhere")) + '</h2><ul class="footer-links">' +
          "<li>" + link(P.github, "GitHub") + "</li><li>" + link(P.linkedin, "LinkedIn") + "</li>" +
          "<li>" + link(filled(P.email) ? "mailto:" + P.email : P.email, esc(ui("email"))) + "</li>" +
        "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom"><p>© ' + new Date().getFullYear() + " " + h(P.name) + ". " + esc(ui("rights")) + "</p>" +
        '<a class="btn btn-sm" href="#top">' + icon("arrowUp") + "<span>" + esc(ui("backToTop")) + "</span></a>" +
      "</div>";
  }

  // content.js'te açık olan bölümler (sırayla)
  function visibleSections() {
    return Object.keys(C.ui.nav).filter(function (id) { return C.sections[id] !== false; });
  }

  var RENDERERS = {
    about: renderAbout, skills: renderSkills, experience: renderExperience, education: renderEducation,
    projects: renderProjects, achievements: renderAchievements, blog: renderBlog, contact: renderContact
  };

  function renderAll() {
    document.title = t(C.meta.title);
    var brand = document.querySelector('[data-slot="brand"]');
    if (brand) { brand.innerHTML = h(P.logoText); brand.hidden = !t(P.logoText); }

    // Arayüz yazıları (data-ui) ve aria-label'lar (data-ui-label)
    document.querySelectorAll("[data-ui]").forEach(function (el) { el.textContent = ui(el.getAttribute("data-ui")); });
    document.querySelectorAll("[data-ui-label]").forEach(function (el) { el.setAttribute("aria-label", ui(el.getAttribute("data-ui-label"))); });

    if (isNotFound) return;

    document.querySelector('[data-slot="hero"]').innerHTML = renderHero();
    var visibleCount = 0;
    Object.keys(RENDERERS).forEach(function (id) {
      var section = document.getElementById(id);
      if (C.sections[id] === false) { section.hidden = true; return; }
      section.hidden = false;
      // Görünen bölümlerin arka planı sırayla değişsin (gizli bölüm olsa da düzen bozulmasın)
      section.classList.toggle("section-alt", visibleCount++ % 2 === 1);
      section.querySelector('[data-slot="' + id + '"]').innerHTML = RENDERERS[id]();
    });
    document.querySelector('[data-slot="nav"]').innerHTML = visibleSections().map(function (id) {
      return '<li><a href="#' + id + '">' + esc(t(C.ui.nav[id])) + "</a></li>";
    }).join("");
    document.querySelector('[data-slot="footer"]').innerHTML = renderFooter();
    document.getElementById("menu-toggle").innerHTML = icon("menu");

    afterRender();
  }

  /* ---------- 3. DİL VE TEMA ---------- */
  function getInitialLanguage() {
    var saved = load(KEYS.lang);
    if (saved === "tr" || saved === "en") return saved;
    var def = C.settings.defaultLanguage;
    if (def === "tr" || def === "en") return def;
    return (navigator.language || "tr").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  }

  function applyLanguage(next) {
    lang = next;
    root.setAttribute("lang", lang);                 // ekran okuyucular ve arama motorları için
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    renderAll();
    save(KEYS.lang, lang);
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    var btn = document.getElementById("theme-toggle");
    // Koyu temadayken güneş, açık temadayken ay göster (tıklayınca geçilecek tema)
    btn.innerHTML = icon(theme === "dark" ? "sun" : "moon");
    btn.setAttribute("aria-pressed", String(theme === "dark"));
    if (persist) save(KEYS.theme, theme);
    // İki temalı görselleri (kart + açık galeri) sayfa yenilenmeden değiştir
    document.querySelectorAll("img[data-light]").forEach(function (img) {
      img.src = img.getAttribute(theme === "dark" ? "data-dark" : "data-light");
    });
    if (activeCarousel) activeCarousel.refreshColor();
  }

  /* ---------- 4. MENÜ, AKTİF BÖLÜM, GÖRÜNME ANİMASYONU ---------- */
  var navObserver = null, revealObserver = null;

  function afterRender() {
    // Görünme animasyonu: ilk açılışta kaydırdıkça; dil değişiminde hemen görünür
    var items = document.querySelectorAll(".reveal");
    if (revealObserver) revealObserver.disconnect();
    if (!firstRender || reducedMotion.matches || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
    } else {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-visible"); revealObserver.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      items.forEach(function (el) { revealObserver.observe(el); });
    }

    // Menüde aktif bölümü vurgula
    if (navObserver) navObserver.disconnect();
    var links = document.querySelectorAll(".site-nav a");
    if ("IntersectionObserver" in window) {
      navObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) {
            a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id));
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main .section:not([hidden]), main .hero").forEach(function (s) { navObserver.observe(s); });
    }

    setupCounters();
    updateProgress();
    firstRender = false;
  }

  function setupMenu() {
    var btn = document.getElementById("menu-toggle"), nav = document.getElementById("site-nav");
    function close() { nav.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); }
    btn.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".site-header")) close();
    });
  }

  function setupHeaderShadow() {
    var header = document.querySelector(".site-header");
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 5. SAYAÇLAR, EĞİTİM ÇUBUĞU, PROJELER, FORM ---------- */

  // Sayaç: değer sayıysa (örn. "12" ya da "12+") görünür olunca 0'dan sayar
  function setupCounters() {
    var els = document.querySelectorAll("[data-count]");
    els.forEach(function (el) {
      var m = /^(\d+)(.*)$/.exec(el.getAttribute("data-count").trim());
      if (!m) return;                                 // yer tutucu: olduğu gibi kalır
      var target = +m[1], suffix = m[2];
      if (!firstRender || reducedMotion.matches || !("IntersectionObserver" in window)) { el.textContent = target + suffix; return; }
      el.textContent = "0" + suffix;
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        var start = performance.now(), dur = 1100;
        (function step(now) {
          var p = Math.min(1, (now - start) / dur), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(start);
      }, { threshold: .6 });
      io.observe(el);
    });
  }

  // "YYYY-AA-GG" → Date; geçersizse null
  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  // Eğitim ilerlemesi: yüzde ve kalan gün otomatik
  function updateProgress() {
    var fill = document.getElementById("edu-fill");
    if (!fill) return;
    var cfg = C.about.progress, bar = document.getElementById("edu-bar");
    var pctEl = document.getElementById("edu-percent"), rem = document.getElementById("edu-remaining"), dates = document.getElementById("edu-dates");
    var start = parseDate(cfg.start), end = parseDate(cfg.end);

    if (!start || !end || end <= start) {
      bar.classList.add("is-empty");
      pctEl.innerHTML = '<span class="ph" style="font-size:.9rem;font-family:var(--font-body);font-weight:500">%[BURAYA]</span>';
      dates.textContent = ui("progressMissing");
      rem.textContent = "";
      bar.setAttribute("aria-valuenow", "0");
      return;
    }
    var now = new Date(), total = end - start;
    var pct = Math.max(0, Math.min(100, ((now - start) / total) * 100));
    var days = Math.ceil((end - now) / 864e5);
    var fmt = function (d) { return d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); };

    bar.classList.remove("is-empty");
    bar.setAttribute("aria-valuenow", String(Math.round(pct)));
    pctEl.textContent = "%" + Math.floor(pct);
    if (lang === "en") pctEl.textContent = Math.floor(pct) + "%";
    dates.textContent = fmt(start) + " — " + fmt(end);
    rem.textContent = now < start ? ui("progressNotStarted") : days <= 0 ? ui("progressFinished") : days + " " + ui("daysLeft");
    // İlk açılışta çubuk, ekrana girdiği anda 0'dan yavaşça dolsun.
    // Dil değişiminde ya da hareket azaltma açıkken animasyonsuz.
    var setWidth = function () { fill.style.width = pct + "%"; };
    if (!firstRender || reducedMotion.matches || !("IntersectionObserver" in window)) {
      fill.style.transition = "none";
      setWidth();
      return;
    }
    fill.style.width = "0";
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      setTimeout(setWidth, 250);        // kart belirdikten hemen sonra başla
    }, { threshold: .6 });
    io.observe(bar);
  }

  // Proje filtresi (olay devri: bölüm yeniden çizilse de çalışır)
  function setupProjects() {
    document.addEventListener("click", function (e) {
      var f = e.target.closest(".filter-btn");
      if (f) {
        currentFilter = f.getAttribute("data-filter");
        document.querySelectorAll(".filter-btn").forEach(function (b) { b.setAttribute("aria-pressed", String(b === f)); });
        document.querySelectorAll(".project-card").forEach(function (card) {
          card.hidden = currentFilter !== "all" && card.getAttribute("data-category") !== currentFilter;
        });
        return;
      }
      var open = e.target.closest("[data-project]");
      if (open) { openProject(+open.getAttribute("data-project"), open); return; }

      // Yer tutucu linkler hiçbir yere gitmesin
      if (e.target.closest(".is-ph-link")) e.preventDefault();
    });
  }

  // Proje detay penceresi (native <dialog>: odak tuzağı ve Esc kendiliğinden çalışır)
  function openProject(i, opener) {
    var p = C.projects.items[i], dialog = document.getElementById("project-modal");
    var slot = dialog.querySelector('[data-slot="modal"]');
    var features = (p.features || []).filter(function (f) { return filled(t(f)); });
    var gallery = showImages ? (p.gallery || []).filter(function (g) { return filled(themeSrc(g.src)); }) : [];
    var block = function (title, body) { return '<section class="modal-block"><h3>' + esc(title) + "</h3>" + body + "</section>"; };

    slot.innerHTML =
      '<header class="modal-head"><div><div class="project-top"><p class="project-cat">' + h(categoryLabel(p.category)) + "</p>" + statusBadge(p) + '</div><h2 id="modal-title">' + h(p.title) + "</h2></div>" +
        '<button type="button" class="icon-btn" data-close aria-label="' + esc(ui("close")) + '">' + icon("close") + "</button></header>" +
      '<div class="modal-body">' +
        (gallery.length ? '<div class="gallery' + (p.galleryStyle === "phone" ? " gallery-phone" : "") + '" id="modal-gallery"></div>' : "") +
        '<p class="modal-summary">' + h(p.summary) + "</p>" +
        // Henüz doldurulmamış ([BURAYA ...]) alanlar pencerede gösterilmez
        '<div class="modal-cols">' +
          (filled(t(p.problem)) ? block(ui("problem"), "<p>" + h(p.problem) + "</p>") : "") +
          (filled(t(p.solution)) ? block(ui("solution"), "<p>" + h(p.solution) + "</p>") : "") +
          (features.length ? block(ui("features"), '<ul class="bullets">' + features.map(function (f) { return "<li>" + h(f) + "</li>"; }).join("") + "</ul>") : "") +
          (filled(t(p.learnings)) ? block(ui("learnings"), "<p>" + h(p.learnings) + "</p>") : "") +
        "</div>" +
        block(ui("techUsed"), tags(p.tech)) +
        (t(p.note) ? '<p class="project-note">' + icon("lock") + "<span>" + h(p.note) + "</span></p>" : "") +
        '<div class="modal-links">' +
          (p.github ? link(p.github, icon("github") + "<span>" + esc(ui("code")) + "</span>", "btn") : "") +
          (p.demo ? link(p.demo, icon("external") + "<span>" + esc(ui("demo")) + "</span>", "btn btn-primary") : "") +
        "</div>" +
      "</div>";

    if (gallery.length) activeCarousel = window.Carousel.create(slot.querySelector("#modal-gallery"), gallery, {
      autoplay: C.settings.galleryAutoplay,
      interval: C.settings.galleryInterval,
      labels: { gallery: ui("gallery"), prev: ui("prev"), next: ui("next"), goTo: ui("goTo") },
      icons: { left: icon("left"), right: icon("right") },
      srcOf: function (img) { return themeSrc(img.src); },
      renderMedia: function (img) { return media(img.src, img.alt); }
    });

    dialog.showModal();
    dialog.scrollTop = 0;

    var onClose = function () {
      if (activeCarousel) { activeCarousel.destroy(); activeCarousel = null; }
      dialog.removeEventListener("close", onClose);
      if (opener) opener.focus();
    };
    dialog.addEventListener("close", onClose);
  }

  function setupModal() {
    var dialog = document.getElementById("project-modal");
    dialog.addEventListener("click", function (e) {
      // Kapat butonu ya da pencerenin dışındaki karartılmış alan
      if (e.target.closest("[data-close]") || e.target === dialog) dialog.close();
    });
  }

  // E-postayı kopyala
  function setupCopy() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("#copy-email");
      if (!btn) return;
      var done = function () {
        btn.innerHTML = icon("check");
        btn.setAttribute("aria-label", ui("copied"));
        btn.title = ui("copied");
        setTimeout(function () { btn.innerHTML = icon("copy"); btn.setAttribute("aria-label", ui("copyEmail")); btn.title = ui("copyEmail"); }, 1800);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(P.email).then(done, function () {});
      else {
        // Eski tarayıcılar için yedek yöntem
        var ta = document.createElement("textarea");
        ta.value = P.email; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); done(); } catch (err) {}
        ta.remove();
      }
    });
  }

  // İletişim formu → Formspree
  function setupForm() {
    document.addEventListener("submit", function (e) {
      var form = e.target;
      if (form.id !== "contact-form") return;
      e.preventDefault();
      var status = document.getElementById("form-status");
      status.className = "form-status";
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (!filled(C.contact.formspreeId)) {
        status.textContent = ui("formNotReady");
        status.classList.add("err");
        return;
      }
      var btn = form.querySelector("[type=submit]");
      btn.disabled = true;
      status.textContent = ui("formSending");
      fetch("https://formspree.io/f/" + encodeURIComponent(C.contact.formspreeId), {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.textContent = ui("formSent");
        status.classList.add("ok");
      }).catch(function () {
        status.textContent = ui("formError");
        status.classList.add("err");
      }).finally(function () { btn.disabled = false; });
    });
  }

  /* ---------- BAŞLAT ---------- */
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLanguage(b.getAttribute("data-lang")); });
  });
  var themeBtn = document.getElementById("theme-toggle");
  themeBtn.addEventListener("click", function () {
    applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });
  // Kullanıcı seçim yapmadıysa sistem teması değişince takip et
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    if (!load(KEYS.theme)) applyTheme(e.matches ? "dark" : "light", false);
  });

  applyTheme(root.getAttribute("data-theme") || "light", false);
  if (!isNotFound) {
    setupMenu();
    setupHeaderShadow();
    setupProjects();
    setupModal();
    setupCopy();
    setupForm();
  }
  applyLanguage(getInitialLanguage());
})();
