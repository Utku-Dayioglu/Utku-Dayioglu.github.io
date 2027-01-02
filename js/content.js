/* =====================================================================
   content.js — SİTENİN TÜM İÇERİĞİ BURADA
   ---------------------------------------------------------------------
   Siteyi doldurmak için SADECE bu dosyayı düzenlemen yeterli.
   HTML'e dokunmana gerek yok.

   KURALLAR (kısa):
   • Metinler iki dilli yazılır:  { tr: "Türkçe", en: "English" }
     Tek bir düz metin ("Python" gibi) yazarsan iki dilde de aynı görünür.
   • Boş bırakılan alanlar ("" ya da []) sitede görünmez. Doldurunca kendiliğinden çıkar.
   • Görsel alanı boş ("") bırakılırsa o görsel sitede hiç görünmez.
     Görselleri assets/images/ klasörüne koy, yolunu "assets/images/dosya.jpg" diye yaz.
     Görsel açık/koyu temaya göre değişsin istersen iki yol ver:
     { light: "assets/images/acik.webp", dark: "assets/images/koyu.webp" }
   • Bir bölümü gizlemek için aşağıdaki "sections" içinde true → false yap.
   • Tırnak (") ve virgüllere (,) dikkat: biri eksik kalırsa site boş görünür.
   ===================================================================== */

