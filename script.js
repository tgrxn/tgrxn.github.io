(() => {
  'use strict';

  /* ---------------------------------------------------------------
     1. AUTO-TRANSLATION ARCHITECTURE
  --------------------------------------------------------------- */
  let currentLang = 'en';
  let currentFilter = 'ALL';
  let activeModalProjectId = null;
  let activeMediaKey = null;
  let currentViewMode = 'endless';
  let currentPage = 'home';
  let currentPalette = 'mono';

  const localize = (value, lang = currentLang) => {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return value[lang] ?? value.en ?? value.id ?? '';
    }
    return value ?? '';
  };

  const TRANSLATIONS = {
    en: {
      pageTitle: 'TEGAR',
      brand: 'TEGAR / WEBSITE',
      navPrimaryAria: 'Primary navigation',
      navMobileAria: 'Mobile navigation',
      navAnything: '01.Anything',
      navNotes: '02.Notes',
      navMedia: '03.Media',
      navContact: '04.Contact',
      mobAnything: '01 · Anything',
      mobNotes: '02 · Notes',
      mobMedia: '03 · Media',
      mobContact: '04 · Contact',
      langToggleAria: 'Switch language to Indonesian',
      themeToggleAria: 'Toggle Light and Dark Mode',
      mobileMenuAria: 'Toggle Navigation Menu',
      heroSubtitle: 'PERSONAL WEBSITE',
      heroBio: 'Hello visitor, welcome, and thank you for taking the time to stop by my little corner of the internet! Here you will find various personal projects, ideas, stories, and random things worth documenting. There is no CV or professional profile here, because this place is more like a personal space to express myself, experiment, and share a little about whatever I enjoy. Feel free to look around & enjoy your stay!',
      statusLabel: 'STATUS : ONLINE',
      locationLabel: 'UTC+7 · INDONESIA',
      contentsHeading: 'CONTENTS',
      tocAnything: '01. Anything',
      tocAnythingMeta: '04 ITEMS',
      tocNotes: '02. Notes',
      tocNotesMeta: 'INDEX',
      tocMedia: '03. Media',
      tocMediaMeta: '03 TYPES',
      tocContact: '04. Contact',
      tocContactMeta: 'DIRECT',
      portraitHeader: 'LOG 00 · TEGAR.ENV',
      portraitToggleAria: 'Toggle between dithered sphere and ASCII portrait',
      heroCanvasAria: 'Interactive 1-bit Bayer dithered sphere',
      heroAsciiAria: 'ASCII art portrait of Tegar',
      asciiSystem: 'SYSTEM',
      asciiCaption: 'TAP / MOVE TO SHIFT',
      portraitFooter: 'GLOBE 4×4 · 1-BIT',
      viewDither: 'VIEW: DITHER',
      viewAscii: 'VIEW: ASCII',
      lightPrefix: 'LIGHT:',
      sec01Label: 'SECTION 01',
      sec01Title: 'ANYTHING',
      filterGroupAria: 'Filter projects',
      filterAll: 'ALL',
      filterRandom: 'RANDOM',
      filterArchive: 'ARCHIVE',
      filterDiary: 'DIARY',
      reveal: 'REVEAL →',
      openDetailsAria: 'Open details for',
      sec02Label: 'SECTION 02',
      sec02Title: 'NOTES',
      sec03Label: 'SECTION 03',
      sec03Title: 'MEDIA',
      sec04Label: 'SECTION 04',
      sec04Title: 'CONTACT',
      contactInstagramLabel: 'Instagram',
      contactInstagramAria: 'Instagram @tgrxn (opens in new tab)',
      contactGithubLabel: 'GitHub',
      contactGithubAria: 'GitHub @tgrxn (opens in new tab)',
      contactEmailLabel: 'Email',
      contactEmailAria: 'Copy email tgrxn@outlook.com to clipboard',
      contactEmailCopied: 'COPIED ✓',
      contactEmailToast: 'COPIED TO CLIPBOARD ✓',
      footerCopy: '© 2026 TEGAR',
      backToTop: '↑ BACK TO TOP',
      themeDark: 'DARK',
      themeLight: 'LIGHT',
      modalFileSuffix: 'REVEALED.TXT',
      modalRoleLabel: 'No Title Yet.',
      modalToolsLabel: 'No Title Yet.',
      modalOutcomesLabel: 'No Title Yet.',
      modalClose: 'CLOSE WINDOW',
      modalCloseAria: 'Close modal',
      mediaPreviewEmpty: 'PREVIEW EMPTY',
      mediaOpenFullscreen: 'OPEN FULLSCREEN ↗',
      mediaOpenAria: 'Open fullscreen preview for',
      mediaFullscreenSuffix: 'FULLSCREEN.VIEW',
      mediaFullscreenEnter: '[ ] FULL',
      mediaFullscreenExit: 'EXIT',
      mediaFullscreenAria: 'Toggle native browser fullscreen',
      mediaClose: 'CLOSE',
      mediaCloseAria: 'Close media viewer',
      mediaEmptyHint: 'Add a file path or URL to `src` in MEDIA_ITEMS to automatically display this media in full screen.',
      pagesNavAria: 'Pages navigation',
      pageHome: 'HOME',
      viewModeLabel: 'LAYOUT VIEW',
      viewModeAria: 'Switch layout mode between Endless and Pages',
      viewEndless: 'ENDLESS',
      viewPages: 'PAGES',
      paletteLabel: 'THEME',
      paletteAria: 'Switch color theme between Mono and Color',
      paletteMono: 'MONO',
      paletteColor: 'COLOR',
    },
    id: {
      pageTitle: 'TEGAR',
      brand: 'TEGAR / SITUS WEB',
      navPrimaryAria: 'Navigasi utama',
      navMobileAria: 'Navigasi seluler',
      navAnything: '01.Lainnya',
      navNotes: '02.Catatan',
      navMedia: '03.Media',
      navContact: '04.Kontak',
      mobAnything: '01 · Lainnya',
      mobNotes: '02 · Catatan',
      mobMedia: '03 · Media',
      mobContact: '04 · Kontak',
      langToggleAria: 'Ubah bahasa ke Inggris',
      themeToggleAria: 'Ubah Mode Terang dan Gelap',
      mobileMenuAria: 'Buka/Tutup Menu Navigasi',
      heroSubtitle: 'SITUS WEB PRIBADI',
      heroBio: 'Halo pengunjung selamat datang, terima kasih sudah meluangkan waktu buat mampir ke sudut kecil internet milik saya ini! Ada berbagai proyek pribadi, ide, cerita, dan hal-hal random yang menarik untuk didokumentasikan. Tidak ada penambahan CV atau profil profesional, karena tempat ini lebih seperti ruang pribadi untuk berekspresi, bereksperimen, dan berbagi sedikit tentang apa saja yang saya sukai. Silakan berkeliling & semoga betah!',
      statusLabel: 'STATUS : DARING',
      locationLabel: 'UTC+7 (WIB) · INDONESIA',
      contentsHeading: 'DAFTAR ISI',
      tocAnything: '01. Lainnya',
      tocAnythingMeta: '04 ITEM',
      tocNotes: '02. Catatan',
      tocNotesMeta: 'INDEKS',
      tocMedia: '03. Media',
      tocMediaMeta: '03 TIPE',
      tocContact: '04. Kontak',
      tocContactMeta: 'LANGSUNG',
      portraitHeader: 'LOG 00 · TEGAR.ENV',
      portraitToggleAria: 'Ubah antara bola dither dan potret ASCII',
      heroCanvasAria: 'Bola dither Bayer 1-bit interaktif',
      heroAsciiAria: 'Potret seni ASCII Tegar',
      asciiSystem: 'SISTEM',
      asciiCaption: 'KETUK / GESER UNTUK UBAH',
      portraitFooter: 'BOLA 4×4 · 1-BIT',
      viewDither: 'TAMPIL: DITHER',
      viewAscii: 'TAMPIL: ASCII',
      lightPrefix: 'CAHAYA:',
      sec01Label: 'BAGIAN 01',
      sec01Title: 'LAINNYA',
      filterGroupAria: 'Filter proyek',
      filterAll: 'SEMUA',
      filterRandom: 'ACAK',
      filterArchive: 'ARSIP',
      filterDiary: 'DIARI',
      reveal: 'LIHAT →',
      openDetailsAria: 'Buka detail untuk',
      sec02Label: 'BAGIAN 02',
      sec02Title: 'CATATAN',
      sec03Label: 'BAGIAN 03',
      sec03Title: 'MEDIA',
      sec04Label: 'BAGIAN 04',
      sec04Title: 'KONTAK',
      contactInstagramLabel: 'Instagram',
      contactInstagramAria: 'Instagram @tgrxn (buka di tab baru)',
      contactGithubLabel: 'GitHub',
      contactGithubAria: 'GitHub @tgrxn (buka di tab baru)',
      contactEmailLabel: 'Email',
      contactEmailAria: 'Salin email tgrxn@outlook.com ke papan klip',
      contactEmailCopied: 'DISALIN ✓',
      contactEmailToast: 'DISALIN KE PAPAN KLIP ✓',
      footerCopy: '© 2026 TEGAR',
      backToTop: '↑ KEMBALI KE ATAS',
      themeDark: 'GELAP',
      themeLight: 'TERANG',
      modalFileSuffix: 'TERBUKA.TXT',
      modalRoleLabel: 'Belum Ada Judul.',
      modalToolsLabel: 'Belum Ada Judul.',
      modalOutcomesLabel: 'Belum Ada Judul.',
      modalClose: 'TUTUP JENDELA',
      modalCloseAria: 'Tutup modal',
      mediaPreviewEmpty: 'PRATINJAU KOSONG',
      mediaOpenFullscreen: 'BUKA LAYAR PENUH ↗',
      mediaOpenAria: 'Buka pratinjau layar penuh untuk',
      mediaFullscreenSuffix: 'LAYAR_PENUH.VIEW',
      mediaFullscreenEnter: '[ ] PENUH',
      mediaFullscreenExit: 'KELUAR',
      mediaFullscreenAria: 'Ubah mode layar penuh browser',
      mediaClose: 'TUTUP',
      mediaCloseAria: 'Tutup penampil media',
      mediaEmptyHint: 'Tambahkan path file atau URL ke `src` pada MEDIA_ITEMS untuk menampilkan media ini secara otomatis dalam layar penuh.',
      pagesNavAria: 'Navigasi halaman',
      pageHome: 'BERANDA',
      viewModeLabel: 'TAMPILAN TATA LETAK',
      viewModeAria: 'Ubah mode tampilan antara Gulir Penuh dan Halaman',
      viewEndless: 'GULIR PENUH',
      viewPages: 'HALAMAN',
      paletteLabel: 'TEMA',
      paletteAria: 'Ubah tema warna antara Mono dan Warna',
      paletteMono: 'MONO',
      paletteColor: 'WARNA',
    },
  };

  const CATEGORY_LABELS = {
    en: { RANDOM: 'RANDOM', ARCHIVE: 'ARCHIVE', DIARY: 'DIARY' },
    id: { RANDOM: 'ACAK', ARCHIVE: 'ARSIP', DIARY: 'DIARI' },
  };

  const MEDIA_LABELS = {
    en: { IMG: 'PHOTO', VID: 'VIDEO', AUD: 'AUDIO' },
    id: { IMG: 'FOTO', VID: 'VIDEO', AUD: 'AUDIO' },
  };

  const t = (key) => TRANSLATIONS[currentLang]?.[key] ?? TRANSLATIONS.en[key] ?? key;

  /* 2. DATA */
  const PROJECTS = [
    {
      id: 'cloud-adoption',
      code: 'LOG 01',
      title: { en: 'No Title Yet.', id: 'Belum Ada Judul.' },
      category: 'RANDOM',
      year: '2026',
      pattern: 'waves',
      blurb: {
        en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.',
        id: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.',
      },
      role: { en: 'Lorem Ipsum & Dolor Amet', id: 'Lorem Ipsum & Dolor Amet' },
      tools: { en: 'Consectetur, Adipiscing Elit, Eiusmod Tempor', id: 'Consectetur, Adipiscing Elit, Eiusmod Tempor' },
      outcomes: [
        { en: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.', id: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' },
        { en: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.', id: 'Duis aute irure dolor in reprehenderit in voluptate velit esse.' },
        { en: 'Excepteur sint occaecat cupidatat non proident sunt in culpa.', id: 'Excepteur sint occaecat cupidatat non proident sunt in culpa.' },
      ],
    },
    {
      id: 'json-prompt-engine',
      code: 'LOG 02',
      title: { en: 'No Title Yet.', id: 'Belum Ada Judul.' },
      category: 'ARCHIVE',
      year: '2026',
      pattern: 'grid',
      blurb: {
        en: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.',
        id: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor.',
      },
      role: { en: 'Lorem Ipsum Elit', id: 'Lorem Ipsum Elit' },
      tools: { en: 'Lorem Ipsum, Sit Amet Elit, Tempor Incididunt', id: 'Lorem Ipsum, Sit Amet Elit, Tempor Incididunt' },
      outcomes: [
        { en: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut.', id: 'Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut.' },
        { en: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.', id: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.' },
        { en: 'Excepteur sint occaecat cupidatat non proident.', id: 'Excepteur sint occaecat cupidatat non proident.' },
      ],
    },
    {
      id: 'service-ops-dossiers',
      code: 'LOG 03',
      title: { en: 'No Title Yet.', id: 'Belum Ada Judul.' },
      category: 'RANDOM',
      year: '2026',
      pattern: 'torus',
      blurb: {
        en: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat non.',
        id: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat non.',
      },
      role: { en: 'Consectetur & Adipiscing Elit', id: 'Consectetur & Adipiscing Elit' },
      tools: { en: 'Sed Eiusmod Tempor, Labore Et Dolore, Magna Aliqua', id: 'Sed Eiusmod Tempor, Labore Et Dolore, Magna Aliqua' },
      outcomes: [
        { en: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.', id: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.' },
        { en: 'Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.', id: 'Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.' },
        { en: 'Sunt in culpa qui officia deserunt mollit anim id est laborum.', id: 'Sunt in culpa qui officia deserunt mollit anim id est laborum.' },
      ],
    },
    {
      id: 'audio-motion-lab',
      code: 'LOG 04',
      title: { en: 'No Title Yet.', id: 'Belum Ada Judul.' },
      category: 'DIARY',
      year: '2026',
      pattern: 'orbit',
      blurb: {
        en: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.',
        id: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim.',
      },
      role: { en: 'Dolor Sit & Amet Consectetur', id: 'Dolor Sit & Amet Consectetur' },
      tools: { en: 'Adipiscing Elit, Eiusmod Tempor, Labore Et', id: 'Adipiscing Elit, Eiusmod Tempor, Labore Et' },
      outcomes: [
        { en: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.', id: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.' },
        { en: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.', id: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.' },
        { en: 'Excepteur sint occaecat cupidatat non proident sunt in culpa qui.', id: 'Excepteur sint occaecat cupidatat non proident sunt in culpa qui.' },
      ],
    },
  ];

  const PROJECTS_BY_ID = new Map(PROJECTS.map((p) => [p.id, p]));

  const NOTES = [
    {
      title: { en: 'Lorem / Ipsum Sit', id: 'Lorem / Ipsum Sit' },
      items: [
        { en: 'Lorem Ipsum Dolor Sit Amet', id: 'Lorem Ipsum Dolor Sit Amet' },
        { en: 'Consectetur Adipiscing Elit', id: 'Consectetur Adipiscing Elit' },
        { en: 'Sed Do Eiusmod Tempor Labore', id: 'Sed Do Eiusmod Tempor Labore' },
        { en: 'Ut Enim Ad Minim Veniam Quis', id: 'Ut Enim Ad Minim Veniam Quis' },
      ],
    },
    {
      title: { en: 'Dolor & Amet', id: 'Dolor & Amet' },
      items: [
        { en: 'Quis Nostrud Exercitation', id: 'Quis Nostrud Exercitation' },
        { en: 'Ullamco Laboris Nisi Ut', id: 'Ullamco Laboris Nisi Ut' },
        { en: 'Aliquip Ex Ea Commodo Consequat', id: 'Aliquip Ex Ea Commodo Consequat' },
        { en: 'Duis Aute Irure Dolor In', id: 'Duis Aute Irure Dolor In' },
      ],
    },
    {
      title: { en: 'Tempor Elit', id: 'Tempor Elit' },
      items: [
        { en: 'Reprehenderit In Voluptate', id: 'Reprehenderit In Voluptate' },
        { en: 'Velit Esse Cillum Dolore', id: 'Velit Esse Cillum Dolore' },
        { en: 'Eu Fugiat Nulla Pariatur Sint', id: 'Eu Fugiat Nulla Pariatur Sint' },
        { en: 'Excepteur Sint Occaecat Culpa', id: 'Excepteur Sint Occaecat Culpa' },
      ],
    },
  ];

  const MEDIA_ITEMS = {
    IMG: [
      {
        src: '',
        year: '2026',
        label: { en: '[ IMAGE SLOT ]', id: '[ SLOT GAMBAR ]' },
        title: { en: 'Untitled Frame 01', id: 'Bingkai Tanpa Judul 01' },
        description: {
          en: 'Replace this box with a photo or 1-bit dithered still.',
          id: 'Ganti kotak ini dengan foto atau gambar dither 1-bit.',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
    ],
    VID: [
      {
        src: '',
        poster: '',
        year: '2026',
        label: { en: '[ ▶ CLIP SLOT ]', id: '[ ▶ SLOT KLIP ]' },
        title: { en: 'Untitled Reel 01', id: 'Reel Tanpa Judul 01' },
        description: {
          en: 'Embed a short loop, screen capture, or video link here.',
          id: 'Sematkan loop singkat, rekaman layar, atau tautan video di sini.',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
    ],
    AUD: [
      {
        src: '',
        year: '2026',
        label: { en: '[ ♪ TRACK SLOT ]', id: '[ ♪ SLOT TREK ]' },
        title: { en: 'Untitled Tape 01', id: 'Kaset Tanpa Judul 01' },
        description: {
          en: 'Drop in an audio track, voice note, or playlist embed.',
          id: 'Masukkan trek audio, catatan suara, atau sematan daftar putar.',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
    ],
  };

  const MEDIA_LOOKUP = new Map();
  function rebuildMediaLookup() {
    MEDIA_LOOKUP.clear();
    Object.entries(MEDIA_ITEMS).forEach(([type, items]) => {
      items.forEach((item, index) => {
        const num = String(index + 1).padStart(2, '0');
        const key = `${type}-${num}`;
        MEDIA_LOOKUP.set(key, { key, type, num, code: `${type} ${num}`, item });
      });
    });
  }
  rebuildMediaLookup();

  const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];

  const $ = (sel) => document.querySelector(sel);

  const getThemeRGB = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const isColor = document.documentElement.dataset.palette === 'color';

    if (isColor) {
      return isDark
        ? { ink: [105, 46, 148], paper: [9, 7, 11] }       // Royal Violet #692E94 on Velvet Inset #09070B
        : { ink: [90, 35, 72], paper: [230, 216, 190] };   // Wine Violet #5A2348 on Ivory Dark #E6D8BE
    }

    return {
      ink: isDark ? [255, 255, 255] : [0, 0, 0],
      paper: isDark ? [0, 0, 0] : [255, 255, 255],
    };
  };

  /* 3. HERO BAYER SPHERE */
  const heroCanvas = $('#hero-canvas');
  const heroAscii = $('#hero-ascii');
  const portraitModeBtn = $('#portrait-mode-btn');
  const portraitStage = $('#portrait-stage');
  const coordReadout = $('#coord-readout');

  let lightX = 0.45;
  let lightY = -0.35;
  let showingAscii = false;
  let sphereRafId = null;

  function renderHeroSphere() {
    sphereRafId = null;
    if (!heroCanvas || showingAscii) return;

    const size = 128;
    if (heroCanvas.width !== size || heroCanvas.height !== size) {
      heroCanvas.width = size;
      heroCanvas.height = size;
    }

    const ctx = heroCanvas.getContext('2d');
    const img = ctx.createImageData(size, size);
    const { data } = img;
    const { ink, paper } = getThemeRGB();

    const half = size / 2;
    const radius = size * 0.36;
    const lz = 0.78;
    const lLen = Math.hypot(lightX, lightY, lz) || 1;
    const lx = lightX / lLen;
    const ly = lightY / lLen;
    const lzn = lz / lLen;

    for (let y = 0; y < size; y++) {
      const dy = (y - half) / radius;
      const bayerRow = BAYER_4X4[y & 3];

      for (let x = 0; x < size; x++) {
        const dx = (x - half) / radius;
        const distSq = dx * dx + dy * dy;
        let shade = 1.0;

        if (distSq <= 1.0) {
          const dz = Math.sqrt(1.0 - distSq);
          const diffuse = Math.max(0, dx * lx + dy * ly + dz * lzn);
          const rim = Math.pow(1 - dz, 2.5) * 0.2;
          shade = Math.min(1, Math.max(0, diffuse * 0.92 + rim));
        } else if (Math.abs(Math.sqrt(distSq) - 1.18) < 0.025) {
          shade = 0.15;
        }

        const threshold = (bayerRow[x & 3] + 0.5) / 16;
        const col = shade < threshold ? ink : paper;
        const idx = (y * size + x) * 4;

        data[idx] = col[0];
        data[idx + 1] = col[1];
        data[idx + 2] = col[2];
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  const scheduleHeroRender = () => {
    if (!sphereRafId) sphereRafId = requestAnimationFrame(renderHeroSphere);
  };

  if (portraitStage) {
    const updateLight = (e) => {
      const rect = portraitStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      lightX = Math.max(-0.9, Math.min(0.9, nx));
      lightY = Math.max(-0.9, Math.min(0.9, ny));
      if (coordReadout) {
        coordReadout.textContent = `${t('lightPrefix')} ${lightX.toFixed(2)}, ${lightY.toFixed(2)}`;
      }
      scheduleHeroRender();
    };

    portraitStage.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' || e.buttons > 0) updateLight(e);
    });
    portraitStage.addEventListener('pointerdown', updateLight);
  }

  portraitModeBtn?.addEventListener('click', () => {
    showingAscii = !showingAscii;
    heroCanvas.classList.toggle('hidden', showingAscii);
    heroAscii.classList.toggle('hidden', !showingAscii);
    heroAscii.classList.toggle('flex', showingAscii);
    portraitModeBtn.textContent = showingAscii ? t('viewAscii') : t('viewDither');
    if (!showingAscii) renderHeroSphere();
  });

  /* 4. PROCEDURAL PROJECT THUMBNAILS */
  const PATTERNS = {
    waves: (nx, ny) => 0.25 + (Math.sin(nx * 6 + Math.cos(ny * 4)) * 0.5 + 0.5) * 0.65,
    grid: (nx, ny) => Math.min(1, Math.abs(Math.sin(nx * Math.PI * 4)) * Math.abs(Math.sin(ny * Math.PI * 3)) * 1.15),
    torus: (nx, ny) => Math.min(1, Math.max(0.08, Math.abs(Math.hypot(nx * 1.3, ny) - 0.52) * 2.2)),
    orbit: (nx, ny) => {
      const angle = Math.atan2(ny, nx);
      const dist = Math.hypot(nx * 1.4, ny);
      return 0.2 + (Math.sin(dist * 14 - angle * 2) * 0.5 + 0.5) * 0.72;
    },
  };

  function renderProjectArt(canvas, patternName) {
    const w = 160;
    const h = 96;
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(w, h);
    const { data } = img;
    const { ink, paper } = getThemeRGB();
    const patternFn = PATTERNS[patternName] || PATTERNS.orbit;

    for (let y = 0; y < h; y++) {
      const ny = (y / h) * 2 - 1;
      const bayerRow = BAYER_4X4[y & 3];

      for (let x = 0; x < w; x++) {
        const nx = (x / w) * 2 - 1;
        const shade = patternFn(nx, ny);
        const col = shade < (bayerRow[x & 3] + 0.5) / 16 ? ink : paper;
        const idx = (y * w + x) * 4;

        data[idx] = col[0];
        data[idx + 1] = col[1];
        data[idx + 2] = col[2];
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  }

  /* 5. PROJECTS GRID & FILTERS */
  const projectsGrid = $('#projects-grid');
  const projectFilters = $('#project-filters');

  function renderProjects(filter = 'ALL') {
    if (!projectsGrid) return;
    currentFilter = filter;
    const items = filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
    const catLabels = CATEGORY_LABELS[currentLang] || CATEGORY_LABELS.en;

    projectsGrid.innerHTML = items
      .map((proj, index) => {
        const title = localize(proj.title);
        const blurb = localize(proj.blurb);
        const delay = Math.min(index * 45, 180);
        return `
          <article
            data-project-id="${proj.id}"
            style="animation-delay: ${delay}ms"
            class="is-entering border-1bit shadow-1bit-dither group flex cursor-pointer flex-col rounded-sm bg-[var(--surface)] hover:-translate-y-0.5"
          >
            <div class="flex items-center justify-between border-b border-[var(--border)] px-3 py-1.5 text-[11px] font-semibold">
              <span class="text-[var(--secondary)]">${proj.code} · ${catLabels[proj.category] || proj.category}</span>
              <span class="text-[var(--muted)]">${proj.year}</span>
            </div>
            <div class="aspect-[5/3] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
              <canvas class="pixel-art project-canvas" data-pattern="${proj.pattern}" aria-hidden="true"></canvas>
            </div>
            <div class="flex flex-1 flex-col justify-between space-y-3 p-4">
              <div class="space-y-1.5">
                <h3 class="font-title text-sm font-bold tracking-tight group-hover:underline sm:text-base">${title}</h3>
                <p class="text-xs leading-relaxed">${blurb}</p>
              </div>
              <div class="pt-1">
                <button
                  type="button"
                  data-project-trigger="${proj.id}"
                  aria-label="${t('openDetailsAria')} ${title}"
                  class="card-action-btn cursor-pointer text-left text-[11px] font-bold uppercase text-[var(--accent-text)] hover:underline focus-visible:outline-2 focus-visible:outline-dotted focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                >${t('reveal')}</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    projectsGrid.querySelectorAll('.project-canvas').forEach((canvas) => {
      renderProjectArt(canvas, canvas.dataset.pattern);
    });

    projectsGrid.querySelectorAll('article.is-entering').forEach((card) => {
      card.addEventListener(
        'animationend',
        () => card.classList.remove('is-entering'),
        { once: true }
      );
    });
  }

  projectFilters?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    projectFilters.querySelectorAll('button').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    renderProjects(btn.dataset.filter);
  });

  projectsGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-project-id]');
    if (card) openProjectModal(card.dataset.projectId, card);
  });

  /* 6. NOTES GRID */
  const notesGrid = $('#notes-grid');

  function renderNotes() {
    if (!notesGrid) return;
    notesGrid.innerHTML = NOTES.map(
      (note) => `
        <div class="border-1bit space-y-2.5 rounded-sm bg-[var(--surface)] p-4">
          <p class="border-b border-[var(--border)] pb-1.5 font-bold uppercase text-[var(--secondary)]">${localize(note.title)}</p>
          <ul class="list-none space-y-1.5">
            ${note.items.map((item) => `<li><span class="text-[var(--accent-text)]">▸</span> ${localize(item)}</li>`).join('')}
          </ul>
        </div>
      `
    ).join('');
  }

  /* 7. MEDIA GRID */
  const mediaGrid = $('#media-grid');

  function renderAudioBars() {
    const heights = [30, 55, 80, 45, 95, 60, 75, 40, 85, 50, 65, 35];
    return `
      <div class="flex items-end justify-center gap-1" aria-hidden="true">
        ${heights
        .map(
          (h) => `<span class="w-1.5 bg-[var(--accent)]" style="height:${Math.round(h * 0.42)}px"></span>`
        )
        .join('')}
      </div>
    `;
  }

  function renderMediaCardPreview(type, item) {
    const hasSrc = typeof item.src === 'string' && item.src.trim() !== '';
    const title = localize(item.title);

    if (hasSrc) {
      if (type === 'IMG') {
        return `
          <div class="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
            <img src="${item.src}" alt="${title}" loading="lazy" class="h-full w-full object-cover" />
          </div>
        `;
      }
      if (type === 'VID') {
        const posterAttr = item.poster ? ` poster="${item.poster}"` : '';
        return `
          <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
            <video src="${item.src}"${posterAttr} muted playsinline preload="metadata" class="h-full w-full object-cover"></video>
            <span class="border-1bit absolute right-2 bottom-2 bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--on-accent)]">▶</span>
          </div>
        `;
      }
      if (type === 'AUD') {
        return `
          <div class="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 overflow-hidden border-b border-[var(--border)] bg-[var(--recess)] p-4">
            ${renderAudioBars()}
            <span class="border-1bit bg-[var(--surface)] px-2 py-0.5 text-[10px] font-bold uppercase text-[var(--accent-text)]">♪ AUDIO</span>
          </div>
        `;
      }
    }

    return `
      <div class="dither-50 flex aspect-[16/10] w-full flex-col items-center justify-center gap-1.5 border-b border-[var(--border)] bg-[var(--recess)] p-4">
        <span class="border-1bit bg-[var(--surface)] px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase text-[var(--secondary)]">
          ${localize(item.label) || `[ ${type} ]`}
        </span>
        <span class="border-1bit bg-[var(--surface)] px-2 py-0.5 text-[9px] font-semibold tracking-wider uppercase text-[var(--muted)]">
          ${t('mediaPreviewEmpty')}
        </span>
      </div>
    `;
  }

  function renderMedia() {
    if (!mediaGrid) return;
    rebuildMediaLookup();
    const mediaLabels = MEDIA_LABELS[currentLang] || MEDIA_LABELS.en;

    const cards = Object.entries(MEDIA_ITEMS).flatMap(([type, items]) =>
      items.map((item, index) => {
        const num = String(index + 1).padStart(2, '0');
        const key = `${type}-${num}`;
        const category = mediaLabels[type] || type;
        const title = localize(item.title);
        return `
          <article
            data-media-key="${key}"
            class="border-1bit shadow-1bit-dither group flex cursor-pointer flex-col rounded-sm bg-[var(--surface)] transition-transform hover:-translate-y-0.5"
          >
            <div class="flex items-center justify-between border-b border-[var(--border)] px-3 py-1.5 text-[11px] font-semibold">
              <span class="text-[var(--secondary)]">${type} ${num} · ${category}</span>
              <span class="text-[var(--muted)]">${item.year}</span>
            </div>
            ${renderMediaCardPreview(type, item)}
            <div class="flex flex-1 flex-col justify-between space-y-2 p-3.5">
              <div class="space-y-1">
                <h3 class="font-title text-sm font-bold tracking-tight group-hover:underline">${title}</h3>
                <p class="text-[11px] leading-relaxed">${localize(item.description)}</p>
              </div>
              <div class="pt-1">
                <button
                  type="button"
                  data-media-trigger="${key}"
                  aria-label="${t('mediaOpenAria')} ${title}"
                  class="card-action-btn cursor-pointer text-left text-[10px] font-bold uppercase text-[var(--accent-text)] hover:underline focus-visible:outline-2 focus-visible:outline-dotted focus-visible:outline-[var(--accent)] focus-visible:outline-offset-2"
                >${item.action ? `${localize(item.action)} ↗` : t('mediaOpenFullscreen')}</button>
              </div>
            </div>
          </article>
        `;
      })
    );

    mediaGrid.innerHTML = cards.join('');
  }

  mediaGrid?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-media-key]');
    if (card) openMediaModal(card.dataset.mediaKey, card);
  });

  /* 8. MODAL */
  const modal = $('#project-modal');
  const modalCloseBtn = $('#modal-close-btn');
  let lastFocusedEl = null;
  let projectModalCloseTimer = null;

  const isReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function populateModalContent(proj) {
    const catLabels = CATEGORY_LABELS[currentLang] || CATEGORY_LABELS.en;
    $('#modal-window-label').textContent = `${proj.code} // ${t('modalFileSuffix')}`;
    $('#modal-category').textContent = catLabels[proj.category] || proj.category;
    $('#modal-year').textContent = proj.year;
    $('#modal-title').textContent = localize(proj.title);
    $('#modal-summary').textContent = localize(proj.blurb);
    $('#modal-role').textContent = localize(proj.role);
    $('#modal-tools').textContent = localize(proj.tools);

    const outcomesEl = $('#modal-outcomes');
    outcomesEl.replaceChildren(
      ...proj.outcomes.map((item) => {
        const li = document.createElement('li');
        li.textContent = `▸ ${localize(item)}`;
        return li;
      })
    );
  }

  function openProjectModal(projectId, triggerEl) {
    const proj = PROJECTS_BY_ID.get(projectId);
    if (!modal || !proj) return;

    if (projectModalCloseTimer) {
      clearTimeout(projectModalCloseTimer);
      projectModalCloseTimer = null;
    }

    activeModalProjectId = projectId;
    lastFocusedEl = triggerEl || document.activeElement;
    populateModalContent(proj);

    modal.classList.remove('hidden', 'is-closing');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    void modal.offsetWidth;
    modal.classList.add('is-open');
    modalCloseBtn?.focus({ preventScroll: true });
  }

  function closeProjectModal() {
    if (!modal || modal.classList.contains('hidden') || modal.classList.contains('is-closing')) {
      return;
    }

    activeModalProjectId = null;
    modal.classList.remove('is-open');
    modal.classList.add('is-closing');

    const finishClose = () => {
      projectModalCloseTimer = null;
      modal.classList.add('hidden');
      modal.classList.remove('flex', 'is-closing');
      if (!mediaModal || mediaModal.classList.contains('hidden')) {
        document.body.style.overflow = '';
      }
      lastFocusedEl?.focus({ preventScroll: true });
      lastFocusedEl = null;
    };

    if (isReducedMotion()) {
      finishClose();
    } else {
      projectModalCloseTimer = setTimeout(finishClose, 200);
    }
  }

  ['#modal-backdrop', '#modal-close-btn', '#modal-close-footer'].forEach((sel) => {
    $(sel)?.addEventListener('click', closeProjectModal);
  });

  /* 8B. FULL SCREEN MEDIA VIEWER MODAL */
  const mediaModal = $('#media-modal');
  const mediaModalCloseBtn = $('#media-modal-close-btn');
  const mediaModalFsBtn = $('#media-modal-fullscreen-btn');
  const mediaModalStage = $('#media-modal-stage');
  let lastMediaFocusedEl = null;
  let mediaModalCloseTimer = null;

  function syncFullscreenBtn() {
    if (!mediaModalFsBtn) return;
    const isNativeFs = Boolean(document.fullscreenElement);
    mediaModalFsBtn.textContent = isNativeFs ? t('mediaFullscreenExit') : t('mediaFullscreenEnter');
  }

  function populateMediaModal(entry) {
    const { type, code, item } = entry;
    const mediaLabels = MEDIA_LABELS[currentLang] || MEDIA_LABELS.en;
    const category = mediaLabels[type] || type;
    const title = localize(item.title);
    const desc = localize(item.description);
    const hasSrc = typeof item.src === 'string' && item.src.trim() !== '';

    $('#media-modal-window-label').textContent = `${code} // ${t('mediaFullscreenSuffix')}`;
    $('#media-modal-code').textContent = code;
    $('#media-modal-type').textContent = category;
    $('#media-modal-year').textContent = item.year;
    $('#media-modal-title').textContent = title;
    $('#media-modal-desc').textContent = desc;
    syncFullscreenBtn();

    if (!mediaModalStage) return;

    if (hasSrc) {
      if (type === 'IMG') {
        mediaModalStage.innerHTML = `<img src="${item.src}" alt="${title}" class="border-1bit max-h-full max-w-full object-contain" />`;
      } else if (type === 'VID') {
        const posterAttr = item.poster ? ` poster="${item.poster}"` : '';
        mediaModalStage.innerHTML = `<video src="${item.src}"${posterAttr} controls autoplay playsinline class="border-1bit max-h-full max-w-full bg-black"></video>`;
      } else if (type === 'AUD') {
        mediaModalStage.innerHTML = `
          <div class="border-1bit shadow-1bit w-full max-w-lg rounded-sm bg-[var(--surface)] p-6 text-center">
            <div class="mb-4 flex justify-center">${renderAudioBars()}</div>
            <p class="text-[11px] font-bold tracking-widest uppercase text-[var(--accent-text)]">${code} · ${category}</p>
            <h4 class="font-title mt-1 text-lg font-bold tracking-tight">${title}</h4>
            <p class="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">${desc}</p>
            <audio src="${item.src}" controls autoplay class="mt-5 w-full"></audio>
          </div>
        `;
      }
    } else {
      mediaModalStage.innerHTML = `
        <div class="border-1bit shadow-1bit dither-50 flex w-full max-w-md flex-col items-center justify-center rounded-sm bg-[var(--recess)] p-8 text-center">
          <div class="border-1bit space-y-3 bg-[var(--surface)] p-6">
            <p class="text-xs font-bold tracking-widest uppercase text-[var(--secondary)]">${code} · [ ${type} ]</p>
            <p class="text-[11px] font-bold uppercase text-[var(--accent-text)]">${t('mediaPreviewEmpty')}</p>
            <p class="text-xs leading-relaxed">${t('mediaEmptyHint')}</p>
          </div>
        </div>
      `;
    }
  }

  function pauseActiveMediaPlayback() {
    if (!mediaModalStage) return;
    mediaModalStage.querySelectorAll('video, audio').forEach((el) => {
      try {
        el.pause();
        el.currentTime = 0;
      } catch (err) {
      }
    });
  }

  function openMediaModal(mediaKey, triggerEl) {
    const entry = MEDIA_LOOKUP.get(mediaKey);
    if (!mediaModal || !entry) return;

    if (mediaModalCloseTimer) {
      clearTimeout(mediaModalCloseTimer);
      mediaModalCloseTimer = null;
    }

    activeMediaKey = mediaKey;
    lastMediaFocusedEl = triggerEl || document.activeElement;
    populateMediaModal(entry);

    mediaModal.classList.remove('hidden', 'is-closing');
    mediaModal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    void mediaModal.offsetWidth;
    mediaModal.classList.add('is-open');
    mediaModalCloseBtn?.focus({ preventScroll: true });
  }

  function closeMediaModal() {
    if (!mediaModal || mediaModal.classList.contains('hidden') || mediaModal.classList.contains('is-closing')) {
      return;
    }

    pauseActiveMediaPlayback();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => { });
    }

    activeMediaKey = null;
    mediaModal.classList.remove('is-open');
    mediaModal.classList.add('is-closing');

    const finishClose = () => {
      mediaModalCloseTimer = null;
      if (mediaModalStage) mediaModalStage.innerHTML = '';
      mediaModal.classList.add('hidden');
      mediaModal.classList.remove('flex', 'is-closing');
      if (!modal || modal.classList.contains('hidden')) {
        document.body.style.overflow = '';
      }
      lastMediaFocusedEl?.focus({ preventScroll: true });
      lastMediaFocusedEl = null;
    };

    if (isReducedMotion()) {
      finishClose();
    } else {
      mediaModalCloseTimer = setTimeout(finishClose, 200);
    }
  }

  mediaModalFsBtn?.addEventListener('click', () => {
    try {
      if (!document.fullscreenElement) {
        mediaModal?.requestFullscreen?.().catch(() => { });
      } else {
        document.exitFullscreen?.().catch(() => { });
      }
    } catch (err) {
    }
  });

  document.addEventListener('fullscreenchange', syncFullscreenBtn);

  ['#media-modal-close-btn', '#media-modal-close-footer'].forEach((sel) => {
    $(sel)?.addEventListener('click', closeMediaModal);
  });

  /* 9. LANGUAGE, LIGHT/DARK THEME & MONO/COLOR PALETTE TOGGLES */
  const langToggleBtn = $('#lang-toggle');
  const themeToggleBtn = $('#theme-toggle');
  const themeToggleIcon = $('#theme-toggle-icon');
  const themeToggleLabel = $('#theme-toggle-label');
  const paletteMonoBtn = $('#palette-mono-btn');
  const paletteColorBtn = $('#palette-color-btn');

  const THEME_ICONS = {
    sun: `<span class="icon-sun shrink-0" aria-hidden="true"></span>`,
    moon: `<span class="icon-moon shrink-0" aria-hidden="true"></span>`,
  };

  function updateThemeToggleButton() {
    const isDark = document.documentElement.dataset.theme === 'dark';
    if (themeToggleIcon) {
      themeToggleIcon.innerHTML = isDark ? THEME_ICONS.sun : THEME_ICONS.moon;
    }
    if (themeToggleLabel) {
      themeToggleLabel.textContent = isDark ? t('themeLight') : t('themeDark');
    }
  }

  function updatePaletteButtons() {
    paletteMonoBtn?.setAttribute('aria-pressed', String(currentPalette === 'mono'));
    paletteColorBtn?.setAttribute('aria-pressed', String(currentPalette === 'color'));
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (TRANSLATIONS[currentLang]?.[key] !== undefined) {
        el.textContent = TRANSLATIONS[currentLang][key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (TRANSLATIONS[currentLang]?.[key] !== undefined) {
        el.setAttribute('aria-label', TRANSLATIONS[currentLang][key]);
      }
    });

    if (langToggleBtn) {
      langToggleBtn.textContent = currentLang === 'en' ? 'ID' : 'EN';
    }
    if (portraitModeBtn) {
      portraitModeBtn.textContent = showingAscii ? t('viewAscii') : t('viewDither');
    }
    if (coordReadout) {
      coordReadout.textContent = `${t('lightPrefix')} ${lightX.toFixed(2)}, ${lightY.toFixed(2)}`;
    }
    updateThemeToggleButton();
    updatePaletteButtons();

    renderProjects(currentFilter);
    renderNotes();
    renderMedia();

    if (activeModalProjectId && modal && !modal.classList.contains('hidden')) {
      const proj = PROJECTS_BY_ID.get(activeModalProjectId);
      if (proj) populateModalContent(proj);
    }

    syncFullscreenBtn();

    if (activeMediaKey && mediaModal && !mediaModal.classList.contains('hidden')) {
      const entry = MEDIA_LOOKUP.get(activeMediaKey);
      if (entry) populateMediaModal(entry);
    }
  }

  function initLanguage() {
    let detected = 'en';
    try {
      const saved = localStorage.getItem('tegar-1bit-lang');
      if (saved === 'en' || saved === 'id') {
        detected = saved;
      } else if (typeof navigator !== 'undefined') {
        const navLang = (navigator.language || '').toLowerCase();
        if (navLang.startsWith('id')) detected = 'id';
      }
    } catch (err) {
      if (typeof navigator !== 'undefined') {
        const navLang = (navigator.language || '').toLowerCase();
        if (navLang.startsWith('id')) detected = 'id';
      }
    }
    currentLang = detected;
  }

  langToggleBtn?.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'id' : 'en';
    try {
      localStorage.setItem('tegar-1bit-lang', currentLang);
    } catch (err) {
    }
    applyLanguage();
  });

  function syncThemeUI() {
    updateThemeToggleButton();
    updatePaletteButtons();
    renderHeroSphere();
    document.querySelectorAll('.project-canvas').forEach((canvas) => {
      renderProjectArt(canvas, canvas.dataset.pattern);
    });
  }

  function runPixelThemeTransition(triggerBtn, event, applyFn) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      applyFn();
      return;
    }

    if (triggerBtn) {
      const rect = triggerBtn.getBoundingClientRect();
      const x = (event && event.clientX) || rect.left + rect.width / 2;
      const y = (event && event.clientY) || rect.top + rect.height / 2;
      document.documentElement.style.setProperty('--theme-wipe-x', `${x}px`);
      document.documentElement.style.setProperty('--theme-wipe-y', `${y}px`);

      triggerBtn.classList.remove('is-pixel-switching');
      void triggerBtn.offsetWidth;
      triggerBtn.classList.add('is-pixel-switching');
      setTimeout(() => {
        triggerBtn.classList.remove('is-pixel-switching');
      }, 300);
    }

    if (!document.startViewTransition) {
      document.documentElement.classList.add('theme-transitioning');
      void document.documentElement.offsetWidth;
      applyFn();
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 420);
      return;
    }

    document.startViewTransition(applyFn);
  }

  function initTheme() {
    let theme = 'light';
    let palette = 'mono';
    try {
      const savedTheme = localStorage.getItem('tegar-1bit-theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        theme = savedTheme;
      } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        theme = 'dark';
      }

      const savedPalette = localStorage.getItem('tegar-1bit-palette');
      if (savedPalette === 'mono' || savedPalette === 'color') {
        palette = savedPalette;
      }
    } catch (err) {
    }
    currentPalette = palette;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.palette = palette;
  }

  themeToggleBtn?.addEventListener('click', (e) => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    runPixelThemeTransition(themeToggleBtn, e, () => {
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('tegar-1bit-theme', next);
      } catch (err) {
      }
      syncThemeUI();
    });
  });

  function switchPalette(nextPalette, triggerBtn, event) {
    if (currentPalette === nextPalette) return;
    runPixelThemeTransition(triggerBtn, event, () => {
      currentPalette = nextPalette;
      document.documentElement.dataset.palette = nextPalette;
      try {
        localStorage.setItem('tegar-1bit-palette', nextPalette);
      } catch (err) {
      }
      syncThemeUI();
    });
  }

  paletteMonoBtn?.addEventListener('click', (e) => switchPalette('mono', paletteMonoBtn, e));
  paletteColorBtn?.addEventListener('click', (e) => switchPalette('color', paletteColorBtn, e));

  /* 10. MOBILE NAV & PIXELATED BLUR BACKDROP */
  const siteHeader = $('#site-header');
  const mobileMenuBtn = $('#mobile-menu-btn');
  const mobileNav = $('#mobile-nav');
  const mobileNavBackdrop = $('#mobile-nav-backdrop');
  const pagesNavBar = $('#pages-nav-bar');
  const pagesNavAnchor = $('#pages-nav-anchor');
  const modeEndlessBtn = $('#mode-endless-btn');
  const modePagesBtn = $('#mode-pages-btn');

  let pagesBarThreshold = 0;
  let scrollIdleTimer = null;
  let scrollRafPending = false;

  const isMobileViewport = () => window.innerWidth < 768;

  const syncBackdropState = (open) => {
    const isScrolled = siteHeader?.classList.contains('is-scrolled');
    const shouldBlur =
      open &&
      isMobileViewport() &&
      (isScrolled || currentViewMode === 'pages');
    mobileNavBackdrop?.classList.toggle('is-visible', shouldBlur);
  };

  const setMobileNav = (open) => {
    mobileNav?.classList.toggle('is-open', open);
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
    if (mobileMenuBtn) mobileMenuBtn.textContent = open ? '×' : '≡';
    syncBackdropState(Boolean(open));
  };

  mobileMenuBtn?.addEventListener('click', () => {
    setMobileNav(!mobileNav?.classList.contains('is-open'));
  });

  mobileNavBackdrop?.addEventListener('click', () => {
    setMobileNav(false);
  });

  mobileNav?.addEventListener('click', (e) => {
    if (e.target.closest('.mobile-nav-link')) {
      const pageBtn = e.target.closest('.mobile-pages-tab[data-page-target]');
      if (pageBtn) {
        const targetPage = pageBtn.dataset.pageTarget;
        setMobileNav(false);
        if (targetPage !== currentPage) {
          runPixelNavTransition(() => {
            setActivePage(targetPage, false);
            window.scrollTo({ top: 0, behavior: 'auto' });
          });
        }
        return;
      }
      setMobileNav(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mediaModal && !mediaModal.classList.contains('hidden')) {
        closeMediaModal();
      } else if (modal && !modal.classList.contains('hidden')) {
        closeProjectModal();
      } else if (mobileNav?.classList.contains('is-open')) {
        setMobileNav(false);
      }
    }
  });

  /* 10A. STICKY GLASS HEADER & PAGES SCROLL TRANSFORM */
  function measureLayoutThresholds() {
    if (siteHeader) {
      document.documentElement.style.setProperty('--header-h', `${siteHeader.offsetHeight}px`);
    }
    if (currentViewMode === 'pages' && pagesNavBar) {
      const refEl = document.documentElement.classList.contains('is-past-pages-nav')
        ? pagesNavAnchor
        : pagesNavBar;
      if (refEl) {
        if (!document.documentElement.classList.contains('is-past-pages-nav')) {
          document.documentElement.style.setProperty('--pages-anchor-h', `${pagesNavBar.offsetHeight}px`);
        }
        const rect = refEl.getBoundingClientRect();
        const headerH = siteHeader?.offsetHeight || 58;
        pagesBarThreshold = Math.max(24, rect.top + window.scrollY - headerH + rect.height);
      }
    }
  }

  function handleScrollState(isActivelyScrolling = false) {
    const y = window.scrollY || 0;
    const isScrolled = y > 8;
    siteHeader?.classList.toggle('is-scrolled', isScrolled);

    if (mobileNav?.classList.contains('is-open')) {
      syncBackdropState(true);
    }

    if (currentViewMode !== 'pages') {
      document.documentElement.classList.remove('is-past-pages-nav', 'is-scrolling-past-pages');
      if (scrollIdleTimer) {
        clearTimeout(scrollIdleTimer);
        scrollIdleTimer = null;
      }
      return;
    }

    const pastPagesNav = y > pagesBarThreshold;
    const wasPast = document.documentElement.classList.contains('is-past-pages-nav');
    document.documentElement.classList.toggle('is-past-pages-nav', pastPagesNav);

    if (!pastPagesNav && wasPast && isMobileViewport()) {
      setMobileNav(false);
    }

    if (!isMobileViewport()) {
      if (pastPagesNav) {
        if (isActivelyScrolling) {
          document.documentElement.classList.add('is-scrolling-past-pages');
          if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
          scrollIdleTimer = setTimeout(() => {
            document.documentElement.classList.remove('is-scrolling-past-pages');
            scrollIdleTimer = null;
          }, 260);
        }
      } else {
        document.documentElement.classList.remove('is-scrolling-past-pages');
        if (scrollIdleTimer) {
          clearTimeout(scrollIdleTimer);
          scrollIdleTimer = null;
        }
      }
    } else {
      document.documentElement.classList.remove('is-scrolling-past-pages');
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        handleScrollState(true);
      });
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    measureLayoutThresholds();
    handleScrollState(false);
  });

  /* 10B. VIEW MODE (ENDLESS / PAGES) */
  function setActivePage(pageName, shouldScrollTop = true) {
    currentPage = pageName || 'home';
    document.querySelectorAll('.page-section').forEach((sec) => {
      const isMatch = sec.dataset.page === currentPage;
      sec.classList.toggle('is-active-page', isMatch);
    });
    document.querySelectorAll('[data-page-target]').forEach((tab) => {
      if (tab.dataset.pageTarget === currentPage) {
        tab.setAttribute('aria-current', 'page');
      } else {
        tab.removeAttribute('aria-current');
      }
    });
    if (shouldScrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function applyViewMode(mode, withTransition = false) {
    currentViewMode = mode === 'pages' ? 'pages' : 'endless';
    const doApply = () => {
      document.documentElement.dataset.viewMode = currentViewMode;
      modeEndlessBtn?.setAttribute('aria-pressed', String(currentViewMode === 'endless'));
      modePagesBtn?.setAttribute('aria-pressed', String(currentViewMode === 'pages'));
      if (currentViewMode === 'pages') {
        setMobileNav(false);
        setActivePage(currentPage, false);
      }
      requestAnimationFrame(() => {
        measureLayoutThresholds();
        handleScrollState(false);
      });
    };

    if (withTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.classList.remove('view-mode-animating');
      void document.documentElement.offsetWidth;
      document.documentElement.classList.add('view-mode-animating');
      doApply();
      setTimeout(() => {
        document.documentElement.classList.remove('view-mode-animating');
      }, 380);
    } else {
      doApply();
    }
  }

  function initViewMode() {
    let saved = 'endless';
    try {
      const val = localStorage.getItem('tegar-1bit-view-mode');
      if (val === 'pages' || val === 'endless') saved = val;
    } catch (err) {
    }
    applyViewMode(saved, false);
  }

  modeEndlessBtn?.addEventListener('click', () => {
    if (currentViewMode === 'endless') return;
    applyViewMode('endless', true);
    try {
      localStorage.setItem('tegar-1bit-view-mode', 'endless');
    } catch (err) { }
  });

  modePagesBtn?.addEventListener('click', () => {
    if (currentViewMode === 'pages') return;
    currentPage = 'home';
    applyViewMode('pages', true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    try {
      localStorage.setItem('tegar-1bit-view-mode', 'pages');
    } catch (err) { }
  });

  pagesNavBar?.addEventListener('click', (e) => {
    const tab = e.target.closest('.pages-tab[data-page-target]');
    if (!tab) return;
    const targetPage = tab.dataset.pageTarget;
    if (targetPage === currentPage) return;

    runPixelNavTransition(() => {
      setActivePage(targetPage, false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  });

  /* 10C. COPY EMAIL TO CLIPBOARD */
  const copyEmailBtn = $('#copy-email-btn');
  const copyEmailStatus = $('#copy-email-status');
  const copyToast = $('#copy-toast');
  const copyToastText = $('#copy-toast-text');
  let copyEmailTimer = null;
  let copyToastTimer = null;

  function showCopyToast(message) {
    if (!copyToast || !copyToastText) return;
    copyToastText.textContent = message;
    copyToast.classList.add('is-visible');

    if (copyToastTimer) clearTimeout(copyToastTimer);
    copyToastTimer = setTimeout(() => {
      copyToast.classList.remove('is-visible');
      copyToastTimer = null;
    }, 2000);
  }

  async function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
  }

  copyEmailBtn?.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.copyEmail || 'tgrxn@outlook.com';
    try {
      await copyTextToClipboard(email);
      if (copyEmailStatus) {
        copyEmailStatus.textContent = t('contactEmailCopied');
      }
      showCopyToast(t('contactEmailToast'));

      if (copyEmailTimer) clearTimeout(copyEmailTimer);
      copyEmailTimer = setTimeout(() => {
        if (copyEmailStatus) copyEmailStatus.textContent = email;
        copyEmailTimer = null;
      }, 1800);
    } catch (err) {
      window.location.href = `mailto:${email}`;
    }
  });

  /* 10D. FIRST-VISIT vs. REFRESH PIXEL INTRO ANIMATION */
  function initIntroAnimation() {
    const mode = document.documentElement.dataset.introMode;
    const overlay = $('#pixel-intro-overlay');
    if (!mode || !overlay) return;

    const cleanup = () => {
      overlay.remove();
      delete document.documentElement.dataset.introMode;
    };

    if (mode === 'first') {
      const grid = $('#pixel-intro-grid');
      const pctEl = $('#pixel-intro-pct');
      const barEl = $('#pixel-intro-bar');

      if (grid) {
        const cols = 12;
        const rows = 8;
        const frag = document.createDocumentFragment();
        const tiles = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const tile = document.createElement('div');
            tile.className = 'pixel-intro-tile';
            const bayer = BAYER_4X4[r & 3][c & 3];
            tiles.push({ el: tile, order: bayer });
            frag.appendChild(tile);
          }
        }
        grid.appendChild(frag);

        const steps = [0, 14, 29, 43, 57, 71, 86, 100];
        steps.forEach((value, idx) => {
          setTimeout(() => {
            if (pctEl) pctEl.textContent = `${value}%`;
            if (barEl) barEl.style.width = `${value}%`;
          }, idx * 85);
        });

        setTimeout(() => {
          const boot = $('#pixel-intro-boot');
          if (boot) boot.classList.add('is-hidden');

          tiles.forEach(({ el, order }) => {
            setTimeout(() => {
              el.classList.add('is-cleared');
            }, order * 32);
          });

          setTimeout(cleanup, 16 * 32 + 120);
        }, 760);
      } else {
        setTimeout(cleanup, 1200);
      }
    } else if (mode === 'refresh') {
      const shutter = $('#pixel-intro-shutter');
      if (shutter) {
        const barCount = 14;
        const frag = document.createDocumentFragment();
        for (let i = 0; i < barCount; i++) {
          const bar = document.createElement('div');
          bar.className = i % 2 === 0
            ? 'pixel-shutter-bar is-even'
            : 'pixel-shutter-bar is-odd';
          bar.style.animationDelay = `${(i % 4) * 35}ms`;
          frag.appendChild(bar);
        }
        shutter.appendChild(frag);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            shutter.classList.add('is-running');
          });
        });
      }
      setTimeout(cleanup, 780);
    }
  }

  /* 10E. PIXELATED INTERNAL LINK & PAGES TAB TRANSITION */
  let navOverlayEl = null;
  let navTiles = [];
  let isPixelNavigating = false;

  function ensureNavOverlay() {
    if (navOverlayEl) return;
    const cols = 12;
    const rows = 8;
    const overlay = document.createElement('div');
    overlay.id = 'pixel-nav-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    const frag = document.createDocumentFragment();
    navTiles = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tile = document.createElement('div');
        tile.className = 'pixel-nav-tile';
        navTiles.push({ el: tile, order: BAYER_4X4[r & 3][c & 3] });
        frag.appendChild(tile);
      }
    }
    overlay.appendChild(frag);
    document.body.appendChild(overlay);
    navOverlayEl = overlay;
  }

  function runPixelNavTransition(onCovered) {
    if (isReducedMotion()) {
      onCovered();
      return;
    }
    if (isPixelNavigating) return;

    ensureNavOverlay();
    isPixelNavigating = true;
    navOverlayEl.classList.add('is-active');

    const stepMs = 12;

    navTiles.forEach(({ el, order }) => {
      setTimeout(() => el.classList.add('is-solid'), order * stepMs);
    });

    const coverDoneMs = 15 * stepMs + 40;
    setTimeout(() => {
      onCovered();

      navTiles.forEach(({ el, order }) => {
        setTimeout(() => el.classList.remove('is-solid'), (15 - order) * stepMs);
      });

      setTimeout(() => {
        navOverlayEl.classList.remove('is-active');
        isPixelNavigating = false;
      }, 15 * stepMs + 60);
    }, coverDoneMs);
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || href === '#') return;

    const targetId = href.slice(1);
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    e.preventDefault();

    const targetPage = targetEl.dataset.page || (targetId === 'top' ? 'home' : null);

    runPixelNavTransition(() => {
      if (currentViewMode === 'pages' && targetPage) {
        setActivePage(targetPage, false);
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
      }

      if (history.replaceState) {
        history.replaceState(null, '', href);
      }
    });
  });

  /* 11. INIT */
  function init() {
    initLanguage();
    initTheme();
    initViewMode();
    applyLanguage();
    syncThemeUI();
    initIntroAnimation();
    measureLayoutThresholds();
    handleScrollState(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
