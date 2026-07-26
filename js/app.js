(function () {
  'use strict';

  let currentLang = localStorage.getItem('lang') || 'ar';
  let translations = {};

  // ===================== FALLBACK TRANSLATIONS =====================
  var FALLBACK = {
    ar: {
      nav: { logo: 'Arena X', about: 'من نحن', privacy: 'سياسة الخصوصية', download: 'تحميل' },
      hero: { badge: 'الإصدار V1.0', title: 'Arena X', subtitle: 'IPTV Streaming', desc: 'تطبيق بث IPTV متميز لأجهزة Android TV و Google TV والهواتف. أداء عالٍ، أمان متقدم، وتجربة مشاهدة سلسة.', downloadBtn: 'تحميل التطبيق', featuresBtn: 'المميزات' },
      stats: { size: 'حجم التطبيق', android: 'Android الإصدار', target: 'Target SDK' },
      features: { label: 'المميزات', title: 'لماذا Arena X؟', desc: 'مزيج من الأداء العالي، الأمان المتقدم، والتصميم الأنيق', items: [{ title: 'بث مباشر', desc: 'مئات قنوات IPTV بتقنية HLS و DASH مع Media3 ExoPlayer' }, { title: 'HLS / DASH', desc: 'يدعم HLS و DASH و MPEG-TS مع Media3 ExoPlayer للأداء العالي' }, { title: 'أمان متقدم', desc: 'Google Play Integrity، كشف التلاعب، حماية VPN، تسجيل آمن' }, { title: 'تحديثات ديناميكية', desc: 'قنوات محدثة من السيرفر تلقائياً بدون إعدادات يدوية' }, { title: 'ثيمات مزدوجة', desc: 'وضع داكن وفاتح مع تصميم أنيق يناسب جميع الأذواق' }, { title: 'EPG مدمج', desc: 'دليل إلكتروني للقنوات مع جدول البث المباشر والتذكيرات' }] },
      privacy: { label: 'الخصوصية', title: 'سياسة الخصوصية', intro: 'Arena X تحترم خصوصية مستخدميها. لا نقوم بجمع أي معلومات شخصية دون موافقتك الصريحة.', collectTitle: 'المعلومات التي نجمعها', collectItems: ['معرف الجهاز لتسجيل الدخول الآمن', 'إعدادات التطبيق المفضلة لديك', 'بيانات الأداء لتحسين التجربة'], useTitle: 'كيف نستخدم المعلومات', useItems: ['تحسين أداء التطبيق واستقراره', 'تخصيص تجربة المشاهدة', 'تفعيل المزامنة السحابية عبر الأجهزة'], security: 'الأمان: نستخدم Google Play Integrity وحماية متقدمة لضمان أمان بياناتك. لا نشارك معلوماتك مع أطراف ثالثة.' },
      download: { label: 'التحميل', title: 'مركز التحميل', desc: 'حمّل التطبيق الآن وابدأ تجربة مشاهدة استثنائية', card: { title: 'Arena X V1.0', subtitle: 'Android 10+ / API 29 — Target 36', size: 'الحجم', sizeVal: '~39 MB', version: 'الإصدار', versionVal: 'V1.0.0', updated: 'آخر تحديث', updatedVal: '2026', arch: 'المعماري', archVal: 'Universal', btn: 'تحميل من MediaFire' }, codeCard: { title: 'كود التحميل', subtitle: 'انسخ الكود واستخدمه داخل التطبيق', copyBtn: 'نسخ الكود', copied: 'تم نسخ الكود بنجاح', failed: 'فشل النسخ' } },
      telegram: { title: 'تواصل معنا', desc: 'للدعم والمساعدة عبر تيليجرام', btn: '@Arena_x_support' },
      footer: { copyright: '© 2026 Arena X. جميع الحقوق محفوظة.', about: 'من نحن', privacy: 'سياسة الخصوصية', download: 'التحميل' },
      statHero: { users: 'مستخدم نشط', channels: 'قناة مباشرة', servers: 'سيرفر' },
      theme: { light: 'وضع نهاري', dark: 'وضع ليلي' },
      language: 'اللغة'
    },
    en: {
      nav: { logo: 'Arena X', about: 'About', privacy: 'Privacy', download: 'Download' },
      hero: { badge: 'Version V1.0', title: 'Arena X', subtitle: 'IPTV Streaming', desc: 'A premium IPTV streaming application for Android TV, Google TV, and mobile devices. High performance, advanced security, and a smooth viewing experience.', downloadBtn: 'Download App', featuresBtn: 'Features' },
      stats: { size: 'App Size', android: 'Android Version', target: 'Target SDK' },
      features: { label: 'Features', title: 'Why Arena X?', desc: 'A blend of high performance, advanced security, and elegant design', items: [{ title: 'Live Streaming', desc: 'Hundreds of IPTV channels with HLS and DASH technology via Media3 ExoPlayer' }, { title: 'HLS / DASH', desc: 'Supports HLS, DASH, and MPEG-TS with Media3 ExoPlayer for high performance' }, { title: 'Advanced Security', desc: 'Google Play Integrity, tamper detection, VPN protection, secure device registration' }, { title: 'Dynamic Updates', desc: 'Server-updated channels automatically without any manual configuration' }, { title: 'Dual Themes', desc: 'Dark and light mode with an elegant design suitable for all tastes' }, { title: 'Built-in EPG', desc: 'Electronic program guide with live TV schedule and reminders' }] },
      privacy: { label: 'Privacy', title: 'Privacy Policy', intro: 'Arena X respects your privacy. We do not collect any personal information without your explicit consent.', collectTitle: 'Information We Collect', collectItems: ['Device ID for secure login', 'Your app preferences', 'Performance data to improve experience'], useTitle: 'How We Use Information', useItems: ['Improve app performance and stability', 'Personalize your viewing experience', 'Enable cloud sync across devices'], security: 'Security: We use Google Play Integrity and advanced protection to ensure your data is safe. We do not share your information with third parties.' },
      download: { label: 'Download', title: 'Download Center', desc: 'Download the app now and start an exceptional viewing experience', card: { title: 'Arena X V1.0', subtitle: 'Android 10+ / API 29 — Target 36', size: 'Size', sizeVal: '~39 MB', version: 'Version', versionVal: 'V1.0.0', updated: 'Updated', updatedVal: '2026', arch: 'Architecture', archVal: 'Universal', btn: 'Download from MediaFire' }, codeCard: { title: 'Download Code', subtitle: 'Copy the code and use it inside the app', copyBtn: 'Copy Code', copied: 'Code copied successfully', failed: 'Failed to copy' } },
      telegram: { title: 'Contact Us', desc: 'For support via Telegram', btn: '@Arena_x_support' },
      footer: { copyright: '© 2026 Arena X. All rights reserved.', about: 'About', privacy: 'Privacy', download: 'Download' },
      statHero: { users: 'Active Users', channels: 'Live Channels', servers: 'Servers' },
      theme: { light: 'Light Mode', dark: 'Dark Mode' },
      language: 'Language'
    },
    fr: {
      nav: { logo: 'Arena X', about: 'À propos', privacy: 'Confidentialité', download: 'Télécharger' },
      hero: { badge: 'Version V1.0', title: 'Arena X', subtitle: 'Streaming IPTV', desc: 'Une application de streaming IPTV premium pour Android TV, Google TV et mobiles. Haute performance, sécurité avancée et expérience de visionnage fluide.', downloadBtn: 'Télécharger', featuresBtn: 'Fonctionnalités' },
      stats: { size: 'Taille', android: 'Version Android', target: 'SDK cible' },
      features: { label: 'Fonctionnalités', title: 'Pourquoi Arena X ?', desc: 'Un mélange de haute performance, de sécurité avancée et de design élégant', items: [{ title: 'Streaming en direct', desc: 'Des centaines de chaînes IPTV avec les technologies HLS et DASH via Media3 ExoPlayer' }, { title: 'HLS / DASH', desc: 'Prend en charge HLS, DASH et MPEG-TS avec Media3 ExoPlayer pour des performances élevées' }, { title: 'Sécurité avancée', desc: 'Google Play Integrity, détection de falsification, protection VPN, enregistrement sécurisé' }, { title: 'Mises à jour dynamiques', desc: 'Chaînes mises à jour depuis le serveur automatiquement, sans configuration manuelle' }, { title: 'Thèmes doubles', desc: 'Mode sombre et clair avec un design élégant adapté à tous les goûts' }, { title: 'Guide EPG intégré', desc: 'Guide électronique des programmes avec horaire de diffusion en direct et rappels' }] },
      privacy: { label: 'Confidentialité', title: 'Politique de confidentialité', intro: 'Arena X respecte votre vie privée. Nous ne collectons aucune information personnelle sans votre consentement explicite.', collectTitle: 'Informations collectées', collectItems: ['Identifiant de l\'appareil pour une connexion sécurisée', 'Vos préférences d\'application', 'Données de performance pour améliorer l\'expérience'], useTitle: 'Utilisation des informations', useItems: ['Améliorer les performances et la stabilité', 'Personnaliser votre expérience de visionnage', 'Activer la synchronisation cloud entre appareils'], security: 'Sécurité : Nous utilisons Google Play Integrity et une protection avancée pour garantir la sécurité de vos données. Nous ne partageons pas vos informations avec des tiers.' },
      download: { label: 'Téléchargement', title: 'Centre de téléchargement', desc: 'Téléchargez l\'application maintenant et commencez une expérience de visionnage exceptionnelle', card: { title: 'Arena X V1.0', subtitle: 'Android 10+ / API 29 — Target 36', size: 'Taille', sizeVal: '~39 Mo', version: 'Version', versionVal: 'V1.0.0', updated: 'Mis à jour', updatedVal: '2026', arch: 'Architecture', archVal: 'Universelle', btn: 'Télécharger via MediaFire' }, codeCard: { title: 'Code de téléchargement', subtitle: 'Copiez le code et utilisez-le dans l\'application', copyBtn: 'Copier le code', copied: 'Code copié avec succès', failed: 'Échec de la copie' } },
      telegram: { title: 'Contactez-nous', desc: 'Pour obtenir de l\'aide via Telegram', btn: '@Arena_x_support' },
      footer: { copyright: '© 2026 Arena X. Tous droits réservés.', about: 'À propos', privacy: 'Confidentialité', download: 'Téléchargement' },
      statHero: { users: 'Utilisateurs actifs', channels: 'Chaînes en direct', servers: 'Serveurs' },
      theme: { light: 'Mode clair', dark: 'Mode sombre' },
      language: 'Langue'
    }
  };

  // ===================== DOM REFS =====================
  const html = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  const langOptions = document.querySelectorAll('.lang-option');
  const copyBtn = document.getElementById('copyBtn');
  const copyMsg = document.getElementById('copyMsg');
  const codeDisplay = document.getElementById('codeDisplay');

  // ===================== THEME =====================
  function setTheme(theme) {
    if (theme === 'dark') {
      html.setAttribute('data-theme', 'dark');
      themeIcon.textContent = '\uD83C\uDF19';
    } else {
      html.removeAttribute('data-theme');
      themeIcon.textContent = '\u2600\uFE0F';
    }
    localStorage.setItem('theme', theme);
    updateThemeLabel();
  }

  function updateThemeLabel() {
    var t = translations.theme;
    if (!t) return;
    var isDark = html.getAttribute('data-theme') === 'dark';
    themeToggle.setAttribute('title', isDark ? t.dark : t.light);
  }

  var savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  } else {
    setTheme('light');
  }

  themeToggle.addEventListener('click', function () {
    setTheme(html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  document.addEventListener('keydown', function (e) {
    if ((e.key === 't' || e.key === 'T') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      themeToggle.click();
    }
  });

  // ===================== DIRECTION =====================
  function setDirection(lang) {
    if (lang === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
      document.body.style.fontFamily = "'Cairo', -apple-system, sans-serif";
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', lang);
      document.body.style.fontFamily = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
    }
  }

  // ===================== I18N =====================
  function loadTranslations(lang) {
    var fb = FALLBACK[lang];
    if (fb) {
      translations = fb;
      return true;
    }
    return false;
  }

  function t(path) {
    var keys = path.split('.');
    var val = translations;
    for (var i = 0; i < keys.length; i++) {
      val = val && val[keys[i]];
      if (val === undefined) return path.split('.').pop();
    }
    return val !== undefined ? val : path.split('.').pop();
  }

  function switchLang(lang) {
    if (lang === currentLang) return;
    currentLang = lang;
    localStorage.setItem('lang', lang);

    loadTranslations(lang);
    setDirection(lang);
    applyTranslations();
    updateActiveLang();
    updateThemeLabel();
  }

  function applyTranslations() {
    setText('navLogo', t('nav.logo'));
    setText('navAbout', t('nav.about'));
    setText('navPrivacy', t('nav.privacy'));
    setText('navDownloadBtn', t('nav.download'));

    setText('heroBadge', t('hero.badge'));
    setText('heroTitle', t('hero.title'));
    setText('heroSubtitle', t('hero.subtitle'));
    setText('heroDesc', t('hero.desc'));
    setText('heroDownloadBtn', t('hero.downloadBtn'));
    setText('heroFeaturesBtn', t('hero.featuresBtn'));

    setText('statSize', t('stats.size'));
    setText('statAndroid', t('stats.android'));
    setText('statTarget', t('stats.target'));

    setText('featuresLabel', t('features.label'));
    setText('featuresTitle', t('features.title'));
    setText('featuresDesc', t('features.desc'));

    var fCards = document.querySelectorAll('.feature-card');
    var fData = t('features.items');
    if (fData && Array.isArray(fData)) {
      fCards.forEach(function (card, i) {
        var h3 = card.querySelector('h3');
        var p = card.querySelector('p');
        if (fData[i]) {
          if (h3) h3.textContent = fData[i].title;
          if (p) p.textContent = fData[i].desc;
        }
      });
    }

    setText('privacyLabel', t('privacy.label'));
    setText('privacyTitle', t('privacy.title'));
    setText('privacyIntro', t('privacy.intro'));
    setText('privacyCollectTitle', t('privacy.collectTitle'));

    var cItems = document.querySelectorAll('#privacyCollect li');
    var cData = t('privacy.collectItems');
    if (cData && Array.isArray(cData)) {
      cItems.forEach(function (li, i) {
        if (cData[i]) li.textContent = cData[i];
      });
    }

    setText('privacyUseTitle', t('privacy.useTitle'));

    var uItems = document.querySelectorAll('#privacyUse li');
    var uData = t('privacy.useItems');
    if (uData && Array.isArray(uData)) {
      uItems.forEach(function (li, i) {
        if (uData[i]) li.textContent = uData[i];
      });
    }

    setText('privacySecurity', t('privacy.security'));

    setText('downloadLabel', t('download.label'));
    setText('downloadTitle', t('download.title'));
    setText('downloadDesc', t('download.desc'));
    setText('downloadCardTitle', t('download.card.title'));
    setText('downloadCardSub', t('download.card.subtitle'));
    setText('downloadSize', t('download.card.size'));
    setText('downloadSizeVal', t('download.card.sizeVal'));
    setText('downloadVersion', t('download.card.version'));
    setText('downloadVersionVal', t('download.card.versionVal'));
    setText('downloadUpdated', t('download.card.updated'));
    setText('downloadUpdatedVal', t('download.card.updatedVal'));
    setText('downloadArch', t('download.card.arch'));
    setText('downloadArchVal', t('download.card.archVal'));
    setText('downloadBtn', t('download.card.btn'));
    setText('codeCardTitle', t('download.codeCard.title'));
    setText('codeCardSub', t('download.codeCard.subtitle'));
    setText('codeCopyBtn', t('download.codeCard.copyBtn'));

    setText('telegramTitle', t('telegram.title'));
    setText('telegramDesc', t('telegram.desc'));
    setText('telegramBtn', t('telegram.btn'));

    setText('footerCopyright', t('footer.copyright'));
    setText('footerAbout', t('footer.about'));
    setText('footerPrivacy', t('footer.privacy'));
    setText('footerDownload', t('footer.download'));

    setText('statUsersLabel', t('statHero.users'));
    setText('statChannelsLabel', t('statHero.channels'));
    setText('statServersLabel', t('statHero.servers'));
  }

  function setText(id, val) {
    var el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  function updateActiveLang() {
    langOptions.forEach(function (opt) {
      var lang = opt.getAttribute('data-lang');
      if (lang === currentLang) {
        opt.classList.add('active');
      } else {
        opt.classList.remove('active');
      }
    });
    var btnText = document.getElementById('langBtnText');
    if (btnText) {
      btnText.textContent = currentLang === 'fr' ? 'FR' : currentLang === 'en' ? 'EN' : 'AR';
    }
  }

  // ===================== LANG DROPDOWN =====================
  langBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });

  document.addEventListener('click', function () {
    langDropdown.classList.remove('open');
  });

  langOptions.forEach(function (opt) {
    opt.addEventListener('click', function () {
      var lang = this.getAttribute('data-lang');
      if (lang !== currentLang) {
        switchLang(lang);
      }
      langDropdown.classList.remove('open');
    });
  });

  // ===================== STAT COUNTERS =====================
  function animateCounters() {
    var counters = document.querySelectorAll('.stat-hero-number');
    counters.forEach(function (el) {
      var target = parseInt(el.getAttribute('data-target'), 10);
      if (!target) return;
      var suffix = el.getAttribute('data-suffix') || '';
      var duration = 2000;
      var start = performance.now();

      function update(now) {
        var elapsed = now - start;
        var progress = Math.min(elapsed / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.floor(eased * target);
        el.textContent = (target >= 1000 ? current.toLocaleString() : current) + suffix;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target.toLocaleString() + suffix;
        }
      }
      requestAnimationFrame(update);
    });
  }

  var statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounters();
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  var statSection = document.getElementById('statHero');
  if (statSection) statObserver.observe(statSection);

  // ===================== COPY CODE =====================
  var code = codeDisplay ? codeDisplay.textContent.replace(/\s/g, '') : '6501754';

  copyBtn.addEventListener('click', async function () {
    try {
      await navigator.clipboard.writeText(code);
      copyMsg.textContent = '\u2713 ' + t('download.codeCard.copied');
      copyMsg.className = 'copy-msg';
      copyMsg.style.color = 'var(--green)';
      setTimeout(function () { copyMsg.className = 'copy-msg hidden'; }, 2000);
    } catch (e) {
      copyMsg.textContent = '\u2717 ' + t('download.codeCard.failed');
      copyMsg.className = 'copy-msg';
      copyMsg.style.color = 'var(--red)';
      setTimeout(function () { copyMsg.className = 'copy-msg hidden'; }, 2000);
    }
  });

  // ===================== SMOOTH SCROLL =====================
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===================== INIT =====================
  var stored = localStorage.getItem('lang');
  if (stored && FALLBACK[stored]) {
    currentLang = stored;
  } else {
    var browserLang = (navigator.language || navigator.userLanguage || '').substring(0, 2);
    if (FALLBACK[browserLang]) {
      currentLang = browserLang;
    } else {
      currentLang = 'ar';
    }
  }
  localStorage.setItem('lang', currentLang);

  loadTranslations(currentLang);
  setDirection(currentLang);
  applyTranslations();
  updateActiveLang();
  updateThemeLabel();
  // Also try loading JSON for custom edits
  fetch('lang/' + currentLang + '.json').then(function (r) {
    if (r.ok) return r.json();
    throw new Error();
  }).then(function (json) {
    translations = json;
    applyTranslations();
  }).catch(function () {});
})();