window.CONTENT = {

  /* ---------- 1) GENEL AYARLAR ---------- */
  settings: {
    showImages: true,           // false = tüm fotoğraf/görselleri gizle. Yolu boş ("") olan görseller zaten görünmez.
    showSkillLevels: true,      // Yeteneklerin yanındaki seviye noktaları (true = göster, false = gizle)
    galleryAutoplay: false,     // Proje galerisi kendiliğinden kaysın mı?
    galleryInterval: 5000,      // Otomatik kaymada her görselin bekleme süresi (milisaniye)
    defaultLanguage: "auto"     // "auto" = tarayıcı diline göre, ya da "tr" / "en"
  },

  /* ---------- 2) BÖLÜMLERİ AÇ / KAPAT (tek satırla gizle) ---------- */
  sections: {
    about: true,
    skills: false,       // şimdilik gizli
    experience: true,
    education: true,
    projects: true,
    achievements: false, // şimdilik gizli (sertifika eklenince true yap)
    blog: false,         // şimdilik gizli (Medium yazısı olunca true yap)
    contact: true
  },

  /* ---------- 3) SEKME BAŞLIĞI ----------
     (Not: Google ve paylaşım önizlemeleri için index.html <head> içindeki
      meta etiketlerini de doldur.) */
  meta: {
    title: { tr: "Utku Dayıoğlu — Portfolyo", en: "Utku Dayıoğlu — Portfolio" }
  },

  /* ---------- 4) KİŞİSEL BİLGİLER (Hero + iletişim) ---------- */
  profile: {
    logoText: "",                                    // Sol üstteki marka yazısı ("" = gösterme)
    name: "Utku Dayıoğlu",
    greeting: { tr: "Merhaba, ben", en: "Hi, I'm" },
    title: { tr: "Bilgisayar Mühendisliği Öğrencisi", en: "Computer Engineering Student" },
    intro: {
      tr: "Bilgisayar mühendisliği son sınıf öğrencisiyim. Aktif olarak HSD MAKÜ bünyesinde Proje Geliştirme Komitesi'nde görev alıyorum.",
      en: "I'm a final-year computer engineering student, currently serving on the Project Development Committee at HSD MAKÜ."
    },
    status: { tr: "İş arıyorum", en: "Looking for job opportunities" },   // "" = gösterme
    photo: "",                                       // Örn. "assets/images/profil.jpg" (dikey, 4:5)
    photoAlt: { tr: "Utku Dayıoğlu'nun fotoğrafı", en: "Photo of Utku Dayıoğlu" },
    email: "utkudayioglu61@gmail.com",
    github: "https://github.com/Utku-Dayioglu",
    linkedin: "https://www.linkedin.com/in/utkudayioglu/",
    location: "",                                    // "" = iletişimde konum gösterilmez
    cv: ""                                            // İstersen CV linki; boşsa buton görünmez
  },

  /* ---------- 5) HAKKIMDA ---------- */
  about: {
    // Her { } bir paragraf. Şimdilik üstteki tanıtımla aynı; sonra genişletebilirsin.
    bio: [
      {
        tr: "Bilgisayar mühendisliği son sınıf öğrencisiyim. Aktif olarak HSD MAKÜ bünyesinde Proje Geliştirme Komitesi'nde görev alıyorum.",
        en: "I'm a final-year computer engineering student, currently serving on the Project Development Committee at HSD MAKÜ."
      }
    ],
    // İlgi alanları ve hedefler. Boş liste [] bırakılırsa bu kısım hiç görünmez.
    interests: [],
    goals: [],
    // Sayaç kartları (büyük sayı + kısa yazı). Boş liste [] = gösterilmez.
    // Örnek: { value: "12", label: { tr: "Proje", en: "Projects" } }
    stats: [],
    // Eğitim ilerleme çubuğu. Tarih biçimi: "YYYY-AA-GG" (örn. "2024-09-30").
    // Yüzde ve kalan gün otomatik hesaplanır.
    progress: {
      show: true,
      label: { tr: "Mezuniyete giden yol", en: "Road to graduation" },
      start: "2023-10-02",
      end: "2027-06-18"
    }
  },

  /* ---------- 6) YETENEKLER ----------
     Kategori adlarını da değiştirebilirsin. level: 1-5 arası (seviye noktaları için).
     Örnek: { category: { tr: "Diller", en: "Languages" }, icon: "code", items: [{ name: "Python", level: 3 }] }
     Doldurunca yukarıdaki sections.skills satırını true yap. */
  skills: [],

  /* ---------- 7) DENEYİM (zaman çizelgesi, yeniden eskiye) ---------- */
  // location boş ("") bırakılırsa görünmez.
  experience: [
    {
      company: { tr: "MAKÜ Bilgi İşlem Daire Başkanlığı", en: "MAKÜ Department of Information Technologies" },
      role: { tr: "Stajyer", en: "Intern" },
      date: { tr: "Temmuz – Ağustos 2026 · 30 gün", en: "Jul – Aug 2026 · 30 days" },
      location: "",
      bullets: [
        {
          tr: "Flutter ile beslenme takibi yapan bir mobil uygulama olan Beslenme Sayacı'nı geliştirdim.",
          en: "Developed Beslenme Sayacı, a nutrition-tracking mobile app built with Flutter."
        }
      ],
      tech: ["Flutter"]
    }
  ],

  /* ---------- 8) EĞİTİM ----------
     gpa boş ("") bırakılırsa görünmez. thesis için show: false yaparsan gizlenir. */
  education: [
    {
      school: { tr: "Mehmet Akif Ersoy Üniversitesi", en: "Mehmet Akif Ersoy University" },
      department: { tr: "Bilgisayar Mühendisliği", en: "Computer Engineering" },
      degree: { tr: "Lisans · Son sınıf", en: "Bachelor's degree · Final year" },
      period: { tr: "Ekim 2023 – Haziran 2027", en: "Oct 2023 – Jun 2027" },
      gpa: "",          // "" = gösterilmez
      courses: [],      // boş liste = "Önemli dersler" gösterilmez
      thesis: {
        show: true,
        title: { tr: "LLM Destekli Antrenman Programı Üreticisi", en: "LLM-Powered Workout Program Generator" },
        text: {
          tr: "Kendi eğittiğim 4 milyar parametreli dil modeliyle haftalık antrenman programı yazan bir uygulama. Python'la geliştirdiğim doğrulayıcı kuralları kontrol edip hataları düzeltmesi için modele geri veriyor. Geliştirme sürüyor.",
          en: "An app that writes weekly training programs with a 4-billion-parameter language model I fine-tuned. A rule-based validator I built in Python checks each program and sends any errors back to the model to fix. Currently in development."
        },
        link: ""
      }
    }
  ],

  /* ---------- 9) PROJELER ----------
     categories: filtre butonları. Her projenin "category" alanı buradaki bir "id" ile eşleşmeli.
     status: "done" = Tamamlandı, "ongoing" = Devam ediyor (kartta rozet olarak görünür).
     note:   kartın altında küçük not (örn. reponun henüz paylaşılmadığı). "" = gösterme.
     github / demo: "" bırakılırsa buton görünmez.
     gallery: detay penceresindeki görseller.
       src   → görsel yolu ("" ise görsel görünmez)
       color → isteğe bağlı arka plan rengi (örn. "#2F6F73"). Boşsa görselden otomatik hesaplanır.
     galleryStyle: "phone" → dikey telefon ekran görüntüleri için. Yazmazsan görseller 16:9 gösterilir.
     Yeni proje eklemek için bir { ... } bloğunu kopyalayıp virgülle ekle. */
  projects: {
    categories: [
      { id: "mobil", label: { tr: "Mobil", en: "Mobile" } },
      { id: "yapay-zeka", label: { tr: "Yapay Zekâ", en: "AI" } },
      { id: "web", label: { tr: "Web", en: "Web" } }
    ],
    items: [
      {
        title: { tr: "Beslenme Sayacı", en: "Beslenme Sayacı (Nutrition Tracker)" },
        category: "mobil",
        status: "done",
        image: { light: "assets/images/beslenme-sayaci/kapak-acik.webp", dark: "assets/images/beslenme-sayaci/kapak-koyu.webp" },   // Kart görseli, 16:9
        summary: {
          tr: "Günlük kalori ve makro besin takibi yapan Android uygulaması. Staj projem olarak geliştirdim. Üyelik ve internet gerektirmiyor, kayıtlar yalnızca telefonda duruyor.",
          en: "An Android app for tracking daily calories and macros. I developed it as my internship project. No account or internet needed; records stay only on the phone."
        },
        tech: ["Flutter", "Dart", "SQLite", "Drift ORM"],
        github: "https://github.com/Utku-Dayioglu/beslenme-sayaci",
        demo: "",
        note: "",
        problem: "",
        solution: "",
        features: [
          { tr: "Günlük kalori, protein, karbonhidrat ve yağ takibi; takvimden gün seçme", en: "Daily calorie, protein, carb and fat tracking, with a calendar to pick any day" },
          { tr: "11 kategoride 675 besin; arama, marka ve porsiyon seçimi", en: "675 foods in 11 categories, with search, brand and portion selection" },
          { tr: "85 hazır menü ve kişisel menü oluşturma", en: "85 ready-made menus, plus custom menus" },
          { tr: "Yağ oranına ve aktiviteye göre kalori hedefi hesaplama", en: "Calorie target calculator based on body fat and activity" },
          { tr: "Yağ oranı, beden kitle indeksi, ideal kilo aralığı ve ölçüm geçmişi", en: "Body fat, BMI, ideal weight range and measurement history" },
          { tr: "3 tasarım ve 8 renk; açık ve koyu mod", en: "3 layouts and 8 colors, in light and dark mode" }
        ],
        learnings: "",
        galleryStyle: "phone",                       // dikey telefon ekran görüntüleri
        gallery: [
          { src: { light: "assets/images/beslenme-sayaci/ekran-1-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-1-koyu.webp" }, alt: { tr: "Günlük ekranı: kalan kalori ve makrolar", en: "Daily log: remaining calories and macros" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-2-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-2-koyu.webp" }, alt: { tr: "Besin ekleme: kategoriler", en: "Adding food: categories" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-3-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-3-koyu.webp" }, alt: { tr: "Besin ekleme: peynir çeşitleri", en: "Adding food: cheese varieties" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-4-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-4-koyu.webp" }, alt: { tr: "Hazır menüler", en: "Ready-made menus" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-5-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-5-koyu.webp" }, alt: { tr: "Menü detayı: porsiyon ve malzemeler", en: "Menu details: servings and ingredients" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-6-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-6-koyu.webp" }, alt: { tr: "Vücut ölçümleri ve geçmişi", en: "Body measurements and history" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-7-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-7-koyu.webp" }, alt: { tr: "Görünüm seçimi: tasarım ve renk", en: "Appearance: layout and color" } },
          { src: { light: "assets/images/beslenme-sayaci/ekran-8-acik.webp", dark: "assets/images/beslenme-sayaci/ekran-8-koyu.webp" }, alt: { tr: "Günlük ekranı, Pano tasarımı", en: "Daily log, Board layout" } }
        ]
      },
      {
        title: { tr: "LLM Destekli Antrenman Programı Üreticisi", en: "LLM-Powered Workout Program Generator" },
        category: "yapay-zeka",
        status: "ongoing",
        image: { light: "assets/images/antrenman-programi/3-hafta-acik.webp", dark: "assets/images/antrenman-programi/3-hafta-koyu.webp" },   // site temasına göre değişir
        summary: {
          tr: "Bitirme tezim. Haftalık antrenman programını kendi eğittiğim 4 milyar parametreli dil modeli yazıyor. Python'la geliştirdiğim doğrulayıcı kuralları kontrol edip hataları düzeltmesi için modele geri veriyor.",
          en: "My bachelor's thesis. A 4-billion-parameter language model that I fine-tuned writes the weekly training program. A rule-based validator I built in Python checks it and sends any errors back to the model to fix."
        },
        tech: ["Python", "PyTorch", "LoRA", "Hugging Face", "Ollama", "Gradio", { tr: "Kural tabanlı doğrulayıcı", en: "Rule-based validator" }, "pytest"],
        github: "",
        demo: "",
        note: { tr: "GitHub reposu henüz paylaşılmadı.", en: "The GitHub repository hasn't been published yet." },
        problem: "",
        solution: {
          tr: "Üretilen program, kas dinlenmesi ve haftalık set sınırı kurallarına uygunluk açısından kural tabanlı bir doğrulayıcıyla kontrol ediliyor.",
          en: "The generated program is checked by a rule-based validator for muscle recovery and weekly set-limit rules."
        },
        features: [],
        learnings: "",
        gallery: [
          { src: { light: "assets/images/antrenman-programi/3-hafta-acik.webp", dark: "assets/images/antrenman-programi/3-hafta-koyu.webp" },
            alt: { tr: "Haftalık program ve günlerin kas haritaları", en: "Weekly program with a muscle map for each day" } },
          { src: { light: "assets/images/antrenman-programi/4-gun-acik.webp", dark: "assets/images/antrenman-programi/4-gun-koyu.webp" },
            alt: { tr: "Bir günün hareketleri, setleri ve çalışan kasları", en: "One day's exercises, sets and trained muscles" } },
          { src: { light: "assets/images/antrenman-programi/2-program-yaziliyor-acik.webp", dark: "assets/images/antrenman-programi/2-program-yaziliyor-koyu.webp" },
            alt: { tr: "Model programı yazarken canlı taslak", en: "Live draft while the model writes the program" } },
          { src: { light: "assets/images/antrenman-programi/5-hareket-degistir-acik.webp", dark: "assets/images/antrenman-programi/5-hareket-degistir-koyu.webp" },
            alt: { tr: "Bir hareketin yerine kurallara uyan seçenekler", en: "Rule-compliant alternatives for an exercise" } },
          { src: { light: "assets/images/antrenman-programi/1-karsilama-acik.webp", dark: "assets/images/antrenman-programi/1-karsilama-koyu.webp" },
            alt: { tr: "Karşılama ekranı", en: "Welcome screen" } }
        ]
      },
      {
        title: { tr: "Clash Royale Meta Analizörü ve Deste Asistanı", en: "Clash Royale Meta Analyzer & Deck Assistant" },
        category: "web",
        status: "ongoing",
        image: { light: "assets/images/clash-royale/kapak-acik.webp?v=2", dark: "assets/images/clash-royale/kapak-koyu.webp?v=2" },
        summary: {
          tr: "Supercell API üzerinden dünya sıralamasındaki en iyi oyuncuların güncel meta destelerini çeken, oyuncunun kart envanteriyle eşleştirip yükseltme maliyetlerini hesaplayan bir web sitesi.",
          en: "A website that pulls the current meta decks of the world's top-ranked players through the Supercell API and matches them with the player's card inventory to calculate upgrade costs."
        },
        tech: ["Python", "FastAPI", "SQLite", "Jinja2", "JavaScript"],
        github: "https://github.com/Utku-Dayioglu/Clash-Royale-Deste-Asistani",
        demo: "",
        note: "",
        problem: {
          tr: "İnternetteki güçlü desteler çoğu zaman oyuncunun kart seviyelerine ya da açtığı evrim ve kahramanlara uymuyor.",
          en: "Strong decks found online often don't fit a player's card levels or the evolutions and heroes they have unlocked."
        },
        solution: {
          tr: "Güncel desteler oyuncunun hesabıyla karşılaştırılıyor; şu an hangi desteleri oynayabileceği ve hangi kartı yükseltirse yeni bir deste açılacağı gösteriliyor.",
          en: "Current decks are compared with the player's account to show which decks they can play now and which card upgrade would unlock a new one."
        },
        features: [
          { tr: "Kart seviyeleri, eksik kart ve altın miktarı, evrim ve kahraman durumu", en: "Card levels, missing cards and gold, evolution and hero status" },
          { tr: "Hesaba göre deste önerileri", en: "Deck recommendations based on the player's account" },
          { tr: "Üst sıradaki oyuncuların maçlarından çıkarılan güncel desteler", en: "Current decks drawn from top-ranked players' matches" },
          { tr: "Deste karşılaştırma ve eşleşmeler", en: "Deck comparison and matchups" },
          { tr: "Profil, son maçlar ve klan sayfası", en: "Profile, recent matches and clan page" }
        ],
        learnings: "",
        gallery: [
          { src: { light: "assets/images/clash-royale/oyuncu-analizi-acik.webp?v=2", dark: "assets/images/clash-royale/oyuncu-analizi-koyu.webp?v=2" }, alt: { tr: "Oyuncu analizi: kart seviyeleri ve eksikler", en: "Player analysis: card levels and what's missing" } },
          { src: { light: "assets/images/clash-royale/deste-onerileri-acik.webp?v=2", dark: "assets/images/clash-royale/deste-onerileri-koyu.webp?v=2" }, alt: { tr: "Hesaba göre deste önerileri", en: "Deck recommendations for the player's account" } },
          { src: { light: "assets/images/clash-royale/meta-listesi-acik.webp?v=2", dark: "assets/images/clash-royale/meta-listesi-koyu.webp?v=2" }, alt: { tr: "Güncel meta destelerin listesi", en: "List of current meta decks" } }
        ]
      }
    ]
  },

  /* ---------- 10) BAŞARILAR VE SERTİFİKALAR ----------
     verify: doğrulama linki. Boş ("") bırakırsan buton görünmez.
     Örnek: { title: { tr: "...", en: "..." }, issuer: "...", date: "...", verify: "", icon: "award" } */
  achievements: [],

  /* ---------- 11) BLOG / NOTLAR (sections.blog = false ile gizlenir) ----------
     Örnek: { title: { tr: "...", en: "..." }, date: "...", excerpt: { tr: "...", en: "..." }, tags: ["..."], image: "", link: "https://..." } */
  blog: [],

  /* ---------- 12) İLETİŞİM ----------
     formspreeId: formspree.io'da form oluşturunca verilen kod (örn. "xyzabcd").
     Doldurulmadıkça iletişim formu sitede görünmez. */
  contact: {
    intro: {
      tr: "İş fırsatları, projeler ya da sadece merhaba demek için bana yazabilirsin.",
      en: "Feel free to reach out about job opportunities, projects, or just to say hello."
    },
    formspreeId: ""
  },

  /* ---------- 13) ARAYÜZ YAZILARI ----------
     Menü, buton ve başlık metinleri. Bunlar seninle ilgili bilgi değil, sitenin kendi yazıları;
     istersen değiştirebilirsin. */
  ui: {
    nav: {
      about: { tr: "Hakkımda", en: "About" },
      skills: { tr: "Yetenekler", en: "Skills" },
      experience: { tr: "Deneyim", en: "Experience" },
      education: { tr: "Eğitim", en: "Education" },
      projects: { tr: "Projeler", en: "Projects" },
      achievements: { tr: "Sertifikalar", en: "Certificates" },
      blog: { tr: "Notlar", en: "Notes" },
      contact: { tr: "İletişim", en: "Contact" }
    },
    heads: {
      about: { eyebrow: { tr: "Hakkımda", en: "About" }, title: { tr: "Kısaca ben", en: "A little about me" } },
      skills: { eyebrow: { tr: "Yetenekler", en: "Skills" }, title: { tr: "Kullandığım araçlar", en: "What I work with" } },
      experience: { eyebrow: { tr: "Deneyim", en: "Experience" }, title: { tr: "Çalıştığım yerler", en: "Where I've worked" } },
      education: { eyebrow: { tr: "Eğitim", en: "Education" }, title: { tr: "Okul ve bitirme tezi", en: "School and thesis" } },
      projects: { eyebrow: { tr: "Projeler", en: "Projects" }, title: { tr: "Geliştirdiklerim", en: "What I've built" } },
      achievements: { eyebrow: { tr: "Başarılar", en: "Achievements" }, title: { tr: "Sertifikalar ve başarılar", en: "Certificates and awards" } },
      blog: { eyebrow: { tr: "Notlar", en: "Notes" }, title: { tr: "Yazdıklarım", en: "Writing" } },
      contact: { eyebrow: { tr: "İletişim", en: "Contact" }, title: { tr: "Birlikte çalışalım", en: "Let's work together" } }
    },
    skip: { tr: "İçeriğe geç", en: "Skip to content" },
    menu: { tr: "Menü", en: "Menu" },
    themeToggle: { tr: "Temayı değiştir", en: "Toggle theme" },
    langLabel: { tr: "Dil seçimi", en: "Language" },
    seeProjects: { tr: "Projelerimi gör", en: "See my projects" },
    getInTouch: { tr: "İletişime geç", en: "Get in touch" },
    downloadCv: { tr: "CV'yi indir", en: "Download CV" },
    interests: { tr: "İlgi alanları", en: "Interests" },
    goals: { tr: "Hedefler", en: "Goals" },
    progressDone: { tr: "tamamlandı", en: "complete" },
    daysLeft: { tr: "gün kaldı", en: "days left" },
    progressFinished: { tr: "Tamamlandı", en: "Completed" },
    progressNotStarted: { tr: "Henüz başlamadı", en: "Not started yet" },
    progressMissing: { tr: "Başlangıç ve bitiş tarihini content.js'e girince yüzde ve kalan gün otomatik hesaplanır.", en: "Enter start and end dates in content.js to calculate this automatically." },
    levelLabel: { tr: "Seviye", en: "Level" },
    techUsed: { tr: "Kullanılan teknolojiler", en: "Technologies" },
    period: { tr: "Dönem", en: "Period" },
    gpa: { tr: "Not ortalaması", en: "GPA" },
    courses: { tr: "Önemli dersler", en: "Key courses" },
    thesis: { tr: "Bitirme tezi", en: "Graduation thesis" },
    filterAll: { tr: "Hepsi", en: "All" },
    statusDone: { tr: "Tamamlandı", en: "Completed" },
    statusOngoing: { tr: "Devam ediyor", en: "In progress" },
    filterLabel: { tr: "Projeleri filtrele", en: "Filter projects" },
    details: { tr: "Detayları gör", en: "View details" },
    code: { tr: "Kod", en: "Code" },
    demo: { tr: "Canlı demo", en: "Live demo" },
    problem: { tr: "Problem", en: "Problem" },
    solution: { tr: "Çözüm", en: "Solution" },
    features: { tr: "Öne çıkan özellikler", en: "Key features" },
    learnings: { tr: "Öğrendiklerim", en: "What I learned" },
    gallery: { tr: "Proje görselleri", en: "Project images" },
    prev: { tr: "Önceki görsel", en: "Previous image" },
    next: { tr: "Sonraki görsel", en: "Next image" },
    goTo: { tr: "Görsele git", en: "Go to image" },
    close: { tr: "Kapat", en: "Close" },
    verify: { tr: "Doğrula", en: "Verify" },
    readMore: { tr: "Devamını oku", en: "Read more" },
    email: { tr: "E-posta", en: "Email" },
    location: { tr: "Konum", en: "Location" },
    copyEmail: { tr: "E-postayı kopyala", en: "Copy email" },
    copied: { tr: "Kopyalandı", en: "Copied" },
    formName: { tr: "Adın", en: "Your name" },
    formEmail: { tr: "E-posta adresin", en: "Your email" },
    formMessage: { tr: "Mesajın", en: "Your message" },
    formSend: { tr: "Mesajı gönder", en: "Send message" },
    formSending: { tr: "Gönderiliyor…", en: "Sending…" },
    formSent: { tr: "Teşekkürler, mesajın ulaştı.", en: "Thanks, your message was sent." },
    formError: { tr: "Mesaj gönderilemedi. Lütfen e-posta ile yaz.", en: "Couldn't send. Please email me instead." },
    formNotReady: { tr: "Form henüz bağlanmadı (content.js → formspreeId).", en: "Form isn't connected yet (content.js → formspreeId)." },
    quickLinks: { tr: "Hızlı linkler", en: "Quick links" },
    elsewhere: { tr: "Bağlantılar", en: "Elsewhere" },
    rights: { tr: "Tüm hakları saklıdır.", en: "All rights reserved." },
    backToTop: { tr: "Yukarı çık", en: "Back to top" },
    notFoundTitle: { tr: "Bu sayfa bulunamadı", en: "Page not found" },
    notFoundText: { tr: "Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.", en: "The page you're looking for may have moved or never existed." },
    notFoundBack: { tr: "Ana sayfaya dön", en: "Back to home" }
  }
};
