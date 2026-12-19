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
      tocMediaMeta: '04 TYPES',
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
      paletteAria: 'Switch color theme between Mono, Random, and Color',
      paletteMono: 'MONO',
      paletteColor: 'COLOR',
      paletteRandom: 'RANDOM',
      cityHeader: 'SYS 00 · FLIGHT.LOOP',
      cityStatus: 'AUTO · IDLE',
      cityCanvasAria: 'Idle 1-bit animated city skyline with a plane flying past',
      cityFooter: 'CITY PARALLAX · 1-BIT',
      citySpeed: 'CRUISE: CONST',
      audioLyricsToggleAria: 'Toggle lyrics',
      audioNoLyrics: 'No lyrics',
      modelViewOnly: 'VIEW ONLY',
      modelLoading: 'LOADING 3D…',
      modelReady: 'READY · ORBIT',
      modelError: 'FAILED TO LOAD 3D',
      modelHint: 'DRAG · SCROLL',
      modelAutoRotate: 'AUTO',
      modelReset: 'RESET',
      videoNoSubtitles: 'No subtitles',
      videoRepeatAria: 'Toggle repeat',
      videoSubtitleAria: 'Toggle subtitles',
      videoPlayAria: 'Play video',
      videoPauseAria: 'Pause video',
      videoMuteAria: 'Toggle mute',
      videoRewindAria: 'Rewind 5 seconds',
      videoForwardAria: 'Forward 5 seconds',
      videoSeekAria: 'Video progress seek bar',
      videoSpeedLabel: 'Playback speed',
      videoSpeedAria: 'Playback speed',
      videoSpeedNormal: 'Normal',
      descMore: 'MORE',
      descLess: 'LESS',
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
      tocMediaMeta: '04 TIPE',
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
      paletteAria: 'Ubah tema warna antara Mono, Acak, dan Warna',
      paletteMono: 'MONO',
      paletteColor: 'WARNA',
      paletteRandom: 'ACAK',
      cityHeader: 'SYS 00 · PENERBANGAN.LOOP',
      cityStatus: 'AUTO · DIAM',
      cityCanvasAria: 'Animasi 1-bit kota bergerak dengan pesawat melintas',
      cityFooter: 'KOTA PARALAKS · 1-BIT',
      citySpeed: 'KECEPATAN: KONSTAN',
      audioLyricsToggleAria: 'Tampilkan atau sembunyikan lirik',
      audioNoLyrics: 'Tidak ada lirik',
      modelViewOnly: 'LIHAT SAJA',
      modelLoading: 'MEMUAT 3D…',
      modelReady: 'SIAP · PUTAR',
      modelError: 'GAGAL MEMUAT 3D',
      modelHint: 'GESER · GULIR',
      modelAutoRotate: 'AUTO',
      modelReset: 'RESET',
      videoNoSubtitles: 'Tidak ada subtitle',
      videoRepeatAria: 'Aktifkan atau matikan ulangi',
      videoSubtitleAria: 'Aktifkan atau matikan subtitle',
      videoPlayAria: 'Putar video',
      videoPauseAria: 'Jeda video',
      videoMuteAria: 'Bisukan atau bunyikan audio',
      videoRewindAria: 'Mundur 5 detik',
      videoForwardAria: 'Maju 5 detik',
      videoSeekAria: 'Bilah durasi video',
      videoSpeedLabel: 'Kecepatan putar',
      videoSpeedAria: 'Kecepatan putar',
      videoSpeedNormal: 'Normal',
      descMore: 'SELENGKAPNYA',
      descLess: 'SEMBUNYIKAN',
    },
  };

  const CATEGORY_LABELS = {
    en: { RANDOM: 'RANDOM', ARCHIVE: 'ARCHIVE', DIARY: 'DIARY' },
    id: { RANDOM: 'ACAK', ARCHIVE: 'ARSIP', DIARY: 'DIARI' },
  };

  const MEDIA_LABELS = {
    en: { IMG: 'PHOTO', VID: 'VIDEO', AUD: 'AUDIO', MDL: 'MODEL' },
    id: { IMG: 'FOTO', VID: 'VIDEO', AUD: 'AUDIO', MDL: 'MODEL' },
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
        src: './Media/Poster_01.webp',
        previewSrc: './Media/Poster_01_Preview.webp',
        year: '2024',
        fullDate: '2024-04-06',
        label: { en: '[ IMAGE SLOT ]', id: '[ SLOT GAMBAR ]' },
        title: { en: 'Mine.', id: 'Milikku.' },
        description: {
          en: "My first poster that I've created for my wife, crafted with Canva",
          id: 'Poster pertama yang aku buat untuk istriku, dibuat dengan Canva',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
      {
        src: './Media/Poster_02.webp',
        previewSrc: './Media/Poster_02_Preview.webp',
        year: '2025',
        fullDate: '2025-01-16',
        label: { en: '[ IMAGE SLOT ]', id: '[ SLOT GAMBAR ]' },
        title: { en: 'Eternal', id: 'Abadi' },
        description: {
          en: "My second poster that I've created for my wife, crafted with Photoshop",
          id: 'Poster kedua yang aku buat untuk istriku, dibuat dengan Photoshop',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
    ],
    VID: [
      {
        src: './Media/Video_01.mp4',
        previewSrc: './Media/Video_01.gif',
        poster: '',
        subSrc: '',
        year: '2026',
        fullDate: '2026-12-19',
        label: { en: '[ ▶ CLIP SLOT ]', id: '[ ▶ SLOT KLIP ]' },
        title: { en: 'An everlasting journey', id: 'Perjalanan yang abadi' },
        description: {
          en: 'Grow old together, embracing every journey of life, sharing countless memories & choosing each other through every moment. Love that lasts beyond time, forever & always.',
          id: 'Menua bersama, merangkul setiap perjalanan hidup, berbagi kenangan tak terhitung & selalu memilih satu sama lain di setiap momen. Cinta yang bertahan melampaui waktu, selamanya & selalu.',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
    ],
    AUD: [
      {
        src: './Media/Audio_01.opus',
        year: '2026',
        fullDate: '2026-12-19',
        duration: '3:54',
        lrc: '',
        lrcSrc: '',
        waveform: [0.5, 0.5, 0.5, 0.33, 0.58, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.83, 0.83, 0.92, 0.92, 0.92, 0.92, 1.0, 0.92, 1.0, 1.0, 0.92, 0.58, 1.0, 0.92, 0.92, 1.0, 1.0, 1.0, 1.0, 1.0, 0.92, 0.83, 0.25, 0.25, 0.17, 0.17, 0.42, 0.83, 0.75, 0.83, 0.83, 0.83, 0.92, 0.83, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.83, 0.92, 0.83, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.92, 0.75, 0.67],
        label: { en: '[ ♪ TRACK SLOT ]', id: '[ ♪ SLOT TREK ]' },
        title: { en: 'Music', id: 'Musik' },
        description: {
          en: 'Some Melodic Deep House Music',
          id: 'Musik Melodic Deep House',
        },
        action: { en: 'OPEN FULLSCREEN', id: 'BUKA LAYAR PENUH' },
      },
    ],
    MDL: [
      {
        src: './Media/Model_01.glb',
        previewSrc: './Media/Model_01.webp',
        year: '2026',
        fullDate: '2026-12-19',
        label: { en: '[ ◆ 3D MODEL ]', id: '[ ◆ MODEL 3D ]' },
        title: { en: 'Spaceship', id: 'Pesawat Luar Angkasa' },
        description: {
          en: '3d model of spaceship',
          id: 'Model 3D pesawat luar angkasa',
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

  const RANDOM_PALETTES = [
    ["000", "Reference \u2014 Ivory & Wine Violet / Velvet Black & Royal Violet", ["#FAF7F0", "#F5EFE3", "#E6D8BE", "#783562", "#5A2348", "#3D1530", "#CEA455", "#B78A3A", "#8F6822", "#5C4E55", "#262023", "#111011"], ["#221A26", "#111011", "#09070B", "#8A4CBF", "#692E94", "#471A6B", "#F2D070", "#D4A33B", "#A17622", "#9A8E9E", "#E6D8BE", "#F2E9D8"]],
    ["001", "Midnight Navy (#0B132B) | Ice Blue (#DCEAF7)", ["#EDF4FA", "#DCEAF7", "#B9D6F1", "#2C4696", "#1D3272", "#12214F", "#D47453", "#C65129", "#9B3C1C", "#494C61", "#21222C", "#111218"], ["#1A1F2E", "#0F121A", "#08090D", "#345BD0", "#1F40A3", "#132A72", "#EA977C", "#E76337", "#CE4213", "#A7A6B1", "#E2E1DC", "#F0F0EE"]],
    ["002", "Charcoal (#242424) | Champagne (#F3E5C8)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#ACA5A8", "#E8DFCE", "#F5EFE4"]],
    ["003", "Obsidian (#171717) | Silver Mist (#D9DDE2)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#A7A3AD", "#E1DDD5", "#EFEDEA"]],
    ["004", "Deep Ocean (#102A43) | Seafoam (#B8E0D2)", ["#F6F9F8", "#E9F1EE", "#D0E2DB", "#1D4469", "#102A43", "#06131F", "#D65252", "#C92728", "#9E1A1B", "#454A54", "#1F1F23", "#101013"], ["#1A242E", "#0F141A", "#080A0D", "#3083D4", "#1C62A5", "#104373", "#EC797A", "#EA3335", "#D00F12", "#A0A4AA", "#D7DED1", "#E8EEE6"]],
    ["005", "Forest Green (#183A2D) | Cream (#F5F0E1)", ["#FAF7F1", "#F5F0E1", "#ECE1C1", "#295C48", "#183A2D", "#0A1A14", "#C167B6", "#AF41A2", "#892F7E", "#484E4E", "#1F2121", "#101111"], ["#1C2B25", "#111815", "#080C0B", "#4CB98F", "#338F6C", "#21644A", "#DA8CD0", "#CD51BE", "#B22EA2", "#ACA7AD", "#E9E3D5", "#F5F2EA"]],
    ["006", "Dark Slate (#263238) | Cloud White (#ECEFF1)", ["#F6F8F8", "#ECEFF1", "#D4DBE0", "#3C4D55", "#263238", "#131A1D", "#C06877", "#AE4254", "#88303F", "#4B4C51", "#212123", "#111112"], ["#202527", "#131516", "#090A0B", "#698A9B", "#4C6876", "#334752", "#DA8C99", "#CD5166", "#B22E45", "#AAA7B0", "#E6E2DA", "#F3F1ED"]],
    ["007", "Royal Navy (#14213D) | Soft Gold (#F4D58D)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#33508F", "#233A6C", "#16274B", "#CB715D", "#BB4D35", "#923926", "#4B4E60", "#21232B", "#121318"], ["#1B202D", "#101319", "#08090D", "#3E69C5", "#284C99", "#19336B", "#E29483", "#DA5F43", "#C03E20", "#ACA29C", "#E9DBBC", "#F5ECD7"]],
    ["008", "Dark Plum (#32174D) | Lavender (#DCC6F0)", ["#F7F5FA", "#EDE7F3", "#D9CBE6", "#4B2671", "#32174D", "#1B0C2B", "#CECE5A", "#BFBF31", "#969622", "#4F4457", "#221E25", "#121014"], ["#241A2D", "#140F19", "#0A080D", "#823BC9", "#61259D", "#42176E", "#E5E581", "#DFDF3F", "#C6C61B", "#A79FB0", "#E2D6DA", "#F0E8ED"]],
    ["009", "Espresso (#38251D) | Vanilla (#F5E6CA)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#583C30", "#38251D", "#1A110D", "#68C0AE", "#42AE98", "#308876", "#50484A", "#221F20", "#121011"], ["#29211E", "#171311", "#0C0A09", "#AC7059", "#84523E", "#5C3829", "#8CDAC9", "#51CDB2", "#2EB296", "#ACA5A8", "#E9E0CE", "#F5EFE5"]],
    ["010", "Deep Burgundy (#4A1728) | Blush Pink (#F4C7D0)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#6E263E", "#4A1728", "#280B15", "#5BCD6E", "#33BD4A", "#249437", "#56444D", "#251E21", "#140F11"], ["#2D1A21", "#191013", "#0D0809", "#C83C6A", "#9B264D", "#6C1834", "#82E492", "#41DD5B", "#1DC339", "#AC9FAA", "#E9D6D0", "#F5E9E6"]],
    ["011", "Midnight Teal (#123C40) | Pale Aqua (#C5E8E7)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#205F65", "#123C40", "#071B1D", "#D15789", "#C22E6B", "#982051", "#464F53", "#1F2123", "#101112"], ["#1A2C2E", "#0F191A", "#080C0D", "#37C0CC", "#22959F", "#15686F", "#E77EAA", "#E23B81", "#C81862", "#A3A6AE", "#DBE0D7", "#EAF0EB"]],
    ["012", "Graphite (#30343B) | Pearl (#E8E6E3)", ["#F1F0EE", "#E8E6E3", "#D6D2CC", "#484D56", "#30343B", "#1B1E22", "#C07468", "#AE5142", "#883C30", "#4E4C52", "#222124", "#121213"], ["#222326", "#131415", "#0A0A0B", "#747F8F", "#555E6C", "#3A404A", "#DA958C", "#CD5F51", "#B23D2E", "#AAA5AD", "#E5E0D6", "#F2EFEA"]],
    ["013", "Dark Olive (#343D22) | Sage (#C5D1B0)", ["#F8F8F6", "#EEF0EB", "#DADFD3", "#4F5C36", "#343D22", "#1B2011", "#6877C0", "#4254AE", "#303F88", "#4F4F4B", "#222221", "#121211"], ["#25291F", "#151712", "#0B0C09", "#8EA85C", "#6B8141", "#4A5A2B", "#8C98DA", "#5164CD", "#2E43B2", "#A3A1A3", "#DBD9C6", "#EAEBDF"]],
    ["014", "Ink Blue (#172554) | Powder Blue (#C7DDF2)", ["#F5F7FA", "#E7EDF3", "#CBD9E6", "#263978", "#172554", "#0C1531", "#D27757", "#C3552D", "#99401F", "#474859", "#202026", "#101115"], ["#1A1E2E", "#0F121A", "#08090D", "#365ACE", "#213FA0", "#142A70", "#E89A7D", "#E4673A", "#CB4616", "#A3A3B0", "#DBDDDA", "#EBEDED"]],
    ["015", "Deep Maroon (#471D2A) | Rose Quartz (#EBC7D1)", ["#F9F5F6", "#F2E8EB", "#E4CDD4", "#692E40", "#471D2A", "#270F16", "#66C178", "#40AF56", "#2E8840", "#55464D", "#251F21", "#141012"], ["#2B1C21", "#181113", "#0C0809", "#BA4A6D", "#90324F", "#652035", "#8BD99A", "#50CD68", "#2EB247", "#AA9FAA", "#E6D6D0", "#F3E9E6"]],
    ["016", "Dark Chocolate (#302018) | Sand (#E8D5B7)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#7E5644", "#5F3F30", "#412A20", "#68C0B0", "#42AE9A", "#308878", "#5B504F", "#292323", "#171313"], ["#2A221E", "#171311", "#0C0A09", "#AE7456", "#86553C", "#5D3A28", "#8CDACC", "#51CDB8", "#2EB29C", "#AAA2A5", "#E5DBC8", "#F2ECE0"]],
    ["017", "Pine Green (#174A36) | Mint (#C1E8D0)", ["#F6F9F7", "#E9F2EC", "#CFE3D6", "#266E52", "#174A36", "#0B281D", "#CD5BC0", "#BD33AE", "#942488", "#475351", "#202323", "#101312"], ["#1A2D26", "#101915", "#080D0B", "#3CC892", "#269B6E", "#186C4C", "#E482D8", "#DD41CB", "#C31DB0", "#A2A6AA", "#DAE0D0", "#EAF0E6"]],
    ["018", "Storm Gray (#3A4149) | Frost (#E3E8ED)", ["#F0F2F5", "#E3E8ED", "#CAD4DE", "#515A65", "#3A4149", "#252A30", "#C06B68", "#AE4642", "#883330", "#515056", "#242326", "#131315"], ["#222426", "#131415", "#0A0A0B", "#738192", "#54606E", "#39424C", "#DA8F8C", "#CD5651", "#B2342E", "#A9A6AF", "#E4E0D9", "#F1F0EC"]],
    ["019", "Aubergine (#402344) | Lilac (#D9BCE8)", ["#F8F5F9", "#EFE8F2", "#DDCDE4", "#5E3664", "#402344", "#241326", "#9FC068", "#85AE42", "#678830", "#534855", "#241F24", "#131014"], ["#281E29", "#171117", "#0B090C", "#A258AD", "#7C3D85", "#56285D", "#BCDA8C", "#9ECD51", "#80B22E", "#A79DAE", "#E1D3D7", "#EFE6EB"]],
    ["020", "Deep Cyan (#123D4A) | Ice Mint (#C8ECEA)", ["#F5F9F9", "#E8F2F1", "#CDE4E2", "#1F5D70", "#123D4A", "#081F26", "#D65276", "#C82853", "#9D1B3E", "#464F56", "#1F2124", "#101214"], ["#1A292E", "#0F171A", "#080C0D", "#32ADD3", "#1D85A5", "#115D74", "#EB7998", "#E93464", "#CF1043", "#A3A6AF", "#DCE2D8", "#EBF1EC"]],
    ["021", "Black (#101010) | Arctic White (#F5F5F5)", ["#F7F7F7", "#F5F5F5", "#E1E1E1", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#ACA8B1", "#E9E4DB", "#F5F3EE"]],
    ["022", "Navy Blue (#172A45) | Warm Beige (#E8D8C3)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#274268", "#172A45", "#0B1523", "#CA675E", "#BA4136", "#922F26", "#474A55", "#202024", "#101113"], ["#1B222D", "#101419", "#080A0C", "#4076C4", "#295799", "#1A3B6B", "#E18C83", "#D95244", "#BE3021", "#AAA2A7", "#E5DCCC", "#F2ECE3"]],
    ["023", "Dark Emerald (#064E3B) | Pale Mint (#D1FAE5)", ["#E4FBEF", "#D1FAE5", "#AAF8D0", "#0E795D", "#064E3B", "#02241B", "#DE4ABB", "#D21EA7", "#A51382", "#425452", "#1E2222", "#0F1212"], ["#1A2E28", "#0F1A17", "#080D0B", "#27DCAD", "#15AC85", "#0B795C", "#EE76D1", "#EE2FC0", "#D50BA4", "#A5A9AE", "#DEE6D6", "#EDF4EA"]],
    ["024", "Burgundy (#581C32) | Ivory (#FFF1E6)", ["#FEF7F0", "#FFF1E6", "#FFDABD", "#7B2C49", "#581C32", "#36101E", "#5CCC6B", "#34BC46", "#259333", "#594650", "#271F23", "#151013"], ["#2D1A21", "#191013", "#0D080A", "#C73D70", "#9B2752", "#6C1838", "#82E38F", "#42DC56", "#1EC234", "#AEA7AE", "#ECE3D7", "#F7F2EB"]],
    ["025", "Deep Indigo (#29245C) | Light Periwinkle (#D8D7F5)", ["#E9E8F8", "#D8D7F5", "#B7B5EE", "#3C357E", "#29245C", "#19163C", "#C49C64", "#B2823E", "#8B642D", "#4C485B", "#222028", "#121116"], ["#1D1C2C", "#111018", "#09080C", "#5348BC", "#393092", "#251F66", "#DBBA8A", "#D09B4E", "#B67D2B", "#A6A2B1", "#E0DBDB", "#EFECEE"]],
    ["026", "Dark Terracotta (#783F2C) | Peach (#FFD6C2)", ["#FDE4D8", "#FFD6C2", "#FFBB99", "#99553E", "#783F2C", "#582D1E", "#62C6AD", "#3BB596", "#2A8D74", "#62504E", "#2D2423", "#1A1313"], ["#2C201B", "#191210", "#0C0908", "#C06345", "#95472D", "#68301D", "#87DEC8", "#4AD4B1", "#27BA95", "#AEA2A7", "#ECDBCC", "#F7ECE3"]],
    ["027", "Midnight Purple (#241638) | Pale Violet (#E8DDF5)", ["#F3EDF9", "#E8DDF5", "#D3BCED", "#5A3A88", "#422867", "#2D1A47", "#C4BB64", "#B2A83E", "#8B832D", "#53495E", "#26212A", "#141117"], ["#221C2B", "#141018", "#0A080C", "#7748BC", "#583091", "#3C1F65", "#DBD48A", "#D0C44E", "#B6A92B", "#AAA3B1", "#E5DDDB", "#F2EDEE"]],
    ["028", "Deep Moss (#34432F) | Linen (#F1EBDD)", ["#F6F3EC", "#F1EBDD", "#E6DABF", "#4C6045", "#34432F", "#1F281C", "#7E68C0", "#5D42AE", "#463088", "#4F514F", "#232323", "#131312"], ["#222721", "#141613", "#0A0B09", "#76996A", "#57744D", "#3B5034", "#9F8CDA", "#6F51CD", "#4E2EB2", "#ABA6AC", "#E8E1D4", "#F4F0E9"]],
    ["029", "Dark Cobalt (#153E75) | Sky Blue (#C8E3FA)", ["#DCECFA", "#C8E3FA", "#A0D0F9", "#22569B", "#153E75", "#0C2950", "#DE554A", "#D22B1E", "#A51D13", "#474F62", "#20232C", "#101319"], ["#1A222E", "#0F141A", "#080A0D", "#2775DC", "#1556AC", "#0B3A79", "#EE7F76", "#EE3D2F", "#D51A0B", "#A3A5B2", "#DCDFDD", "#EBEFEF"]],
    ["030", "Dark Rose (#702D45) | Pale Rose (#F8DDE5)", ["#FBEEF2", "#F8DDE5", "#F3BACA", "#913F5C", "#702D45", "#511E30", "#66C273", "#40B050", "#2E893B", "#604B55", "#2C2126", "#191215"], ["#2B1C22", "#181013", "#0C080A", "#BA4972", "#903153", "#642038", "#8ADA96", "#4FCE61", "#2DB340", "#ADA3AE", "#EADDD6", "#F6EDEA"]],
    ["031", "Deep Teal (#164E63) | Powder Cyan (#CFFAFE)", ["#E4FBFD", "#CFFAFE", "#A5F7FF", "#246D88", "#164E63", "#0C313F", "#D94F6E", "#CC244A", "#A01837", "#47545D", "#202529", "#101417"], ["#1A282E", "#0F171A", "#080B0D", "#2EA8D6", "#1A81A8", "#0F5A76", "#EE7792", "#ED305B", "#D40C3A", "#A5A9B3", "#DEE6DE", "#EDF4F0"]],
    ["032", "Slate Blue (#334155) | Mist Blue (#DBEAFE)", ["#EFF6FE", "#DBEAFE", "#B1D3FF", "#485A73", "#334155", "#212B39", "#C06F68", "#AE4B42", "#883730", "#4F5059", "#232428", "#131316"], ["#1F2328", "#121417", "#090A0B", "#617CA3", "#455C7D", "#2E3F57", "#DA938C", "#CD5C51", "#B23A2E", "#A7A6B3", "#E1E1DE", "#EFF0F0"]],
    ["033", "Dark Mahogany (#49291E) | Almond (#EEDCC8)", ["#F9F7F5", "#F2EDE8", "#E4D9CD", "#6B3F2F", "#49291E", "#291610", "#67C1AB", "#41AF94", "#2F8973", "#55494A", "#252020", "#141111"], ["#2B201C", "#181311", "#0C0908", "#B9674A", "#8F4A32", "#643220", "#8CDAC7", "#51CDAF", "#2EB292", "#ABA3A8", "#E7DDCE", "#F3EDE4"]],
    ["034", "Dark Jade (#14532D) | Celadon (#D1E7C5)", ["#F7F9F6", "#ECF1E9", "#D6E2D0", "#227844", "#14532D", "#0A2F19", "#C951D6", "#B827C8", "#901A9D", "#46554E", "#1F2422", "#101412"], ["#1A2E22", "#0F1A13", "#080D0A", "#32D372", "#1DA553", "#117438", "#E079EB", "#D734E9", "#BC10CF", "#A5A5A7", "#DEE0CD", "#EDF0E3"]],
    ["035", "Dark Orchid (#512E5F) | Orchid Mist (#EADCF2)", ["#F3EBF7", "#EADCF2", "#D8BDE8", "#6D417F", "#512E5F", "#371E41", "#ADC068", "#97AE42", "#758830", "#574B5C", "#272129", "#161217"], ["#261D2A", "#161118", "#0B090C", "#9554B0", "#713A88", "#4E265F", "#C9DA8C", "#B3CD51", "#97B22E", "#AAA3B0", "#E6DDDA", "#F3EDED"]],
    ["036", "Deep Rust (#78350F) | Apricot (#FED7AA)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#A04B1A", "#78350F", "#512208", "#4ADEC9", "#1ED2B9", "#13A591", "#624D46", "#2C221F", "#191210"], ["#2E211A", "#1A130F", "#0D0908", "#DC6927", "#AC4C15", "#79330B", "#76EEDE", "#2FEED4", "#0BD5B9", "#AEA2A2", "#ECDBC5", "#F7ECDD"]],
    ["037", "Charcoal Blue (#253247) | Pale Steel (#CBD5E1)", ["#F6F7F8", "#EBEDF0", "#D3D8DF", "#384A67", "#253247", "#151D29", "#C07268", "#AE4F42", "#883B30", "#4B4C55", "#212125", "#111214"], ["#1E2229", "#121417", "#090A0C", "#5979AC", "#3E5984", "#293D5C", "#DA958C", "#CD5F51", "#B23D2E", "#A4A2AD", "#DCDBD5", "#ECECEA"]],
    ["038", "Dark Wine (#5B2333) | Soft Coral (#F6C5B9)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#7D3449", "#5B2333", "#3B1520", "#63C478", "#3DB256", "#2C8B40", "#5A4850", "#282023", "#161113"], ["#2C1C20", "#181013", "#0C0809", "#BD4669", "#922F4C", "#661E33", "#89DC9A", "#4DD168", "#2AB747", "#AC9FA5", "#E9D6C9", "#F5E8E1"]],
    ["039", "Deep Pine (#1C4532) | Pale Lime (#E4F2C2)", ["#F8FAF5", "#F0F3E7", "#DFE6CB", "#2D674C", "#1C4532", "#0E251A", "#C266BE", "#B040AB", "#892E85", "#495150", "#202322", "#111312"], ["#1C2B24", "#111815", "#080C0A", "#4ABA86", "#329064", "#206545", "#D98BD7", "#CD50C9", "#B22EAE", "#A9A8A7", "#E4E3CC", "#F1F2E3"]],
    ["040", "Dark Sapphire (#142F5A) | Glacier Blue (#D5E9FA)", ["#E8F2FB", "#D5E9FA", "#AED6F8", "#214680", "#142F5A", "#0A1B36", "#D95F4F", "#CC3724", "#A02718", "#464B5B", "#1F2127", "#101115"], ["#1A212E", "#0F131A", "#080A0D", "#2E6FD6", "#1A51A8", "#0F3776", "#EE8577", "#ED4630", "#D4230C", "#A6A6B2", "#E0E1DD", "#EEF0EF"]],
    ["041", "Midnight Black (#121212) | Warm White (#FAF7F0)", ["#FBF9F4", "#FAF7F0", "#F1E7D0", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#ADA9B0", "#EBE5DA", "#F6F3ED"]],
    ["042", "Graphite Gray (#343A40) | Soft Lavender (#E6DFF2)", ["#F1EEF7", "#E6DFF2", "#CFC1E7", "#4C535B", "#343A40", "#1F2327", "#C06868", "#AE4242", "#883030", "#4F4E53", "#232225", "#131214"], ["#222426", "#131415", "#0A0A0B", "#74828F", "#55616C", "#3A424A", "#DA8C8E", "#CD5154", "#B22E32", "#A9A4B0", "#E5DEDA", "#F2EEED"]],
    ["043", "Deep Brown (#3D2B1F) | Dusty Pink (#E8C4C4)", ["#F9F6F6", "#F1E9E9", "#E2D0D0", "#5D4332", "#3D2B1F", "#1F150F", "#68C0B7", "#42AEA3", "#30887F", "#524A4A", "#232020", "#131111"], ["#2A231E", "#171411", "#0C0A09", "#AD7A58", "#855A3D", "#5D3D28", "#8CDAD2", "#51CDC1", "#2EB2A6", "#AA9EA7", "#E5D6CC", "#F2E8E3"]],
    ["044", "Dark Cyan (#164E5A) | Pale Yellow (#FDF1C7)", ["#FCF5DC", "#FDF1C7", "#FEE99D", "#246F7F", "#164E5A", "#0C2F36", "#D6527D", "#C8285C", "#9D1B45", "#47545B", "#202427", "#101415"], ["#1A2A2E", "#0F181A", "#080C0D", "#32B6D3", "#1D8DA5", "#116274", "#EB799E", "#E9346F", "#CF104F", "#AEA7A8", "#ECE3CD", "#F7F2E4"]],
    ["045", "Deep Violet (#39235B) | Mint Cream (#DDF5E8)", ["#EDF9F3", "#DDF5E8", "#BCEDD3", "#51347D", "#39235B", "#24153B", "#C4BA63", "#B2A63D", "#8B812C", "#51485B", "#242028", "#131116"], ["#221C2C", "#141018", "#0A080C", "#7546BD", "#562F92", "#3A1E66", "#DCD389", "#D1C34D", "#B7A82A", "#A7A8AE", "#E2E4D7", "#F0F3EB"]],
    ["046", "Dark Green (#1B4332) | Light Peach (#FFE0CC)", ["#FEEDE2", "#FFE0CC", "#FFC7A3", "#2C654D", "#1B4332", "#0D231A", "#C266BB", "#B040A8", "#892E83", "#485150", "#202222", "#111212"], ["#1C2B25", "#101815", "#080C0A", "#49BA8B", "#319068", "#206447", "#DA8AD4", "#CE4FC4", "#B32DA8", "#AEA4A9", "#ECDECF", "#F7EEE5"]],
    ["047", "Deep Blue (#1E3A8A) | Pale Gold (#FDE9B2)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#2D4EAE", "#1E3A8A", "#132967", "#DA704E", "#CD4C23", "#A13817", "#494E68", "#212330", "#11131B"], ["#1A1F2E", "#0F121A", "#08090D", "#2D59D7", "#193EA9", "#0E2977", "#EE9476", "#EE5E2F", "#D53D0B", "#AEA6A4", "#ECE1C7", "#F7F0DF"]],
    ["048", "Dark Crimson (#641E2D) | Soft Gray (#E5E1E6)", ["#EFECEF", "#E5E1E6", "#D2CAD4", "#872E41", "#641E2D", "#42121C", "#5ACE7B", "#31BF59", "#229643", "#5D464E", "#291F23", "#171012"], ["#2D1A1E", "#190F12", "#0D0809", "#C93B5A", "#9D253F", "#6E172A", "#81E59D", "#3FDF6C", "#1BC64B", "#A9A4AE", "#E4DED7", "#F1EEEB"]],
    ["049", "Dark Turquoise (#164E52) | Pale Coral (#F8D1C5)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#247177", "#164E52", "#0B2C2F", "#D2568C", "#C42C6E", "#9A1E54", "#475458", "#202426", "#101315"], ["#1A2C2E", "#0F191A", "#080C0D", "#36C4CE", "#2199A1", "#146B71", "#E87DAC", "#E43A84", "#CB1665", "#ADA1A7", "#EAD9CD", "#F6EBE3"]],
    ["050", "Dark Taupe (#51443C) | Cream White (#F7F0E5)", ["#FBF8F4", "#F7F0E5", "#EFDEC5", "#6D5D53", "#51443C", "#372E28", "#68C0B6", "#42AEA1", "#30887D", "#575152", "#272425", "#161414"], ["#262321", "#161413", "#0B0A0A", "#957D6E", "#715D50", "#4E3F36", "#8CDAD1", "#51CDBF", "#2EB2A3", "#ADA7AE", "#EAE3D6", "#F5F2EA"]],
    ["051", "Midnight Green (#12372A) | Pale Pink (#F8DDE8)", ["#FBEEF4", "#F8DDE8", "#F3BAD1", "#338F6E", "#236C52", "#164B38", "#CB5DBB", "#BB35A8", "#922683", "#4B5C58", "#212928", "#121716"], ["#1B2D26", "#101916", "#080D0B", "#3EC597", "#289972", "#196B4F", "#E283D3", "#DA43C3", "#C020A7", "#ADA3AE", "#EADDD7", "#F6EDEB"]],
    ["052", "Deep Slate (#263746) | Pale Peach (#FFE3D1)", ["#FEF0E6", "#FFE3D1", "#FFCAA8", "#3A5165", "#263746", "#152029", "#C0686A", "#AE4245", "#883033", "#4B4D55", "#212225", "#111214"], ["#1E2429", "#121517", "#090A0C", "#5B85A9", "#406382", "#2A445A", "#DA8C8E", "#CD5155", "#B22E33", "#AEA5AA", "#ECDFD0", "#F7EFE6"]],
    ["053", "Dark Plum Wine (#48243C) | Soft Mint (#D6F0E3)", ["#E6F5ED", "#D6F0E3", "#B7E6CF", "#683758", "#48243C", "#2A1423", "#77C068", "#54AE42", "#3F8830", "#554852", "#251F24", "#141013"], ["#2A1E26", "#171115", "#0C090B", "#AE5690", "#863C6D", "#5D284B", "#98DA8C", "#65CD51", "#44B22E", "#A6A7AD", "#E0E3D6", "#EEF2EA"]],
    ["054", "Dark Bronze (#51402B) | Champagne White (#F5E8CC)", ["#F7EFDE", "#F5E8CC", "#F0D9A8", "#705A3F", "#51402B", "#34281A", "#68BBC0", "#42A8AE", "#308388", "#57504E", "#272322", "#151312"], ["#29241E", "#171512", "#0C0A09", "#AA865A", "#83643F", "#5B452A", "#8CD6DA", "#51C7CD", "#2EACB2", "#ACA6A9", "#E9E0CF", "#F5F0E5"]],
    ["055", "Deep Ocean Blue (#123456) | Pale Lilac (#E8DFF5)", ["#F3EFF9", "#E8DFF5", "#D1BFED", "#1F4D7C", "#123456", "#091D31", "#DB4E4E", "#CE2222", "#A21616", "#464C5A", "#1F2126", "#101215"], ["#1A242E", "#0F141A", "#080A0D", "#2C82D9", "#1861AA", "#0D4277", "#EE7676", "#EE2F2F", "#D50B0B", "#AAA4B1", "#E5DEDB", "#F2EEEE"]],
    ["056", "Dark Fern (#294936) | Soft Lemon (#F8F3C5)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#3D684F", "#294936", "#182C20", "#B868C0", "#A442AE", "#803088", "#4C5251", "#222423", "#121313"], ["#1F2923", "#121714", "#090B0A", "#5DA77B", "#42805B", "#2C593E", "#D28CDA", "#C151CD", "#A62EB2", "#ADA8A7", "#EAE4CD", "#F6F2E3"]],
    ["057", "Dark Steel (#374151) | Pale Aqua (#D8F3F0)", ["#E8F7F5", "#D8F3F0", "#B7EBE5", "#4D5A6E", "#374151", "#242B36", "#C07268", "#AE4E42", "#883A30", "#505058", "#242427", "#131315"], ["#202327", "#131416", "#090A0B", "#697C9B", "#4C5C76", "#333F52", "#DA958C", "#CD6051", "#B23E2E", "#A6A8B0", "#E0E4DA", "#EFF2ED"]],
    ["058", "Dark Copper (#713F2A) | Powder Rose (#F5D5D0)", ["#F8E5E2", "#F5D5D0", "#F0B6AC", "#92553C", "#713F2A", "#512C1C", "#62C6B2", "#3BB49C", "#2A8D79", "#60504D", "#2C2423", "#191312"], ["#2C201C", "#191310", "#0C0908", "#BF6946", "#944C2E", "#67331D", "#88DDCC", "#4BD3B7", "#28B99B", "#ACA2AA", "#E9DBD0", "#F5ECE6"]],
    ["059", "Deep Aubergine (#35203E) | Soft Butter (#F5E8B5)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#51335E", "#35203E", "#1B1020", "#AEC068", "#98AE42", "#768830", "#504753", "#221F23", "#121013"], ["#261E29", "#161117", "#0B090C", "#9357AC", "#6F3D84", "#4C285C", "#C9DA8C", "#B3CD51", "#97B22E", "#ACA6A4", "#E9E0C8", "#F5F0E0"]],
    ["060", "Dark Lagoon (#164B50) | Pale Sage (#DCE8D5)", ["#F7F8F6", "#ECF0EA", "#D6DFD2", "#246E75", "#164B50", "#0B2A2D", "#D25789", "#C32D6B", "#991F51", "#475358", "#202326", "#101314"], ["#1A2C2E", "#0F191A", "#080C0D", "#38C0CD", "#2295A0", "#156870", "#E77EA9", "#E33B80", "#CA1760", "#A7A6AB", "#E2E0D2", "#F0F0E7"]],
    ["061", "Crimson (#9B2226) | Cream (#FFF3E0)", ["#FEF9F0", "#FFF3E0", "#FFE3B7", "#BF3136", "#9B2226", "#78171A", "#4ED98F", "#23CC72", "#17A057", "#6C474C", "#332022", "#1D1112"], ["#2E1A1A", "#1A0F10", "#0D0808", "#D62E33", "#A81A1E", "#760F12", "#77EEAF", "#30ED89", "#0CD46A", "#AEA8AD", "#ECE4D5", "#F7F2E9"]],
    ["062", "Cobalt (#00509D) | Soft Yellow (#FFF1B8)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#086AC8", "#00509D", "#00396F", "#DE4A4C", "#D21E20", "#A51314", "#41546D", "#1E2632", "#0F151C"], ["#1A242E", "#0F141A", "#080A0D", "#2783DC", "#1562AC", "#0B4379", "#EE7677", "#EE2F31", "#D50B0D", "#AEA7A5", "#ECE3C9", "#F7F2E1"]],
    ["063", "Emerald (#087F5B) | Ivory (#FFFDF2)", ["#FEFCF0", "#FFFDF2", "#FFF7C9", "#12A87B", "#087F5B", "#03563D", "#DE4AC0", "#D21EAE", "#A51388", "#43615B", "#1E2B28", "#0F1816"], ["#1A2E28", "#0F1A16", "#080D0B", "#27DCA6", "#15AC7F", "#0B7958", "#EE76D6", "#EE2FC8", "#D50BAD", "#AEAAB0", "#ECE7DA", "#F7F4ED"]],
    ["064", "Royal Purple (#6A4C93) | Pale Pink (#FCE4EC)", ["#FDF2F5", "#FCE4EC", "#FABED2", "#5D457D", "#44315E", "#2E2041", "#C0B968", "#AEA542", "#888130", "#544C5C", "#262229", "#141217"], ["#231E29", "#141117", "#0A090C", "#7B57AC", "#5B3D84", "#3E285C", "#DAD38C", "#CDC351", "#B2A82E", "#AEA5AF", "#EBDFD8", "#F7EFEC"]],
    ["065", "Terracotta (#C65D3B) | Warm White (#FFF4E6)", ["#FEF8F0", "#FFF4E6", "#FFE2BD", "#924730", "#6F3320", "#4D2214", "#58D0B1", "#2FC19B", "#219778", "#604C4A", "#2B2221", "#181211"], ["#2E1F1A", "#19120F", "#0D0908", "#CA5D3A", "#9E4224", "#6F2C16", "#80E5CC", "#3EE0B7", "#1AC79B", "#AEA8AE", "#ECE4D7", "#F7F2EB"]],
    ["066", "Ocean Blue (#0077B6) | Mist Gray (#EAF2F8)", ["#F4F8FB", "#EAF2F8", "#CADFEF", "#0995E0", "#0077B6", "#005988", "#DE4A61", "#D21E3A", "#A5132A", "#415F74", "#1E2C36", "#0F191F"], ["#1A272E", "#0F161A", "#080B0D", "#279EDC", "#1578AC", "#0B5379", "#EE7689", "#EE2F4D", "#D50B2B", "#AAA8B2", "#E6E3DC", "#F3F2EF"]],
    ["067", "Burgundy (#800F2F) | Blush (#FFE5EC)", ["#FEF0F4", "#FFE5EC", "#FFBCCE", "#A81A42", "#800F2F", "#59081F", "#4ADE6A", "#1ED245", "#13A533", "#65424F", "#2E1D23", "#1A0F13"], ["#2E1A1F", "#1A0F12", "#0D0809", "#DC275B", "#AC1540", "#790B2A", "#76EE90", "#2FEE58", "#0BD536", "#AEA5AF", "#ECDFD8", "#F7EFEC"]],
    ["068", "Forest (#2D6A4F) | Linen (#F4F1DE)", ["#F9F7EE", "#F4F1DE", "#EBE5BE", "#3F8B69", "#2D6A4F", "#1E4B37", "#C068BB", "#AE42A8", "#883083", "#4D5C58", "#232927", "#131716"], ["#1C2B25", "#111815", "#080C0A", "#4DB788", "#348E66", "#226346", "#DA8CD5", "#CD51C6", "#B22EAB", "#ACA7AC", "#E9E3D4", "#F5F2E9"]],
    ["069", "Indigo (#4338CA) | Lavender (#EDE9FE)", ["#F3F1FE", "#EDE9FE", "#CCC0FE", "#352D95", "#241E71", "#17134E", "#D39D54", "#C4832B", "#9A651D", "#4B4661", "#221F2C", "#121018"], ["#1B1A2E", "#100F1A", "#08080D", "#4135CF", "#2A20A1", "#1A1371", "#E9BB7D", "#E59C39", "#CC7E15", "#ABA6B3", "#E7E1DE", "#F3F0F0"]],
    ["070", "Teal (#0F766E) | Mint Cream (#E0F2E9)", ["#EFF8F3", "#E0F2E9", "#C2E7D5", "#1A9E93", "#0F766E", "#084F4A", "#DE4AA0", "#D21E86", "#A51367", "#455F60", "#1F2A2B", "#101818"], ["#1A2E2C", "#0F1A19", "#080D0C", "#27DCCF", "#15ACA1", "#0B7971", "#EE76BB", "#EE2F9D", "#D50B7F", "#A8A8AF", "#E3E3D8", "#F0F2EB"]],
    ["071", "Rust (#B45309) | Pale Sand (#FEF3C7)", ["#FDF6DC", "#FEF3C7", "#FFEB9D", "#DC6B14", "#B45309", "#8C3E03", "#4ADED4", "#1ED2C6", "#13A59B", "#735544", "#37271E", "#20160F"], ["#2E221A", "#1A140F", "#0D0A08", "#DC7627", "#AC5715", "#793B0B", "#76EEE7", "#2FEEE2", "#0BD5C8", "#AEA8A8", "#ECE4CD", "#F7F2E4"]],
    ["072", "Plum (#7E3F8F) | Soft Lilac (#F3E8FF)", ["#F7F0FE", "#F3E8FF", "#DEBFFF", "#9A53AE", "#7E3F8F", "#632F71", "#A7C068", "#8FAE42", "#6F8830", "#64506A", "#2F2432", "#1B141D"], ["#281D2B", "#161118", "#0B080C", "#A04FB5", "#7A368C", "#552362", "#C3DA8C", "#A9CD51", "#8CB22E", "#ACA6B3", "#E8E0DE", "#F5F0F0"]],
    ["073", "Sapphire (#1D4ED8) | Ice Blue (#DBEAFE)", ["#EFF6FE", "#DBEAFE", "#B1D3FF", "#2142A1", "#142F7B", "#0B1F56", "#DE6E4A", "#D2491E", "#A53613", "#464B64", "#20212D", "#101219"], ["#1A1F2E", "#0F121A", "#08090D", "#2757DC", "#153DAC", "#0B2879", "#EE9276", "#EE5C2F", "#D53B0B", "#A7A6B3", "#E1E1DE", "#EFF0F0"]],
    ["074", "Olive (#667C32) | Pale Cream (#F7F5D5)", ["#F9F8E7", "#F7F5D5", "#F2EEB1", "#829D44", "#667C32", "#4C5D23", "#6679C2", "#4057B0", "#2E4189", "#5D6150", "#2B2D24", "#181913"], ["#272B1C", "#161810", "#0B0C08", "#99BA4A", "#749032", "#506520", "#8B9BD9", "#506ACD", "#2E49B2", "#ADA8AB", "#EAE4D2", "#F5F3E7"]],
    ["075", "Coral (#E76F51) | Soft Peach (#FFF0E5)", ["#FEF6F0", "#FFF0E5", "#FFD8BC", "#A13B21", "#7B2914", "#561B0B", "#4ADEB2", "#1ED29D", "#13A57A", "#634947", "#2D2120", "#191110"], ["#2E1E1A", "#1A110F", "#0D0908", "#DC4C27", "#AC3415", "#79220B", "#76EECB", "#2FEEB6", "#0BD59A", "#AEA7AE", "#ECE3D6", "#F7F2EA"]],
    ["076", "Magenta (#A41367) | Powder Pink (#FCE7F3)", ["#FDF2F8", "#FCE7F3", "#F9C1E1", "#CA2083", "#A41367", "#7E0B4E", "#56DE4A", "#2CD21E", "#1EA513", "#6F435E", "#341E2C", "#1E0F18"], ["#2E1A25", "#1A0F15", "#0D080B", "#DC2791", "#AC156D", "#790B4B", "#80EE76", "#3FEE2F", "#1CD50B", "#AEA5B1", "#EBE0DA", "#F7F0EE"]],
    ["077", "Jade (#16876A) | Pale Mint (#D1FAE5)", ["#E4FBEF", "#D1FAE5", "#AAF8D0", "#23AD8A", "#16876A", "#0D624C", "#DE4ABA", "#D21EA6", "#A51381", "#47645F", "#202E2B", "#111A18"], ["#1A2E29", "#0F1A17", "#080D0B", "#27DCAE", "#15AC86", "#0B795D", "#EE76D1", "#EE2FBF", "#D50BA3", "#A5A9AE", "#DEE6D6", "#EDF4EA"]],
    ["078", "Amber (#B7791F) | Vanilla (#FFF7D6)", ["#FEFAEB", "#FFF7D6", "#FFEFAD", "#D59334", "#B7791F", "#936015", "#4AD0DE", "#1EC1D2", "#1397A5", "#74604A", "#382D21", "#211A11"], ["#2E261A", "#1A150F", "#0D0B08", "#DC9327", "#AC6F15", "#794C0B", "#76E3EE", "#2FDCEE", "#0BC2D5", "#AEA9AB", "#ECE5D2", "#F7F3E7"]],
    ["079", "Cerulean (#168AAD) | Pale Cyan (#E0FBFC)", ["#F2FDFD", "#E0FBFC", "#B9F8FA", "#23AAD3", "#168AAD", "#0D6B88", "#DE4A72", "#D21E4E", "#A5133A", "#476572", "#202F36", "#111B1F"], ["#1A292E", "#0F171A", "#080C0D", "#27B2DC", "#1589AC", "#0B5F79", "#EE7697", "#EE2F63", "#D50B42", "#A8A9B2", "#E3E6DD", "#F0F4F0"]],
    ["080", "Mulberry (#843B62) | Rose Mist (#F8E1EB)", ["#FBF2F6", "#F8E1EB", "#F2BED5", "#A44E7C", "#843B62", "#662B4B", "#6BC068", "#46AE42", "#338830", "#664E5D", "#30242B", "#1B1318"], ["#2B1D24", "#181115", "#0C080A", "#B44F86", "#8B3664", "#612344", "#8FDA8C", "#56CD51", "#34B22E", "#ADA4AF", "#EADED8", "#F6EEEC"]],
    ["081", "Slate Blue (#475569) | Ivory (#F8FAFC)", ["#F5F7FA", "#F8FAFC", "#DBE6F0", "#5D6E86", "#475569", "#343F4E", "#C06F68", "#AE4B42", "#883730", "#55565F", "#27272C", "#151618"], ["#202327", "#131416", "#090A0B", "#687D9B", "#4B5D76", "#323F51", "#DA928C", "#CD5B51", "#B2392E", "#ADA9B2", "#EAE6DD", "#F6F4F0"]],
    ["082", "Steel Blue (#4682B4) | Soft Cream (#FFF8E7)", ["#FEFAF0", "#FFF8E7", "#FFECBE", "#3A6488", "#284A67", "#1A3247", "#C46468", "#B23E42", "#8B2D30", "#4C535E", "#22252A", "#121417"], ["#1C242C", "#101518", "#080A0C", "#4887BC", "#306592", "#1F4566", "#DB8A8D", "#D04E53", "#B62B31", "#AEA9AE", "#ECE5D7", "#F7F3EB"]],
    ["083", "Dusty Blue (#6B8E9F) | Warm Beige (#EDE0D4)", ["#F2EAE3", "#EDE0D4", "#E2CBB6", "#4E6874", "#384D57", "#25353C", "#C06877", "#AE4255", "#883040", "#50535A", "#242528", "#131416"], ["#202528", "#121516", "#090B0B", "#668C9F", "#496979", "#314854", "#DA8C99", "#CD5166", "#B22E45", "#ABA4AA", "#E7DED1", "#F3EEE7"]],
    ["084", "Sage Green (#879B76) | Off White (#F8F7F0)", ["#FAF9F5", "#F8F7F0", "#ECE9D3", "#5F6F53", "#46533C", "#2F3928", "#6E68C0", "#4942AE", "#363088", "#545552", "#262625", "#151514"], ["#232621", "#141613", "#0A0B09", "#80966E", "#5F7250", "#414F36", "#908CDA", "#5851CD", "#362EB2", "#ADA9B0", "#EAE5DA", "#F6F3ED"]],
    ["085", "Dusty Rose (#B76E79) | Pale Ivory (#FFF6EE)", ["#FEF7F0", "#FFF6EE", "#FFE0C5", "#7F424C", "#5F2F37", "#411F25", "#68C085", "#42AE66", "#30884D", "#5B4B51", "#292124", "#171213"], ["#2A1E20", "#171112", "#0C0909", "#AE5563", "#863B47", "#5D272F", "#8CDAA6", "#51CD7B", "#2EB25B", "#AEA8B0", "#ECE4D9", "#F7F3EC"]],
    ["086", "Muted Teal (#5F8D89) | Cloud White (#F5F8F7)", ["#F6F9F8", "#F5F8F7", "#DDE8E4", "#4F7270", "#395553", "#263A39", "#C0689B", "#AE4280", "#883062", "#515659", "#242628", "#141516"], ["#202727", "#131616", "#090B0B", "#689C97", "#4B7773", "#32524F", "#DA8CBA", "#CD519A", "#B22E7C", "#ACA9B1", "#E9E5DC", "#F5F3EE"]],
    ["087", "Mauve (#967AA1) | Soft White (#F7F2F8)", ["#F9F5F9", "#F7F2F8", "#E7D7EA", "#685171", "#4D3B54", "#35283A", "#ADC068", "#96AE42", "#748830", "#564E59", "#272328", "#151316"], ["#252127", "#151316", "#0B090B", "#8C6C99", "#694E74", "#483550", "#C9DA8C", "#B3CD51", "#97B22E", "#ADA8B2", "#EAE3DC", "#F5F2EF"]],
    ["088", "Warm Taupe (#8B7765) | Linen White (#FAF5EF)", ["#FBF8F4", "#FAF5EF", "#F1E2CF", "#6F6053", "#53473C", "#393028", "#68C0BE", "#42AEAB", "#308885", "#585252", "#282525", "#161414"], ["#272421", "#161413", "#0B0A09", "#97816D", "#73604F", "#4F4235", "#8CDAD7", "#51CDC9", "#2EB2AE", "#ADA8B0", "#EBE4D9", "#F6F3ED"]],
    ["089", "Smoky Blue (#607D8B) | Pale Silver (#E8EEF0)", ["#F4F7F8", "#E8EEF0", "#CFDCE0", "#506771", "#3A4C54", "#273439", "#C06879", "#AE4257", "#883041", "#515359", "#252528", "#141416"], ["#202527", "#131516", "#090A0B", "#6A8A9A", "#4D6875", "#344751", "#DA8C9A", "#CD5167", "#B22E46", "#AAA7B0", "#E5E2DA", "#F2F1ED"]],
    ["090", "Olive Gray (#777C63) | Warm Ivory (#F4F0E6)", ["#FAF8F4", "#F4F0E6", "#E8DFC9", "#676B56", "#4C4F3F", "#34362A", "#6884C0", "#4264AE", "#304C88", "#565453", "#272625", "#151514"], ["#252622", "#151513", "#0B0B0A", "#8B9173", "#686D54", "#474B39", "#8CA3DA", "#5176CD", "#2E56B2", "#ACA7AE", "#E9E3D7", "#F5F2EB"]],
    ["091", "Clay (#A26752) | Pale Sand (#F3E5D5)", ["#F7EFE6", "#F3E5D5", "#ECD1B4", "#7E5344", "#5F3C30", "#412820", "#68C0AA", "#42AE93", "#308872", "#5B4F4F", "#292323", "#171313"], ["#2A211E", "#171311", "#0C0909", "#AD6E56", "#85503C", "#5C3627", "#8CDAC8", "#51CDB1", "#2EB295", "#ACA5AB", "#E8DFD2", "#F5EFE7"]],
    ["092", "Dusty Lavender (#9585B5) | Snow White (#F8F7FC)", ["#F5F4FB", "#F8F7FC", "#DED9F2", "#5A4B77", "#423659", "#2D243D", "#C0B268", "#AE9D42", "#887A30", "#534D5A", "#262228", "#141216"], ["#221F28", "#141217", "#0A090B", "#7762A2", "#58467C", "#3C2F56", "#DACC8C", "#CDB851", "#B29C2E", "#ADA9B2", "#EAE5DD", "#F6F3F0"]],
    ["093", "Muted Burgundy (#90566B) | Pale Rose (#F7E7EA)", ["#FBF4F5", "#F7E7EA", "#EEC7CF", "#774A5A", "#593542", "#3D232C", "#68C074", "#42AE51", "#30883C", "#5A4D54", "#282225", "#161214"], ["#281F22", "#171214", "#0B090A", "#A36179", "#7D4559", "#572E3D", "#8CDA97", "#51CD63", "#2EB242", "#ADA5AF", "#EAE0D8", "#F5F0EC"]],
    ["094", "Eucalyptus (#739B87) | Pale Mint (#E6F2EA)", ["#F4F9F5", "#E6F2EA", "#CAE5D3", "#536F60", "#3C5347", "#283930", "#BE68C0", "#AB42AE", "#853088", "#525555", "#252626", "#141515"], ["#212724", "#131614", "#090B0A", "#6C9882", "#4E7361", "#354F42", "#DA8CD8", "#CD51CB", "#B22EB0", "#A9A8AF", "#E5E3D8", "#F2F2EC"]],
    ["095", "Storm Blue (#55758A) | Mist White (#EDF3F6)", ["#F5F8FA", "#EDF3F6", "#D1E1E9", "#4B6676", "#364B58", "#24333C", "#C06872", "#AE424F", "#88303B", "#50535A", "#242528", "#131416"], ["#1F2528", "#121517", "#090A0B", "#6288A1", "#46667B", "#2F4655", "#DA8C94", "#CD515E", "#B22E3C", "#ABA8B1", "#E7E4DB", "#F3F2EE"]],
    ["096", "Cocoa (#8B6F5C) | Almond Cream (#F5E9D8)", ["#F8F2E9", "#F5E9D8", "#EED7B6", "#735E4F", "#564539", "#3B2F26", "#68C0B8", "#42AEA4", "#308880", "#595151", "#282424", "#161414"], ["#272320", "#161413", "#0B0A09", "#9D7D67", "#785D4A", "#533F32", "#8CDAD3", "#51CDC2", "#2EB2A7", "#ACA6AB", "#E9E1D2", "#F5F0E8"]],
    ["097", "Muted Plum (#805D78) | Pale Lilac (#F1E8F1)", ["#F9F5F9", "#F1E8F1", "#E2CEE2", "#6F5369", "#533C4E", "#392835", "#80C068", "#60AE42", "#488830", "#584F57", "#282327", "#161315"], ["#272125", "#161315", "#0B090B", "#976D8D", "#734F6A", "#4F3549", "#9FDA8C", "#70CD51", "#4FB22E", "#ABA6B0", "#E8E0DA", "#F4F0ED"]],
    ["098", "Desert Sage (#A3A987) | Soft Beige (#F3F0E4)", ["#F9F8F2", "#F3F0E4", "#E7E1C7", "#6A6F53", "#4F533C", "#363928", "#6884C0", "#4265AE", "#304D88", "#575552", "#272625", "#151514"], ["#262721", "#151613", "#0B0B09", "#90976D", "#6D734F", "#4B4F35", "#8CA6DA", "#517ACD", "#2E5AB2", "#ACA7AE", "#E8E3D6", "#F5F2EA"]],
    ["099", "Antique Rose (#C08081) | Cream White (#FFF7F0)", ["#FEF7F0", "#FFF7F0", "#FFE1C7", "#7F4244", "#5F2F30", "#411F20", "#68C092", "#42AE76", "#30885A", "#5B4B4F", "#292123", "#171213"], ["#2A1E1E", "#171111", "#0C0909", "#AE5557", "#863B3D", "#5D2728", "#8CDAB1", "#51CD8C", "#2EB26D", "#AEA9B0", "#ECE5DA", "#F7F3ED"]],
    ["100", "Pewter (#727C85) | Pearl White (#F3F4F6)", ["#F6F7F8", "#F3F4F6", "#DBDFE5", "#5A6268", "#42484D", "#2D3135", "#C7A362", "#B78A3A", "#8F6B2A", "#535257", "#262527", "#141415"], ["#222425", "#141415", "#0A0A0B", "#77828C", "#586169", "#3C4248", "#DA8C8E", "#CD5155", "#B22E33", "#ACA8B1", "#E8E4DB", "#F5F2EE"]],
    ["101", "Electric Blue (#2563EB) | Midnight Navy (#0B132B)", ["#F5F6FA", "#E7EBF3", "#CBD4E6", "#2C4696", "#1D3272", "#12214F", "#D47453", "#C65129", "#9B3C1C", "#494C61", "#21222C", "#111218"], ["#1A1F2E", "#0F121A", "#08090D", "#345BD0", "#1F40A3", "#132A72", "#EA977C", "#E76337", "#CE4213", "#838BAF", "#ABB8D8", "#C7D3EC"]],
    ["102", "Neon Green (#39FF14) | Charcoal (#202020)", ["#F6FAF5", "#E9F3E7", "#D0E6CB", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#87AA84", "#B1E798", "#CCF5BC"]],
    ["103", "Electric Purple (#8B5CF6) | Deep Black (#111111)", ["#F6F5FA", "#EBE7F3", "#D4CBE6", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#978AB1", "#C9B6DB", "#DED1EE"]],
    ["104", "Hot Pink (#FF1493) | Dark Plum (#32174D)", ["#FAF5F8", "#F3E7EE", "#E6CBDB", "#4B2671", "#32174D", "#1B0C2B", "#CECE5A", "#BFBF31", "#969622", "#4F4457", "#221E25", "#121014"], ["#241A2D", "#140F19", "#0A080D", "#823BC9", "#61259D", "#42176E", "#E5E581", "#DFDF3F", "#C6C61B", "#AE7B9D", "#ECA1BE", "#F7C1D8"]],
    ["105", "Cyber Cyan (#00E5FF) | Obsidian (#171717)", ["#F5F9FA", "#E7F2F3", "#CBE4E6", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#7BA5B3", "#A0DFDE", "#BFEFF0"]],
    ["106", "Neon Orange (#FF6B00) | Dark Chocolate (#302018)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#7E5644", "#5F3F30", "#412A20", "#68C0B0", "#42AE9A", "#308878", "#5B504F", "#292323", "#171313"], ["#2A221E", "#171311", "#0C0A09", "#AE7456", "#86553C", "#5D3A28", "#8CDACC", "#51CDB8", "#2EB29C", "#AE8D80", "#ECBB92", "#F7D4B8"]],
    ["107", "Electric Lime (#A3FF12) | Dark Olive (#343D22)", ["#F8FAF5", "#EFF3E7", "#DDE6CB", "#4F5C36", "#343D22", "#1B2011", "#6877C0", "#4254AE", "#303F88", "#4F4F4B", "#222221", "#121211"], ["#25291F", "#151712", "#0B0C09", "#8EA85C", "#6B8141", "#4A5A2B", "#8C98DA", "#5164CD", "#2E43B2", "#9CAA84", "#D0E797", "#E3F5BC"]],
    ["108", "Bright Magenta (#E6007E) | Midnight Blue (#101B3F)", ["#FAF5F8", "#F3E7EE", "#E6CBDB", "#2C4596", "#1D3172", "#12204F", "#D47553", "#C65329", "#9B3E1C", "#494C61", "#21222C", "#111218"], ["#1A1E2E", "#0F121A", "#08090D", "#3459D0", "#1F3EA3", "#132972", "#EA997C", "#E76637", "#CE4513", "#A97799", "#E59BB7", "#F2BDD4"]],
    ["109", "Neon Yellow (#F5FF00) | Dark Slate (#263238)", ["#FAFAF5", "#F3F3E7", "#E6E6CB", "#3C4D55", "#263238", "#131A1D", "#C06877", "#AE4254", "#88303F", "#4B4C51", "#212123", "#111112"], ["#202527", "#131516", "#090A0B", "#698A9B", "#4C6876", "#334752", "#DA8C99", "#CD5166", "#B22E45", "#ACAA80", "#E9E792", "#F5F5B8"]],
    ["110", "Laser Red (#FF1744) | Deep Burgundy (#4A1728)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#6E263E", "#4A1728", "#280B15", "#5BCD6E", "#33BD4A", "#249437", "#56444D", "#251E21", "#140F11"], ["#2D1A21", "#191013", "#0D0809", "#C83C6A", "#9B264D", "#6C1834", "#82E492", "#41DD5B", "#1DC339", "#AE7C8E", "#ECA2A6", "#F7C2C7"]],
    ["111", "Bright Turquoise (#00C9A7) | Dark Teal (#123C40)", ["#F5FAF9", "#E7F3F1", "#CBE6E2", "#205F65", "#123C40", "#071B1D", "#D15789", "#C22E6B", "#982051", "#464F53", "#1F2123", "#101112"], ["#1A2C2E", "#0F191A", "#080C0D", "#37C0CC", "#22959F", "#15686F", "#E77EAA", "#E23B81", "#C81862", "#7B9FA1", "#A0D7C4", "#BFE9DD"]],
    ["112", "Vivid Violet (#9D4EDD) | Midnight Purple (#241638)", ["#F8F5FA", "#EEE7F3", "#DBCBE6", "#5A3A88", "#422867", "#2D1A47", "#C4BB64", "#B2A83E", "#8B832D", "#53495E", "#26212A", "#141117"], ["#221C2B", "#141018", "#0A080C", "#7748BC", "#583091", "#3C1F65", "#DBD48A", "#D0C44E", "#B6A92B", "#9B87AC", "#CFB2D4", "#E2CEE9"]],
    ["113", "Neon Peach (#FF9E7A) | Charcoal Blue (#253247)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#384A67", "#253247", "#151D29", "#C07268", "#AE4F42", "#883B30", "#4B4C55", "#212125", "#111214"], ["#1E2229", "#121417", "#090A0C", "#5979AC", "#3E5984", "#293D5C", "#DA958C", "#CD5F51", "#B23D2E", "#AE9798", "#ECCAB6", "#F7E0D3"]],
    ["114", "Electric Teal (#00BFA6) | Dark Forest (#183A2D)", ["#F5FAF9", "#E7F3F2", "#CBE6E4", "#295C48", "#183A2D", "#0A1A14", "#C167B6", "#AF41A2", "#892F7E", "#484E4E", "#1F2121", "#101111"], ["#1C2B25", "#111815", "#080C0B", "#4CB98F", "#338F6C", "#21644A", "#DA8CD0", "#CD51BE", "#B22EA2", "#7B9DA1", "#A0D4C3", "#BFE7DD"]],
    ["115", "Bright Coral (#FF5A5F) | Deep Navy (#14213D)", ["#FAF5F5", "#F3E7E7", "#E6CBCB", "#33508F", "#233A6C", "#16274B", "#CB715D", "#BB4D35", "#923926", "#4B4E60", "#21232B", "#121318"], ["#1B202D", "#101319", "#08090D", "#3E69C5", "#284C99", "#19336B", "#E29483", "#DA5F43", "#C03E20", "#AE8993", "#ECB6AE", "#F7D1CD"]],
    ["116", "Neon Lavender (#C77DFF) | Dark Graphite (#30343B)", ["#F8F5FA", "#EEE7F3", "#DBCBE6", "#484D56", "#30343B", "#1B1E22", "#C07468", "#AE5142", "#883C30", "#4E4C52", "#222124", "#121213"], ["#222326", "#131415", "#0A0A0B", "#747F8F", "#555E6C", "#3A404A", "#DA958C", "#CD5F51", "#B23D2E", "#A390B3", "#DBC0DE", "#EBD8F0"]],
    ["117", "Vivid Gold (#FFD60A) | Deep Black (#121212)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#AEA282", "#ECDB95", "#F7ECBA"]],
    ["118", "Electric Mint (#00F5A0) | Dark Pine (#174A36)", ["#F5FAF8", "#E7F3EF", "#CBE6DD", "#266E52", "#174A36", "#0B281D", "#CD5BC0", "#BD33AE", "#942488", "#475351", "#202323", "#101312"], ["#1A2D26", "#101915", "#080D0B", "#3CC892", "#269B6E", "#186C4C", "#E482D8", "#DD41CB", "#C31DB0", "#7BA8A0", "#A0E4C2", "#BFF3DB"]],
    ["119", "Bright Cyan (#00B4D8) | Dark Sapphire (#142F5A)", ["#F5F9FA", "#E7F1F3", "#CBE2E6", "#214680", "#142F5A", "#0A1B36", "#D95F4F", "#CC3724", "#A02718", "#464B5B", "#1F2127", "#101115"], ["#1A212E", "#0F131A", "#080A0D", "#2E6FD6", "#1A51A8", "#0F3776", "#EE8577", "#ED4630", "#D4230C", "#7B9BAB", "#A0D1D2", "#BFE4E8"]],
    ["120", "Neon Rose (#FF4D8D) | Deep Aubergine (#402344)", ["#FAF5F6", "#F3E7EB", "#E6CBD4", "#5E3664", "#402344", "#241326", "#9FC068", "#85AE42", "#678830", "#534855", "#241F24", "#131014"], ["#281E29", "#171117", "#0B090C", "#A258AD", "#7C3D85", "#56285D", "#BCDA8C", "#9ECD51", "#80B22E", "#AE879C", "#ECB2BC", "#F7CED7"]],
    ["121", "White (#FFFFFF) | Black (#000000)", ["#F7F7F7", "#FFFFFF", "#EBEBEB", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#AEAAB3", "#ECE7DE", "#F7F5F0"]],
    ["122", "Snow White (#FFFAFA) | Midnight Blue (#191970)", ["#FEF0F0", "#FFFAFA", "#FFD1D1", "#272795", "#191970", "#0F0F4C", "#D9944F", "#CC7824", "#A05C18", "#484561", "#201F2B", "#111018"], ["#1A1A2E", "#0F0F1A", "#08080D", "#2E2ED6", "#1A1AA8", "#0F0F76", "#EEB377", "#ED8F30", "#D4700C", "#AEA9B2", "#ECE6DD", "#F7F4EF"]],
    ["123", "Ivory (#FFFFF0) | Dark Emerald (#004B38)", ["#FEFEF0", "#FFFFF0", "#FFFFC7", "#21A181", "#147B61", "#0B5643", "#DE4AB9", "#D21EA5", "#A51381", "#46605D", "#202B2A", "#101817"], ["#1A2E29", "#0F1A17", "#080D0B", "#27DCAE", "#15AC86", "#0B795D", "#EE76D1", "#EE2FBF", "#D50BA3", "#AEAAB0", "#ECE7DA", "#F7F5ED"]],
    ["124", "Cream (#FFFDD0) | Dark Burgundy (#5C1020)", ["#FEFDE5", "#FFFDD0", "#FFFBA7", "#831C32", "#5C1020", "#360812", "#4ADE75", "#1ED252", "#13A53D", "#5B424A", "#271D21", "#150F11"], ["#2E1A1E", "#1A0F11", "#0D0809", "#DC274E", "#AC1535", "#790B22", "#76EE99", "#2FEE66", "#0BD545", "#AEAAAA", "#ECE7D0", "#F7F4E6"]],
    ["125", "Beige (#F5F5DC) | Charcoal (#242424)", ["#F9F9EC", "#F5F5DC", "#EDEDBB", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#ACA8AC", "#E9E4D4", "#F5F3E8"]],
    ["126", "Pearl (#FDEEF4) | Deep Navy (#0A192F)", ["#FDF2F6", "#FDEEF4", "#FAC8DC", "#27569B", "#193F76", "#0F2A52", "#DB5B4E", "#CE3222", "#A22316", "#485063", "#20232C", "#111319"], ["#1A222E", "#0F131A", "#080A0D", "#2D72D7", "#1953A9", "#0E3877", "#EE8276", "#EE422F", "#D51F0B", "#AEA7B1", "#ECE2DB", "#F7F1EE"]],
    ["127", "Linen (#FAF0E6) | Forest Green (#143D2B)", ["#FCF7F3", "#FAF0E6", "#F5DCC3", "#338F67", "#236C4C", "#164B34", "#CB5DC4", "#BB35B3", "#92268C", "#4B5C57", "#212927", "#121715"], ["#1B2D25", "#101915", "#080D0A", "#3EC58B", "#289968", "#196B47", "#E283DB", "#DA43D0", "#C020B5", "#ADA7AE", "#EBE3D7", "#F6F2EB"]],
    ["128", "Antique White (#FAEBD7) | Dark Brown (#2C1A12)", ["#FCF4EA", "#FAEBD7", "#F7D9B1", "#86533B", "#653C29", "#46281B", "#66C2B1", "#40B09B", "#2E8978", "#5D4F4D", "#2A2322", "#171312"], ["#2B211C", "#181311", "#0C0908", "#BA6D4A", "#904F32", "#653520", "#8BD9CA", "#50CDB5", "#2EB298", "#ADA6AB", "#EBE1D2", "#F6F0E7"]],
    ["129", "Ghost White (#F8F8FF) | Indigo (#1C1B4B)", ["#F0F0FE", "#F8F8FF", "#CFCFFF", "#2D2B6E", "#1C1B4B", "#0F0E2A", "#C79661", "#B67A3A", "#8E5E2A", "#494557", "#201E25", "#111014"], ["#1C1B2C", "#101019", "#08080C", "#4643C0", "#2F2C95", "#1E1C68", "#DFB587", "#D59349", "#BB7526", "#ADA9B3", "#EAE5DE", "#F6F3F0"]],
    ["130", "Floral White (#FFFAF0) | Dark Teal (#0D3438)", ["#FEFAF0", "#FFFAF0", "#FFECC7", "#298F99", "#1B6C74", "#114B51", "#D75188", "#CA2669", "#9F1950", "#485C62", "#21292C", "#111719"], ["#1A2C2E", "#0F191A", "#080C0D", "#2FC5D5", "#1B99A6", "#106B74", "#ED78A7", "#EC327D", "#D30D5D", "#AEA9B0", "#ECE6DA", "#F7F4ED"]],
    ["131", "Seashell (#FFF5EE) | Dark Plum (#301934)", ["#FEF6F0", "#FFF5EE", "#FFDDC5", "#774180", "#592E60", "#3D1E42", "#A0C068", "#87AE42", "#688830", "#5A4B5C", "#282129", "#161217"], ["#281D2A", "#171118", "#0B090C", "#A254B0", "#7C3A88", "#56265F", "#BFDA8C", "#A2CD51", "#85B22E", "#AEA8B0", "#ECE4D9", "#F7F3EC"]],
    ["132", "Alice Blue (#F0F8FF) | Midnight Green (#003B36)", ["#F0F8FE", "#F0F8FF", "#C7E5FF", "#21A196", "#147B72", "#0B564F", "#DE4AA1", "#D21E88", "#A51369", "#466061", "#202B2C", "#101818"], ["#1A2E2C", "#0F1A19", "#080D0C", "#27DCCE", "#15ACA0", "#0B7970", "#EE76BC", "#EE2F9E", "#D50B80", "#ABA9B3", "#E8E5DE", "#F4F3F0"]],
    ["133", "Mint Cream (#F5FFFA) | Dark Slate (#202B33)", ["#F0FEF7", "#F5FFFA", "#CCFFE6", "#354551", "#202B33", "#0E1317", "#C0686E", "#AE424A", "#883037", "#4A4A50", "#201F22", "#111012"], ["#202428", "#121517", "#090A0B", "#6387A0", "#47657A", "#2F4554", "#DA8C93", "#CD515C", "#B22E3A", "#ACAAB2", "#E9E7DD", "#F5F5EF"]],
    ["134", "Old Lace (#FDF5E6) | Dark Olive (#303820)", ["#FDF9F1", "#FDF5E6", "#FCE6BE", "#4B5734", "#303820", "#171B0F", "#6877C0", "#4254AE", "#303F88", "#4E4E4A", "#222120", "#121111"], ["#25291F", "#151712", "#0B0B09", "#8EA65F", "#6B7F43", "#4A582D", "#8C99DA", "#5166CD", "#2E45B2", "#AEA8AE", "#ECE4D7", "#F7F3EB"]],
    ["135", "White Smoke (#F5F5F5) | Dark Maroon (#3D101F)", ["#F7F7F7", "#F5F5F5", "#E1E1E1", "#952D4F", "#711E39", "#4E1326", "#54D36B", "#2BC446", "#1D9A33", "#604651", "#2C1F24", "#181014"], ["#2E1A20", "#1A0F13", "#0D0809", "#CF3568", "#A2204B", "#721332", "#7CE98F", "#38E556", "#15CB34", "#ACA8B1", "#E9E4DB", "#F5F3EE"]],
    ["136", "Snow (#FFFAFA) | Deep Purple (#2B1745)", ["#FEF0F0", "#FFFAFA", "#FFD1D1", "#432768", "#2B1745", "#150B23", "#CAC35E", "#BAB136", "#928A26", "#4D4455", "#211E24", "#110F13"], ["#231B2D", "#141019", "#0A080C", "#7A40C4", "#5A2999", "#3D1A6B", "#E1DB83", "#D9D044", "#BEB521", "#AEA9B2", "#ECE6DD", "#F7F4EF"]],
    ["137", "Floral Cream (#FFF8E7) | Dark Cobalt (#102A56)", ["#FEFAF0", "#FFF8E7", "#FFECBE", "#1C407D", "#102A56", "#081730", "#DE5D4A", "#D2351E", "#A52613", "#454A5A", "#1F2026", "#101115"], ["#1A212E", "#0F131A", "#080A0D", "#276ADC", "#154DAC", "#0B3479", "#EE8676", "#EE482F", "#D5260B", "#AEA9AE", "#ECE5D7", "#F7F3EB"]],
    ["138", "Pale Ivory (#FFFFE8) | Dark Chocolate (#352016)", ["#FEFEF0", "#FFFFE8", "#FFFFBF", "#86543C", "#653D2A", "#46291B", "#66C1B1", "#41AE9B", "#2F8878", "#5D4F4D", "#2A2322", "#171312"], ["#2B211C", "#181311", "#0C0A08", "#B96F4C", "#8F5133", "#643721", "#8CDACC", "#51CDB7", "#2EB29B", "#AEAAAE", "#ECE7D7", "#F7F5EB"]],
    ["139", "Soft White (#F8F4F0) | Dark Forest (#1B3528)", ["#FAF7F5", "#F8F4F0", "#ECE0D3", "#447E60", "#305F47", "#204130", "#C068C0", "#AD42AE", "#873088", "#4E5955", "#232826", "#131615"], ["#1E2A24", "#111714", "#090C0A", "#58AD82", "#3D8561", "#285D42", "#DA8CDA", "#CD51CD", "#B22EB2", "#ADA8B0", "#EAE4DA", "#F6F2ED"]],
    ["140", "Cotton White (#FDFDFD) | Dark Graphite (#252525)", ["#F7F7F7", "#FDFDFD", "#E9E9E9", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#AEAAB3", "#ECE7DE", "#F7F4F0"]],
    ["141", "Sky Blue (#87CEEB) | Coral (#FF7F50)", ["#F5F8FA", "#E7F0F3", "#CBDFE6", "#A14421", "#7B3014", "#56200B", "#4ADEBC", "#1ED2A9", "#13A584", "#634B47", "#2D2220", "#191210"], ["#2E1F1A", "#1A120F", "#0D0908", "#DC5827", "#AC3E15", "#79290B", "#76EED3", "#2FEEC3", "#0BD5A7", "#96A0AF", "#C8D8D8", "#DDEAEC"]],
    ["142", "Lavender (#B57EDC) | Mint (#98FF98)", ["#F5FAF5", "#E7F3E7", "#CBE6CB", "#692D94", "#4E1E70", "#35134D", "#C8D256", "#B7C42C", "#8F9A1E", "#574661", "#271F2B", "#151018"], ["#251A2E", "#150F1A", "#0B080D", "#8F36CE", "#6C21A1", "#4A1471", "#DFE87D", "#D5E43A", "#BBCB16", "#9AAA9E", "#CDE7BF", "#E1F5DA"]],
    ["143", "Peach (#FFCBA4) | Teal (#008080)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#07ACAC", "#008080", "#005252", "#DE4A94", "#D21E78", "#A5135C", "#416265", "#1E2B2C", "#0F1819"], ["#1A2E2E", "#0F191A", "#080D0D", "#27DCDC", "#15ACAC", "#0B7979", "#EE76B3", "#EE2F8F", "#D50B70", "#AEA0A1", "#ECD8C3", "#F7E9DC"]],
    ["144", "Rose Pink (#FFB6C1) | Sage (#9CAF88)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#62724F", "#485539", "#313A26", "#686BC0", "#4246AE", "#303388", "#555651", "#262624", "#151514"], ["#242720", "#141613", "#0A0B09", "#829C68", "#61774B", "#425232", "#8C8CDA", "#5151CD", "#2E2EB2", "#AE9CA7", "#ECD1CC", "#F7E5E3"]],
    ["145", "Lemon (#FFF44F) | Cobalt (#0047AB)", ["#FAFAF5", "#F3F3E7", "#E6E6CB", "#095ED5", "#0047AB", "#00347D", "#DE574A", "#D22D1E", "#A51F13", "#415271", "#1E2534", "#0F141E"], ["#1A222E", "#0F141A", "#080A0D", "#2773DC", "#1554AC", "#0B3979", "#EE8076", "#EE3F2F", "#D51C0B", "#AEA890", "#ECE4A9", "#F7F2C9"]],
    ["146", "Aqua (#7FFFD4) | Terracotta (#E2725B)", ["#F5FAF8", "#E7F3EF", "#CBE6DD", "#9F3722", "#792615", "#54180C", "#4ADEAD", "#1ED296", "#13A574", "#634947", "#2D2020", "#191110"], ["#2E1D1A", "#1A110F", "#0D0908", "#DC4627", "#AC2F15", "#791E0B", "#76EEC7", "#2FEEB0", "#0BD593", "#95AAAA", "#C6E7D1", "#DBF5E7"]],
    ["147", "Lilac (#C8A2C8) | Olive (#808000)", ["#F8F6F8", "#F0EBF0", "#DFD3DF", "#ACAC07", "#808000", "#525200", "#4A94DE", "#1E78D2", "#135CA5", "#656242", "#2C2B1E", "#19180F"], ["#2E2E1A", "#191A0F", "#0D0D08", "#DCDC27", "#ACAC15", "#79790B", "#76B3EE", "#2F8FEE", "#0B70D5", "#A398A8", "#DCCBCE", "#EBE0E4"]],
    ["148", "Salmon (#FA8072) | Powder Blue (#B0E0E6)", ["#F5F9F9", "#E8F1F2", "#CDE2E4", "#A12E21", "#7B1F14", "#56130B", "#4ADEA4", "#1ED28B", "#13A56B", "#634747", "#2D1F20", "#191010"], ["#2E1C1A", "#1A100F", "#0D0808", "#DC3B27", "#AC2515", "#79170B", "#76EEBF", "#2FEEA3", "#0BD586", "#9EA4AE", "#D4DED7", "#E6EEEB"]],
    ["149", "Periwinkle (#CCCCFF) | Apricot (#FBCEB1)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#2121A1", "#14147B", "#0B0B56", "#DE944A", "#D2781E", "#A55C13", "#464464", "#201E2D", "#100F19"], ["#1A1A2E", "#0F0F1A", "#08080D", "#2727DC", "#1515AC", "#0B0B79", "#EEB376", "#EE8F2F", "#D5700B", "#ADA0A3", "#EBD8C7", "#F6EADF"]],
    ["150", "Turquoise (#40E0D0) | Burgundy (#800020)", ["#F5FAF9", "#E7F3F2", "#CBE6E4", "#AC0730", "#800020", "#520015", "#4ADE6F", "#1ED24B", "#13A537", "#653E4A", "#2C1C21", "#190E11"], ["#2E1A1F", "#1A0F12", "#0D0809", "#DC2755", "#AC153B", "#790B27", "#76EE94", "#2FEE5F", "#0BD53E", "#88A4AA", "#B3DED0", "#CDEEE6"]],
    ["151", "Orchid (#DA70D6) | Seafoam (#93E9BE)", ["#F5FAF7", "#E7F3ED", "#CBE6D9", "#952C91", "#711D6E", "#4E124C", "#8FD454", "#72C62A", "#579B1D", "#604660", "#2C1F2B", "#181018"], ["#2E1A2D", "#1A0F19", "#0D080D", "#D034CA", "#A31F9E", "#72136F", "#AEEA7C", "#88E737", "#69CE13", "#99A6A6", "#CCE1CB", "#DFF0E2"]],
    ["152", "Tangerine (#F28500) | Sky Gray (#B0C4DE)", ["#F6F7F9", "#E9EDF1", "#D0D9E2", "#A16721", "#7B4C14", "#56340B", "#4AD7DE", "#1ECAD2", "#139FA5", "#635347", "#2D2520", "#191410"], ["#2E251A", "#1A150F", "#0D0A08", "#DC8B27", "#AC6815", "#79470B", "#76E9EE", "#2FE5EE", "#0BCBD5", "#9E9EAC", "#D4D6D4", "#E6E8E9"]],
    ["153", "Butter Yellow (#FDE68A) | Dusty Blue (#6B8E9F)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#4E6874", "#384D57", "#25353C", "#C06877", "#AE4255", "#883040", "#50535A", "#242528", "#131416"], ["#202528", "#121516", "#090B0B", "#668C9F", "#496979", "#314854", "#DA8C99", "#CD5166", "#B22E45", "#AEA59C", "#ECE0BB", "#F7EFD6"]],
    ["154", "Blush Pink (#DE8FA5) | Forest Green (#228B22)", ["#F9F5F6", "#F2E8EB", "#E4CDD4", "#31AF31", "#228B22", "#176817", "#9452D6", "#7828C8", "#5C1B9D", "#4A654B", "#222F22", "#121B12"], ["#1A2E1A", "#0F1A0F", "#080D08", "#32D332", "#1DA51D", "#117411", "#B379EB", "#8F34E9", "#7010CF", "#A894A1", "#E2C6C3", "#F0DCDC"]],
    ["155", "Pale Cyan (#AFEEEE) | Burnt Orange (#CC5500)", ["#F5FAFA", "#E7F3F3", "#CBE6E6", "#F56C0A", "#CC5500", "#9E4200", "#4ADED2", "#1ED2C3", "#13A599", "#7A5642", "#3A281E", "#22160F"], ["#2E221A", "#1A140F", "#0D0A08", "#DC7327", "#AC5415", "#79390B", "#76EEE4", "#2FEEDE", "#0BD5C4", "#9EA7B0", "#D4E2D9", "#E6F1EC"]],
    ["156", "Powder Pink (#FADADD) | Slate Blue (#6A7BA2)", ["#FCEDEE", "#FADADD", "#F7B4BA", "#4C5976", "#374158", "#252C3C", "#C07968", "#AE5742", "#884130", "#50505A", "#242428", "#131316"], ["#202228", "#121417", "#090A0B", "#6376A1", "#47577B", "#303B55", "#DA9B8C", "#CD6951", "#B2482E", "#ADA3AC", "#EBDCD4", "#F6EDE9"]],
    ["157", "Soft Mint (#AAF0D1) | Mauve (#967AA1)", ["#F5FAF8", "#E7F3EE", "#CBE6DB", "#685171", "#4D3B54", "#35283A", "#ADC068", "#96AE42", "#748830", "#564E59", "#272328", "#151316"], ["#252127", "#151316", "#0B090B", "#8C6C99", "#694E74", "#483550", "#C9DA8C", "#B3CD51", "#97B22E", "#9DA7AA", "#D3E3D0", "#E4F2E6"]],
    ["158", "Golden Yellow (#FFD700) | Royal Purple (#663399)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#7F45BA", "#663399", "#4F2579", "#CACA5E", "#BABA36", "#929226", "#5D4C6C", "#2C2333", "#18131D"], ["#241B2D", "#141019", "#0A080C", "#8240C4", "#612999", "#421A6B", "#E1E183", "#D9D944", "#BEBE21", "#AEA280", "#ECDB92", "#F7ECB8"]],
    ["159", "Light Coral (#F08080) | Deep Teal (#006D77)", ["#FAF5F5", "#F3E7E7", "#E6CBCB", "#0796A3", "#006D77", "#004349", "#DE4A88", "#D21E69", "#A51350", "#415C63", "#1E282B", "#0F1618"], ["#1A2C2E", "#0F191A", "#080C0D", "#27CEDC", "#15A0AC", "#0B7079", "#EE76A9", "#EE2F80", "#D50B61", "#AB919A", "#E8C1B8", "#F4D9D4"]],
    ["160", "Pale Green (#98FB98) | Raspberry (#C2185B)", ["#F5FAF5", "#E7F3E7", "#CBE6CB", "#A12154", "#7B143D", "#560B29", "#4ADE59", "#1ED230", "#13A521", "#634453", "#2D1E25", "#190F14"], ["#2E1A22", "#1A0F13", "#0D080A", "#DC276F", "#AC1551", "#790B37", "#76EE83", "#2FEE43", "#0BD520", "#9AA99E", "#CDE6BF", "#E1F4DA"]],
    ["161", "Arctic Blue (#D6F1FF) | Midnight Charcoal (#1C252E)", ["#EBF8FE", "#D6F1FF", "#ADE3FF", "#4B6077", "#364759", "#24303D", "#C06968", "#AE4342", "#883130", "#50525A", "#242528", "#131416"], ["#1F2428", "#121417", "#090A0B", "#6282A2", "#46617C", "#2F4256", "#DA8C8C", "#CD5151", "#B22E2E", "#A6A7B3", "#E0E3DE", "#EEF2F0"]],
    ["162", "Glacier (#C7E9F1) | Dark Ocean (#0C3445)", ["#F5F9FA", "#E7F1F3", "#CBE2E6", "#227BA0", "#155C7A", "#0C3F55", "#DE4A68", "#D21E42", "#A51330", "#475864", "#20272D", "#101619"], ["#1A282E", "#0F161A", "#080B0D", "#27A6DC", "#157FAC", "#0B5879", "#EE768F", "#EE2F56", "#D50B34", "#A3A6B0", "#DBE1DA", "#EBF0ED"]],
    ["163", "Pale Sand (#EAD7B7) | Deep Espresso (#24160F)", ["#FAF8F5", "#F3EFE8", "#E6DDCC", "#86553C", "#653E2A", "#462A1B", "#66C1B3", "#41AE9D", "#2F887A", "#5D4F4D", "#2A2322", "#171312"], ["#2B211C", "#181311", "#0C0A08", "#B9704C", "#8F5233", "#643821", "#8CDACC", "#51CDB8", "#2EB29C", "#AAA2A5", "#E6DBC8", "#F3ECE0"]],
    ["164", "Rosewater (#F4C2C2) | Dark Wine (#451A2D)", ["#FAF5F5", "#F3E7E7", "#E6CBCB", "#672B45", "#451A2D", "#240D17", "#63C569", "#3CB443", "#2B8D31", "#54454E", "#241E22", "#131012"], ["#2C1C23", "#191014", "#0C080A", "#BE457B", "#932E5B", "#661D3E", "#88DD8D", "#4BD253", "#29B731", "#AC9EA7", "#E9D5CC", "#F5E7E3"]],
    ["165", "Frost Green (#D7EAD5) | Deep Forest (#173A2B)", ["#F6F8F6", "#EBF0EA", "#D4DFD2", "#3B8767", "#29664C", "#1B4734", "#C266BB", "#B040A8", "#892E83", "#4C5A57", "#222927", "#121715"], ["#1C2B25", "#101815", "#080C0A", "#49BB8A", "#319168", "#206547", "#DB8BD5", "#CF4FC5", "#B42CAA", "#A6A6AB", "#E0E1D2", "#EEF0E7"]],
    ["166", "Cloud Gray (#DCE1E7) | Midnight Slate (#202A36)", ["#E8EBEF", "#DCE1E7", "#C3CCD7", "#344355", "#202A36", "#0F1419", "#C06C68", "#AE4742", "#883430", "#4A4A51", "#201F22", "#111012"], ["#1F2328", "#121417", "#090A0B", "#607FA4", "#445E7D", "#2D4057", "#DA908C", "#CD5751", "#B2352E", "#A7A4AE", "#E2DED7", "#F0EEEB"]],
    ["167", "Moonlight (#E6E6FA) | Dark Indigo (#242052)", ["#F3F3FC", "#E6E6FA", "#C3C3F5", "#373174", "#242052", "#151232", "#C49B64", "#B2813E", "#8B632D", "#4B4758", "#211F27", "#111015"], ["#1D1C2C", "#111018", "#09080C", "#5248BC", "#383092", "#251F66", "#DBB98A", "#D0994E", "#B67B2B", "#A9A5B2", "#E5E0DD", "#F2EFEF"]],
    ["168", "Pale Gold (#EAD8A6) | Dark Bronze (#40321D)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#614D2F", "#40321D", "#21190E", "#68B7C0", "#42A3AE", "#307F88", "#534C4A", "#232020", "#131111"], ["#2A251D", "#181511", "#0C0B08", "#B48C50", "#8B6937", "#614824", "#8CD2DA", "#51C1CD", "#2EA6B2", "#AAA2A1", "#E6DCC3", "#F3ECDD"]],
    ["169", "Ice Lavender (#E5D9F2) | Deep Plum (#3B1F43)", ["#EFE9F7", "#E5D9F2", "#D0B9E9", "#583164", "#3B1F43", "#201024", "#A8C068", "#90AE42", "#6F8830", "#514754", "#231F24", "#131013"], ["#271D2A", "#161118", "#0B090C", "#9D52B3", "#78388A", "#532560", "#C4DA8C", "#AACD51", "#8DB22E", "#A9A3B0", "#E4DCDA", "#F1ECED"]],
    ["170", "Sea Salt (#E4F1EE) | Deep Teal (#103B3B)", ["#F2F8F6", "#E4F1EE", "#C8E4DE", "#2D9494", "#1E7070", "#134D4D", "#D25694", "#C42C78", "#9A1E5C", "#495D61", "#212A2B", "#111718"], ["#1A2E2E", "#0F191A", "#080D0D", "#36CECE", "#21A1A1", "#147171", "#E87DB3", "#E43A8F", "#CB1670", "#A9A7B0", "#E4E3D9", "#F1F2EC"]],
    ["171", "Soft Apricot (#F7D7B5) | Dark Copper (#512C20)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#734131", "#512C20", "#311A12", "#65C3AB", "#3FB194", "#2E8A73", "#574A4A", "#262121", "#151111"], ["#2B201C", "#181210", "#0C0908", "#BB6549", "#914831", "#653020", "#8BDBC6", "#4FCFAD", "#2CB490", "#ADA2A4", "#EADBC8", "#F5ECE0"]],
    ["172", "Silver Blue (#C5D5E8) | Dark Navy (#17243A)", ["#F6F7F9", "#E9EDF1", "#D0D9E2", "#3B5687", "#293F66", "#1B2A47", "#C27266", "#B04F40", "#893B2E", "#4C505E", "#22232A", "#121317"], ["#1C222B", "#101318", "#080A0C", "#4974BB", "#315591", "#203A65", "#DB958B", "#CF5F4F", "#B43D2C", "#A3A2AE", "#DBDBD7", "#EAECEB"]],
    ["173", "Pale Rose (#F2D5D9) | Dark Crimson (#501B2D)", ["#F6E5E8", "#F2D5D9", "#EAB4BC", "#732B43", "#501B2D", "#2F0F19", "#5FC96F", "#37B94B", "#279137", "#57454E", "#261F22", "#151012"], ["#2D1B21", "#191013", "#0C0809", "#C3416D", "#982A4F", "#6A1A35", "#85E094", "#46D85E", "#23BE3C", "#ACA2AB", "#E8DBD3", "#F4ECE8"]],
    ["174", "Sage Mist (#D5E1D1) | Dark Olive (#343C27)", ["#F7F8F6", "#ECEFEB", "#D6DDD4", "#4E5A3C", "#343C27", "#1C2115", "#6872C0", "#424FAE", "#303B88", "#4F4F4C", "#232221", "#121211"], ["#252720", "#151612", "#0A0B09", "#899F66", "#677949", "#475431", "#8C96DA", "#5161CD", "#2E3FB2", "#A6A4AA", "#E0DED0", "#EEEEE6"]],
    ["175", "Moon Gray (#D4D9DF) | Graphite (#252B32)", ["#F7F7F8", "#ECEDEF", "#D6D8DD", "#3C444E", "#252B32", "#111418", "#C06B68", "#AE4642", "#883330", "#4B4A50", "#211F22", "#111012"], ["#212326", "#131416", "#0A0A0B", "#6E8196", "#506072", "#36424F", "#DA8E8C", "#CD5551", "#B2332E", "#A6A3AD", "#DFDCD4", "#EEECE9"]],
    ["176", "Vanilla Cream (#F5E6C8) | Dark Mahogany (#3A2118)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#5C3729", "#3A2118", "#1A0E0A", "#67C1AC", "#41AF95", "#2F8974", "#514748", "#221E1F", "#121010"], ["#2B201C", "#181311", "#0C0908", "#B9684C", "#8F4B33", "#643221", "#8CDAC7", "#51CDAF", "#2EB292", "#ACA5A8", "#E9E0CE", "#F5EFE4"]],
    ["177", "Lavender Mist (#E6D6F2) | Deep Violet (#332044)", ["#EFE6F6", "#E6D6F2", "#D3B6EA", "#4D3265", "#332044", "#1C1125", "#BEC068", "#ABAE42", "#858830", "#4F4755", "#231F24", "#121013"], ["#241D2A", "#151118", "#0A090C", "#8553B2", "#633989", "#44255F", "#D7DA8C", "#C9CD51", "#AEB22E", "#A9A2B0", "#E5DBDA", "#F2ECED"]],
    ["178", "Pale Aqua (#C8E8E4) | Midnight Blue (#142D3E)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#234862", "#142D3E", "#08141C", "#CB5C66", "#BB3441", "#92252F", "#464B53", "#1F1F23", "#101012"], ["#1B252D", "#101519", "#080B0D", "#3F8FC6", "#286C9A", "#194A6C", "#E2838C", "#DB4352", "#C12030", "#A3A6AE", "#DCE0D6", "#EBF0EA"]],
    ["179", "Dusty Peach (#EBC4AA) | Dark Terracotta (#653522)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#874B33", "#653522", "#442215", "#5DCAB3", "#36B99D", "#26917A", "#5D4D4B", "#2A2221", "#171211"], ["#2D201B", "#191210", "#0C0908", "#C36641", "#98492A", "#6A311A", "#85E0CC", "#46D8B8", "#23BE9C", "#AA9EA2", "#E6D6C5", "#F3E8DD"]],
    ["180", "Frost White (#EAF4F4) | Dark Pine (#193C32)", ["#F5FAFA", "#EAF4F4", "#CFE7E7", "#2A5E4F", "#193C32", "#0B1C17", "#C068AD", "#AE4297", "#883075", "#484F50", "#202122", "#101112"], ["#1C2B27", "#111816", "#080C0B", "#4CB99A", "#338F75", "#216451", "#DA8CC9", "#CD51B2", "#B22E96", "#AAA8B1", "#E6E4DB", "#F3F2EE"]],
    ["181", "Carbon (#202124) | Soft Gold (#E8C77B)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#5B5E67", "#43454C", "#2D2F34", "#C7A362", "#B78A3A", "#8F6B2A", "#545157", "#262427", "#141415"], ["#232325", "#141415", "#0A0A0A", "#7A7F89", "#5A5E67", "#3D4047", "#DDBD7A", "#D4A33B", "#B08222", "#AA9F99", "#E5D6B6", "#F2E9D3"]],
    ["182", "Deep Navy (#101D35) | Copper (#B87333)", ["#FAF7F5", "#F3EDE8", "#E6D8CC", "#315391", "#213C6E", "#15284C", "#CE6B5A", "#BF4631", "#963322", "#4A4F60", "#21232B", "#111318"], ["#1A212D", "#0F1319", "#08090D", "#3B6DC9", "#254F9D", "#17356E", "#E59081", "#DF573F", "#C6351B", "#A08E8A", "#D7BDA1", "#E8D6C3"]],
    ["183", "Dark Emerald (#0B3D2E) | Champagne (#F7E7CE)", ["#F9EFE1", "#F7E7CE", "#F3D6A9", "#239F79", "#16795B", "#0D543F", "#DE4AC0", "#D21EAE", "#A51388", "#47605B", "#202B29", "#111817"], ["#1A2E28", "#0F1A16", "#080D0B", "#27DCA6", "#15AC7F", "#0B7958", "#EE76D6", "#EE2FC8", "#D50BAD", "#ADA5A9", "#EAE0CF", "#F5F0E5"]],
    ["184", "Black Cherry (#2B101B) | Rose Gold (#B76E79)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#8A3859", "#682741", "#48192C", "#63C56D", "#3CB448", "#2B8D35", "#5E4954", "#2A2025", "#181114"], ["#2C1C22", "#191014", "#0C080A", "#BF4676", "#942E57", "#671D3B", "#88DD90", "#4BD358", "#28B936", "#A08D98", "#D6BCB6", "#E7D5D3"]],
    ["185", "Midnight Purple (#21152E) | Antique Gold (#C5A253)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#5F4082", "#462D62", "#2F1D44", "#C0BE68", "#AEAB42", "#888530", "#544B5D", "#26212A", "#151217"], ["#231D2A", "#141118", "#0A080C", "#8050B3", "#5F378A", "#412460", "#DAD88C", "#CDCA51", "#B2AF2E", "#A39891", "#DBCBAA", "#EAE0CA"]],
    ["186", "Dark Graphite (#292D32) | Platinum (#D5D8DC)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#41464D", "#292D32", "#141619", "#C06D68", "#AE4842", "#883530", "#4C4B50", "#212022", "#111112"], ["#222425", "#131415", "#0A0A0B", "#75818F", "#56606C", "#3A424A", "#DA908C", "#CD5751", "#B2352E", "#A6A2AC", "#E0DCD4", "#EEECE8"]],
    ["187", "Deep Ocean (#092B40) | Bronze (#CD7F32)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#2171A1", "#14547B", "#0B3A56", "#DE4A5C", "#D21E34", "#A51325", "#465564", "#20262D", "#101519"], ["#1A262E", "#0F161A", "#080B0D", "#2798DC", "#1573AC", "#0B4F79", "#EE7685", "#EE2F47", "#D50B25", "#A4918A", "#DDC1A1", "#ECD9C3"]],
    ["188", "Dark Forest (#142B20) | Brass (#B5A642)", ["#F9F9F6", "#F2F1E9", "#E3E1CF", "#408163", "#2D6149", "#1D4331", "#C068BD", "#AE42AA", "#883085", "#4D5956", "#232826", "#121615"], ["#1D2A24", "#111815", "#090C0A", "#52B385", "#388A63", "#256044", "#DA8CD7", "#CD51C9", "#B22EAE", "#9F988D", "#D6CCA5", "#E7E1C7"]],
    ["189", "Obsidian (#151515) | Pearl Silver (#C0C0C0)", ["#F7F7F7", "#EDEDED", "#D9D9D9", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#A29EA6", "#D9D4CB", "#E9E7E2"]],
    ["190", "Deep Burgundy (#3D1425) | Antique Rose (#C08081)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#8F3359", "#6C2341", "#4B162C", "#5DCB67", "#35BB41", "#26922F", "#5F4854", "#2B2025", "#181114"], ["#2D1B22", "#191014", "#0D080A", "#C53E76", "#992857", "#6B193B", "#83E28B", "#43DA50", "#20C02E", "#A2919A", "#D9C1B8", "#E9D9D4"]],
    ["191", "Dark Sapphire (#102448) | Pale Gold (#DCC78F)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#1D3A6E", "#102448", "#071123", "#D9634F", "#CC3C24", "#A02B18", "#454856", "#1F1F24", "#101013"], ["#1A212E", "#0F131A", "#08090D", "#2E6AD6", "#1A4DA8", "#0F3476", "#EE8877", "#ED4B30", "#D4290C", "#A79F9D", "#E2D6BC", "#F0E9D8"]],
    ["192", "Espresso (#281A14) | Rose Gold (#D4A08A)", ["#F9F6F6", "#F2EBE9", "#E3D3CF", "#7E5544", "#5F3E30", "#412A20", "#68C0AE", "#42AE98", "#308876", "#5B4F4F", "#292323", "#171313"], ["#2A211E", "#171311", "#0C0A09", "#AE7056", "#86523C", "#5D3828", "#8CDAC9", "#51CDB3", "#2EB297", "#A6979C", "#DFCBBB", "#EEE0D6"]],
    ["193", "Midnight Teal (#103A3A) | Silver (#C9D1D9)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#2E9494", "#1F7070", "#134E4E", "#D25794", "#C32D78", "#991F5C", "#495D61", "#212A2C", "#111718"], ["#1A2E2E", "#0F191A", "#080D0D", "#38CDCD", "#22A0A0", "#157070", "#E77EB3", "#E33B8F", "#CA1770", "#A3A1AB", "#DCD9D3", "#EBEBE8"]],
    ["194", "Deep Aubergine (#321B35) | Copper Rose (#B76E79)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#77447E", "#59305F", "#3D2041", "#A0C068", "#86AE42", "#678830", "#5A4B5C", "#282229", "#161217"], ["#281E2A", "#171117", "#0B090C", "#A358AD", "#7D3D85", "#57285D", "#BBDA8C", "#9DCD51", "#7FB22E", "#A08D98", "#D6BCB6", "#E7D5D3"]],
    ["195", "Dark Slate (#202B33) | Muted Gold (#BFA46F)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#354551", "#202B33", "#0E1317", "#C0686E", "#AE424A", "#883037", "#4A4A50", "#201F22", "#111012"], ["#202428", "#121517", "#090A0B", "#6387A0", "#47657A", "#2F4554", "#DA8C93", "#CD515C", "#B22E3A", "#A19896", "#D9CCB3", "#E9E1D0"]],
    ["196", "Black Olive (#242A1D) | Warm Champagne (#E8D5B5)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#627150", "#48543A", "#313927", "#686BC0", "#4246AE", "#303388", "#555552", "#262625", "#151514"], ["#242720", "#151613", "#0A0B09", "#839A69", "#62754C", "#435133", "#8C8FDA", "#5156CD", "#2E34B2", "#AAA2A4", "#E5DBC8", "#F2ECE0"]],
    ["197", "Deep Indigo (#1B1B42) | Platinum White (#E5E4E2)", ["#EFEEED", "#E5E4E2", "#D2D0CC", "#2C2C64", "#1B1B42", "#0D0D22", "#C19467", "#AF7841", "#895C2F", "#484554", "#201E24", "#111013"], ["#1C1C2B", "#111118", "#08080C", "#4A4ABA", "#323290", "#202065", "#D9B38B", "#CD8F50", "#B2702E", "#A9A5AD", "#E4DFD5", "#F1EFEA"]],
    ["198", "Dark Chocolate (#2B1B14) | Antique Brass (#A88B4A)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#815440", "#613D2D", "#43291D", "#68C0AF", "#42AE99", "#308877", "#5C4F4E", "#2A2323", "#171312"], ["#2A211D", "#181311", "#0C0A09", "#B36F52", "#8A5138", "#603725", "#8CDACA", "#51CDB4", "#2EB298", "#9D938F", "#D2C4A8", "#E4DBC8"]],
    ["199", "Deep Maroon (#3A1524) | Soft Champagne (#F1DFC5)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#8B3759", "#692641", "#49182C", "#61C76B", "#3AB646", "#2A8E33", "#5E4954", "#2B2025", "#181114"], ["#2C1B22", "#191014", "#0C080A", "#C04576", "#952D57", "#681D3B", "#87DE90", "#4AD457", "#27BA35", "#ABA4A7", "#E8DECD", "#F4EEE3"]],
    ["200", "Midnight Charcoal (#191C22) | Frost Silver (#DCE0E5)", ["#E8EAED", "#DCE0E5", "#C4CBD4", "#545D6E", "#3D4452", "#292E38", "#C07768", "#AE5442", "#883F30", "#525158", "#252428", "#141416"], ["#212326", "#131416", "#090A0B", "#6E7B96", "#505B72", "#363E4F", "#DA9A8C", "#CD6751", "#B2462E", "#A7A4AE", "#E2DED6", "#F0EEEA"]],
    ["201", "Abyss Blue (#071D33) | Arctic Mint (#C9F2E8)", ["#F5FAF8", "#E7F3F0", "#CBE6DF", "#2160A1", "#14477B", "#0B3056", "#DE4B4A", "#D21F1E", "#A51413", "#465264", "#20252D", "#101419"], ["#1A242E", "#0F141A", "#080A0D", "#2782DC", "#1561AC", "#0B4279", "#EE7677", "#EE2F30", "#D50B0C", "#A3A8AE", "#DCE3D7", "#EBF2EB"]],
    ["202", "Carbon Black (#1B1B1B) | Desert Rose (#D9A5A5)", ["#F9F6F6", "#F1E9E9", "#E2D0D0", "#606060", "#474747", "#303030", "#C7A362", "#B78A3A", "#8F6B2A", "#555255", "#262526", "#151415"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#A798A1", "#E1CCC3", "#EFE1DC"]],
    ["203", "Deep Lagoon (#073B4C) | Buttercream (#FFF1C1)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#105D76", "#073B4C", "#021B23", "#DE4A70", "#D21E4C", "#A51338", "#434E57", "#1E2124", "#0F1113"], ["#1A292E", "#0F171A", "#080B0D", "#27B0DC", "#1587AC", "#0B5E79", "#EE7695", "#EE2F60", "#D50B3F", "#AEA7A7", "#ECE3CC", "#F7F2E3"]],
    ["204", "Black Olive (#20251C) | Pale Pistachio (#DDE8B5)", ["#F8F9F5", "#F0F2E8", "#DFE4CD", "#5F6D55", "#46513E", "#2F372A", "#6E68C0", "#4A42AE", "#373088", "#545553", "#262625", "#151514"], ["#232621", "#141613", "#0A0B0A", "#80946F", "#5F7051", "#414D37", "#908CDA", "#5751CD", "#352EB2", "#A7A6A4", "#E2E0C8", "#F0F0E0"]],
    ["205", "Ink Purple (#251438) | Powder Peach (#F6D3BD)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#5F378B", "#462669", "#2F1849", "#C7C461", "#B6B33A", "#8E8C2A", "#54495F", "#26202B", "#151118"], ["#231B2C", "#141019", "#0A080C", "#7F43C1", "#5E2C96", "#401C69", "#DEDC86", "#D5D148", "#BAB626", "#ACA1A6", "#E9DACA", "#F5EBE2"]],
    ["206", "Dark Petrol (#123B45) | Pale Apricot (#F9DCC4)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#205C6A", "#123B45", "#081C21", "#D3557B", "#C52B5A", "#9A1D44", "#464E55", "#1F2123", "#101113"], ["#1A2A2E", "#0F181A", "#080C0D", "#35B2CF", "#2089A2", "#135F72", "#E97C9E", "#E5386E", "#CB154E", "#ADA3A7", "#EADDCC", "#F6EDE3"]],
    ["207", "Raven Black (#191923) | Icy Lilac (#DCD6F7)", ["#EBE8FA", "#DCD6F7", "#BEB2F2", "#53536F", "#3C3C53", "#282839", "#C09468", "#AE7842", "#885C30", "#524F59", "#252328", "#141316"], ["#212127", "#131316", "#09090B", "#6C6C98", "#4E4E73", "#35354F", "#DAB38C", "#CD8F51", "#B2702E", "#A7A2B1", "#E2DBDC", "#F0ECEE"]],
    ["208", "Deep Cypress (#153B32) | Porcelain (#F0EEE7)", ["#F8F7F4", "#F0EEE7", "#E1DDCD", "#368B77", "#256959", "#18483D", "#C860AD", "#B73996", "#8F2974", "#4B5B5A", "#222928", "#121716"], ["#1B2C28", "#101917", "#080C0B", "#43C1A3", "#2C967D", "#1C6957", "#DE86C7", "#D548B0", "#BA2693", "#ABA7AE", "#E8E2D7", "#F4F1EB"]],
    ["209", "Dark Merlot (#421D2F) | Pale Champagne (#F2DFC4)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#632F48", "#421D2F", "#230E18", "#68C069", "#42AE43", "#308831", "#53464F", "#241E22", "#131012"], ["#2B1D24", "#181114", "#0C080A", "#B64E81", "#8C3560", "#612242", "#8CDA8C", "#51CD52", "#2EB230", "#ACA4A7", "#E8DECC", "#F4EEE3"]],
    ["210", "Shadow Blue (#263B50) | Soft Butter (#F7E7A9)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#395470", "#263B50", "#162432", "#C06868", "#AE4242", "#883030", "#4B4E58", "#212227", "#121215"], ["#1D242A", "#111418", "#090A0C", "#5382B2", "#396189", "#25425F", "#DA8C8C", "#CD5151", "#B22E2E", "#ADA5A2", "#EAE0C4", "#F5F0DD"]],
    ["211", "Deep Lichen (#34452D) | Pale Rosewater (#F2D6D3)", ["#F6E5E4", "#F2D6D3", "#EAB7B2", "#4C6243", "#34452D", "#1F2A1A", "#7A68C0", "#5842AE", "#423088", "#4F514E", "#232322", "#131312"], ["#222720", "#141612", "#0A0B09", "#769E66", "#577849", "#3B5331", "#9C8CDA", "#6A51CD", "#492EB2", "#ACA2AA", "#E8DBD1", "#F4ECE6"]],
    ["212", "Dark Aubergine (#301B32) | Misty Aqua (#CBE9E5)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#77467C", "#59325D", "#3D2140", "#9CC068", "#82AE42", "#648830", "#5A4C5C", "#282229", "#161217"], ["#281E29", "#171217", "#0B090C", "#A25BA9", "#7C4082", "#562A5A", "#BADA8C", "#9ACD51", "#7CB22E", "#A4A6AE", "#DCE1D6", "#ECF0EA"]],
    ["213", "Iron Gray (#292F36) | Pale Lemon (#F3F0C5)", ["#FAFAF5", "#F3F3E7", "#E6E6CB", "#404852", "#292F36", "#15181C", "#C06B68", "#AE4642", "#883330", "#4C4B51", "#212023", "#111112"], ["#212426", "#131416", "#0A0A0B", "#708194", "#526070", "#38424D", "#DA8E8C", "#CD5551", "#B2332E", "#ACA7A7", "#E8E3CD", "#F5F2E3"]],
    ["214", "Deep Arctic (#12334A) | Soft Coral (#F2B8A0)", ["#FAF6F5", "#F3EBE7", "#E6D4CB", "#1F4F70", "#12334A", "#081A26", "#D6525E", "#C82836", "#9D1B26", "#464C56", "#1F2124", "#101114"], ["#1A252E", "#0F151A", "#080B0D", "#3290D3", "#1D6DA5", "#114B74", "#EB7983", "#E93444", "#CF1021", "#AC9CA0", "#E8D2C2", "#F4E5DB"]],
    ["215", "Dark Juniper (#183C38) | Powder Lavender (#DDD3EF)", ["#E9E3F4", "#DDD3EF", "#C5B4E6", "#295E58", "#183C38", "#0A1C1A", "#C2659E", "#B03F84", "#892E66", "#484F51", "#1F2122", "#101112"], ["#1C2B2A", "#101817", "#080C0C", "#49BBAE", "#319186", "#20655D", "#DB8BBB", "#CF4F9D", "#B42C7F", "#A7A1B0", "#E2DAD9", "#F0EBED"]],
    ["216", "Black Plum (#291729) | Warm Porcelain (#F1E8DF)", ["#F7F2EE", "#F1E8DF", "#E6D4C2", "#7A477A", "#5B335B", "#3E223E", "#94C068", "#78AE42", "#5C8830", "#5A4C5B", "#292229", "#161216"], ["#291F29", "#171217", "#0B090B", "#A75DA7", "#804280", "#592C59", "#B3DA8C", "#8FCD51", "#70B22E", "#ABA6AD", "#E8E0D4", "#F4F0E9"]],
    ["217", "Deep Clay (#623B32) | Pale Celadon (#D5E7D2)", ["#F6F8F6", "#EBF0EA", "#D4DFD2", "#815146", "#623B32", "#452821", "#68C0A4", "#42AE8C", "#30886C", "#5C4E50", "#2A2323", "#171313"], ["#29201E", "#171311", "#0C0909", "#AD6758", "#854A3D", "#5D3228", "#8CDAC0", "#51CDA5", "#2EB288", "#A6A5AA", "#E0E0D1", "#EEF0E6"]],
    ["218", "Dark Spruce (#153C30) | Soft Apricot (#F5D5B5)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#368C72", "#256A55", "#18493A", "#C85FB4", "#B7389F", "#8F287B", "#4B5C59", "#222928", "#121716"], ["#1B2C27", "#101916", "#080C0B", "#42C29B", "#2B9776", "#1B6A52", "#E086CE", "#D747BB", "#BD249F", "#ACA2A4", "#E9DBC8", "#F5ECE0"]],
    ["219", "Midnight Steel (#202F3D) | Pale Blush (#F1D5DD)", ["#F5E5EA", "#F1D5DD", "#E8B5C4", "#33495D", "#202F3D", "#10181F", "#C06869", "#AE4244", "#883032", "#4A4B53", "#202023", "#111113"], ["#1E2429", "#121417", "#090A0C", "#5983AC", "#3E6284", "#29435C", "#DA8C8D", "#CD5153", "#B22E31", "#ABA2AC", "#E8DBD4", "#F4ECE9"]],
    ["220", "Deep Mulberry (#47263C) | Ice Green (#D4EFE2)", ["#E4F4EC", "#D4EFE2", "#B5E5CE", "#663A57", "#47263C", "#2A1523", "#77C068", "#54AE42", "#3F8830", "#554952", "#252024", "#141113"], ["#291E26", "#171215", "#0C090B", "#AA5A8F", "#833F6C", "#5B2A4A", "#98DA8C", "#65CD51", "#44B22E", "#A6A7AD", "#DFE2D5", "#EEF1EA"]],
    ["221", "Petrol Blue (#164B5A) | Pale Peach (#FFE0CF)", ["#FEEDE5", "#FFE0CF", "#FFC6A6", "#246B7F", "#164B5A", "#0C2D36", "#D65277", "#C82855", "#9D1B40", "#47535B", "#202427", "#101315"], ["#1A292E", "#0F171A", "#080C0D", "#32AFD3", "#1D87A5", "#115E74", "#EB7999", "#E93467", "#CF1046", "#AEA4A9", "#ECDED0", "#F7EEE6"]],
    ["222", "Dark Pine (#1B3A2F) | Light Lemon (#F5F0B8)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#2D5B4B", "#1B3A2F", "#0C1B16", "#C068B3", "#AE429E", "#88307B", "#484E4F", "#202121", "#101112"], ["#1D2A26", "#111815", "#090C0B", "#52B390", "#388A6D", "#25604B", "#DA8CCE", "#CD51BA", "#B22E9E", "#ACA7A5", "#E9E3C9", "#F5F2E1"]],
    ["223", "Deep Garnet (#581F36) | Pale Mint (#D8F0E3)", ["#E7F5EE", "#D8F0E3", "#B9E6CE", "#7A304E", "#581F36", "#371221", "#60C86A", "#39B745", "#298F33", "#594751", "#271F23", "#161013"], ["#2C1B22", "#191014", "#0C080A", "#C14376", "#962C57", "#691C3B", "#86DE8F", "#48D556", "#26BA34", "#A6A7AD", "#E0E3D6", "#EFF2EA"]],
    ["224", "Dark Amethyst (#35204D) | Soft Ivory (#F5EDE0)", ["#FAF6F0", "#F5EDE0", "#ECDBC0", "#4E326E", "#35204D", "#1F122D", "#C1BE66", "#AEAB41", "#88852F", "#504757", "#231F26", "#131014"], ["#231C2B", "#141118", "#0A080C", "#7F4CB9", "#5E338F", "#402164", "#DAD68C", "#CDC851", "#B2AD2E", "#ACA7AD", "#E9E2D5", "#F5F1E9"]],
    ["225", "Burnt Umber (#5A3023) | Pale Sky (#D7EAF5)", ["#E8F2F8", "#D7EAF5", "#B5D9EE", "#7C4534", "#5A3023", "#3A1E15", "#64C4AA", "#3EB293", "#2D8B72", "#5A4B4B", "#282121", "#161211"], ["#2C201C", "#181210", "#0C0908", "#BC6348", "#924730", "#66301F", "#8ADBC6", "#4ED0AD", "#2BB690", "#A6A6B1", "#E0E1DB", "#EEF0EE"]],
    ["226", "Deep Fjord (#153B50) | Warm Blush (#F5D3CB)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#235875", "#153B50", "#0A202D", "#D35567", "#C52B41", "#9A1D2F", "#474E58", "#1F2226", "#101214"], ["#1A272E", "#0F161A", "#080B0D", "#3599CF", "#2074A2", "#135072", "#E97C8C", "#E53852", "#CB1530", "#ACA1A9", "#E9DACE", "#F5EBE5"]],
    ["227", "Black Forest (#152B23) | Pale Orchid (#E8D5E8)", ["#F8F6F8", "#F0EAF0", "#DFD2DF", "#428069", "#2F604E", "#1F4235", "#C068B4", "#AE429F", "#88307C", "#4E5957", "#232827", "#131615"], ["#1E2A25", "#111815", "#090C0B", "#55AF8E", "#3B876B", "#275E4A", "#DA8CCF", "#CD51BC", "#B22EA0", "#AAA2AE", "#E5DBD7", "#F2ECEB"]],
    ["228", "Dark Pewter (#343B40) | Soft Sand (#E9DCC8)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#4C555B", "#343B40", "#1F2427", "#C0686F", "#AE424B", "#883037", "#4F4E53", "#232225", "#131214"], ["#222426", "#131515", "#0A0A0B", "#74858F", "#55636C", "#3A444A", "#DA8C95", "#CD515F", "#B22E3D", "#AAA3A8", "#E6DDCE", "#F2EDE4"]],
    ["229", "Deep Plum (#44253E) | Pale Butter (#F4E8B8)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#63395B", "#44253E", "#271423", "#83C068", "#63AE42", "#4B8830", "#544853", "#251F24", "#141013"], ["#291E27", "#171216", "#0C090B", "#A95B9A", "#824075", "#5A2A51", "#A3DA8C", "#76CD51", "#56B22E", "#ACA6A5", "#E9E0C9", "#F5F0E1"]],
    ["230", "Midnight Moss (#26392C) | Powder Blue (#D4E5F2)", ["#E4EEF6", "#D4E5F2", "#B3D2EA", "#3C5644", "#26392C", "#131E17", "#B068C0", "#9A42AE", "#783088", "#4B4E4E", "#212122", "#111212"], ["#202722", "#131614", "#090B0A", "#689C79", "#4B7759", "#32523D", "#CB8CDA", "#B651CD", "#9A2EB2", "#A6A5B0", "#DFDFDA", "#EEEFED"]],
    ["231", "Dark Cocoa (#3B2925) | Pale Mint (#D4E9DC)", ["#F6F8F7", "#EAF0EC", "#D2DFD6", "#59403A", "#3B2925", "#1F1513", "#68C0A4", "#42AE8B", "#30886B", "#51494C", "#232021", "#131111"], ["#282120", "#171312", "#0B0A09", "#A06F63", "#7A5147", "#54372F", "#8CDAC2", "#51CDA7", "#2EB28A", "#A6A6AC", "#DFE1D4", "#EEF0E8"]],
    ["232", "Deep Storm (#293746) | Soft Coral (#F5C6B5)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#3E5064", "#293746", "#18202A", "#C06968", "#AE4442", "#883230", "#4C4D55", "#222225", "#121214"], ["#1F2428", "#121417", "#090A0B", "#6081A4", "#44607E", "#2D4257", "#DA8D8C", "#CD5351", "#B2312E", "#AC9FA4", "#E9D6C8", "#F5E8E0"]],
    ["233", "Dark Seaweed (#183D39) | Pale Lilac (#E1D6F0)", ["#ECE6F5", "#E1D6F0", "#CBB7E6", "#295F59", "#183D39", "#0B1D1B", "#C3649E", "#B13E84", "#8A2D66", "#484F51", "#202122", "#101212"], ["#1C2B2A", "#101818", "#080C0C", "#48BCB0", "#309187", "#1F655E", "#DB8ABB", "#D04E9C", "#B62B7E", "#A8A2B0", "#E3DBDA", "#F1ECED"]],
    ["234", "Dark Garnet (#4B202B) | Vanilla Mist (#F6EBD5)", ["#F9F3E7", "#F6EBD5", "#F1DCB2", "#6C3241", "#4B202B", "#2C1218", "#68C07D", "#42AE5C", "#308845", "#56474E", "#251F22", "#141012"], ["#2B1D20", "#181113", "#0C0809", "#B74D68", "#8E344B", "#632232", "#8CDA9F", "#51CD6F", "#2EB24E", "#ACA6AB", "#E9E1D2", "#F5F0E7"]],
    ["235", "Deep Ink (#20263A) | Pale Sage (#D7E2CC)", ["#F7F8F6", "#EDF0EA", "#D9DFD2", "#343C59", "#20263A", "#0F121D", "#C08068", "#AE5F42", "#884830", "#4A4952", "#201F23", "#111012"], ["#1F2129", "#121317", "#09090C", "#5C6EA8", "#415081", "#2B365A", "#DAA18C", "#CD7251", "#B2522E", "#A6A4A9", "#E0DECF", "#EEEEE5"]],
    ["236", "Dark Walnut (#38291F) | Soft Pink (#F1D2D5)", ["#F5E2E4", "#F1D2D5", "#E9B1B7", "#574133", "#38291F", "#1B130E", "#68C0B7", "#42AEA3", "#30887F", "#50494A", "#221F20", "#121011"], ["#29231F", "#171412", "#0C0A09", "#A87A5C", "#815A41", "#5A3D2B", "#8CDAD1", "#51CDBF", "#2EB2A3", "#ABA1AB", "#E8DAD2", "#F4EBE7"]],
    ["237", "Deep Spruce (#183F36) | Pale Gold (#EEDFAF)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#296154", "#183F36", "#0B1E1A", "#C464AA", "#B33D93", "#8C2C72", "#485051", "#202122", "#101212"], ["#1C2C28", "#101917", "#080C0B", "#47BDA2", "#2F937C", "#1E6756", "#DC88C5", "#D14CAD", "#B62A90", "#ABA4A3", "#E7DEC6", "#F3EEDF"]],
    ["238", "Dark Heather (#453044) | Pale Aqua (#D2ECEA)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#624661", "#453044", "#2A1D2A", "#90C068", "#73AE42", "#588830", "#544B55", "#252125", "#141214"], ["#272027", "#161316", "#0B090B", "#9A6A97", "#754D73", "#51344F", "#AFDA8C", "#89CD51", "#6AB22E", "#A5A6AF", "#DFE2D8", "#EDF1EC"]],
    ["239", "Charcoal Green (#29372E) | Warm Ivory (#F5EDDD)", ["#F9F5ED", "#F5EDDD", "#EDDDBC", "#405347", "#29372E", "#151D18", "#B368C0", "#9E42AE", "#7B3088", "#4C4D4E", "#212122", "#111212"], ["#212623", "#131614", "#0A0B0A", "#6F957C", "#51715C", "#374E3F", "#CD8CDA", "#B951CD", "#9D2EB2", "#ACA7AC", "#E9E2D4", "#F5F1E9"]],
    ["240", "Deep Blue Gray (#263849) | Pale Peach (#F5D8C6)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#3A5268", "#263849", "#16212B", "#C06869", "#AE4243", "#883031", "#4B4E56", "#212225", "#121214"], ["#1E2429", "#121417", "#090A0C", "#5983AC", "#3E6284", "#29435C", "#DA8C8D", "#CD5153", "#B22E31", "#ACA2A8", "#E9DCCD", "#F5ECE4"]],
    ["241", "Midnight Cobalt (#142C50) | Frost Lavender (#E4DDF5)", ["#F1EDF9", "#E4DDF5", "#CABCED", "#224375", "#142C50", "#0A182C", "#D56053", "#C73929", "#9C291C", "#464A58", "#1F2025", "#101114"], ["#1A222E", "#0F131A", "#080A0D", "#3373D1", "#1E54A4", "#123973", "#EA867B", "#E84736", "#CF2412", "#A9A3B1", "#E4DDDB", "#F1EDEE"]],
    ["242", "Deep Olive (#3D4428) | Rosewater (#F0D1D0)", ["#F9F5F5", "#F2E8E8", "#E4CDCD", "#59623D", "#3D4428", "#232817", "#687EC0", "#425DAE", "#304688", "#52514D", "#242322", "#131312"], ["#26281F", "#161712", "#0B0B09", "#93A460", "#6F7E44", "#4D572D", "#8C9FDA", "#516FCD", "#2E4EB2", "#ABA1AA", "#E8D9D0", "#F4EBE6"]],
    ["243", "Dark Sienna (#603A2C) | Pale Turquoise (#C8E8E5)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#80503F", "#603A2C", "#42271D", "#68C0AC", "#42AE95", "#308874", "#5C4E4E", "#292323", "#171312"], ["#2A211D", "#181311", "#0C0908", "#B36C52", "#8A4E38", "#603525", "#8CDAC7", "#51CDB0", "#2EB294", "#A3A6AE", "#DCE0D6", "#EBF0EA"]],
    ["244", "Black Teal (#102D30) | Soft Cream (#F6EBD8)", ["#F9F3E9", "#F6EBD8", "#F0DAB5", "#35858D", "#24646B", "#17454A", "#CA5D89", "#B9366B", "#912651", "#4B5A5F", "#22282B", "#121618"], ["#1B2B2D", "#101819", "#080C0C", "#40B7C4", "#298E99", "#1A636B", "#E183A9", "#D94480", "#BE2161", "#ACA6AB", "#E9E1D2", "#F5F0E8"]],
    ["245", "Deep Ink Violet (#302445) | Pale Coral (#F4C8BC)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#483765", "#302445", "#1B1427", "#C0B468", "#AE9F42", "#887C30", "#4E4855", "#221F25", "#121014"], ["#221E29", "#141217", "#0A090C", "#7659AC", "#573E84", "#3B295C", "#DACE8C", "#CDBB51", "#B29F2E", "#AC9FA6", "#E9D7CA", "#F5E9E1"]],
    ["246", "Dark Redwood (#512B28) | Mint Frost (#D8F0E5)", ["#E7F5EF", "#D8F0E5", "#B9E6D1", "#713F3B", "#512B28", "#331A18", "#68C09B", "#42AE80", "#308862", "#574A4D", "#272122", "#151112"], ["#2A1F1E", "#181211", "#0C0909", "#AF5C55", "#87413B", "#5E2B27", "#8CDAB9", "#51CD99", "#2EB27B", "#A6A7AE", "#E0E3D6", "#EFF2EA"]],
    ["247", "Midnight Forest (#193B2D) | Soft Lilac (#E1D6EC)", ["#EBE5F2", "#E1D6EC", "#CDB9E0", "#2A5D48", "#193B2D", "#0B1B14", "#C068B8", "#AE42A4", "#883080", "#484E4E", "#202121", "#101111"], ["#1C2B25", "#111815", "#080C0B", "#4DB78C", "#348E69", "#226348", "#DA8CD3", "#CD51C2", "#B22EA7", "#A8A2AF", "#E3DBD8", "#F1ECEC"]],
    ["248", "Deep Charcoal Blue (#243445) | Pale Yellow (#F6EDC2)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#374D65", "#243445", "#141D27", "#C06968", "#AE4442", "#883230", "#4B4C55", "#212125", "#111214"], ["#1E2429", "#121417", "#090A0C", "#5981AC", "#3E6084", "#29425C", "#DA8D8C", "#CD5351", "#B2312E", "#ACA7A7", "#E9E2CC", "#F5F1E3"]],
    ["249", "Dark Plum Brown (#3B2835) | Soft Sage (#D8E2D0)", ["#F7F8F6", "#EDEFEB", "#D9DDD4", "#583E50", "#3B2835", "#20151D", "#78C068", "#56AE42", "#408830", "#514950", "#232023", "#131112"], ["#272025", "#161315", "#0B090B", "#9B698C", "#764C69", "#523348", "#9BDA8C", "#69CD51", "#48B22E", "#A6A4AA", "#E0DED0", "#EFEEE6"]],
    ["250", "Deep Atlantic (#0D3C52) | Pale Rose (#F2D5D9)", ["#F6E5E8", "#F2D5D9", "#EAB4BC", "#185B7A", "#0D3C52", "#061F2B", "#DE4A65", "#D21E3F", "#A5132E", "#444F58", "#1F2125", "#101214"], ["#1A272E", "#0F161A", "#080B0D", "#27A3DC", "#157CAC", "#0B5679", "#EE768C", "#EE2F52", "#D50B30", "#ACA2AB", "#E8DBD3", "#F4ECE8"]],
    ["251", "Black Spruce (#19352E) | Champagne Pink (#EFD5CA)", ["#F9F6F5", "#F2EBE8", "#E4D4CD", "#418171", "#2E6154", "#1E433A", "#C068AA", "#AE4293", "#883072", "#4E5959", "#232828", "#131616"], ["#1D2A27", "#111816", "#090C0B", "#53B29A", "#398975", "#255F51", "#DA8CC6", "#CD51AE", "#B22E91", "#ABA2A8", "#E7DBCE", "#F4ECE5"]],
    ["252", "Dark Slate Violet (#39334C) | Pale Mint (#D9EEE3)", ["#E8F4ED", "#D9EEE3", "#BCE2CE", "#514969", "#39334C", "#242031", "#C0A968", "#AE9242", "#887130", "#514C57", "#242226", "#131215"], ["#222027", "#131316", "#0A090B", "#74689C", "#554B77", "#3A3252", "#DAC48C", "#CDAB51", "#B28E2E", "#A7A7AD", "#E1E2D6", "#EFF1EA"]],
    ["253", "Deep Copper Brown (#593526) | Ice Blue (#D6E9F4)", ["#E7F1F8", "#D6E9F4", "#B4D8ED", "#7A4B38", "#593526", "#3A2117", "#68C0AE", "#42AE98", "#308876", "#5A4D4C", "#282222", "#161212"], ["#2B211D", "#181311", "#0C0908", "#B76C4D", "#8E4E34", "#633522", "#8CDAC9", "#51CDB2", "#2EB296", "#A6A6B1", "#E0E1DB", "#EEF0EE"]],
    ["254", "Midnight Fern (#203A2C) | Soft Lavender (#E5DCF0)", ["#F0EBF6", "#E5DCF0", "#D0BEE5", "#345945", "#203A2C", "#0F1D16", "#BD68C0", "#AA42AE", "#853088", "#4A4E4E", "#202121", "#111212"], ["#1F2923", "#121714", "#090C0A", "#5CA87F", "#41815E", "#2B5A40", "#D68CDA", "#C751CD", "#AC2EB2", "#A9A3B0", "#E4DDDA", "#F1EDED"]],
    ["255", "Dark Ash (#343434) | Pale Peach (#F3D9C6)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#4E4E4E", "#343434", "#1D1D1D", "#C7A362", "#B78A3A", "#8F6B2A", "#4F4C50", "#232123", "#121212"], ["#242424", "#141414", "#0A0A0A", "#828282", "#616161", "#424242", "#DDBD7A", "#D4A33B", "#B08222", "#ACA3A8", "#E8DCCD", "#F5ECE4"]],
    ["256", "Deep Ocean Green (#16434A) | Butter Ivory (#F4EBCB)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#25646E", "#16434A", "#0B2427", "#CF5884", "#BF3065", "#95214C", "#475156", "#202225", "#101214"], ["#1A2B2D", "#0F1819", "#080C0D", "#3BB6C9", "#258D9D", "#17626E", "#E581A6", "#DF3F7A", "#C61B5A", "#ACA6A9", "#E9E1CE", "#F5F0E5"]],
    ["257", "Dark Wineberry (#4A233B) | Soft Aqua (#CDE8E5)", ["#F6F9F8", "#EAF1F0", "#D1E1DF", "#6A3656", "#4A233B", "#2C1422", "#72C068", "#4EAE42", "#3A8830", "#564852", "#251F24", "#141013"], ["#2A1D25", "#181115", "#0C090B", "#B2538D", "#89396A", "#5F2549", "#95DA8C", "#5FCD51", "#3DB22E", "#A4A6AE", "#DDE0D6", "#ECF0EA"]],
    ["258", "Shadow Green (#293D32) | Pale Rose (#F0D5D8)", ["#F5E5E6", "#F0D5D8", "#E7B6BB", "#3F5A4B", "#293D32", "#16221B", "#BB68C0", "#A842AE", "#833088", "#4C4F50", "#212222", "#121212"], ["#202723", "#131614", "#090B0A", "#689C80", "#4B775F", "#325241", "#D68CDA", "#C751CD", "#AC2EB2", "#ABA2AB", "#E8DBD2", "#F4ECE8"]],
    ["259", "Deep Steel Blue (#263C51) | Vanilla Cream (#F3E7CF)", ["#F6EFE0", "#F3E7CF", "#EDD7AD", "#395671", "#263C51", "#172533", "#C06869", "#AE4243", "#883031", "#4B4F58", "#222327", "#121315"], ["#1D242A", "#111418", "#090A0C", "#5383B2", "#396289", "#25435F", "#DA8C8D", "#CD5153", "#B22E31", "#ACA5A9", "#E8E0D0", "#F5F0E6"]],
    ["260", "Black Iris (#29243C) | Pale Celadon (#D8E9D5)", ["#F6F8F6", "#EBF0EA", "#D4DFD2", "#40395A", "#29243C", "#151220", "#C0A668", "#AE8E42", "#886E30", "#4C4852", "#211F23", "#111013"], ["#211F28", "#131217", "#0A090B", "#6F61A3", "#51457D", "#372E57", "#DAC38C", "#CDA951", "#B28C2E", "#A6A6AB", "#E0E1D2", "#EFF0E7"]],
    ["261", "Antique Blue (#496B83) | Soft Apricot (#F6D5BB)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#5E85A1", "#496B83", "#375367", "#C0686F", "#AE424B", "#883037", "#555C66", "#272B30", "#16181B"], ["#1F2529", "#121517", "#090A0C", "#5C88A8", "#416681", "#2B465A", "#DA8C92", "#CD515B", "#B22E39", "#ACA2A5", "#E9DBCA", "#F5ECE1"]],
    ["262", "Muted Forest (#55735B) | Pale Rose (#EED4D2)", ["#F9F6F6", "#F2E9E9", "#E3CFCF", "#6C8F73", "#55735B", "#415946", "#A568C0", "#8D42AE", "#6D3088", "#595E5B", "#292C2A", "#171917"], ["#212622", "#131614", "#0A0B0A", "#6E9676", "#507257", "#364F3B", "#C28CDA", "#A851CD", "#8B2EB2", "#ABA2AA", "#E7DAD1", "#F3EBE6"]],
    ["263", "Dusty Teal (#548B8B) | Warm Ivory (#F4EDE1)", ["#F9F6F0", "#F4EDE1", "#EADBC2", "#4B7777", "#365959", "#243D3D", "#C06894", "#AE4278", "#88305C", "#50575A", "#242728", "#131516"], ["#1F2828", "#121717", "#090B0B", "#61A3A3", "#457C7C", "#2E5656", "#DA8CB3", "#CD518F", "#B22E70", "#ACA7AD", "#E9E2D5", "#F5F1EA"]],
    ["264", "Muted Indigo (#5B5B8A) | Pale Peach (#F7DDC8)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#4F4F73", "#393956", "#26263B", "#C09468", "#AE7842", "#885C30", "#514E5A", "#242328", "#141316"], ["#202027", "#131316", "#09090B", "#67679D", "#4A4A78", "#323253", "#DAB38C", "#CD8F51", "#B2702E", "#ADA3A8", "#EADDCE", "#F5EDE4"]],
    ["265", "Mushroom Taupe (#88786D) | Powder Blue (#D7E6EE)", ["#E6EFF3", "#D7E6EE", "#B9D4E3", "#6A5F58", "#4F4640", "#362F2B", "#68C0B7", "#42AEA3", "#30887F", "#575253", "#272425", "#151414"], ["#262322", "#151413", "#0B0A0A", "#908074", "#6D5F55", "#4B413A", "#8CDAD3", "#51CDC2", "#2EB2A7", "#A6A5B0", "#E0E0D9", "#EEEFEC"]],
    ["266", "Desert Clay (#A56B52) | Soft Sage (#DCE4D2)", ["#F7F8F6", "#EDF0EB", "#D8DFD3", "#7F5542", "#5F3E2F", "#412A1F", "#68C0B0", "#42AE9A", "#308878", "#5B4F4F", "#292323", "#171313"], ["#2A211E", "#171311", "#0C0A09", "#AE7055", "#86523B", "#5D3727", "#8CDACB", "#51CDB5", "#2EB299", "#A7A5AA", "#E2DFD1", "#F0EFE6"]],
    ["267", "Muted Plum (#806078) | Pale Butter (#F3E8C1)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#6E5467", "#523D4C", "#382934", "#7BC068", "#59AE42", "#438830", "#584F57", "#282327", "#161315"], ["#262125", "#161315", "#0B0A0B", "#956F8C", "#715169", "#4E3748", "#9FDA8C", "#70CD51", "#4FB22E", "#ACA6A7", "#E8E0CC", "#F5F0E3"]],
    ["268", "Smoky Green (#657C6A) | Pale Pink (#F1DCE0)", ["#F6EBED", "#F1DCE0", "#E6BEC5", "#586A5B", "#404F43", "#2B362D", "#A568C0", "#8D42AE", "#6D3088", "#535454", "#252626", "#141514"], ["#222623", "#131514", "#0A0B0A", "#758F7A", "#566C5A", "#3A4A3D", "#C08CDA", "#A551CD", "#882EB2", "#ABA3AD", "#E8DDD5", "#F4EDE9"]],
    ["269", "Dusty Navy (#53677E) | Warm Cream (#F3E8D5)", ["#F7F0E6", "#F3E8D5", "#ECD7B4", "#6A809A", "#53677E", "#405063", "#C06B68", "#AE4642", "#883330", "#585B65", "#292A2F", "#17181B"], ["#202327", "#131416", "#090A0B", "#67809D", "#4A5F78", "#324153", "#DA8F8C", "#CD5651", "#B2342E", "#ACA6AB", "#E8E0D2", "#F5F0E7"]],
    ["270", "Muted Terracotta (#B66C54) | Pale Mint (#DCEFE5)", ["#EAF5EF", "#DCEFE5", "#BFE3D0", "#854F3D", "#64392B", "#45261C", "#68C0A9", "#42AE92", "#308871", "#5D4E4E", "#2A2323", "#171312"], ["#2B201D", "#181311", "#0C0908", "#B7674D", "#8E4A34", "#633222", "#8CDAC6", "#51CDAD", "#2EB290", "#A7A7AE", "#E2E2D6", "#F0F1EA"]],
    ["271", "Grayish Lavender (#9187A8) | Soft Peach (#F5D8C6)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#5B536F", "#433C53", "#2D2839", "#C0AF68", "#AE9942", "#887730", "#544F59", "#262328", "#141316"], ["#232127", "#141316", "#0A090B", "#7A6D97", "#5A4F73", "#3D354F", "#DACB8C", "#CDB551", "#B2992E", "#ACA2A8", "#E9DCCD", "#F5ECE4"]],
    ["272", "Muted Olive (#85835B) | Powder Rose (#F1D9D8)", ["#F6E8E8", "#F1D9D8", "#E8BBB9", "#727150", "#55543A", "#3A3A27", "#6897C0", "#427CAE", "#305F88", "#595552", "#282625", "#161514"], ["#272720", "#161613", "#0B0B09", "#9B9969", "#76744C", "#525033", "#8CB6DA", "#5195CD", "#2E77B2", "#ABA3AB", "#E8DCD2", "#F4ECE8"]],
    ["273", "Vintage Teal (#568A86) | Pale Lemon (#F4EFCB)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#4C7672", "#375855", "#253C3A", "#C0689C", "#AE4282", "#883064", "#505759", "#242728", "#131516"], ["#202827", "#121716", "#090B0B", "#63A19C", "#477B77", "#305552", "#DA8CB8", "#CD5198", "#B22E7A", "#ACA7A9", "#E9E2CE", "#F5F1E5"]],
    ["274", "Dusty Cocoa (#967768) | Soft Blue (#D7E6F2)", ["#E7F0F6", "#D7E6F2", "#B7D3E9", "#715B50", "#54433A", "#392D27", "#68C0B2", "#42AE9D", "#30887A", "#585152", "#282425", "#161314"], ["#272320", "#161413", "#0B0A09", "#9A7A6A", "#755A4D", "#513D34", "#8CDACC", "#51CDB7", "#2EB29B", "#A6A5B0", "#E0E0DA", "#EEEFED"]],
    ["275", "Muted Berry (#985C73) | Pale Sage (#E0E6D6)", ["#F8F8F6", "#EEF0EB", "#DADFD3", "#774B5B", "#593643", "#3D242D", "#68C073", "#42AE50", "#30883B", "#5A4D54", "#282226", "#161214"], ["#281F23", "#171214", "#0B090A", "#A3617B", "#7C455B", "#562E3E", "#8CDA93", "#51CD5D", "#2EB23B", "#A8A5AB", "#E3E0D2", "#F0EFE7"]],
    ["276", "Vintage Moss (#78866B) | Cream White (#F5F0E5)", ["#FAF8F4", "#F5F0E5", "#EBDFC7", "#606B56", "#474F3F", "#30362A", "#6868C0", "#4242AE", "#303088", "#555453", "#262625", "#151514"], ["#242622", "#141513", "#0A0B0A", "#819173", "#606D54", "#424B39", "#8E8CDA", "#5451CD", "#322EB2", "#ACA7AE", "#E9E3D6", "#F5F2EA"]],
    ["277", "Smoky Violet (#786A91) | Soft Apricot (#F3D9C2)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#5D536E", "#443C52", "#2E2838", "#C0B468", "#AE9F42", "#887C30", "#544F58", "#262328", "#141316"], ["#232126", "#141316", "#0A090B", "#7C6E96", "#5C5072", "#3F364F", "#DACE8C", "#CDBA51", "#B29E2E", "#ACA3A7", "#E8DCCC", "#F5ECE3"]],
    ["278", "Muted Steel (#748493) | Pale Coral (#F2D2C7)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#55626C", "#3E4850", "#2A3137", "#C0686D", "#AE4248", "#883035", "#525258", "#252527", "#141416"], ["#212426", "#131416", "#0A0A0B", "#728293", "#53616F", "#38424D", "#DA8C8C", "#CD5151", "#B22E2E", "#ACA1A8", "#E8DACD", "#F4EBE4"]],
    ["279", "Dusty Copper (#A66C55) | Soft Lavender (#E5DDF0)", ["#F0ECF6", "#E5DDF0", "#CFC0E5", "#7D5444", "#5E3D30", "#412920", "#68C0AD", "#42AE96", "#308874", "#5B4F4F", "#292323", "#171313"], ["#29211E", "#171311", "#0C0A09", "#AD6F58", "#85513D", "#5D3728", "#8CDAC8", "#51CDB1", "#2EB295", "#A9A3B0", "#E4DDDA", "#F1EDED"]],
    ["280", "Vintage Rosewood (#95616A) | Pale Aqua (#D8ECE8)", ["#E6F2F0", "#D8ECE8", "#BCE0D8", "#734E55", "#56383E", "#3B252A", "#68C082", "#42AE62", "#30884A", "#594E53", "#282325", "#161314"], ["#272021", "#161213", "#0B090A", "#9E666F", "#784951", "#533137", "#8CDAA6", "#51CD7A", "#2EB25A", "#A6A6AE", "#E0E2D7", "#EFF1EB"]],
    ["281", "Antique Sage (#9AA58A) | Deep Wine (#522B39)", ["#F7F8F7", "#EDEEEC", "#D9DBD6", "#713F51", "#522B39", "#351A24", "#68C074", "#42AE51", "#30883C", "#584A51", "#272124", "#151113"], ["#291E22", "#171214", "#0C090A", "#AC5976", "#843E57", "#5C293B", "#8CDA97", "#51CD63", "#2EB242", "#9A989C", "#CECCBB", "#E1E1D6"]],
    ["282", "Pale Denim (#A7C4D4) | Burnt Umber (#68402E)", ["#F6F8F9", "#EAEEF1", "#D1DAE1", "#885741", "#68402E", "#492C1F", "#68C0AF", "#42AE99", "#308877", "#5E504E", "#2B2423", "#181313"], ["#2B211D", "#181311", "#0C0A08", "#B56F4F", "#8C5136", "#623723", "#8CDACB", "#51CDB6", "#2EB29A", "#9D9EAA", "#D2D6D1", "#E4E8E7"]],
    ["283", "Dusty Lilac (#B4A1C8) | Deep Forest (#254B3A)", ["#F7F6F8", "#EDEBF0", "#D8D3DF", "#386B54", "#254B3A", "#152D22", "#C068BB", "#AE42A8", "#883083", "#4B5352", "#212424", "#111313"], ["#1E2A24", "#111815", "#090C0A", "#55AF87", "#3B8765", "#275E45", "#DA8CD5", "#CD51C6", "#B22EAB", "#9F97A8", "#D6CBCE", "#E7E0E4"]],
    ["284", "Warm Stone (#B8A99A) | Dark Teal (#19434A)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#29636D", "#19434A", "#0D2428", "#C95F84", "#B93765", "#91274D", "#485156", "#202225", "#111214"], ["#1B2A2D", "#101819", "#080C0C", "#41B0C3", "#2A8898", "#1A5F6A", "#E085A6", "#D8467A", "#BE235A", "#A0999F", "#D7CDC0", "#E8E2DA"]],
    ["285", "Muted Coral (#D58C7A) | Deep Navy (#19304A)", ["#F9F6F5", "#F2EAE8", "#E4D2CD", "#29496D", "#19304A", "#0D1A28", "#C9625F", "#B93B37", "#912A27", "#484B56", "#202125", "#111114"], ["#1B232D", "#101419", "#080A0C", "#417FC3", "#2A5E98", "#1A406A", "#E08785", "#D84A46", "#BE2723", "#A69398", "#E0C5B6", "#EEDCD3"]],
    ["286", "Soft Pistachio (#C7D6A5) | Dark Plum (#40263D)", ["#F8F9F6", "#EFF1E9", "#DDE2D0", "#5E3B5A", "#40263D", "#241422", "#89C068", "#6BAE42", "#518830", "#534953", "#241F24", "#131013"], ["#281F27", "#171216", "#0B090B", "#A4609D", "#7D4477", "#572D52", "#ABDA8C", "#82CD51", "#63B22E", "#A3A2A1", "#DBDBC3", "#EBECDC"]],
    ["287", "Vintage Blue (#829DB1) | Dark Chocolate (#39271F)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#583E33", "#39271F", "#1C130E", "#68C0AF", "#42AE99", "#308877", "#51494A", "#231F20", "#121011"], ["#29221E", "#171312", "#0C0A09", "#A9735B", "#825440", "#5A392A", "#8CDACA", "#51CDB4", "#2EB298", "#9597A3", "#C7CAC7", "#DCDFDF"]],
    ["288", "Pale Mauve (#C6A5B5) | Deep Olive (#42452C)", ["#F8F6F7", "#EFEBED", "#DDD4D9", "#5F6341", "#42452C", "#28291A", "#6889C0", "#426BAE", "#305188", "#53514E", "#252322", "#141312"], ["#272820", "#161612", "#0B0B09", "#99A065", "#747A48", "#505530", "#8CA9DA", "#5180CD", "#2E60B2", "#A398A4", "#DBCCC8", "#EBE1E0"]],
    ["289", "Dusty Peach (#D9A88F) | Midnight Green (#193C35)", ["#F9F7F5", "#F2ECE8", "#E4D6CD", "#2A5E53", "#193C35", "#0B1C19", "#C068A6", "#AE428E", "#88306E", "#484F50", "#202122", "#101112"], ["#1C2B28", "#111817", "#080C0B", "#4CB9A2", "#338F7C", "#216456", "#DA8CC2", "#CD51A8", "#B22E8B", "#A7999D", "#E1CDBC", "#EFE2D8"]],
    ["290", "Soft Eucalyptus (#A9C2AD) | Dark Burgundy (#512536)", ["#F6F8F7", "#EBEFEC", "#D4DDD6", "#71384E", "#512536", "#321621", "#68C072", "#42AE4E", "#30883A", "#574851", "#272023", "#151113"], ["#2A1D22", "#181114", "#0C080A", "#B35076", "#8A3757", "#60243B", "#8CDA95", "#51CD5F", "#2EB23D", "#9D9EA3", "#D2D5C6", "#E4E7DE"]],
    ["291", "Antique Lavender (#B3A4C8) | Dark Walnut (#402D24)", ["#F7F6F8", "#EDEBF0", "#D8D3DF", "#5F4538", "#402D24", "#231813", "#68C0B1", "#42AE9B", "#308878", "#534B4C", "#242021", "#131111"], ["#29221F", "#171312", "#0B0A09", "#A7755D", "#805642", "#593A2C", "#8CDACC", "#51CDB7", "#2EB29B", "#9F98A8", "#D5CCCE", "#E6E1E4"]],
    ["292", "Faded Teal (#8AB6B1) | Deep Charcoal (#28343A)", ["#F6F8F8", "#EBEFEF", "#D4DDDD", "#3E4F57", "#28343A", "#151C1F", "#C06877", "#AE4254", "#88303F", "#4C4C52", "#212123", "#111113"], ["#202527", "#131516", "#090A0B", "#698B9A", "#4C6875", "#334751", "#DA8C9A", "#CD5168", "#B22E47", "#979CA3", "#C9D1C7", "#DDE5DF"]],
    ["293", "Pale Terracotta (#D9A18D) | Dark Pine (#203D32)", ["#F9F6F5", "#F2EBE8", "#E4D4CD", "#335D4D", "#203D32", "#101F19", "#C068B6", "#AE42A1", "#88307D", "#4A4F50", "#202122", "#111212"], ["#1E2925", "#121715", "#090C0B", "#59AC8C", "#3E8469", "#295C48", "#DA8CD0", "#CD51BE", "#B22EA2", "#A7979C", "#E1CBBC", "#EFE0D7"]],
    ["294", "Muted Periwinkle (#A7ADD4) | Dark Cocoa (#44312B)", ["#F6F6F9", "#EAEBF1", "#D1D3E1", "#624840", "#44312B", "#281D19", "#68C0A9", "#42AE92", "#308871", "#544C4E", "#252122", "#141212"], ["#282220", "#161312", "#0B0A09", "#A07365", "#7A5448", "#553930", "#8CDAC5", "#51CDAC", "#2EB28F", "#9D9AAA", "#D2CFD1", "#E4E3E7"]],
    ["295", "Soft Rosewood (#C38C91) | Deep Indigo (#292A50)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#3C3E70", "#292A50", "#191932", "#C09268", "#AE7542", "#885A30", "#4C4A58", "#222027", "#121115"], ["#1E1E29", "#111217", "#09090C", "#585AAD", "#3D3F85", "#282A5D", "#DAB08C", "#CD8B51", "#B26C2E", "#A2939D", "#DAC5BD", "#EADCD8"]],
    ["296", "Pale Celadon (#C3D9C4) | Dark Copper (#633D2E)", ["#F6F8F6", "#EBEFEB", "#D4DDD4", "#835441", "#633D2E", "#45291E", "#68C0AD", "#42AE96", "#308874", "#5D4F4E", "#2A2323", "#171313"], ["#2A211D", "#181311", "#0C0909", "#B36D52", "#8A4F38", "#603525", "#8CDAC8", "#51CDB1", "#2EB295", "#A2A3A7", "#DADCCC", "#EAECE3"]],
    ["297", "Vintage Apricot (#E2B99A) | Deep Slate (#33424D)", ["#FAF7F5", "#F3ECE8", "#E6D6CC", "#495C6A", "#33424D", "#202A32", "#C0686E", "#AE424A", "#883037", "#4F5057", "#232327", "#131315"], ["#202427", "#131516", "#090A0B", "#67869D", "#4A6478", "#324553", "#DA8C91", "#CD5159", "#B22E37", "#A89C9F", "#E3D2C0", "#F1E5DA"]],
    ["298", "Dusty Cyan (#A6C8C8) | Dark Merlot (#4C2837)", ["#F6F8F8", "#EBEFEF", "#D4DDDD", "#6B3C50", "#4C2837", "#2F1821", "#68C06F", "#42AE4B", "#308837", "#564951", "#262023", "#151113"], ["#291E23", "#171214", "#0C090A", "#AB587B", "#833E5B", "#5B293E", "#8CDA92", "#51CD5B", "#2EB239", "#9C9FA8", "#D1D7CE", "#E4E9E4"]],
    ["299", "Pale Heather (#C5B3CC) | Deep Spruce (#234439)", ["#F8F6F8", "#EEEBEF", "#DBD4DD", "#366455", "#234439", "#132620", "#C068B2", "#AE429C", "#883079", "#4B5151", "#212323", "#111313"], ["#1E2926", "#111715", "#090C0B", "#58AD90", "#3D856D", "#285D4B", "#DA8CCC", "#CD51B8", "#B22E9C", "#A39BA9", "#DBD0CF", "#EAE4E5"]],
    ["300", "Soft Sandstone (#D4B99D) | Dark Sapphire (#20375A)", ["#F9F7F6", "#F1EDE9", "#E2D9D0", "#314F7C", "#20375A", "#132239", "#C86B60", "#B74639", "#8F3329", "#4A4D5B", "#212228", "#111216"], ["#1B222C", "#101319", "#080A0C", "#4375C1", "#2C5696", "#1C3A69", "#DE8F86", "#D55748", "#BA3526", "#A69C9F", "#DFD2C1", "#EEE5DB"]],
    ["301", "Marigold (#EAA221) | Deep Teal (#104E55)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#1C727C", "#104E55", "#082B30", "#DE4A85", "#D21E66", "#A5134D", "#455459", "#1F2426", "#101315"], ["#1A2C2E", "#0F181A", "#080C0D", "#27CADC", "#159DAC", "#0B6E79", "#EE76A7", "#EE2F7C", "#D50B5C", "#AA9887", "#E6CB9C", "#F3E0BF"]],
    ["302", "Papaya Orange (#FFB347) | Midnight Blue (#192C48)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#29446B", "#192C48", "#0C1727", "#C96960", "#B84438", "#903228", "#484A56", "#202025", "#101114"], ["#1B222C", "#101419", "#080A0C", "#4276C2", "#2B5797", "#1B3B6A", "#E08E86", "#D75447", "#BD3224", "#AE9B8E", "#ECD0A7", "#F7E4C8"]],
    ["303", "Raspberry Red (#D7265E) | Dark Forest (#174532)", ["#FAF5F6", "#F3E7EB", "#E6CBD4", "#27684D", "#174532", "#0B2319", "#CA5EC0", "#BA36AE", "#922688", "#475150", "#202222", "#101212"], ["#1B2D25", "#101915", "#080C0B", "#40C48E", "#29996B", "#1A6B4A", "#E183D9", "#D944CC", "#BE21B1", "#A67F93", "#E0A6AE", "#EEC5CD"]],
    ["304", "Peacock Blue (#006D77) | Pale Gold (#EAD7A1)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#0796A3", "#006D77", "#004349", "#DE4A88", "#D21E69", "#A51350", "#415C63", "#1E282B", "#0F1618"], ["#1A2C2E", "#0F191A", "#080C0D", "#27CEDC", "#15A0AC", "#0B7079", "#EE76A9", "#EE2F80", "#D50B61", "#AAA2A0", "#E6DBC2", "#F3ECDC"]],
    ["305", "Pumpkin (#E87524) | Deep Navy (#172B4D)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#264271", "#172B4D", "#0C172B", "#CE695A", "#BF4331", "#963122", "#474A57", "#202025", "#101114"], ["#1A212D", "#0F1319", "#080A0D", "#3B6FC9", "#25519D", "#17376E", "#E58E81", "#DF543F", "#C6321B", "#AA8F87", "#E5BE9C", "#F2D6C0"]],
    ["306", "Fuchsia (#D946A6) | Dark Emerald (#064E3B)", ["#FAF5F8", "#F3E7EF", "#E6CBDD", "#0E795D", "#064E3B", "#02241B", "#DE4ABB", "#D21EA7", "#A51382", "#425452", "#1E2222", "#0F1212"], ["#1A2E28", "#0F1A17", "#080D0B", "#27DCAD", "#15AC85", "#0B795C", "#EE76D1", "#EE2FC0", "#D50BA4", "#A785A1", "#E1B0C3", "#EFCCDD"]],
    ["307", "Tangerine (#F77F00) | Deep Indigo (#312E62)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#454182", "#312E62", "#201E44", "#C09968", "#AE7E42", "#886130", "#4F4B5D", "#23212A", "#131217"], ["#1E1D2A", "#111118", "#09090C", "#5853B2", "#3D3989", "#28255F", "#DAB68C", "#CD9551", "#B2772E", "#AD9180", "#EAC192", "#F5D9B8"]],
    ["308", "Cerise (#DE3163) | Dark Teal (#123C40)", ["#FAF5F6", "#F3E7EB", "#E6CBD4", "#205F65", "#123C40", "#071B1D", "#D15789", "#C22E6B", "#982051", "#464F53", "#1F2123", "#101112"], ["#1A2C2E", "#0F191A", "#080C0D", "#37C0CC", "#22959F", "#15686F", "#E77EAA", "#E23B81", "#C81862", "#A88194", "#E2A9AF", "#F0C8CE"]],
    ["309", "Goldenrod (#DAA520) | Midnight Purple (#302044)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#493265", "#302044", "#1A1125", "#C0BB68", "#AEA842", "#888330", "#4E4755", "#221F24", "#121013"], ["#231D2A", "#141118", "#0A090C", "#7C53B2", "#5C3989", "#3F255F", "#DAD58C", "#CDC551", "#B2AA2E", "#A79886", "#E1CC9B", "#EFE1BF"]],
    ["310", "Persimmon (#EC5800) | Deep Forest (#173B2F)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#285D4B", "#173B2F", "#0A1A15", "#C464B3", "#B23E9E", "#8B2D7B", "#474E4F", "#1F2121", "#101111"], ["#1C2C26", "#101816", "#080C0B", "#48BC95", "#309271", "#1F664E", "#DB8ACE", "#D04EBB", "#B62B9F", "#AA8980", "#E6B592", "#F3D0B8"]],
    ["311", "Caribbean Blue (#00A6A6) | Dark Burgundy (#512536)", ["#F5FAFA", "#E7F3F3", "#CBE6E6", "#71384E", "#512536", "#321621", "#68C072", "#42AE4E", "#30883A", "#574851", "#272023", "#151113"], ["#2A1D22", "#181114", "#0C080A", "#B35076", "#8A3757", "#60243B", "#8CDA95", "#51CD5F", "#2EB23D", "#7B98A1", "#A0CCC3", "#BFE1DD"]],
    ["312", "Vermilion (#E34234) | Deep Cobalt (#172B63)", ["#FAF5F5", "#F3E8E7", "#E6CDCB", "#253F88", "#172B63", "#0D1A3F", "#D77151", "#CA4D26", "#9F3919", "#474A5D", "#202129", "#111117"], ["#1A1F2E", "#0F121A", "#08090D", "#2F5BD5", "#1B40A6", "#102A74", "#ED9378", "#EC5D32", "#D33B0D", "#A9848A", "#E4AEA1", "#F1CBC4"]],
    ["313", "Orchid Pink (#E78AC3) | Dark Slate (#29323C)", ["#FAF5F8", "#F3E7EF", "#E6CBDD", "#3F4B59", "#29323C", "#161B21", "#C06A68", "#AE4542", "#883330", "#4C4C52", "#212123", "#121113"], ["#202427", "#131416", "#090A0B", "#69819B", "#4C6076", "#334252", "#DA8E8C", "#CD5451", "#B2322E", "#A993A7", "#E5C4CC", "#F2DBE3"]],
    ["314", "Lime Green (#8BC34A) | Dark Aubergine (#3A2444)", ["#F8F9F5", "#EEF2E8", "#DBE4CD", "#563863", "#3A2444", "#211427", "#B0C068", "#9AAE42", "#788830", "#514855", "#231F25", "#131014"], ["#261E29", "#151217", "#0B090C", "#925AAA", "#6E3F83", "#4C2A5B", "#CBDA8C", "#B5CD51", "#99B22E", "#979E8F", "#C9D5A8", "#DEE8C8"]],
    ["315", "Sunflower (#FFC300) | Dark Ocean (#153B4A)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#24596E", "#153B4A", "#0A1F27", "#D05771", "#C12E4E", "#97203A", "#474E56", "#1F2125", "#101214"], ["#1A282E", "#0F171A", "#080B0D", "#39A2CC", "#237C9F", "#15566F", "#E67E95", "#E13C60", "#C7193F", "#AE9E80", "#ECD592", "#F7E8B8"]],
    ["316", "Flame Orange (#E85D04) | Midnight Green (#12372A)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#338F6E", "#236C52", "#164B38", "#CB5DBB", "#BB35A8", "#922683", "#4B5C58", "#212928", "#121716"], ["#1B2D26", "#101916", "#080D0B", "#3EC597", "#289972", "#196B4F", "#E283D3", "#DA43C3", "#C020A7", "#AA8A81", "#E5B793", "#F2D1B9"]],
    ["317", "Bright Raspberry (#C9184A) | Deep Olive (#41452B)", ["#FAF5F6", "#F3E7EA", "#E6CBD2", "#5E6340", "#41452B", "#272919", "#6886C0", "#4267AE", "#304E88", "#53514E", "#252322", "#141312"], ["#272820", "#161712", "#0B0B09", "#97A163", "#737B47", "#4F5530", "#8CA7DA", "#517CCD", "#2E5CB2", "#A37C8F", "#DCA2A8", "#EBC2C8"]],
    ["318", "Aqua Blue (#00B4D8) | Dark Plum (#39213E)", ["#F5F9FA", "#E7F1F3", "#CBE2E6", "#56345E", "#39213E", "#1E1120", "#A3C068", "#8AAE42", "#6B8830", "#514753", "#231F23", "#131013"], ["#271E29", "#161217", "#0B090C", "#9C5AAA", "#773F83", "#522A5B", "#C0DA8C", "#A5CD51", "#88B22E", "#7B9BAB", "#A0D1D2", "#BFE4E8"]],
    ["319", "Mango Yellow (#FFB703) | Deep Sapphire (#142D4E)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#224573", "#142D4E", "#0A182A", "#D45D54", "#C6352A", "#9B261D", "#464B57", "#1F2025", "#101114"], ["#1A222E", "#0F141A", "#080A0D", "#3477D0", "#1F58A3", "#133C72", "#EA837C", "#E74337", "#CE2013", "#AE9C81", "#ECD292", "#F7E5B9"]],
    ["320", "Scarlet (#E63946) | Dark Pine (#183D31)", ["#FAF5F5", "#F3E7E8", "#E6CBCD", "#295F4E", "#183D31", "#0B1D17", "#C364B3", "#B13E9D", "#8A2D7A", "#484F4F", "#202122", "#101212"], ["#1C2B26", "#101816", "#080C0B", "#48BC97", "#309172", "#1F654F", "#DB8ACC", "#D04EB8", "#B62B9C", "#A9838E", "#E5ACA7", "#F2C9C7"]],
    ["321", "Powder Rose (#F4D7DB) | Deep Teal (#174A4A)", ["#F8E8EA", "#F4D7DB", "#EDB5BD", "#266E6E", "#174A4A", "#0B2828", "#CD5B94", "#BD3378", "#94245C", "#475356", "#202325", "#101314"], ["#1A2D2D", "#101919", "#080D0D", "#3CC8C8", "#269B9B", "#186C6C", "#E482B3", "#DD418F", "#C31D70", "#ACA2AC", "#E9DBD3", "#F5ECE8"]],
    ["322", "Pale Butter (#F7EDB2) | Dark Cobalt (#1C355E)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#2B4C82", "#1C355E", "#10213C", "#CE685A", "#BF4231", "#963022", "#494D5C", "#202228", "#111216"], ["#1A212D", "#0F1319", "#080A0D", "#3B70C9", "#25529D", "#17386E", "#E58D81", "#DF533F", "#C6311B", "#ADA7A4", "#EAE2C7", "#F5F1DF"]],
    ["323", "Soft Peach (#F7D4BC) | Deep Emerald (#15543E)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#23795B", "#15543E", "#0B3023", "#D553C1", "#C729AF", "#9C1C89", "#475553", "#202524", "#101413"], ["#1A2E27", "#0F1A16", "#080D0B", "#33D19A", "#1EA475", "#127351", "#EA7BDA", "#E836CD", "#CF12B2", "#ADA2A6", "#EADACA", "#F5EBE1"]],
    ["324", "Ice Mint (#D6F2E4) | Dark Burgundy (#57283A)", ["#E6F6EE", "#D6F2E4", "#B6EAD0", "#773B52", "#57283A", "#381925", "#68C072", "#42AE4F", "#30883B", "#594952", "#282024", "#161113"], ["#2A1D22", "#181114", "#0C090A", "#B35276", "#8A3857", "#60253B", "#8CDA95", "#51CD60", "#2EB23E", "#A6A8AE", "#E0E3D6", "#EEF2EA"]],
    ["325", "Pale Lavender (#E6DDF3) | Deep Brown (#443027)", ["#F1EDF8", "#E6DDF3", "#D0BEEA", "#63483B", "#443027", "#271B16", "#68C0AF", "#42AE99", "#308877", "#544B4C", "#252121", "#141112"], ["#29221F", "#171312", "#0B0A09", "#A6745F", "#7F5543", "#583A2D", "#8CDACA", "#51CDB4", "#2EB298", "#A9A3B1", "#E5DDDA", "#F2EDEE"]],
    ["326", "Warm Ivory (#F4E8D2) | Midnight Blue (#172C4A)", ["#F7F0E3", "#F4E8D2", "#EED8AF", "#26446E", "#172C4A", "#0B1728", "#CD655B", "#BD3F33", "#942E24", "#474A56", "#202025", "#101114"], ["#1A222D", "#101419", "#080A0D", "#3C76C8", "#26579B", "#183B6C", "#E48982", "#DD4D41", "#C32A1D", "#ACA6AA", "#E9E0D1", "#F5F0E6"]],
    ["327", "Pale Coral (#F5C8BD) | Dark Forest (#193C2E)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#2A5E49", "#193C2E", "#0B1C15", "#C068B7", "#AE42A3", "#88307F", "#484F4E", "#202121", "#101111"], ["#1C2B25", "#111815", "#080C0B", "#4CB98D", "#338F6A", "#216449", "#DA8CD1", "#CD51C0", "#B22EA5", "#AC9FA6", "#E9D7CA", "#F5E9E2"]],
    ["328", "Soft Cyan (#D5F0F0) | Dark Plum (#432541)", ["#E5F5F5", "#D5F0F0", "#B6E7E7", "#62395F", "#432541", "#261425", "#8EC068", "#71AE42", "#568830", "#544854", "#241F24", "#141013"], ["#291F28", "#171217", "#0C090B", "#A85CA3", "#81417D", "#5A2B57", "#AEDA8C", "#87CD51", "#68B22E", "#A6A7B0", "#E0E3DA", "#EEF2ED"]],
    ["329", "Pale Pistachio (#E2EBCB) | Deep Navy (#1B2F4A)", ["#F8F9F6", "#EFF2E9", "#DDE3CF", "#2B476D", "#1B2F4A", "#0E1A29", "#C66962", "#B5443B", "#8D322A", "#484B56", "#202125", "#111114"], ["#1B222C", "#101419", "#080A0C", "#4579C0", "#2D5995", "#1D3D68", "#DE8E87", "#D4544A", "#BA3227", "#A8A6A9", "#E3E1CE", "#F1F0E5"]],
    ["330", "Rose Mist (#F3DDE2) | Dark Olive (#41442D)", ["#F8EDEF", "#F3DDE2", "#EABEC8", "#5D6143", "#41442D", "#27291A", "#6889C0", "#426AAE", "#305188", "#53514E", "#252322", "#141312"], ["#262720", "#161613", "#0B0B09", "#969D67", "#72784A", "#4F5332", "#8CA9DA", "#517FCD", "#2E5FB2", "#ACA3AD", "#E8DDD5", "#F5EDEA"]],
    ["331", "Vanilla (#F5E6C8) | Deep Teal (#173F43)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#276066", "#173F43", "#0B1F21", "#C95E8A", "#B8376C", "#902752", "#475054", "#202123", "#101213"], ["#1B2B2C", "#101819", "#080C0C", "#41B7C3", "#2A8D97", "#1A6269", "#E085AA", "#D84681", "#BE2362", "#ACA5A8", "#E9E0CE", "#F5EFE4"]],
    ["332", "Soft Periwinkle (#D9DDF4) | Dark Mahogany (#4A2A22)", ["#E9ECF8", "#D9DDF4", "#B8C0EC", "#6B3F34", "#4A2A22", "#2B1813", "#68C0A5", "#42AE8D", "#30886D", "#564A4B", "#252021", "#141111"], ["#2A201D", "#181211", "#0C0908", "#B36552", "#8A4838", "#603025", "#8CDAC2", "#51CDA7", "#2EB28A", "#A7A3B1", "#E1DDDB", "#EFEDEE"]],
    ["333", "Pale Apricot (#F9DCC8) | Deep Indigo (#282B54)", ["#FAE8DC", "#F9DCC8", "#F7C4A1", "#3B3F74", "#282B54", "#181A36", "#C08D68", "#AE7042", "#885530", "#4C4A59", "#222127", "#121115"], ["#1D1E2A", "#111218", "#09090C", "#525AB1", "#393F88", "#252A5E", "#DAAC8C", "#CD8551", "#B2662E", "#ADA3A8", "#EADDCE", "#F6EDE4"]],
    ["334", "Frost Blue (#D8EAF5) | Dark Maroon (#4C2635)", ["#E9F3F8", "#D8EAF5", "#B6D9EE", "#6C394D", "#4C2635", "#2E1620", "#68C071", "#42AE4D", "#308839", "#564950", "#262023", "#141113"], ["#2A1E22", "#171114", "#0C090A", "#AE5679", "#863C59", "#5D283D", "#8CDA94", "#51CD5E", "#2EB23C", "#A6A6B1", "#E0E1DB", "#EFF0EE"]],
    ["335", "Soft Mint (#D5F0E3) | Dark Copper (#613D2D)", ["#E5F5ED", "#D5F0E3", "#B6E7CF", "#815440", "#613D2D", "#43291D", "#68C0AF", "#42AE99", "#308877", "#5C4F4E", "#2A2323", "#171312"], ["#2A211D", "#181311", "#0C0A09", "#B36F52", "#8A5138", "#603725", "#8CDACA", "#51CDB4", "#2EB298", "#A6A7AD", "#E0E3D6", "#EEF2EA"]],
    ["336", "Pale Lilac (#E9DDF0) | Deep Pine (#1D4234)", ["#F2ECF6", "#E9DDF0", "#D7C0E5", "#2F634F", "#1D4234", "#0E231B", "#C068B6", "#AE42A1", "#88307D", "#495050", "#202222", "#111212"], ["#1D2B25", "#111815", "#080C0B", "#4EB68E", "#358C6B", "#22614A", "#DA8CD0", "#CD51BE", "#B22EA2", "#AAA3B0", "#E6DDDA", "#F2EDED"]],
    ["337", "Cream Peach (#F4DCCB) | Dark Slate (#303E4A)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#465867", "#303E4A", "#1D272F", "#C0686B", "#AE4246", "#883033", "#4E4F56", "#232326", "#121315"], ["#202428", "#121516", "#090A0B", "#66859F", "#496379", "#314454", "#DA8C8F", "#CD5156", "#B22E34", "#ACA3A9", "#E9DDCE", "#F5EDE5"]],
    ["338", "Soft Lemon (#F5F0C0) | Deep Plum (#432640)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#623A5E", "#432640", "#261524", "#8BC068", "#6DAE42", "#538830", "#544953", "#242024", "#141113"], ["#291F28", "#171216", "#0B090B", "#A75D9F", "#804279", "#592C54", "#AADA8C", "#81CD51", "#62B22E", "#ACA7A6", "#E9E3CB", "#F5F2E2"]],
    ["339", "Pale Aqua (#D2EBE8) | Dark Walnut (#3F2B23)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#5E4237", "#3F2B23", "#221712", "#68C0AD", "#42AE97", "#308875", "#524A4B", "#242021", "#131111"], ["#29221F", "#171312", "#0C0A09", "#A8725C", "#815341", "#5A382B", "#8CDAC9", "#51CDB2", "#2EB296", "#A5A6AE", "#DFE1D7", "#EDF0EB"]],
    ["340", "Frost Pink (#F3DDE3) | Deep Sapphire (#1D3454)", ["#F8EDF0", "#F3DDE3", "#EABECA", "#2D4C77", "#1D3454", "#101F33", "#C96860", "#B84238", "#903028", "#494C59", "#202127", "#111215"], ["#1B222C", "#101419", "#080A0C", "#4277C2", "#2B5897", "#1B3C6A", "#E08D86", "#D75347", "#BD3124", "#ACA3AD", "#E8DDD6", "#F5EDEA"]],
    ["341", "Gunmetal (#2B303A) | Antique Silver (#A7ADB5)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#424956", "#2B303A", "#171A20", "#C07768", "#AE5442", "#883F30", "#4D4B52", "#222123", "#121113"], ["#212326", "#131416", "#0A0A0B", "#6E7B95", "#505B71", "#363E4E", "#DA998C", "#CD6651", "#B2452E", "#9D9AA4", "#D2CFC8", "#E4E3E0"]],
    ["342", "Dark Pewter (#353B42) | Brushed Gold (#B89B5E)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#4C545E", "#353B42", "#202429", "#C06B68", "#AE4642", "#883330", "#504E54", "#232225", "#131214"], ["#222426", "#131415", "#0A0A0B", "#748190", "#55606D", "#3A424B", "#DA8F8C", "#CD5651", "#B2342E", "#A09693", "#D7C9AE", "#E8DFCD"]],
    ["343", "Midnight Blue (#101E35) | Burnished Copper (#A76543)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#315591", "#213E6E", "#152A4C", "#CE685A", "#BF4231", "#963022", "#4A4F60", "#21232B", "#111318"], ["#1A212D", "#0F1319", "#080A0D", "#3B70C9", "#25529D", "#17386E", "#E58D81", "#DF533F", "#C6311B", "#9D8B8D", "#D2B9A6", "#E4D3C7"]],
    ["344", "Black Olive (#25291D) | Old Brass (#A28A48)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#657151", "#4B543B", "#333A28", "#6874C0", "#4251AE", "#303C88", "#565552", "#272625", "#151514"], ["#252721", "#151613", "#0A0B09", "#89996C", "#67744E", "#475035", "#8C98DA", "#5165CD", "#2E44B2", "#9C938E", "#D0C4A7", "#E3DBC8"]],
    ["345", "Deep Wine (#3B1C2A) | Rose Gold (#C58B83)", ["#F9F6F6", "#F1EAEA", "#E1D1D1", "#5C2E43", "#3B1C2A", "#1C0D14", "#68C06C", "#42AE47", "#308834", "#51464D", "#231E21", "#121011"], ["#2A1D23", "#181114", "#0C090A", "#B2537D", "#89395D", "#5F253F", "#8CDA90", "#51CD57", "#2EB235", "#A3939A", "#DBC4B9", "#EADBD5"]],
    ["346", "Dark Steel (#29343D) | Champagne Gold (#D6C29A)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#3F4E5A", "#29343D", "#161D22", "#C0686C", "#AE4247", "#883034", "#4C4C53", "#212124", "#121213"], ["#202427", "#131516", "#090A0B", "#68859C", "#4B6377", "#324452", "#DA8C90", "#CD5157", "#B22E35", "#A69E9F", "#E0D5C0", "#EEE7DA"]],
    ["347", "Charcoal Brown (#30251F) | Copper Penny (#AD684F)", ["#F9F6F6", "#F1EBE9", "#E2D4D0", "#745B4E", "#574338", "#3C2D25", "#68C0B3", "#42AE9E", "#30887B", "#595151", "#282424", "#161313"], ["#282320", "#161412", "#0B0A09", "#9F7A66", "#795A49", "#543D31", "#8CDACE", "#51CDBB", "#2EB29F", "#9E8C90", "#D4BAA9", "#E5D4C9"]],
    ["348", "Deep Emerald (#103C32) | Antique Bronze (#A67C52)", ["#F8F7F6", "#F0EDEA", "#DFD9D2", "#2D957D", "#1E715E", "#134E41", "#D354B1", "#C42B9B", "#9A1D78", "#495E5C", "#212A29", "#111717"], ["#1A2E29", "#0F1A17", "#080D0C", "#35CFAC", "#20A184", "#13715C", "#E97DCB", "#E539B6", "#CC159A", "#9C9090", "#D1C0AA", "#E4D8CA"]],
    ["349", "Black Plum (#281C2B) | Silver Gray (#BFC4CA)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#6C4E73", "#503856", "#37253B", "#A5C068", "#8DAE42", "#6D8830", "#574E5A", "#272328", "#161316"], ["#262027", "#161216", "#0B090B", "#93669E", "#6F4978", "#4C3153", "#C1DA8C", "#A6CD51", "#89B22E", "#A19EA8", "#D9D6CE", "#E9E8E5"]],
    ["350", "Dark Sapphire (#172C4A) | Muted Brass (#B6A16B)", ["#F8F8F6", "#F0EFEA", "#DFDDD2", "#26446E", "#172C4A", "#0B1728", "#CD655B", "#BD3F33", "#942E24", "#474A56", "#202025", "#101114"], ["#1A222D", "#101419", "#080A0D", "#3C76C8", "#26579B", "#183B6C", "#E48982", "#DD4D41", "#C32A1D", "#A09795", "#D6CBB2", "#E7E0D0"]],
    ["351", "Carbon Gray (#262A2E) | Pewter Silver (#AEB5BC)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#3E4449", "#262A2E", "#111315", "#C06868", "#AE4242", "#883030", "#4B4A4E", "#211F21", "#111011"], ["#222425", "#141415", "#0A0A0B", "#75828F", "#56616C", "#3A424A", "#DA8C8C", "#CD5151", "#B22E2E", "#9E9BA6", "#D4D1CA", "#E5E5E1"]],
    ["352", "Deep Mahogany (#3D241D) | Antique Gold (#C3A05D)", ["#F9F8F6", "#F2EFE9", "#E3DDCF", "#5E3A2F", "#3D241D", "#1E110E", "#68C0A7", "#42AE8F", "#30886F", "#52484A", "#231F20", "#131011"], ["#2A201D", "#181311", "#0C0909", "#B26853", "#894B39", "#5F3225", "#8CDAC4", "#51CDAB", "#2EB28E", "#A29793", "#DACBAE", "#EAE0CD"]],
    ["353", "Midnight Teal (#123B3B) | Brushed Platinum (#C8D0D4)", ["#F7F8F8", "#ECEEEE", "#D6DBDB", "#319090", "#216D6D", "#154B4B", "#CE5994", "#BE3178", "#95225C", "#4A5C60", "#21292B", "#111718"], ["#1A2D2D", "#101919", "#080D0D", "#3CC8C8", "#269C9C", "#186D6D", "#E481B3", "#DD408F", "#C31D70", "#A3A1AA", "#DCD9D1", "#EBEBE7"]],
    ["354", "Dark Mulberry (#402334) | Copper Rose (#B87979)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#5F374E", "#402334", "#23121C", "#6FC068", "#4BAE42", "#378830", "#534850", "#241F23", "#131012"], ["#291E25", "#171215", "#0C090A", "#A95B89", "#824067", "#5A2A47", "#93DA8C", "#5CCD51", "#3AB22E", "#A08F98", "#D7BFB6", "#E8D7D3"]],
    ["355", "Deep Forest (#18372B) | Pale Bronze (#C5A477)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#3D8469", "#2B634E", "#1C4435", "#C068B5", "#AE42A0", "#88307C", "#4D5A57", "#232827", "#121615"], ["#1D2B25", "#111815", "#080C0B", "#4EB68E", "#358D6B", "#22624A", "#DA8CD0", "#CD51BE", "#B22EA2", "#A39898", "#DBCCB5", "#EAE1D2"]],
    ["356", "Black Cherry (#351725) | Soft Silver (#C3C6CC)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#853D5F", "#642B46", "#451C2F", "#68C06A", "#42AE45", "#308833", "#5D4A55", "#2A2126", "#171115"], ["#2B1D23", "#181114", "#0C080A", "#B64E7F", "#8D355E", "#622240", "#8CDA8E", "#51CD55", "#2EB233", "#A29FA9", "#DAD6CF", "#EAE8E5"]],
    ["357", "Dark Iron (#30363B) | Antique Champagne (#D3BD91)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#485056", "#30363B", "#1B1F22", "#C0686C", "#AE4247", "#883034", "#4E4D52", "#222124", "#121213"], ["#222426", "#131415", "#0A0A0B", "#74838F", "#55626C", "#3A434A", "#DA8C91", "#CD5159", "#B22E37", "#A59D9D", "#DFD3BD", "#EEE6D8"]],
    ["358", "Deep Indigo (#222345) | Rose Gold (#C99A91)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#353665", "#222345", "#121327", "#C09268", "#AE7542", "#885A30", "#4A4855", "#211F25", "#111014"], ["#1E1E2A", "#111118", "#09090C", "#5558AF", "#3B3D87", "#27285E", "#DAB18C", "#CD8C51", "#B26D2E", "#A3969D", "#DCC9BD", "#EBDFD8"]],
    ["359", "Espresso Black (#251A16) | Warm Platinum (#C9C0B5)", ["#F8F7F7", "#EFEDEC", "#DDD8D6", "#78564A", "#5A3F35", "#3E2A23", "#68C0AC", "#42AE95", "#308874", "#5A5050", "#292324", "#161313"], ["#28221F", "#171312", "#0B0A09", "#A37361", "#7D5445", "#57392E", "#8CDAC7", "#51CDB0", "#2EB294", "#A39EA4", "#DCD4C8", "#EBE7E0"]],
    ["360", "Dark Jade (#153D35) | Aged Brass (#A9985A)", ["#F8F8F6", "#F0EFEA", "#DFDDD2", "#256054", "#153D35", "#091B18", "#C960A9", "#B83892", "#902871", "#474F50", "#1F2122", "#101112"], ["#1B2C29", "#101917", "#080C0C", "#42C2A9", "#2B9782", "#1B6A5A", "#E086C4", "#D747AB", "#BD248E", "#9D9692", "#D2C8AD", "#E4DECC"]],
    ["361", "Cosmic Purple (#30204F) | Stardust Pink (#E9B9D0)", ["#F9F5F7", "#F2E8ED", "#E4CDD9", "#473171", "#30204F", "#1C122F", "#C2B366", "#B09E40", "#897B2E", "#4E4758", "#231F26", "#121015"], ["#211C2B", "#131118", "#0A080C", "#704ABA", "#523290", "#382065", "#D9CD8B", "#CDB950", "#B29D2E", "#AA9CAA", "#E6D2D0", "#F2E5E6"]],
    ["362", "Nebula Blue (#172B5C) | Lunar Silver (#C9D4E5)", ["#F6F7F9", "#EAECF1", "#D1D6E1", "#254081", "#172B5C", "#0D1939", "#D56E53", "#C74A29", "#9C371C", "#474A5B", "#202028", "#111116"], ["#1A1F2E", "#0F121A", "#08090D", "#3361D1", "#1E45A4", "#122E73", "#EA927B", "#E85B36", "#CF3912", "#A3A2AE", "#DCDAD6", "#EBEBEA"]],
    ["363", "Galaxy Black (#171725) | Cosmic Cyan (#80D8E8)", ["#F5F9FA", "#E7F1F3", "#CBE2E6", "#4C4C76", "#373758", "#25253C", "#C09468", "#AE7842", "#885C30", "#504D5A", "#242328", "#131316"], ["#202028", "#121217", "#09090B", "#6363A1", "#47477B", "#303055", "#DAB38C", "#CD8F51", "#B2702E", "#95A2AE", "#C6DCD7", "#DBECEB"]],
    ["364", "Solar Orange (#E66A36) | Space Navy (#17243D)", ["#FAF6F5", "#F3EBE7", "#E6D4CB", "#273B60", "#17243D", "#0A101C", "#C57262", "#B34F3C", "#8C3B2B", "#474853", "#1F1F23", "#101012"], ["#1C212C", "#101319", "#080A0C", "#456FBE", "#2E5193", "#1D3766", "#DD9588", "#D2604B", "#B73F29", "#A98C8B", "#E5BAA2", "#F2D4C4"]],
    ["365", "Aurora Green (#2A6651) | Polar Lavender (#D9CFF0)", ["#F6F5F9", "#EBE8F2", "#D4CDE4", "#3C876D", "#2A6651", "#1B4738", "#C167B3", "#AF419E", "#892F7B", "#4D5A58", "#222928", "#121716"], ["#1C2B26", "#111816", "#080C0B", "#4AB993", "#328F6F", "#20644C", "#DA8CCE", "#CD51BA", "#B22E9E", "#A7A1B0", "#E1D9DA", "#EFEAED"]],
    ["366", "Celestial Blue (#244C78) | Moonstone (#D7E2EB)", ["#E5ECF1", "#D7E2EB", "#BBCEDE", "#34659B", "#244C78", "#183656", "#CE5C5A", "#BF3431", "#962522", "#4B5363", "#22262D", "#121519"], ["#1A232D", "#0F1419", "#080A0D", "#3B7FC9", "#255E9D", "#17406E", "#E58381", "#DF433F", "#C6201B", "#A6A4AF", "#E0DED8", "#EEEEEC"]],
    ["367", "Meteor Gray (#34343D) | Solar Gold (#E9C46A)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#4C4C58", "#34343D", "#1F1F24", "#C7A362", "#B78A3A", "#8F6B2A", "#4F4C53", "#232124", "#131213"], ["#222225", "#141415", "#0A0A0B", "#77778D", "#58586A", "#3C3C49", "#DAB38C", "#CD8F51", "#B2702E", "#AA9E95", "#E6D6B1", "#F2E8CF"]],
    ["368", "Eclipse Purple (#392A53) | Aurora Mint (#A8DCC8)", ["#F6F9F8", "#E9F1EE", "#D0E2DB", "#513D73", "#392A53", "#241A35", "#C0B468", "#AE9F42", "#887C30", "#514A59", "#242127", "#131115"], ["#221E2A", "#141117", "#0A090C", "#7656AD", "#573C85", "#3B275C", "#DACF8C", "#CDBC51", "#B2A02E", "#9DA3A8", "#D2DDCE", "#E4EDE4"]],
    ["369", "Deep Cosmos (#141B35) | Nebula Rose (#D8A6C1)", ["#F9F6F7", "#F1E9ED", "#E2D0D9", "#384A8A", "#273568", "#192348", "#C57F63", "#B45E3C", "#8D472B", "#4C4D5F", "#22222A", "#121218"], ["#1C1F2C", "#101219", "#08090C", "#4760BD", "#2F4493", "#1E2D67", "#DCA188", "#D1734C", "#B6532A", "#A698A7", "#E0CCCC", "#EFE1E3"]],
    ["370", "Starfield Teal (#164B55) | Moonlight Cream (#F0E8D8)", ["#F5F0E7", "#F0E8D8", "#E6D7B9", "#246C7A", "#164B55", "#0B2C32", "#D4537F", "#C52A5F", "#9A1D48", "#475359", "#202427", "#101315"], ["#1A2B2E", "#0F181A", "#080C0D", "#34B7D0", "#1F8EA3", "#136372", "#EA7CA1", "#E73773", "#CE1353", "#ABA6AB", "#E8E0D2", "#F4F0E8"]],
    ["371", "Lunar Violet (#493A66) | Cosmic Peach (#F2C6B6)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#614F84", "#493A66", "#34284A", "#C0B268", "#AE9D42", "#887A30", "#554E5E", "#27232B", "#151318"], ["#221F29", "#141217", "#0A090B", "#765DA7", "#574280", "#3B2C59", "#DACD8C", "#CDB951", "#B29D2E", "#AC9FA4", "#E8D6C8", "#F4E8E0"]],
    ["372", "Solar Burgundy (#642C43) | Stardust Blue (#B8CDE0)", ["#F6F7F9", "#E9EDF1", "#D0D9E2", "#843F5B", "#642C43", "#451D2D", "#68C070", "#42AE4C", "#308838", "#5D4A54", "#2A2126", "#171214"], ["#2B1D22", "#181114", "#0C080A", "#B54F79", "#8C3659", "#62233D", "#8CDA93", "#51CD5D", "#2EB23B", "#A0A0AD", "#D7D8D5", "#E8EAE9"]],
    ["373", "Aurora Navy (#203A59) | Celestial Mint (#BCE3D4)", ["#F6F9F8", "#E9F1EE", "#D0E2DB", "#31537B", "#203A59", "#132438", "#C76561", "#B63F3A", "#8E2E2A", "#4A4E5A", "#212228", "#111216"], ["#1B232C", "#101419", "#080A0C", "#437CC0", "#2C5C95", "#1C3F68", "#DF8B87", "#D54F49", "#BB2C26", "#A1A5AA", "#D8DFD1", "#E8EFE7"]],
    ["374", "Nebula Plum (#4B304E) | Silver Moon (#D5D1DF)", ["#F7F6F8", "#ECEBEF", "#D6D4DD", "#68456C", "#4B304E", "#301E32", "#9DC068", "#83AE42", "#658830", "#564B57", "#262127", "#151215"], ["#271F28", "#161217", "#0B090B", "#9B62A1", "#76467B", "#512F55", "#BADA8C", "#9ACD51", "#7CB22E", "#A6A1AD", "#E0D9D4", "#EEEBE9"]],
    ["375", "Space Charcoal (#252B37) | Meteor Gold (#C6A15B)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#3B4354", "#252B37", "#12151C", "#C07768", "#AE5442", "#883F30", "#4B4A51", "#212023", "#111112"], ["#202327", "#131416", "#090A0B", "#687A9C", "#4B5A77", "#323D52", "#DA988C", "#CD6551", "#B2442E", "#A39792", "#DBCBAD", "#EBE0CC"]],
    ["376", "Cosmic Forest (#1C4538) | Lunar Pink (#E6C9D5)", ["#F9F6F7", "#F1EAED", "#E1D1D8", "#2D6755", "#1C4538", "#0E251E", "#C266B1", "#B0409B", "#892E78", "#495151", "#202323", "#111313"], ["#1C2B26", "#111816", "#080C0B", "#4ABA96", "#329072", "#20654F", "#D98BCC", "#CD50B7", "#B22E9B", "#A99FAB", "#E5D7D2", "#F2E9E7"]],
    ["377", "Galaxy Indigo (#292B61) | Stardust Lavender (#D8D0ED)", ["#F6F6F9", "#EBE9F2", "#D3CFE3", "#3B3E82", "#292B61", "#1A1C42", "#C09168", "#AE7442", "#885930", "#4C4A5D", "#222129", "#121117"], ["#1C1D2B", "#111118", "#08080C", "#4D50B7", "#34378E", "#222463", "#DAB08C", "#CD8B51", "#B26C2E", "#A6A1AF", "#E0D9D9", "#EFEBEC"]],
    ["378", "Eclipse Teal (#173E46) | Solar Peach (#F3C5A5)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#275E69", "#173E46", "#0B2024", "#CB5D81", "#BA3561", "#912649", "#474F55", "#202224", "#101213"], ["#1B2A2D", "#101719", "#080C0D", "#40AEC4", "#298699", "#1A5D6B", "#E183A3", "#D94476", "#BE2156", "#AC9FA1", "#E8D6C3", "#F5E8DC"]],
    ["379", "Deep Space Green (#18362D) | Cosmic Beige (#E4D7C2)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#3F836E", "#2C6352", "#1D4438", "#C068AF", "#AE4299", "#883077", "#4D5A58", "#232828", "#121616"], ["#1D2B26", "#111816", "#080C0B", "#4FB596", "#368C72", "#23624F", "#DA8CCA", "#CD51B4", "#B22E98", "#A9A2A7", "#E4DBCC", "#F1ECE3"]],
    ["380", "Midnight Galaxy (#171B2E) | Aurora Coral (#E8A18C)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#444E7E", "#30385F", "#202541", "#C08468", "#AE6542", "#884D30", "#4E4E5C", "#232329", "#131317"], ["#1E202A", "#111217", "#09090C", "#5666AE", "#3C4986", "#28315D", "#DAA58C", "#CD7951", "#B2592E", "#AA979C", "#E5CBBC", "#F2E0D7"]],
    ["381", "Desert Dune (#C5A77D) | Deep Ocean (#183B4B)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#27586F", "#183B4B", "#0C2029", "#CC5C71", "#BC344D", "#932539", "#484E57", "#202225", "#101214"], ["#1B272D", "#101619", "#080B0D", "#3D9BC6", "#27769A", "#18516C", "#E38295", "#DC425F", "#C21E3D", "#A39999", "#DBCDB7", "#EAE2D4"]],
    ["382", "Sahara Sand (#D8C29D) | Forest Shadow (#294436)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#3E624F", "#294436", "#17281F", "#BF68C0", "#AC42AE", "#863088", "#4C5151", "#222323", "#121313"], ["#1F2824", "#121714", "#090B0A", "#61A381", "#457D60", "#2E5742", "#D88CDA", "#CA51CD", "#AF2EB2", "#A69E9F", "#E0D5C1", "#EFE7DB"]],
    ["383", "Canyon Clay (#A96F50) | Arctic Blue (#C9E0EC)", ["#F5F8F9", "#E8EFF2", "#CDDDE4", "#815841", "#61402E", "#432B1E", "#68C0B3", "#42AE9E", "#30887B", "#5C504E", "#2A2423", "#171313"], ["#2A221D", "#181311", "#0C0A09", "#B27453", "#895539", "#5F3A25", "#8CDACE", "#51CDBA", "#2EB29E", "#A3A4AF", "#DCDED8", "#EBEEEC"]],
    ["384", "Dried Sage (#8B9677) | Dark Walnut (#443126)", ["#F8F8F7", "#EEEEEC", "#DBDBD6", "#63493A", "#443126", "#271C15", "#68C0B4", "#42AE9F", "#30887C", "#544C4C", "#252121", "#141111"], ["#29221F", "#171412", "#0B0A09", "#A7775C", "#805841", "#593C2B", "#8CDACF", "#51CDBC", "#2EB2A0", "#979598", "#C9C8B5", "#DEDED2"]],
    ["385", "Desert Rose (#C58B86) | Midnight Teal (#163F43)", ["#F9F6F6", "#F1EAEA", "#E1D1D1", "#256167", "#163F43", "#0A1F21", "#CB5D8A", "#BB356C", "#922652", "#475054", "#1F2123", "#101213"], ["#1B2B2D", "#101819", "#080C0D", "#40B9C4", "#298F99", "#1A646B", "#E183AA", "#D94481", "#BE2162", "#A3939B", "#DBC4BA", "#EADBD6"]],
    ["386", "Sandstone (#C8A78B) | Deep Indigo (#27304F)", ["#F9F7F6", "#F1EDEA", "#E1D8D1", "#3A466F", "#27304F", "#171D31", "#C08068", "#AE6042", "#884830", "#4C4B58", "#222126", "#121215"], ["#1E202A", "#111318", "#09090C", "#5569AF", "#3B4C87", "#27335E", "#DAA18C", "#CD7351", "#B2532E", "#A3999C", "#DCCDBB", "#EBE2D7"]],
    ["387", "Terracotta Dust (#B76E54) | Pine Shadow (#203B30)", ["#F9F6F6", "#F1EBE9", "#E2D4D0", "#345A4B", "#203B30", "#0F1E18", "#C068B8", "#AE42A4", "#883080", "#4A4E4F", "#202122", "#111212"], ["#1E2925", "#121715", "#090C0A", "#5BA989", "#408267", "#2A5A47", "#DA8CD2", "#CD51C1", "#B22EA6", "#A08D91", "#D6BCAB", "#E7D5CB"]],
    ["388", "Pale Dune (#E4D2B7) | Dark Slate (#34414A)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#4A5B67", "#34414A", "#21292F", "#C06870", "#AE424C", "#883038", "#4F5056", "#232326", "#131315"], ["#212427", "#131516", "#090A0B", "#6A8699", "#4D6474", "#344450", "#DA8C93", "#CD515C", "#B22E3A", "#A9A1A5", "#E4DAC8", "#F1EBE0"]],
    ["389", "Canyon Red (#A34D3D) | Soft Sand (#E8D9C3)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#8A4538", "#683127", "#482019", "#63C5A3", "#3CB48A", "#2B8D6B", "#5E4C4C", "#2A2222", "#181212"], ["#2C1E1C", "#191210", "#0C0908", "#BF5946", "#943E2E", "#67291D", "#88DDC0", "#4BD3A4", "#28B987", "#AAA3A7", "#E5DCCC", "#F2ECE3"]],
    ["390", "Desert Olive (#9B956B) | Deep Plum (#442C40)", ["#F8F8F6", "#EFEFEB", "#DDDDD4", "#62415C", "#442C40", "#291A26", "#85C068", "#66AE42", "#4D8830", "#544A53", "#252124", "#141114"], ["#282026", "#161216", "#0B090B", "#9F6695", "#794971", "#54314E", "#A6DA8C", "#7ACD51", "#5AB22E", "#9A9595", "#CEC7B2", "#E1DED0"]],
    ["391", "Burnt Sienna (#A0522D) | Pale Aqua (#CBE7E4)", ["#F6F9F8", "#EAF1F0", "#D1E1DF", "#C2693E", "#A0522D", "#7F3F20", "#57D1BB", "#2EC2A7", "#209882", "#6E554E", "#342723", "#1E1613"], ["#2E201A", "#1A130F", "#0D0908", "#CC6837", "#9F4B22", "#6F3215", "#7EE7D5", "#3BE2C6", "#18C8AA", "#A4A5AE", "#DCE0D6", "#ECF0EA"]],
    ["392", "Golden Sand (#D9B879) | Dark Forest (#1D3B2F)", ["#FAF8F5", "#F3EFE8", "#E6DDCC", "#305B4A", "#1D3B2F", "#0D1D17", "#C068B7", "#AE42A3", "#88307F", "#494E4F", "#202122", "#111212"], ["#1E2A25", "#111815", "#090C0B", "#55AF8A", "#3B8768", "#275E47", "#DA8CD2", "#CD51C1", "#B22EA6", "#A79C98", "#E1D2B6", "#EFE5D3"]],
    ["393", "Earth Brown (#795548) | Frost White (#E8E5DD)", ["#F0EEE9", "#E8E5DD", "#D8D3C4", "#966D5E", "#795548", "#5D4036", "#68C0AB", "#42AE94", "#308873", "#635656", "#2E2727", "#1A1615"], ["#28221F", "#171312", "#0B0A09", "#A37361", "#7D5445", "#57392E", "#8CDAC7", "#51CDB0", "#2EB294", "#AAA5AC", "#E5DFD4", "#F2EFE9"]],
    ["394", "Clay Rose (#BC817C) | Dark Sapphire (#1C3151)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#2C4974", "#1C3151", "#0F1C30", "#C96A60", "#B84538", "#903328", "#494C58", "#202126", "#111115"], ["#1B222C", "#101319", "#080A0C", "#4275C2", "#2B5697", "#1B3A6A", "#E08F86", "#D75647", "#BD3424", "#A19199", "#D8C1B7", "#E8D9D3"]],
    ["395", "Desert Moss (#7B8060) | Pale Lavender (#E4DDF0)", ["#EFECF6", "#E4DDF0", "#CDC0E5", "#696E54", "#4E523D", "#353829", "#6883C0", "#4263AE", "#304B88", "#575553", "#272625", "#151514"], ["#252621", "#151613", "#0B0B0A", "#8F956F", "#6C7151", "#4A4E37", "#8CA7DA", "#517CCD", "#2E5CB2", "#A9A3B0", "#E4DDDA", "#F1EDED"]],
    ["396", "Warm Terracotta (#C4775A) | Deep Teal (#19484A)", ["#F9F6F6", "#F2EBE9", "#E3D3CF", "#296A6D", "#19484A", "#0D2728", "#C95F90", "#B93773", "#912758", "#485256", "#202325", "#111314"], ["#1B2C2D", "#101919", "#080C0C", "#41BFC3", "#2A9498", "#1A676A", "#E085AF", "#D84689", "#BE236A", "#A28F92", "#DABEAD", "#EAD7CC"]],
    ["397", "Dusty Earth (#A18B78) | Midnight Green (#183D34)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#295F52", "#183D34", "#0B1D18", "#C364AB", "#B13E94", "#8A2D73", "#484F50", "#202122", "#101212"], ["#1C2B28", "#101816", "#080C0B", "#48BCA0", "#30917A", "#1F6554", "#DB8AC6", "#D04EAE", "#B62B91", "#9B9398", "#D0C4B6", "#E3DBD2"]],
    ["398", "Ochre (#CC7722) | Dark Navy (#1C2C48)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#2D436A", "#1C2C48", "#0E1828", "#C47264", "#B24E3E", "#8B3A2D", "#494A56", "#202025", "#111114"], ["#1C222C", "#101318", "#080A0C", "#4873BC", "#305492", "#1F3966", "#DB958A", "#D05F4E", "#B63D2B", "#A48F87", "#DDBE9C", "#ECD7C0"]],
    ["399", "Desert Taupe (#AA927B) | Deep Burgundy (#542C3B)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#734053", "#542C3B", "#371B26", "#68C072", "#42AE4F", "#30883B", "#584A52", "#272124", "#161114"], ["#291E22", "#171214", "#0C090A", "#AC5977", "#843E58", "#5C293C", "#8CDA96", "#51CD61", "#2EB23F", "#9D9499", "#D3C6B6", "#E4DDD3"]],
    ["400", "Copper Sand (#C28C65) | Forest Night (#1D3A30)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#305A4C", "#1D3A30", "#0D1C17", "#C068B2", "#AE429D", "#88307A", "#494E4F", "#202122", "#111112"], ["#1E2A26", "#111715", "#090C0B", "#56AE8F", "#3C866C", "#285D4A", "#DA8CCE", "#CD51BA", "#B22E9E", "#A29394", "#DAC5B0", "#EADCCE"]],
    ["401", "Abyssal Green (#092C25) | Pale Mineral (#D7E8D8)", ["#F6F8F6", "#EBF0EB", "#D3DFD3", "#269C85", "#187764", "#0E5345", "#DC4BB1", "#CF209B", "#A21478", "#485F5E", "#202B2A", "#111817"], ["#1A2E2A", "#0F1A17", "#080D0C", "#2AD9B7", "#17AA8D", "#0D7762", "#EE76CA", "#EE2FB4", "#D50B97", "#A6A6AB", "#E0E0D2", "#EEF0E8"]],
    ["402", "Black Sapphire (#101D38) | Frosted Pearl (#E2E8F0)", ["#F0F3F7", "#E2E8F0", "#C6D3E3", "#305092", "#203A6F", "#14274D", "#D06D58", "#C1482F", "#973521", "#4A4E61", "#21232B", "#111318"], ["#1A202E", "#0F131A", "#08090D", "#3968CC", "#234B9F", "#15326F", "#E6917E", "#E15A3C", "#C73919", "#A8A6B0", "#E3E0DA", "#F1F0ED"]],
    ["403", "Deep Charcoal (#20252B) | Warm Apricot (#F2C6A5)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#545F6E", "#3D4652", "#292F38", "#C06E68", "#AE4A42", "#883730", "#525258", "#252428", "#141416"], ["#212326", "#131416", "#0A0A0B", "#6F8095", "#515F71", "#37414E", "#DA918C", "#CD5951", "#B2372E", "#AC9FA1", "#E8D6C3", "#F4E8DC"]],
    ["404", "Shadow Plum (#352039) | Pale Wisteria (#E6D8F0)", ["#EFE7F5", "#E6D8F0", "#D3B9E6", "#523458", "#352039", "#1A0F1C", "#A2C068", "#89AE42", "#6A8830", "#504751", "#221F23", "#121012"], ["#271F29", "#161217", "#0B090B", "#9B5DA7", "#764280", "#522C59", "#BFDA8C", "#A3CD51", "#86B22E", "#A9A2B0", "#E5DCDA", "#F2ECED"]],
    ["405", "Dark Cypress (#17372D) | Powder Cream (#F0E8D5)", ["#F5F0E5", "#F0E8D5", "#E7D8B6", "#3C866E", "#2A6552", "#1B4638", "#C166B1", "#AE419B", "#882F78", "#4D5A58", "#222828", "#121616"], ["#1C2B26", "#111816", "#080C0B", "#4CB996", "#338F72", "#21644F", "#DA8CCB", "#CD51B6", "#B22E9A", "#ABA6AB", "#E8E0D2", "#F4F0E7"]],
    ["406", "Midnight Petrol (#103743) | Soft Sandstone (#E5D2BA)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#1D5769", "#103743", "#06191F", "#D65275", "#C92752", "#9E1A3D", "#454D54", "#1F2023", "#101113"], ["#1A292E", "#0F171A", "#080C0D", "#30ADD4", "#1C85A5", "#105C73", "#EC7998", "#EA3364", "#D00F43", "#A9A1A5", "#E4DAC9", "#F1EBE1"]],
    ["407", "Black Garnet (#351A28) | Pale Champagne (#EBDCC6)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#804262", "#602F48", "#421F31", "#69C068", "#43AE42", "#318830", "#5C4B56", "#292126", "#171215"], ["#2A1E24", "#181115", "#0C090A", "#AF5583", "#873B62", "#5E2743", "#8DDA8C", "#53CD51", "#31B22E", "#AAA3A8", "#E6DDCD", "#F3EDE4"]],
    ["408", "Deep Raven (#171B27) | Silver Blue (#C7D7E8)", ["#F6F7F9", "#E9EDF1", "#D0D9E2", "#4A5578", "#353E5A", "#232A3E", "#C07F68", "#AE5E42", "#884730", "#504F5B", "#242329", "#131316"], ["#1F2128", "#121317", "#090A0B", "#6072A4", "#44537E", "#2D3857", "#DA9F8C", "#CD6F51", "#B24E2E", "#A3A2AE", "#DBDBD7", "#EBECEB"]],
    ["409", "Dark Juniper (#193A36) | Pale Buttercup (#F0E8B5)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#2A5C56", "#193A36", "#0B1A18", "#C0689F", "#AE4285", "#883067", "#484E51", "#202122", "#101112"], ["#1D2B29", "#111817", "#080C0C", "#4EB6A9", "#358D82", "#22625A", "#DA8CBC", "#CD519E", "#B22E80", "#ABA6A4", "#E8E0C8", "#F4F0E0"]],
    ["410", "Ink Charcoal (#252A32) | Dusty Coral (#E5A99B)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#3C434E", "#252A32", "#111418", "#C07268", "#AE4E42", "#883A30", "#4B4A50", "#211F22", "#111012"], ["#212326", "#131416", "#0A0A0B", "#6E7D96", "#505D72", "#363F4F", "#DA958C", "#CD6051", "#B23E2E", "#A9999F", "#E4CDC0", "#F1E2DA"]],
    ["411", "Deep Hematite (#30343B) | Pale Fern (#D5E4CC)", ["#F7F8F6", "#ECF0EA", "#D6DFD2", "#484D56", "#30343B", "#1B1E22", "#C07468", "#AE5142", "#883C30", "#4E4C52", "#222124", "#121213"], ["#222326", "#131415", "#0A0A0B", "#747F8F", "#555E6C", "#3A404A", "#DA958C", "#CD5F51", "#B23D2E", "#A6A5A9", "#E0DFCF", "#EEEFE5"]],
    ["412", "Dark Aubergine (#33213C) | Soft Porcelain (#F0E8EF)", ["#F8F4F7", "#F0E8EF", "#E0CFDE", "#4E355B", "#33213C", "#1A101F", "#B2C068", "#9CAE42", "#798830", "#4F4752", "#221F23", "#121013"], ["#251F29", "#151217", "#0B090C", "#8F5CA8", "#6C4181", "#4A2B5A", "#CCDA8C", "#B7CD51", "#9BB22E", "#ABA6B0", "#E8E0D9", "#F4F0ED"]],
    ["413", "Black Forest (#172F25) | Warm Linen (#E9E0D0)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#428065", "#2F604B", "#1F4233", "#C068BA", "#AE42A6", "#883081", "#4E5957", "#232827", "#131615"], ["#1E2A25", "#111815", "#090C0A", "#55AF89", "#3B8767", "#275E47", "#DA8CD3", "#CD51C3", "#B22EA8", "#AAA4AA", "#E6DED0", "#F2EEE6"]],
    ["414", "Deep Mariner (#142F46) | Pale Rose Quartz (#E8CBD3)", ["#F9F6F6", "#F1E9EB", "#E2D0D4", "#22496B", "#142F46", "#091723", "#D0585C", "#C12F34", "#972125", "#464B55", "#1F2024", "#101113"], ["#1A242E", "#0F151A", "#080A0D", "#3988CC", "#23669F", "#15466F", "#E67E83", "#E13C43", "#C71920", "#AAA0AA", "#E5D8D1", "#F2E9E6"]],
    ["415", "Dark Sepia (#38271D) | Icy Mint (#D4E9DF)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#583F30", "#38271D", "#1A120D", "#68C0B5", "#42AEA0", "#30887C", "#50494A", "#221F20", "#121011"], ["#29221E", "#171411", "#0C0A09", "#AC7759", "#84583E", "#5C3C29", "#8CDAD0", "#51CDBD", "#2EB2A1", "#A6A6AD", "#DFE1D4", "#EEF0E9"]],
    ["416", "Midnight Amethyst (#292039) | Pale Honey (#F0DFB0)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#413458", "#292039", "#140F1C", "#C0B468", "#AE9F42", "#887C30", "#4C4751", "#211F23", "#111012"], ["#221F29", "#141217", "#0A090B", "#775DA7", "#584280", "#3C2C59", "#DACE8C", "#CDBB51", "#B29F2E", "#ABA4A3", "#E8DEC6", "#F4EEDF"]],
    ["417", "Deep Spruce (#163D35) | Silver Mist (#D5E0E1)", ["#F7F8F8", "#ECEFEF", "#D6DDDD", "#266054", "#163D35", "#091C18", "#C761A9", "#B63A91", "#8E2A70", "#474F50", "#1F2122", "#101112"], ["#1B2C29", "#101917", "#080C0B", "#45C0A7", "#2D9580", "#1D6859", "#DE87C4", "#D44AAB", "#BA278E", "#A6A4AD", "#E0DED5", "#EEEEEA"]],
    ["418", "Charcoal Violet (#302D3C) | Soft Apricot (#F1D0B7)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#484458", "#302D3C", "#1B1922", "#C0A568", "#AE8D42", "#886D30", "#4E4B52", "#222024", "#121113"], ["#222126", "#141316", "#0A0A0B", "#766F95", "#575171", "#3B374E", "#DAC18C", "#CDA651", "#B2892E", "#ABA1A5", "#E8D9C8", "#F4EBE0"]],
    ["419", "Dark Oxblood (#471F2C) | Pale Sage (#D6E2D0)", ["#F7F8F6", "#ECEFEB", "#D6DDD4", "#683143", "#471F2C", "#281018", "#68C077", "#42AE55", "#308840", "#55474E", "#251F22", "#141012"], ["#2B1D21", "#181113", "#0C080A", "#B64E70", "#8D3552", "#622238", "#8CDA99", "#51CD66", "#2EB245", "#A6A4AA", "#E0DED0", "#EEEEE6"]],
    ["420", "Deep Flint (#303D45) | Warm Pearl (#EDE5D9)", ["#F3EEE7", "#EDE5D9", "#E1D2BC", "#465762", "#303D45", "#1D252A", "#C06872", "#AE424F", "#88303B", "#4E4F55", "#232325", "#121314"], ["#202427", "#131516", "#090A0B", "#6A889A", "#4D6675", "#344651", "#DA8C96", "#CD5161", "#B22E3F", "#ABA5AB", "#E7DFD3", "#F3EFE8"]],
    ["421", "Black Teak (#30251D) | Frosted Aqua (#CDE8E7)", ["#F6F9F9", "#EAF1F1", "#D1E1E1", "#775E4B", "#594536", "#3D2F24", "#68C0BA", "#42AEA6", "#308881", "#5A5151", "#282424", "#161413"], ["#28231F", "#171412", "#0B0A09", "#A37D61", "#7C5D45", "#563F2E", "#8CDAD5", "#51CDC5", "#2EB2AA", "#A4A6AE", "#DDE0D7", "#ECF0EB"]],
    ["422", "Deep Lagoon (#103C43) | Pale Orchid (#E4D1E8)", ["#F8F6F8", "#EFEAF0", "#DDD2DF", "#1D5E69", "#103C43", "#061B1F", "#D65282", "#C92762", "#9E1A4A", "#454F54", "#1F2123", "#101113"], ["#1A2B2E", "#0F181A", "#080C0D", "#30BED4", "#1C93A5", "#106673", "#EC79A3", "#EA3377", "#D00F57", "#A9A1AE", "#E4D9D7", "#F1EBEB"]],
    ["423", "Dark Cobalt (#172E52) | Soft Rose (#EBCBD0)", ["#F9F6F6", "#F2E9EA", "#E3CFD1", "#264576", "#172E52", "#0C1A2F", "#D16457", "#C23E2E", "#982D20", "#474B58", "#202126", "#101115"], ["#1A212E", "#0F131A", "#080A0D", "#3872CD", "#2253A0", "#153870", "#E78A7E", "#E34E3B", "#CA2B17", "#AAA0AA", "#E6D8D0", "#F3E9E6"]],
    ["424", "Shadow Olive (#353B25) | Pale Peach (#F3D9C6)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#51593A", "#353B25", "#1C1F13", "#687BC0", "#425AAE", "#304488", "#504E4C", "#232121", "#121211"], ["#262820", "#151712", "#0B0B09", "#91A063", "#6D7A47", "#4B542F", "#8C9FDA", "#516FCD", "#2E4EB2", "#ACA3A8", "#E8DCCD", "#F5ECE4"]],
    ["425", "Midnight Berry (#3B1F39) | Frost Green (#D5E8D8)", ["#F6F8F6", "#EAF0EB", "#D2DFD4", "#5B3258", "#3B1F39", "#1D0F1C", "#8DC068", "#70AE42", "#558830", "#514751", "#231F23", "#121012"], ["#291E28", "#171217", "#0C090B", "#AC59A6", "#843E7F", "#5C2958", "#ADDA8C", "#86CD51", "#67B22E", "#A6A6AB", "#E0E0D2", "#EEF0E8"]],
    ["426", "Dark Ironwood (#352820) | Pale Bluebell (#D5DDF0)", ["#E5E9F5", "#D5DDF0", "#B6C4E7", "#534035", "#352820", "#19120E", "#68C0B6", "#42AEA1", "#30887D", "#50494A", "#221F20", "#121011"], ["#28231F", "#171412", "#0B0A09", "#A37A61", "#7C5A45", "#563D2E", "#8CDAD0", "#51CDBE", "#2EB2A2", "#A6A3B0", "#E0DDDA", "#EEEDED"]],
    ["427", "Deep Fjord (#143E52) | Vanilla Frost (#F1E9D5)", ["#F5F1E5", "#F1E9D5", "#E8DAB5", "#225C77", "#143E52", "#0A222E", "#D65269", "#C82844", "#9D1B32", "#464F58", "#1F2226", "#101214"], ["#1A272E", "#0F161A", "#080B0D", "#329FD3", "#1D79A5", "#115474", "#EB798D", "#E93454", "#CF1032", "#ABA6AB", "#E8E1D2", "#F4F0E7"]],
    ["428", "Blackened Jade (#173C36) | Pale Coral (#F1CFC5)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#285E56", "#173C36", "#0A1B18", "#C464A4", "#B33D8B", "#8C2C6B", "#474F51", "#1F2122", "#101112"], ["#1C2C29", "#101817", "#080C0C", "#47BDA9", "#2F9382", "#1E675A", "#DC88C0", "#D14CA5", "#B62A88", "#ABA1A7", "#E8D9CD", "#F4EAE3"]],
    ["429", "Dark Mulberry (#43243C) | Soft Celadon (#D7E7D5)", ["#F6F8F6", "#EBF0EA", "#D4DFD2", "#623859", "#43243C", "#261322", "#80C068", "#5FAE42", "#488830", "#544852", "#241F24", "#141013"], ["#291E27", "#171216", "#0C090B", "#AA5A98", "#823F73", "#5A2A4F", "#A1DA8C", "#73CD51", "#53B22E", "#A6A5AB", "#E0E0D2", "#EEF0E7"]],
    ["430", "Midnight Slate (#252F3A) | Rosewater (#EED0D2)", ["#F9F6F6", "#F2E9E9", "#E3CFCF", "#3A4858", "#252F3A", "#13181E", "#C06968", "#AE4442", "#883230", "#4B4B52", "#212023", "#111113"], ["#202428", "#121416", "#090A0B", "#6581A0", "#48607A", "#304255", "#DA8E8C", "#CD5451", "#B2322E", "#ABA1AA", "#E7D9D1", "#F3EBE6"]],
    ["431", "Dark Chestnut (#472A22) | Pale Cyan (#D0E9EA)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#674035", "#472A22", "#291713", "#68C0A7", "#42AE8F", "#30886F", "#554A4B", "#252021", "#141111"], ["#2A201D", "#181311", "#0C0909", "#B06854", "#884B3A", "#5F3226", "#8CDAC4", "#51CDAA", "#2EB28D", "#A5A6AF", "#DEE1D8", "#EDF0EC"]],
    ["432", "Deep Aubergine (#37233E) | Soft Lemon (#F1E8B9)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#53375D", "#37233E", "#1D1221", "#ABC068", "#94AE42", "#738830", "#504853", "#231F23", "#121013"], ["#261F29", "#161217", "#0B090B", "#945DA7", "#704280", "#4D2C59", "#C7DA8C", "#AFCD51", "#92B22E", "#ABA6A5", "#E8E0C9", "#F4F0E1"]],
    ["433", "Black Spruce (#18362C) | Pale Lavender (#E1D7EE)", ["#ECE6F3", "#E1D7EE", "#CBB9E3", "#3F836D", "#2C6351", "#1D4437", "#C068B1", "#AE429B", "#883078", "#4D5A58", "#232827", "#121616"], ["#1D2B26", "#111816", "#080C0B", "#4FB593", "#368C6F", "#23624D", "#DA8CCC", "#CD51B8", "#B22E9C", "#A8A2B0", "#E3DBD9", "#F1ECEC"]],
    ["434", "Dark Marine (#173448) | Creamy Peach (#F4D8C3)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#264F6C", "#173448", "#0B1B26", "#CC5C66", "#BC3440", "#93252E", "#474C56", "#202124", "#101114"], ["#1A252D", "#101519", "#080B0D", "#3D8EC6", "#276B9A", "#184A6C", "#E3828B", "#DC4250", "#C21E2D", "#ACA2A7", "#E9DCCC", "#F5ECE3"]],
    ["435", "Deep Charcoal Green (#26372F) | Dusty Lilac (#D9CBE5)", ["#F7F6F8", "#EDEAF0", "#D9D2DF", "#3C5449", "#26372F", "#131C18", "#C068BE", "#AE42AB", "#883085", "#4B4D4F", "#212122", "#111112"], ["#202724", "#131614", "#090B0A", "#6A9A83", "#4D7562", "#345143", "#DA8CD7", "#CD51C9", "#B22EAE", "#A7A0AE", "#E1D8D6", "#EFE9EA"]],
    ["436", "Shadow Burgundy (#482431) | Pale Mint (#D3E9DC)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#683749", "#482431", "#2A141C", "#68C074", "#42AE51", "#30883C", "#55484F", "#251F23", "#141012"], ["#2A1E22", "#171114", "#0C090A", "#AE5676", "#863C57", "#5D283B", "#8CDA96", "#51CD62", "#2EB241", "#A5A6AC", "#DFE1D4", "#EEF0E8"]],
    ["437", "Dark Basalt (#353A40) | Buttercream (#F2E6C4)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#4D535B", "#353A40", "#202327", "#C06C68", "#AE4742", "#883430", "#504E53", "#232225", "#131214"], ["#222425", "#141415", "#0A0A0B", "#75818E", "#56606B", "#3A424A", "#DA8E8C", "#CD5451", "#B2322E", "#ACA5A7", "#E8E0CC", "#F4EFE3"]],
    ["438", "Deep Mahogany (#44271E) | Powder Mint (#D3E8DC)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#653D30", "#44271E", "#25140F", "#68C0A9", "#42AE91", "#308870", "#54494A", "#241F20", "#131011"], ["#2B201D", "#181311", "#0C0908", "#B5674F", "#8C4A36", "#623223", "#8CDAC5", "#51CDAC", "#2EB28F", "#A5A6AC", "#DFE0D4", "#EEF0E8"]],
    ["439", "Midnight Teal (#103D42) | Soft Rosewood (#E6C1BE)", ["#F9F6F6", "#F2E9E9", "#E3CFCF", "#1D6068", "#103D42", "#061B1E", "#D65187", "#C82768", "#9D1A4F", "#454F54", "#1F2123", "#101113"], ["#1A2C2E", "#0F181A", "#080C0D", "#32C2D3", "#1D97A5", "#116A74", "#EB79A7", "#E9347C", "#CF105C", "#A99EA6", "#E5D5CB", "#F2E7E2"]],
    ["440", "Dark Iris (#302849) | Pale Almond (#EBDCC8)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#473C68", "#302849", "#1C172C", "#C0A968", "#AE9242", "#887130", "#4E4956", "#232025", "#121114"], ["#211E29", "#131217", "#0A090C", "#6E5BA8", "#504081", "#362A59", "#DAC68C", "#CDAD51", "#B2902E", "#AAA3A8", "#E6DDCE", "#F3EDE4"]],
    ["441", "Black Olive (#292E21) | Frost Blue (#D6E5F0)", ["#E6EEF5", "#D6E5F0", "#B7D2E6", "#646F53", "#4A533C", "#323928", "#6872C0", "#424EAE", "#303A88", "#565552", "#272625", "#151514"], ["#242721", "#151613", "#0A0B09", "#87976D", "#65734F", "#454F35", "#8C95DA", "#515FCD", "#2E3DB2", "#A6A5B0", "#E0DFDA", "#EEEFED"]],
    ["442", "Deep Wine (#4B1F35) | Pale Pistachio (#DDE8C8)", ["#F8F9F6", "#EEF1E9", "#DBE2D0", "#6C314F", "#4B1F35", "#2B111E", "#67C167", "#41AF41", "#2F892F", "#564750", "#251F23", "#141013"], ["#2B1C24", "#181114", "#0C080A", "#B94C82", "#8F3361", "#642142", "#8CDA8C", "#51CD51", "#2EB22E", "#A7A6A8", "#E2E0CE", "#F0F0E4"]],
    ["443", "Dark Ocean (#12384C) | Soft Peach (#F2D0B8)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#1F5572", "#12384C", "#081D28", "#D65266", "#C92740", "#9E1A2E", "#464E57", "#1F2125", "#101214"], ["#1A272E", "#0F161A", "#080B0D", "#309BD4", "#1C76A6", "#105274", "#EC798B", "#EB334F", "#D20F2C", "#ACA1A5", "#E8D9C9", "#F4EBE1"]],
    ["444", "Charcoal Plum (#342A35) | Pale Aqua (#D3E9E5)", ["#F6F8F8", "#EAF0EF", "#D2DFDD", "#4F4151", "#342A35", "#1B161C", "#9CC068", "#82AE42", "#648830", "#4F4A50", "#222023", "#121112"], ["#252226", "#151315", "#0B0A0B", "#8E7392", "#6B546E", "#4A394C", "#BBDA8C", "#9DCD51", "#7FB22E", "#A5A6AE", "#DFE1D6", "#EEF0EA"]],
    ["445", "Deep Pine (#173E30) | Rose Mist (#EACFD7)", ["#F9F6F7", "#F1E9EC", "#E2D0D6", "#27614C", "#173E30", "#0A1D16", "#C662B8", "#B43BA3", "#8D2A7F", "#474F4F", "#1F2121", "#101212"], ["#1C2C26", "#101916", "#080C0B", "#46BF93", "#2E946F", "#1D674D", "#DD88D1", "#D34BC0", "#B928A5", "#AAA1AB", "#E6D9D2", "#F3EAE7"]],
    ["446", "Dark Bronze (#493824) | Pale Silver (#D8DCE0)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#695237", "#493824", "#2B2014", "#68BCC0", "#42A9AE", "#308488", "#554E4C", "#252221", "#141211"], ["#2A241E", "#181511", "#0C0A09", "#AF8655", "#87643B", "#5E4527", "#8CD6DA", "#51C8CD", "#2EADB2", "#A6A3AD", "#E0DDD5", "#EFEDE9"]],
    ["447", "Midnight Indigo (#20264A) | Soft Apricot (#F1D4BD)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#323A6B", "#20264A", "#11152B", "#C08768", "#AE6842", "#884F30", "#4A4956", "#212025", "#111114"], ["#1D1F2B", "#111218", "#08090C", "#4E5CB6", "#35418D", "#222B62", "#DAA88C", "#CD7E51", "#B25E2E", "#ABA2A6", "#E8DACA", "#F4EBE2"]],
    ["448", "Dark Heather (#443449) | Mint Frost (#D7EAE2)", ["#E5F1EC", "#D7EAE2", "#BBDDCF", "#5F4A66", "#443449", "#2B212F", "#A9C068", "#92AE42", "#718830", "#544C56", "#252226", "#141215"], ["#252127", "#151316", "#0B090B", "#8E6C99", "#6B4E74", "#4A3550", "#C5DA8C", "#ACCD51", "#8FB22E", "#A6A6AD", "#E0E1D5", "#EEF0EA"]],
    ["449", "Deep Sable (#382C27) | Powder Blue (#D3E2F0)", ["#E3ECF4", "#D3E2F0", "#B3CEE7", "#55443D", "#382C27", "#1D1714", "#68C0AE", "#42AE98", "#308876", "#504A4C", "#232021", "#121111"], ["#272221", "#161413", "#0B0A09", "#9A796A", "#75594D", "#513D34", "#8CDACA", "#51CDB4", "#2EB298", "#A5A4B0", "#DFDEDA", "#EEEEED"]],
    ["450", "Black Lagoon (#123A3C) | Pale Butter (#F2E9BF)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#318C91", "#216A6E", "#15494C", "#CE5A8D", "#BF3170", "#962255", "#4A5C60", "#21292B", "#111718"], ["#1A2C2D", "#0F1919", "#080C0D", "#3BC2C9", "#25979D", "#176A6E", "#E581AE", "#DF3F87", "#C61B68", "#ACA6A6", "#E8E1CB", "#F4F0E2"]],
    ["451", "Dark Redwood (#4A2925) | Soft Lavender (#E1D7ED)", ["#ECE6F3", "#E1D7ED", "#CCBAE1", "#6A3E38", "#4A2925", "#2C1815", "#68C09E", "#42AE84", "#308866", "#56494C", "#252021", "#141111"], ["#2A1F1E", "#171211", "#0C0909", "#AE6056", "#86443C", "#5D2D28", "#8CDABB", "#51CD9C", "#2EB27E", "#A8A2AF", "#E3DBD9", "#F1ECEC"]],
    ["452", "Deep Graphite (#252B30) | Champagne Mist (#E8DCC9)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#3C454C", "#252B30", "#111416", "#C0686C", "#AE4247", "#883034", "#4B4A4F", "#211F21", "#111012"], ["#212426", "#131516", "#0A0A0B", "#708393", "#52626F", "#37434C", "#DA8C90", "#CD5157", "#B22E35", "#AAA3A8", "#E5DDCE", "#F2EDE4"]],
    ["453", "Dark Emerald Shadow (#164233) | Pale Rose (#F0D5D8)", ["#F5E5E6", "#F0D5D8", "#E7B6BB", "#266550", "#164233", "#0A2019", "#CA5EB9", "#BA36A5", "#922681", "#475050", "#1F2222", "#101212"], ["#1B2D27", "#101916", "#080C0B", "#40C497", "#299973", "#1A6B4F", "#E183D2", "#D944C1", "#BE21A5", "#ABA2AB", "#E8DBD2", "#F4ECE8"]],
    ["454", "Midnight Copper (#3C2B25) | Ice Green (#D3EAE0)", ["#F6F9F8", "#EAF1EE", "#D1E1DA", "#5A423A", "#3C2B25", "#201613", "#68C0AB", "#42AE94", "#308873", "#524A4C", "#232021", "#131111"], ["#28221F", "#171312", "#0B0A09", "#A17362", "#7B5446", "#55392F", "#8CDAC7", "#51CDAF", "#2EB292", "#A5A6AD", "#DFE1D5", "#EEF0E9"]],
    ["455", "Deep Blue Slate (#28394B) | Soft Ivory (#F1E9DB)", ["#F6F2EA", "#F1E9DB", "#E7D7BC", "#3C526A", "#28394B", "#17222E", "#C06968", "#AE4342", "#883130", "#4C4E57", "#222226", "#121214"], ["#1E2429", "#121417", "#090A0C", "#5A81AA", "#3F6083", "#2A425B", "#DA8D8C", "#CD5351", "#B2312E", "#ABA6AC", "#E8E1D3", "#F4F0E8"]],
    ["456", "Dark Plum Wine (#432638) | Pale Apricot (#F3D8C2)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#623A53", "#432638", "#261520", "#72C068", "#4FAE42", "#3B8830", "#544951", "#242023", "#141113"], ["#291F25", "#171215", "#0B090B", "#A75D8A", "#804268", "#592C47", "#95DA8C", "#5FCD51", "#3DB22E", "#ACA2A7", "#E8DCCC", "#F5ECE3"]],
    ["457", "Black Walnut (#2C211C) | Frosted Lilac (#E0D8EF)", ["#ECE7F4", "#E0D8EF", "#C9BAE4", "#74594E", "#574138", "#3C2C25", "#68C0AD", "#42AE97", "#308875", "#595051", "#282424", "#161313"], ["#282220", "#161412", "#0B0A09", "#A07765", "#7A5848", "#553C30", "#8CDACB", "#51CDB6", "#2EB29A", "#A8A2B0", "#E3DCD9", "#F0ECED"]],
    ["458", "Dark Seagrass (#24463A) | Pale Lemon (#F0EBC5)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#376655", "#24463A", "#142821", "#C068B3", "#AE429E", "#88307B", "#4B5252", "#212323", "#111313"], ["#1E2925", "#111715", "#090C0B", "#58AD8E", "#3D856B", "#285D4A", "#DA8CCE", "#CD51BB", "#B22E9F", "#ABA6A7", "#E8E1CD", "#F4F0E3"]],
    ["459", "Midnight Ocean (#112F43) | Dusty Pink (#E7C4CD)", ["#F9F6F6", "#F1E9EB", "#E2D0D4", "#1F4B68", "#112F43", "#07151F", "#D45360", "#C62939", "#9B1C29", "#464B54", "#1F2023", "#101113"], ["#1A262E", "#0F151A", "#080B0D", "#3492D0", "#1F6EA3", "#134C72", "#EA7C86", "#E73748", "#CE1325", "#A99EA9", "#E5D6CF", "#F2E8E5"]],
    ["460", "Deep Amaranth (#4A2137) | Soft Mint (#D8EBDF)", ["#E6F1EA", "#D8EBDF", "#BCDEC9", "#6B3351", "#4A2137", "#2B121F", "#6BC068", "#46AE42", "#338830", "#564751", "#251F23", "#141013"], ["#2B1D24", "#181115", "#0C080A", "#B54F86", "#8C3664", "#622345", "#8EDA8C", "#55CD51", "#33B22E", "#A6A6AD", "#E0E1D4", "#EFF0E9"]],
    ["461", "Alpine Green (#355B45) | Glacier White (#E8F1ED)", ["#F5F9F7", "#E8F1ED", "#CEE2D9", "#4A795E", "#355B45", "#233F2F", "#B968C0", "#A542AE", "#813088", "#505755", "#242726", "#131615"], ["#1F2823", "#121714", "#090B0A", "#5EA57C", "#437E5C", "#2D573F", "#D38CDA", "#C351CD", "#A82EB2", "#AAA7AF", "#E5E3D9", "#F2F2EC"]],
    ["462", "Fjord Blue (#365F73) | Pale Sand (#E9DDC9)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#497B93", "#365F73", "#264655", "#C06877", "#AE4254", "#88303F", "#505962", "#24282D", "#141619"], ["#1D262A", "#111618", "#090B0C", "#5393B2", "#396F89", "#254D5F", "#DA8C9A", "#CD5167", "#B22E46", "#AAA3A8", "#E6DDCE", "#F2EDE4"]],
    ["463", "Mountain Sage (#82977C) | Deep Cocoa (#44362C)", ["#F7F8F7", "#EDEEEC", "#D9DBD6", "#624F41", "#44362C", "#29201A", "#68C0B9", "#42AEA5", "#308881", "#544D4E", "#252222", "#141212"], ["#282320", "#161412", "#0B0A09", "#9F7D66", "#795D49", "#543F31", "#8CDAD3", "#51CDC2", "#2EB2A7", "#959599", "#C7C8B7", "#DCDED3"]],
    ["464", "Nordic Blue (#54778C) | Snow Pearl (#F0F3F5)", ["#F6F8F9", "#F0F3F5", "#D7DFE5", "#4B6777", "#364C59", "#24343D", "#C06873", "#AE4250", "#88303B", "#50535A", "#242528", "#131416"], ["#1F2528", "#121517", "#090A0B", "#618AA3", "#45687D", "#2E4757", "#DA8C96", "#CD5161", "#B22E3F", "#ABA8B1", "#E8E4DB", "#F4F2EE"]],
    ["465", "Glacier Teal (#4F8886) | Warm Linen (#F0E9DC)", ["#F6F2EB", "#F0E9DC", "#E5D7BE", "#497877", "#345A59", "#223E3D", "#C06897", "#AE427B", "#88305E", "#4F575A", "#242728", "#131616"], ["#1F2828", "#121717", "#090B0B", "#5EA5A3", "#437E7C", "#2D5756", "#DA8CB5", "#CD5193", "#B22E75", "#ABA6AC", "#E8E1D4", "#F4F0E8"]],
    ["466", "Alpine Moss (#667B56) | Pale Lavender (#E3DDEF)", ["#EFEBF5", "#E3DDEF", "#CCC0E3", "#7F966E", "#667B56", "#4F6142", "#6E68C0", "#4942AE", "#363088", "#5D605A", "#2C2D29", "#181A17"], ["#232721", "#141613", "#0A0B09", "#7F9A6A", "#5E754D", "#405134", "#918CDA", "#5A51CD", "#382EB2", "#A9A3B0", "#E4DDD9", "#F1EDED"]],
    ["467", "Polar Navy (#243D57) | Frost Mint (#D7ECE5)", ["#E5F2EE", "#D7ECE5", "#BAE0D3", "#365678", "#243D57", "#162637", "#C16867", "#AF4241", "#89302F", "#4B4F5A", "#212327", "#121316"], ["#1C242B", "#111418", "#080A0C", "#4C81B9", "#33608F", "#214264", "#DA8C8C", "#CD5251", "#B2302E", "#A6A6AE", "#E0E2D6", "#EEF1EA"]],
    ["468", "Mountain Stone (#85827A) | Deep Forest (#284537)", ["#F8F7F7", "#EEEDED", "#DAD8D8", "#3C6451", "#284537", "#172820", "#C068BF", "#AE42AC", "#883086", "#4C5151", "#222323", "#121313"], ["#1F2824", "#121714", "#090B0A", "#5FA683", "#437F62", "#2D5843", "#DA8CD8", "#CD51CA", "#B22EAF", "#969198", "#C8C2B6", "#DCD9D3"]],
    ["469", "Fjord Gray (#687B84) | Pale Rose (#E9D6D7)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#56646C", "#3F4A50", "#2A3237", "#C06875", "#AE4252", "#88303D", "#525358", "#252527", "#141416"], ["#222426", "#131515", "#0A0A0B", "#738892", "#54666E", "#39464C", "#DA8C9B", "#CD5169", "#B22E48", "#AAA2AB", "#E6DBD2", "#F2ECE7"]],
    ["470", "Evergreen Mist (#759582) | Dark Slate (#35434A)", ["#F7F8F7", "#ECEEED", "#D6DBD9", "#4B5E67", "#35434A", "#212B30", "#C06877", "#AE4254", "#88303F", "#505156", "#232426", "#131315"], ["#212527", "#131516", "#090A0B", "#6C8998", "#4E6773", "#35474F", "#DA8C9A", "#CD5167", "#B22E46", "#93959A", "#C3C7B9", "#D9DED5"]],
    ["471", "Glacier Blue (#80AFC4) | Charcoal (#303C46)", ["#F6F8F9", "#EAEFF1", "#D1DDE1", "#465663", "#303C46", "#1D252B", "#C0686C", "#AE4247", "#883034", "#4E4F55", "#232325", "#121314"], ["#202427", "#131516", "#090A0B", "#69859B", "#4C6376", "#334452", "#DA8C90", "#CD5157", "#B22E35", "#959AA7", "#C6CFCC", "#DBE3E3"]],
    ["472", "Nordic Pine (#315C4B) | Soft Cream (#F1EBD9)", ["#F6F3E8", "#F1EBD9", "#E7DCBA", "#457B66", "#315C4B", "#203F33", "#C068B6", "#AE42A2", "#88307E", "#4F5857", "#232727", "#131615"], ["#1E2925", "#121715", "#090C0A", "#5AAA8A", "#3F8368", "#2A5B47", "#DA8CD1", "#CD51C0", "#B22EA5", "#ABA6AB", "#E8E1D3", "#F4F0E8"]],
    ["473", "Mountain Heather (#8B819A) | Deep Plum (#46364B)", ["#F7F7F8", "#EDECEE", "#D9D6DB", "#614D67", "#46364B", "#2D2231", "#A9C068", "#92AE42", "#718830", "#544D57", "#262226", "#141215"], ["#252127", "#151316", "#0B090B", "#8D6D97", "#6A4F73", "#49354F", "#C6DA8C", "#AECD51", "#91B22E", "#97919F", "#C9C1C0", "#DED9DA"]],
    ["474", "Polar Sage (#A0B39A) | Dark Teal (#214A4D)", ["#F7F8F7", "#ECEFEC", "#D6DDD6", "#336A6E", "#214A4D", "#122C2E", "#C0688D", "#AE4270", "#883055", "#4A5357", "#212426", "#111314"], ["#1D2A2B", "#111818", "#080C0C", "#4CB0B7", "#34878D", "#225E62", "#DA8CAD", "#CD5186", "#B22E67", "#9B9B9F", "#D0D0C0", "#E2E4DA"]],
    ["475", "Alpine Slate (#506B77) | Pale Peach (#F0D8C5)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#668694", "#506B77", "#3D535C", "#C06879", "#AE4257", "#883041", "#575C63", "#282B2E", "#16181A"], ["#202527", "#131516", "#090B0B", "#688C9C", "#4B6977", "#324852", "#DA8C9A", "#CD5168", "#B22E47", "#ABA2A7", "#E8DCCD", "#F4ECE3"]],
    ["476", "Icy Juniper (#7FA6A0) | Deep Charcoal (#303B3D)", ["#F6F8F8", "#EBEFEE", "#D4DDDB", "#475659", "#303B3D", "#1C2224", "#C06886", "#AE4267", "#88304E", "#4E4E53", "#232224", "#121213"], ["#222526", "#131515", "#0A0B0B", "#738D92", "#546A6E", "#39494C", "#DA8CA7", "#CD517C", "#B22E5C", "#9598A0", "#C6CCC2", "#DBE1DB"]],
    ["477", "Fjord Moss (#758B70) | Soft Pink (#E9D1D4)", ["#F9F6F6", "#F1EAEB", "#E1D1D3", "#5B6A58", "#434F40", "#2D362B", "#8268C0", "#6242AE", "#4A3088", "#545453", "#262625", "#141514"], ["#222622", "#141513", "#0A0B0A", "#799074", "#596D55", "#3D4B3A", "#A68CDA", "#7A51CD", "#5A2EB2", "#AAA1AA", "#E6D9D1", "#F2EBE7"]],
    ["478", "Nordic Stone (#A4A9A4) | Deep Navy (#263B50)", ["#F7F7F7", "#EDEDED", "#D9D9D9", "#395470", "#263B50", "#162432", "#C06868", "#AE4242", "#883030", "#4B4E58", "#212227", "#121215"], ["#1D242A", "#111418", "#090A0C", "#5382B2", "#396189", "#25425F", "#DA8C8C", "#CD5151", "#B22E2E", "#9C99A1", "#D1CDC3", "#E3E2DC"]],
    ["479", "Glacier Lavender (#B1B5D0) | Dark Pine (#234335)", ["#F6F6F8", "#EBEBF0", "#D3D3DF", "#36634F", "#234335", "#13251D", "#C068BB", "#AE42A7", "#883082", "#4B5150", "#212323", "#111312"], ["#1E2924", "#121715", "#090C0A", "#59AC87", "#3E8465", "#295C45", "#DA8CD5", "#CD51C5", "#B22EAA", "#9F9BAA", "#D5D1D0", "#E6E5E6"]],
    ["480", "Alpine Clay (#A57C69) | Frost White (#EDF0EC)", ["#F7F8F7", "#EDF0EC", "#D7DED5", "#77594B", "#594136", "#3D2C24", "#68C0B0", "#42AE9A", "#308878", "#5A5051", "#282424", "#161313"], ["#28221F", "#171412", "#0B0A09", "#A37661", "#7D5745", "#573B2E", "#8CDACB", "#51CDB6", "#2EB29A", "#ABA7AF", "#E7E3D8", "#F3F2EC"]],
    ["481", "Mountain Blue (#607D99) | Pale Butter (#F0E7BD)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#4C6276", "#374858", "#25313C", "#C06869", "#AE4244", "#883032", "#50525A", "#242528", "#131416"], ["#202428", "#121417", "#090A0B", "#6382A0", "#47617A", "#2F4254", "#DA8C8C", "#CD5152", "#B22E30", "#ABA5A6", "#E8E0CA", "#F4F0E2"]],
    ["482", "Arctic Spruce (#3D6B5A) | Soft Blush (#EED9D8)", ["#F4E7E7", "#EED9D8", "#E3BCBA", "#528975", "#3D6B5A", "#2B4F42", "#C068B5", "#AE42A0", "#88307C", "#525C5B", "#252A29", "#141817"], ["#1F2925", "#121715", "#090B0B", "#5DA68C", "#427F69", "#2C5848", "#DA8CCE", "#CD51BB", "#B22E9F", "#ABA3AB", "#E7DCD2", "#F3ECE8"]],
    ["483", "Nordic Taupe (#988B7B) | Deep Ocean (#1F4655)", ["#F8F7F7", "#EEEDEC", "#DBD9D6", "#306377", "#1F4655", "#122B34", "#C66178", "#B53A56", "#8D2A40", "#495259", "#212427", "#111315"], ["#1B272C", "#101619", "#080B0C", "#459DC0", "#2D7895", "#1D5368", "#DE879A", "#D44A68", "#BA2747", "#9A9399", "#CDC4B6", "#E1DBD3"]],
    ["484", "Polar Gray (#A1AFB5) | Dark Burgundy (#542B3B)", ["#F7F8F8", "#ECEEEE", "#D6DBDB", "#733F53", "#542B3B", "#361B26", "#68C072", "#42AE4E", "#30883A", "#584A52", "#272124", "#151114"], ["#291E22", "#171114", "#0C090A", "#AD5879", "#853D59", "#5D283D", "#8CDA95", "#51CD5F", "#2EB23D", "#9B9AA4", "#D0CFC8", "#E3E3E0"]],
    ["485", "Alpine Fern (#739078) | Pale Apricot (#F0D7C0)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#566C5A", "#3F5042", "#2A372D", "#A468C0", "#8B42AE", "#6B3088", "#525454", "#252626", "#141514"], ["#222622", "#131514", "#0A0B0A", "#739277", "#546E58", "#394C3C", "#BF8CDA", "#A251CD", "#852EB2", "#ABA2A6", "#E8DBCB", "#F4ECE2"]],
    ["486", "Icy Periwinkle (#9DA9CA) | Dark Walnut (#40332B)", ["#F6F7F8", "#EAECF0", "#D2D6DF", "#5D4C41", "#40332B", "#251D18", "#68C0B6", "#42AEA1", "#30887D", "#534C4E", "#242122", "#131212"], ["#272320", "#161413", "#0B0A09", "#9C7C68", "#775C4B", "#523F32", "#8CDAD0", "#51CDBE", "#2EB2A2", "#9B99A8", "#CFCDCE", "#E2E2E5"]],
    ["487", "Fjord Green (#477B72) | Warm Pearl (#F0E8D8)", ["#F5F0E7", "#F0E8D8", "#E6D7B9", "#5C998E", "#477B72", "#355F58", "#C068A4", "#AE428B", "#88306B", "#556061", "#272D2D", "#15191A"], ["#1F2827", "#121716", "#090B0B", "#5FA699", "#437F74", "#2D5850", "#DA8CC0", "#CD51A5", "#B22E88", "#ABA6AB", "#E8E0D2", "#F4F0E8"]],
    ["488", "Mountain Plum (#795E78) | Frost Blue (#DCE8F1)", ["#EBF2F6", "#DCE8F1", "#BED5E6", "#6C556C", "#503E50", "#372A37", "#94C068", "#78AE42", "#5C8830", "#574F58", "#272327", "#161316"], ["#262126", "#161315", "#0B0A0B", "#937292", "#6F536E", "#4D384C", "#B0DA8C", "#8ACD51", "#6BB22E", "#A7A6B0", "#E2E0DA", "#F0F0ED"]],
    ["489", "Arctic Moss (#A0AD8B) | Deep Charcoal (#303B32)", ["#F8F8F6", "#EEEFEB", "#DBDDD4", "#48564A", "#303B32", "#1B221C", "#A468C0", "#8B42AE", "#6B3088", "#4E4E50", "#222223", "#121212"], ["#222623", "#131514", "#0A0B0A", "#748F7A", "#556C5A", "#3A4A3D", "#C48CDA", "#AA51CD", "#8D2EB2", "#9B9A9C", "#D0CFBB", "#E2E3D7"]],
    ["490", "Nordic Ocean (#356B83) | Pale Rosewater (#EED7D7)", ["#F3E6E6", "#EED7D7", "#E3B9B9", "#4887A3", "#356B83", "#265164", "#C26677", "#B04055", "#892E40", "#505C66", "#242A30", "#14181B"], ["#1C272B", "#111618", "#080B0C", "#4A97BA", "#327390", "#204F65", "#D98B9A", "#CD5068", "#B22E47", "#ABA2AB", "#E7DBD2", "#F3ECE7"]],
    ["491", "Glacier Sage (#B3C2AE) | Dark Mahogany (#493026)", ["#F7F8F7", "#ECEFEC", "#D6DDD6", "#68473A", "#493026", "#2B1C16", "#68C0AD", "#42AE97", "#308875", "#554B4C", "#252121", "#141112"], ["#29211E", "#171312", "#0C0A09", "#AC7059", "#84523E", "#5C3829", "#8CDAC9", "#51CDB2", "#2EB296", "#9F9EA3", "#D5D5C6", "#E6E7DE"]],
    ["492", "Alpine Violet (#776A92) | Cream White (#F3EFE7)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#5B536F", "#433C53", "#2D2839", "#C0AF68", "#AE9942", "#887730", "#544F59", "#262328", "#141316"], ["#232127", "#141316", "#0A090B", "#7B6D97", "#5B4F73", "#3E354F", "#DACC8C", "#CDB851", "#B29C2E", "#ACA7AE", "#E8E2D7", "#F5F1EB"]],
    ["493", "Polar Teal (#669A98) | Deep Indigo (#29374F)", ["#F6F8F8", "#EBEFEF", "#D4DDDD", "#3D4F6E", "#29374F", "#192231", "#C07368", "#AE5042", "#883B30", "#4C4D58", "#222226", "#121215"], ["#1E2229", "#111417", "#090A0C", "#5977AC", "#3E5884", "#293C5C", "#DA968C", "#CD6151", "#B23F2E", "#90969E", "#BEC9BF", "#D6DFDA"]],
    ["494", "Mountain Ash (#8C9695) | Soft Peach (#F1D9C9)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#5D6564", "#444B4A", "#2E3332", "#C7A362", "#B78A3A", "#8F6B2A", "#545356", "#262527", "#141415"], ["#232524", "#141515", "#0A0A0A", "#7C8887", "#5C6665", "#3F4645", "#DDBD7A", "#D4A33B", "#B08222", "#ABA3A8", "#E8DCCE", "#F4ECE4"]],
    ["495", "Arctic Pine (#36594B) | Pale Cyan (#D5E9E9)", ["#F6F8F8", "#EAF0F0", "#D2DFDF", "#4B7765", "#36594B", "#243D33", "#C068B7", "#AE42A3", "#88307F", "#505757", "#242727", "#131515"], ["#1F2825", "#121715", "#090B0A", "#62A288", "#467C66", "#2F5646", "#DA8CD2", "#CD51C1", "#B22EA6", "#A6A6AF", "#E0E1D8", "#EEF0EB"]],
    ["496", "Fjord Lavender (#A29AB5) | Dark Espresso (#3E3029)", ["#F7F7F8", "#EDECEF", "#D8D6DD", "#5B483F", "#3E3029", "#231A16", "#68C0B2", "#42AE9C", "#308879", "#524B4D", "#242121", "#131112"], ["#272220", "#161413", "#0B0A09", "#9D7967", "#78594A", "#533D32", "#8CDACC", "#51CDB7", "#2EB29B", "#9C96A4", "#D0C9C8", "#E3DFE0"]],
    ["497", "Nordic Blue Gray (#708B9C) | Pale Lemon (#F1EDC9)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#506471", "#3A4A54", "#273239", "#C06872", "#AE424E", "#88303A", "#515359", "#252528", "#141416"], ["#202427", "#131516", "#090A0B", "#6A889A", "#4D6675", "#344651", "#DA8C96", "#CD5161", "#B22E3F", "#ABA7A8", "#E8E2CE", "#F4F1E4"]],
    ["498", "Alpine Eucalyptus (#85A596) | Deep Plum (#493247)", ["#F7F8F7", "#ECEFED", "#D6DDD8", "#664863", "#493247", "#2E1F2D", "#8CC068", "#6EAE42", "#548830", "#554C55", "#262126", "#141214"], ["#272026", "#161316", "#0B090B", "#9B6996", "#764C72", "#52334F", "#ABDA8C", "#83CD51", "#64B22E", "#96989E", "#C8CCBF", "#DCE1D9"]],
    ["499", "Glacier Stone (#C2C9C8) | Dark Forest (#254638)", ["#F7F8F8", "#EDEEEE", "#D8DADA", "#396552", "#254638", "#152920", "#C068BA", "#AE42A6", "#883081", "#4B5251", "#212323", "#111313"], ["#1E2925", "#121715", "#090C0A", "#5AAA88", "#3F8366", "#2A5B46", "#DA8CD3", "#CD51C3", "#B22EA8", "#A29FA8", "#DAD7CE", "#EAE9E4"]],
    ["500", "Polar Heather (#A89AAE) | Deep Sapphire (#273E5C)", ["#F8F7F8", "#EEECEE", "#DBD6DB", "#39577D", "#273E5C", "#18283D", "#C06E68", "#AE4942", "#883630", "#4C4F5B", "#222328", "#121316"], ["#1C232B", "#111418", "#080A0C", "#4D7BB7", "#345B8E", "#223E63", "#DA918C", "#CD5951", "#B2372E", "#9D96A3", "#D2C9C6", "#E4DFDE"]],
    ["501", "Vintage Mustard (#C49A42) | Dusty Navy (#394D65)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#4E6683", "#394D65", "#283749", "#C06C68", "#AE4742", "#883430", "#51535E", "#25262B", "#141518"], ["#1F2329", "#121417", "#090A0B", "#5D7FA7", "#425E80", "#2C4059", "#DA908C", "#CD5751", "#B2352E", "#A2968D", "#DAC9A5", "#EADFC7"]],
    ["502", "Antique Rose (#BD858B) | Olive Brown (#62513D)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#7F6B53", "#62513D", "#463A2B", "#68BCC0", "#42A9AE", "#308488", "#5C5553", "#2A2625", "#171514"], ["#282420", "#171512", "#0B0A09", "#A18563", "#7B6347", "#554430", "#8CD6DA", "#51C8CD", "#2EADB2", "#A1929C", "#D8C3BB", "#E9DAD7"]],
    ["503", "Faded Denim (#6E879C) | Burnt Sienna (#A75D43)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#874F3B", "#663929", "#47261B", "#66C2AC", "#40B095", "#2E8974", "#5D4E4D", "#2A2322", "#171312"], ["#2B201C", "#181310", "#0C0908", "#BB6749", "#914A31", "#653220", "#8BDBC7", "#4FCFB0", "#2CB494", "#91929F", "#C1C3C0", "#D7DADA"]],
    ["504", "Old Olive (#77734F) | Powder Rose (#E5C6C5)", ["#F9F6F6", "#F1EAE9", "#E2D2D0", "#948F65", "#77734F", "#5C593C", "#689DC0", "#4283AE", "#306588", "#625E58", "#2E2C28", "#1A1916"], ["#272720", "#161613", "#0B0B09", "#9D9867", "#77734A", "#524F32", "#8CBADA", "#519ACD", "#2E7CB2", "#A99FA7", "#E4D6CD", "#F1E8E3"]],
    ["505", "Retro Coral (#D77F6A) | Deep Teal (#315B5B)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#457A7A", "#315B5B", "#203E3E", "#C06894", "#AE4278", "#88305C", "#4F575B", "#232729", "#131616"], ["#1E2929", "#121717", "#090C0C", "#5AAAAA", "#3F8282", "#2A5A5A", "#DA8CB3", "#CD518F", "#B22E70", "#A69195", "#E0C1B1", "#EED9CF"]],
    ["506", "Vintage Mauve (#9C788D) | Antique Cream (#E9DCC5)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#6E5363", "#523C49", "#382831", "#70C068", "#4CAE42", "#388830", "#584F56", "#282326", "#161315"], ["#262124", "#161315", "#0B090A", "#966E86", "#725064", "#4F3645", "#93DA8C", "#5CCD51", "#3AB22E", "#AAA3A7", "#E6DDCD", "#F2EDE3"]],
    ["507", "Faded Terracotta (#B77A61) | Dusty Sage (#A0AA91)", ["#F7F8F7", "#EDEEEC", "#D9DBD6", "#825340", "#623C2D", "#44281D", "#68C0AD", "#42AE96", "#308874", "#5C4F4E", "#2A2323", "#171312"], ["#2A211D", "#181311", "#0C0908", "#B46D50", "#8B4F37", "#613524", "#8CDAC9", "#51CDB2", "#2EB296", "#9B999D", "#D0CEBD", "#E2E2D8"]],
    ["508", "Retro Blue (#52738B) | Warm Sand (#DCC7A8)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#4A6478", "#354A5A", "#23323E", "#C0686E", "#AE4249", "#883036", "#50535B", "#242529", "#131416"], ["#1F2428", "#121517", "#090A0B", "#6087A4", "#44657E", "#2D4557", "#DA8C91", "#CD515A", "#B22E38", "#A79FA2", "#E2D6C4", "#F0E9DD"]],
    ["509", "Antique Plum (#76566E) | Muted Gold (#C2A36A)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#926D89", "#76566E", "#5C4256", "#7EC068", "#5DAE42", "#468830", "#625660", "#2E282D", "#1A1619"], ["#272125", "#161315", "#0B090B", "#976D8D", "#724F6A", "#4F3549", "#A1DA8C", "#73CD51", "#53B22E", "#A29895", "#DACCB1", "#EAE1CF"]],
    ["510", "Vintage Moss (#78866C) | Old Rose (#C48B8C)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#606A58", "#474F40", "#30362B", "#6B68C0", "#4642AE", "#333088", "#555453", "#262625", "#151514"], ["#242622", "#141513", "#0A0B0A", "#819074", "#606D55", "#424B3A", "#8F8CDA", "#5651CD", "#342EB2", "#A2939C", "#DAC4BC", "#EADBD7"]],
    ["511", "Retro Burgundy (#793D4B) | Pale Mustard (#E4CB85)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#985162", "#793D4B", "#5C2C37", "#68C080", "#42AE5F", "#308848", "#634F57", "#2E2427", "#1A1316"], ["#2A1E21", "#171113", "#0C0909", "#AE566A", "#863C4D", "#5D2834", "#8CDAA1", "#51CD72", "#2EB252", "#A9A09B", "#E4D8BA", "#F1E9D5"]],
    ["512", "Faded Emerald (#4D7964) | Antique Peach (#E6BBA7)", ["#FAF6F5", "#F3EBE8", "#E6D3CC", "#63967E", "#4D7964", "#3A5E4D", "#C068BE", "#AE42AB", "#883085", "#56605E", "#282D2B", "#161918"], ["#202824", "#121614", "#090B0A", "#65A083", "#487A62", "#305543", "#DA8CD8", "#CD51CA", "#B22EAF", "#A99DA1", "#E5D3C4", "#F2E6DD"]],
    ["513", "Dusty Copper (#A76D55) | Vintage Blue (#718BA0)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#7E5544", "#5F3E30", "#412A20", "#68C0AE", "#42AE98", "#308876", "#5B4F4F", "#292323", "#171313"], ["#2A211E", "#171311", "#0C0A09", "#AD7058", "#85523D", "#5D3828", "#8CDAC9", "#51CDB3", "#2EB297", "#9293A0", "#C2C4C2", "#D8DBDB"]],
    ["514", "Old Lavender (#9B8AA7) | Deep Olive (#55583C)", ["#F7F7F8", "#EDECEF", "#D8D6DD", "#717552", "#55583C", "#3B3D29", "#688AC0", "#426CAE", "#305288", "#595752", "#282725", "#161514"], ["#262720", "#161613", "#0B0B09", "#959B69", "#71764C", "#4E5233", "#8CA9DA", "#5180CD", "#2E60B2", "#9A93A1", "#CEC4C4", "#E1DBDD"]],
    ["515", "Retro Brick (#A84F3F) | Pale Sage (#C6CDB2)", ["#F8F8F6", "#EEEFEB", "#DBDDD4", "#8A4538", "#683127", "#482019", "#63C5A3", "#3CB48A", "#2B8D6B", "#5E4C4C", "#2A2222", "#181212"], ["#2C1E1C", "#191110", "#0C0908", "#BF5946", "#943E2E", "#67291D", "#88DDC0", "#4BD3A4", "#28B987", "#A3A0A4", "#DBD8C7", "#EBEADF"]],
    ["516", "Vintage Cocoa (#80614E) | Powder Blue (#B9CEDB)", ["#F6F8F8", "#EAEEF0", "#D2DBDF", "#9D7A64", "#80614E", "#654B3B", "#68C0B6", "#42AEA1", "#30887D", "#655957", "#302928", "#1B1716"], ["#28231F", "#171412", "#0B0A09", "#A27A62", "#7C5A46", "#563D2F", "#8CDAD0", "#51CDBD", "#2EB2A1", "#A0A0AC", "#D7D8D3", "#E8EAE8"]],
    ["517", "Antique Teal (#4D7C7B) | Soft Marigold (#E6C67C)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#639998", "#4D7C7B", "#3A6160", "#C06896", "#AE427A", "#88305E", "#566164", "#282D2F", "#161A1A"], ["#202828", "#121716", "#090B0B", "#63A1A0", "#477B7A", "#305555", "#DA8CB4", "#CD5191", "#B22E73", "#A99F99", "#E5D6B7", "#F2E8D3"]],
    ["518", "Faded Berry (#985E70) | Muted Mint (#B8D0C3)", ["#F6F8F7", "#EBEFED", "#D4DDD9", "#764C59", "#583741", "#3C252C", "#68C079", "#42AE57", "#308841", "#594D54", "#282325", "#161314"], ["#281F22", "#171214", "#0B090A", "#A16376", "#7B4757", "#55303B", "#8CDA9B", "#51CD69", "#2EB248", "#A0A1A7", "#D7D9CC", "#E8EBE3"]],
    ["519", "Old Denim (#526A80) | Dusty Apricot (#D9A98E)", ["#F9F7F5", "#F2ECE8", "#E4D6CD", "#69849C", "#526A80", "#3F5365", "#C06869", "#AE4244", "#883032", "#585C65", "#292B30", "#17181B"], ["#202428", "#121416", "#090A0B", "#64839F", "#486279", "#304354", "#DA8C8E", "#CD5155", "#B22E33", "#A7999C", "#E1CDBC", "#EFE2D7"]],
    ["520", "Retro Forest (#46664D) | Pale Rose (#E1C5C6)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#5C8365", "#46664D", "#334B38", "#A768C0", "#8F42AE", "#6F3088", "#545A57", "#272928", "#151716"], ["#202722", "#131613", "#090B0A", "#699B74", "#4C7655", "#33523A", "#C38CDA", "#A951CD", "#8C2EB2", "#A89FA8", "#E3D6CD", "#F1E8E4"]],
    ["521", "Vintage Clay (#B77F69) | Deep Petrol (#31515B)", ["#F9F7F6", "#F1ECEA", "#E1D6D1", "#456D7A", "#31515B", "#20373E", "#C0687F", "#AE425E", "#883047", "#4F555B", "#232629", "#131516"], ["#1E2729", "#121617", "#090B0C", "#5A97AA", "#3F7282", "#2A4F5A", "#DA8CA0", "#CD5171", "#B22E50", "#A09195", "#D6C1B1", "#E7D9CF"]],
    ["522", "Antique Gold (#B99A58) | Dusty Plum (#806A82)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#68586A", "#4D404F", "#352B36", "#A0C068", "#86AE42", "#678830", "#565058", "#272427", "#151315"], ["#252226", "#151315", "#0B0A0B", "#8D758F", "#6A566C", "#493A4A", "#BADA8C", "#9ACD51", "#7CB22E", "#A09692", "#D7C9AC", "#E8DFCB"]],
    ["523", "Faded Rosewood (#A46E70) | Muted Teal (#6F9690)", ["#F7F8F8", "#ECEFEE", "#D6DDDA", "#764C4E", "#583738", "#3C2525", "#68C092", "#42AE75", "#30885A", "#594D51", "#282324", "#161313"], ["#282020", "#171212", "#0B0909", "#A06366", "#7A4749", "#542F31", "#8CDAB0", "#51CD8A", "#2EB26B", "#91959D", "#C1C8BD", "#D8DED8"]],
    ["524", "Retro Sage (#929B7D) | Burnt Brown (#6D4937)", ["#F8F8F7", "#EEEEEC", "#DBDBD6", "#8C614B", "#6D4937", "#503426", "#68C0B2", "#42AE9C", "#308879", "#5F5251", "#2C2524", "#191414"], ["#2A221E", "#171311", "#0C0A09", "#AE7456", "#86553C", "#5D3A28", "#8CDACC", "#51CDB8", "#2EB29C", "#989699", "#CBC9B7", "#DFDFD4"]],
    ["525", "Old Cobalt (#3E5E86) | Antique Pink (#D7A7A8)", ["#F9F6F6", "#F1E9EA", "#E2D0D2", "#5277A5", "#3E5E86", "#2E4868", "#C06D68", "#AE4842", "#883530", "#525867", "#262930", "#14171B"], ["#1D232A", "#111418", "#090A0C", "#527CB3", "#385C8A", "#253F60", "#DA918C", "#CD5951", "#B2372E", "#A699A2", "#E0CDC4", "#EEE2DD"]],
    ["526", "Vintage Apricot (#D6A17F) | Deep Moss (#485A40)", ["#F9F7F5", "#F2ECE8", "#E4D6CD", "#607657", "#485A40", "#32402C", "#7968C0", "#5742AE", "#413088", "#555753", "#272725", "#151614"], ["#232721", "#141613", "#0A0B09", "#7A996C", "#5A744E", "#3D5035", "#9A8CDA", "#6851CD", "#472EB2", "#A69799", "#E0CBB8", "#EEE0D4"]],
    ["527", "Antique Mauve (#A18191) | Dusty Mustard (#B99B5A)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#6E5460", "#523D47", "#382930", "#68C069", "#42AE44", "#308832", "#584F55", "#282326", "#161315"], ["#262124", "#161314", "#0B0A0A", "#956F82", "#715161", "#4E3742", "#8CDA8C", "#51CD51", "#2EB22E", "#A09692", "#D7C9AD", "#E8DFCC"]],
    ["528", "Faded Pine (#5D7864) | Warm Rose (#D9B0A8)", ["#F9F6F6", "#F1EBE9", "#E2D4D0", "#76927D", "#5D7864", "#485F4E", "#AB68C0", "#9442AE", "#733088", "#5B605E", "#2A2D2C", "#181918"], ["#212623", "#131614", "#0A0B0A", "#72937A", "#536F5A", "#384D3D", "#C68CDA", "#AE51CD", "#912EB2", "#A79AA2", "#E1D0C4", "#EFE3DD"]],
    ["529", "Retro Plum (#754E73) | Pale Ochre (#DCC48D)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#92648F", "#754E73", "#5A3B59", "#8FC068", "#72AE42", "#578830", "#625462", "#2E262E", "#1A151A"], ["#272027", "#161316", "#0B090B", "#9C689A", "#774B75", "#523251", "#AFDA8C", "#89CD51", "#6AB22E", "#A79E9C", "#E2D6BC", "#F0E8D7"]],
    ["530", "Vintage Slate (#667B83) | Old Ivory (#E8DDC8)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#56656C", "#3F4B50", "#2A3337", "#C0687A", "#AE4258", "#883042", "#525358", "#252527", "#141416"], ["#212526", "#131516", "#0A0A0B", "#728993", "#53676F", "#38474D", "#DA8C9D", "#CD516C", "#B22E4B", "#AAA3A8", "#E5DDCE", "#F2EDE4"]],
    ["531", "Antique Fern (#819273) | Dusty Coral (#C98576)", ["#F9F6F6", "#F1EAE9", "#E2D2D0", "#606C56", "#47503F", "#30372A", "#6A68C0", "#4542AE", "#333088", "#555453", "#262625", "#151514"], ["#232621", "#141613", "#0A0B0A", "#819372", "#606F53", "#424D38", "#8E8CDA", "#5551CD", "#332EB2", "#A39298", "#DCC3B5", "#EBDAD2"]],
    ["532", "Faded Navy (#435A70) | Muted Peach (#E2BBA5)", ["#F9F7F5", "#F2ECE8", "#E4D6CD", "#58748E", "#435A70", "#314354", "#C06869", "#AE4243", "#883031", "#545761", "#26282D", "#151619"], ["#1F2428", "#121417", "#090A0B", "#6183A3", "#45627D", "#2E4357", "#DA8C8D", "#CD5153", "#B22E31", "#A89DA1", "#E3D3C3", "#F1E6DC"]],
    ["533", "Old Burgundy (#774653) | Antique Sage (#A4AA8C)", ["#F8F8F7", "#EEEFEC", "#DADDD6", "#955B6B", "#774653", "#5B343E", "#68C07C", "#42AE5B", "#308844", "#625259", "#2E2529", "#1A1416"], ["#281F22", "#171213", "#0B090A", "#A46072", "#7E4453", "#572D38", "#8CDA9F", "#51CD6F", "#2EB24E", "#9C999C", "#D1CEBC", "#E3E2D7"]],
    ["534", "Retro Copper (#B36E4D) | Faded Lavender (#B5A4BB)", ["#F8F7F8", "#EEECEF", "#DAD6DD", "#85543D", "#643D2B", "#45291C", "#68C0B0", "#42AE9A", "#308878", "#5D4F4E", "#2A2323", "#171312"], ["#2B211D", "#181311", "#0C0A08", "#B76F4D", "#8E5134", "#633722", "#8CDACC", "#51CDB7", "#2EB29B", "#9F98A5", "#D6CCCA", "#E7E1E1"]],
    ["535", "Vintage Olive (#8A835B) | Dusty Blue (#8196A6)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#736E4F", "#565239", "#3B3826", "#68A0C0", "#4287AE", "#306888", "#595551", "#282624", "#161514"], ["#272620", "#161613", "#0B0B09", "#9D9567", "#78714A", "#534E32", "#8CBFDA", "#51A2CD", "#2E85B2", "#9595A1", "#C6C8C3", "#DBDEDD"]],
    ["536", "Antique Teak (#80604A) | Pale Mint (#D0DDD0)", ["#F7F8F7", "#ECEFEC", "#D6DDD6", "#9E795F", "#80604A", "#644A38", "#68C0B8", "#42AEA4", "#308880", "#655956", "#302928", "#1B1716"], ["#28231F", "#171412", "#0B0A09", "#A67B5F", "#7F5B43", "#583E2D", "#8CDAD1", "#51CDC0", "#2EB2A5", "#A5A3AA", "#DEDDD0", "#EDEDE6"]],
    ["537", "Retro Rose (#C27E87) | Deep Forest (#3B5B47)", ["#F9F6F6", "#F1EAEB", "#E1D1D3", "#517860", "#3B5B47", "#284031", "#B568C0", "#A042AE", "#7C3088", "#515755", "#252726", "#141615"], ["#202823", "#121614", "#090B0A", "#669F7B", "#49795B", "#31543E", "#D08CDA", "#BD51CD", "#A12EB2", "#A2909B", "#DAC0BA", "#EAD8D6"]],
    ["538", "Faded Turquoise (#73A5A0) | Antique Brown (#684C3D)", ["#F6F8F8", "#EBEFEF", "#D4DDDD", "#866452", "#684C3D", "#4C372B", "#68C0B2", "#42AE9D", "#30887A", "#5E5353", "#2B2625", "#181514"], ["#28221F", "#171412", "#0B0A09", "#A47760", "#7E5844", "#573C2D", "#8CDACD", "#51CDB9", "#2EB29D", "#9298A0", "#C2CCC2", "#D8E1DB"]],
    ["539", "Vintage Heather (#89738C) | Old Cream (#E7DDC9)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#685869", "#4D404E", "#342B35", "#9BC068", "#80AE42", "#628830", "#565057", "#272427", "#151315"], ["#252225", "#151315", "#0B0A0B", "#8C758F", "#69566C", "#483A4A", "#BDDA8C", "#A0CD51", "#82B22E", "#A9A3A8", "#E5DDCE", "#F2EDE4"]],
    ["540", "Dusty Maroon (#8B5360) | Muted Gold (#C4A66A)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#774A55", "#59353E", "#3D232A", "#68C07E", "#42AE5D", "#308846", "#5A4D53", "#282225", "#161214"], ["#281F21", "#171213", "#0B090A", "#A36170", "#7D4552", "#572E38", "#8CDAA1", "#51CD72", "#2EB252", "#A29895", "#DACCB1", "#EAE1CF"]],
    ["541", "Retro Moss (#73815E) | Faded Coral (#D48D7D)", ["#F9F6F5", "#F2EAE8", "#E4D2CD", "#646F53", "#4A533C", "#323928", "#6872C0", "#424EAE", "#303A88", "#565552", "#272625", "#151514"], ["#242721", "#151613", "#0A0B09", "#86976D", "#64724F", "#444F35", "#8C93DA", "#515DCD", "#2E3BB2", "#A69399", "#DFC5B7", "#EEDCD4"]],
    ["542", "Antique Blue Gray (#748A98) | Burnt Orange (#B86C3E)", ["#F7F7F8", "#ECEDEF", "#D6D8DD", "#8D5635", "#6B3F24", "#4A2A17", "#5DCABD", "#36B9AA", "#269184", "#5F504C", "#2B2322", "#181312"], ["#2D221B", "#191310", "#0C0A08", "#C37241", "#98532A", "#6A381A", "#85E0D5", "#46D8C5", "#23BEAA", "#92939E", "#C2C4BF", "#D9DBDA"]],
    ["543", "Vintage Wine (#754457) | Pale Pistachio (#D7D9B5)", ["#F8F8F6", "#F0F0EA", "#DFDFD2", "#935970", "#754457", "#593241", "#68C072", "#42AE4E", "#30883A", "#62515A", "#2E2529", "#1A1417"], ["#281F23", "#171214", "#0B090A", "#A55E7A", "#7E435A", "#572D3D", "#8CDA95", "#51CD5F", "#2EB23D", "#A6A3A4", "#E0DCC8", "#EEECE0"]],
    ["544", "Faded Clay (#B9846D) | Dusty Indigo (#5C6284)", ["#F9F7F6", "#F1ECEA", "#E1D6D1", "#515571", "#3B3E54", "#282A3A", "#C08968", "#AE6B42", "#885130", "#514F59", "#252328", "#141316"], ["#212127", "#131316", "#090A0B", "#6A729A", "#4D5375", "#343851", "#DAA78C", "#CD7C51", "#B25C2E", "#A09296", "#D7C2B2", "#E8DAD0"]],
    ["545", "Retro Eucalyptus (#799B89) | Antique Rose (#C99798)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#546E60", "#3D5247", "#293830", "#BE68C0", "#AB42AE", "#853088", "#525555", "#252626", "#141515"], ["#212624", "#131614", "#0A0B0A", "#6F9581", "#517160", "#374E42", "#D78CDA", "#C951CD", "#AE2EB2", "#A3959E", "#DCC8BF", "#EBDEDA"]],
    ["546", "Vintage Walnut (#775B49) | Pale Blue (#CBD9E1)", ["#F6F8F8", "#EBEEF0", "#D3DADF", "#94745F", "#775B49", "#5C4536", "#68C0B6", "#42AEA2", "#30887E", "#625756", "#2E2827", "#1A1615"], ["#28231F", "#171412", "#0B0A09", "#A27B62", "#7C5B46", "#563E2F", "#8CDAD1", "#51CDBF", "#2EB2A3", "#A4A3AD", "#DCDCD5", "#ECECEA"]],
    ["547", "Old Teal (#4D7774) | Mustard Cream (#E7D29C)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#639490", "#4D7774", "#3A5C5A", "#C0689B", "#AE4280", "#883062", "#565F62", "#282C2E", "#16191A"], ["#202827", "#121616", "#090B0B", "#669F9A", "#497975", "#315451", "#DA8CB9", "#CD5199", "#B22E7B", "#A9A19F", "#E5DAC0", "#F2EBDA"]],
    ["548", "Antique Violet (#8D7697) | Burnt Sienna (#A45E45)", ["#F8F7F8", "#EEECEE", "#DBD6DB", "#86503C", "#653A2A", "#46271B", "#66C1AC", "#41AE95", "#2F8873", "#5D4E4D", "#2A2322", "#171312"], ["#2B201C", "#181311", "#0C0908", "#B8684B", "#8E4B33", "#633221", "#8CDAC7", "#51CDAF", "#2EB292", "#978F9E", "#CABEBF", "#DED7D9"]],
    ["549", "Retro Sand (#C6A77D) | Deep Burgundy (#633746)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#814C5E", "#633746", "#462631", "#68C076", "#42AE53", "#30883E", "#5D4D55", "#2A2326", "#171315"], ["#291F22", "#171214", "#0C090A", "#A85C76", "#814157", "#5A2B3B", "#8CDA98", "#51CD64", "#2EB243", "#A39999", "#DBCDB7", "#EBE2D4"]],
    ["550", "Faded Emerald (#59816A) | Dusty Lilac (#B7A7C5)", ["#F7F6F8", "#EDEBEF", "#D9D4DD", "#50725E", "#3A5545", "#273A2F", "#B868C0", "#A442AE", "#803088", "#515655", "#252626", "#141515"], ["#202723", "#131614", "#090B0A", "#699A7F", "#4C755E", "#335140", "#D58CDA", "#C551CD", "#AA2EB2", "#A099A7", "#D6CDCD", "#E7E2E3"]],
    ["551", "Neon Arctic (#38E8FF) | Carbon Black (#171A20)", ["#F5F9FA", "#E7F2F3", "#CBE4E6", "#535D6F", "#3C4453", "#282E39", "#C07568", "#AE5242", "#883D30", "#525159", "#252428", "#141416"], ["#212327", "#131416", "#090A0B", "#6D7B97", "#4F5B73", "#353E4F", "#DA998C", "#CD6651", "#B2452E", "#86A6B3", "#B0E0DE", "#CBF0F0"]],
    ["552", "Laser Violet (#A855F7) | Deep Navy (#121B36)", ["#F7F5FA", "#EDE7F3", "#D9CBE6", "#354B8D", "#24366B", "#17244A", "#CA795D", "#B95736", "#914126", "#4B4D5F", "#22222B", "#121218"], ["#1B1F2D", "#101219", "#08090C", "#4061C4", "#294599", "#1A2E6B", "#E19B83", "#D96A44", "#BE4921", "#9D88B1", "#D2B4DC", "#E4CFEE"]],
    ["553", "Hyper Lime (#B7FF00) | Dark Graphite (#262A30)", ["#F8FAF5", "#F0F3E7", "#DFE6CB", "#3D434C", "#262A30", "#121417", "#C07168", "#AE4D42", "#883930", "#4B4A4F", "#211F22", "#111012"], ["#222326", "#131415", "#0A0A0B", "#737F92", "#545E6E", "#39404C", "#DA958C", "#CD5F51", "#B23D2E", "#A0AA80", "#D6E792", "#E7F5B8"]],
    ["554", "Electric Coral (#FF5263) | Midnight Teal (#103A40)", ["#FAF5F5", "#F3E7E8", "#E6CBCD", "#2C8A96", "#1D6872", "#12484F", "#D45384", "#C62965", "#9B1C4C", "#495B61", "#21292C", "#111718"], ["#1A2B2E", "#0F181A", "#080C0D", "#33BDD1", "#1E93A4", "#126773", "#EA7BA4", "#E83678", "#CF1258", "#AE8894", "#ECB3AF", "#F7CFCE"]],
    ["555", "Cyber Pink (#FF4FA3) | Deep Indigo (#25204A)", ["#FAF5F7", "#F3E7ED", "#E6CBD9", "#39326B", "#25204A", "#14112B", "#C09F68", "#AE8542", "#886730", "#4B4756", "#211F25", "#111014"], ["#1E1D2B", "#121118", "#09080C", "#5A4EB6", "#3F358D", "#2A2262", "#DABB8C", "#CD9D51", "#B27F2E", "#AE87A1", "#ECB2C2", "#F7CEDC"]],
    ["556", "Plasma Blue (#367BFF) | Obsidian (#15171C)", ["#F5F6FA", "#E7EBF3", "#CBD4E6", "#545B6E", "#3D4352", "#292D38", "#C07B68", "#AE5942", "#884330", "#525158", "#252428", "#141316"], ["#212326", "#131416", "#0A0A0B", "#6F7A95", "#515A71", "#373D4E", "#DA9D8C", "#CD6C51", "#B24B2E", "#8690B3", "#B0C0DE", "#CBD8F0"]],
    ["557", "Neon Tangerine (#FF7900) | Dark Forest (#17372B)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#3C866A", "#2A654F", "#1B4636", "#C166B5", "#AE41A0", "#882F7C", "#4D5A58", "#222827", "#121615"], ["#1C2B26", "#111815", "#080C0B", "#4CB98F", "#338F6C", "#21644A", "#DA8CD0", "#CD51BE", "#B22EA2", "#AE8F80", "#ECBF92", "#F7D7B8"]],
    ["558", "Digital Mint (#00F0B5) | Dark Plum (#38233F)", ["#F5FAF8", "#E7F3F0", "#CBE6DF", "#54375E", "#38233F", "#1E1222", "#AAC068", "#93AE42", "#728830", "#504853", "#231F24", "#131013"], ["#261F29", "#161217", "#0B090C", "#955CA8", "#714181", "#4E2B5A", "#C6DA8C", "#AECD51", "#91B22E", "#7BA7A4", "#A0E3C8", "#BFF2E0"]],
    ["559", "Ultraviolet (#8F00FF) | Carbon Gray (#24242B)", ["#F8F5FA", "#EEE7F3", "#DBCBE6", "#595969", "#41414E", "#2C2C35", "#C09468", "#AE7842", "#885C30", "#535057", "#252427", "#141315"], ["#222225", "#141415", "#0A0A0B", "#76768E", "#57576B", "#3B3B4A", "#DAB38C", "#CD8F51", "#B2702E", "#9877B3", "#CA9BDE", "#DFBDF0"]],
    ["560", "Electric Rose (#FF3D81) | Dark Sapphire (#162B50)", ["#FAF5F6", "#F3E7EB", "#E6CBD4", "#244175", "#162B50", "#0B172D", "#D26857", "#C3422D", "#99301F", "#474A58", "#202026", "#101114"], ["#1A212E", "#0F131A", "#08090D", "#386DCD", "#224FA0", "#153570", "#E78D7E", "#E3533B", "#CA3117", "#AE839A", "#ECADB8", "#F7CAD4"]],
    ["561", "Acid Yellow (#D4FF00) | Midnight Green (#123A30)", ["#F9FAF5", "#F1F3E7", "#E2E6CB", "#329078", "#226D5A", "#164C3E", "#CD5BB1", "#BD339B", "#942478", "#4A5C5B", "#212A29", "#121716"], ["#1A2D28", "#101917", "#080D0B", "#3CC8A4", "#269C7E", "#186D57", "#E481CC", "#DD40B7", "#C31D9B", "#A6AA80", "#DFE792", "#EEF5B8"]],
    ["562", "Laser Cyan (#00D9FF) | Deep Burgundy (#441E30)", ["#F5F9FA", "#E7F2F3", "#CBE4E6", "#653049", "#441E30", "#250F19", "#68C06A", "#42AE45", "#308833", "#54464F", "#241F22", "#131012"], ["#2B1D23", "#181114", "#0C080A", "#B54F80", "#8C365F", "#622341", "#8CDA8E", "#51CD54", "#2EB232", "#7BA3B3", "#A0DCDE", "#BFECF0"]],
    ["563", "Neon Peach (#FF9770) | Dark Violet (#31203F)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#4B335F", "#31203F", "#191021", "#BCC068", "#A9AE42", "#848830", "#4F4753", "#221F23", "#121013"], ["#241E2A", "#151117", "#0A090C", "#8658AD", "#643D85", "#45285D", "#D6DA8C", "#C7CD51", "#ACB22E", "#AE9596", "#ECC8B3", "#F7DED1"]],
    ["564", "Hyper Blue (#246BFD) | Deep Brown (#34251E)", ["#F5F6FA", "#E7EBF3", "#CBD4E6", "#533D32", "#34251E", "#17100D", "#68C0B0", "#42AE9A", "#308878", "#4F484A", "#221F20", "#121011"], ["#28221F", "#171412", "#0B0A09", "#A6755F", "#7F5643", "#583A2D", "#8CDACB", "#51CDB6", "#2EB29A", "#828DB3", "#AABBDE", "#C7D4F0"]],
    ["565", "Cyber Green (#00E676) | Dark Slate (#26343C)", ["#F5FAF7", "#E7F3ED", "#CBE6D9", "#3B4F5A", "#26343C", "#141C20", "#C06874", "#AE4251", "#88303C", "#4B4C52", "#212123", "#111113"], ["#202528", "#121516", "#090A0B", "#658AA0", "#48687A", "#304755", "#DA8C96", "#CD5162", "#B22E41", "#7BA598", "#A0E0B5", "#BFEFD2"]],
    ["566", "Electric Magenta (#F000B8) | Midnight Charcoal (#1A1D24)", ["#FAF5F8", "#F3E7F0", "#E6CBDF", "#535B6F", "#3C4353", "#282D39", "#C07968", "#AE5742", "#884130", "#525159", "#252428", "#141316"], ["#212327", "#131416", "#090A0B", "#6D7A97", "#4F5A73", "#353D4F", "#DA9B8C", "#CD6951", "#B2482E", "#AB77A5", "#E89BC9", "#F4BDE1"]],
    ["567", "Plasma Orange (#FF6D24) | Dark Ocean (#12374A)", ["#FAF6F5", "#F3EBE7", "#E6D4CB", "#1F5470", "#12374A", "#081C26", "#D65267", "#C82841", "#9D1B2F", "#464D56", "#1F2124", "#101114"], ["#1A272E", "#0F161A", "#080B0D", "#329CD3", "#1D77A5", "#115274", "#EB798C", "#E93452", "#CF1030", "#AE8D87", "#ECBB9C", "#F7D5C0"]],
    ["568", "Neon Lavender (#C77DFF) | Black Olive (#252B20)", ["#F8F5FA", "#EEE7F3", "#DBCBE6", "#5F6E54", "#46523D", "#2F3829", "#6E68C0", "#4A42AE", "#373088", "#545553", "#262625", "#151514"], ["#232621", "#141613", "#0A0B0A", "#80956F", "#5F7151", "#414E37", "#918CDA", "#5951CD", "#372EB2", "#A390B3", "#DBC0DE", "#EBD8F0"]],
    ["569", "Laser Turquoise (#00D5C0) | Dark Wine (#3F1E2B)", ["#F5FAF9", "#E7F3F2", "#CBE6E4", "#603043", "#3F1E2B", "#200F16", "#68C071", "#42AE4D", "#308839", "#52464E", "#231F21", "#131012"], ["#2A1D22", "#181114", "#0C090A", "#B15279", "#883959", "#5E253C", "#8CDA93", "#51CD5D", "#2EB23B", "#7BA2A6", "#A0DBCB", "#BFECE2"]],
    ["570", "Bright Lemon (#EFFF00) | Deep Plum (#3B2341)", ["#FAFAF5", "#F3F3E7", "#E6E6CB", "#583760", "#3B2341", "#201224", "#A5C068", "#8DAE42", "#6D8830", "#514854", "#231F24", "#131013"], ["#271E29", "#161217", "#0B090C", "#9A5AAA", "#753F82", "#512A5A", "#C2DA8C", "#A7CD51", "#8AB22E", "#ABAA80", "#E7E792", "#F4F5B8"]],
    ["571", "Cyber Blue (#00A3FF) | Dark Espresso (#2A201C)", ["#F5F8FA", "#E7EFF3", "#CBDDE6", "#73594F", "#564139", "#3B2C26", "#68C0AD", "#42AE96", "#308874", "#595051", "#282424", "#161314"], ["#272220", "#161413", "#0B0A09", "#9C7668", "#77574B", "#523B32", "#8CDAC7", "#51CDB0", "#2EB294", "#7B98B3", "#A0CCDE", "#BFE1F0"]],
    ["572", "Neon Red (#FF304F) | Deep Forest (#173B2D)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#285D48", "#173B2D", "#0A1A14", "#C464B9", "#B23EA5", "#8B2D81", "#474E4E", "#1F2121", "#101111"], ["#1C2C25", "#101815", "#080C0B", "#48BC8F", "#30926C", "#1F664A", "#DB8AD2", "#D04EC1", "#B62BA6", "#AE8190", "#ECA9A9", "#F7C7C9"]],
    ["573", "Hyper Pink (#FF65BD) | Dark Teal (#123B40)", ["#FAF5F8", "#F3E7EE", "#E6CBDB", "#205D65", "#123B40", "#071A1D", "#D15787", "#C22E68", "#98204F", "#464E53", "#1F2123", "#101112"], ["#1A2C2E", "#0F181A", "#080C0D", "#37BDCC", "#22929F", "#15666F", "#E77EA7", "#E23B7D", "#C8185D", "#AE8BA6", "#ECB9CA", "#F7D3E2"]],
    ["574", "Electric Amber (#FFC400) | Deep Indigo (#22274A)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#343B6B", "#22274A", "#13162B", "#C08968", "#AE6A42", "#885130", "#4A4956", "#212025", "#111114"], ["#1D1F2A", "#111218", "#08090C", "#525DB3", "#38428A", "#252C60", "#DAA98C", "#CD8051", "#B2602E", "#AE9E80", "#ECD692", "#F7E8B8"]],
    ["575", "Laser Green (#4DFF88) | Dark Maroon (#421D2A)", ["#F5FAF6", "#E7F3EB", "#CBE6D4", "#632F41", "#421D2A", "#230E16", "#68C075", "#42AE52", "#30883D", "#53464D", "#241E21", "#131012"], ["#2B1D22", "#181113", "#0C080A", "#B64E73", "#8C3554", "#612239", "#8CDA97", "#51CD63", "#2EB242", "#8BAA9B", "#B7E7BA", "#D0F5D6"]],
    ["576", "Plasma Purple (#B45EFF) | Charcoal Blue (#202D3C)", ["#F8F5FA", "#EEE7F3", "#DBCBE6", "#33465C", "#202D3C", "#10171E", "#C06B68", "#AE4642", "#883330", "#4A4B52", "#202023", "#111113"], ["#1E2329", "#121417", "#090A0C", "#5A7FAA", "#3F5E83", "#2A405B", "#DA908C", "#CD5751", "#B2352E", "#9F8AB3", "#D6B7DE", "#E7D1F0"]],
    ["577", "Neon Aqua (#00FFC6) | Dark Chocolate (#33241E)", ["#F5FAF9", "#E7F3F1", "#CBE6E2", "#78564A", "#5A3F35", "#3E2A23", "#68C0AC", "#42AE95", "#308874", "#5A5050", "#292324", "#161313"], ["#28221F", "#171312", "#0B0A09", "#A47460", "#7E5544", "#573A2D", "#8CDAC9", "#51CDB3", "#2EB297", "#7BAAA8", "#A0E7CD", "#BFF5E4"]],
    ["578", "Digital Orange (#FF8533) | Midnight Purple (#251A39)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#3C2C5A", "#251A39", "#100B1A", "#C0B368", "#AE9E42", "#887B30", "#4B4551", "#201E22", "#110F12"], ["#221D2A", "#131118", "#0A080C", "#7450B4", "#55378B", "#3A2461", "#DACE8C", "#CDBB51", "#B29F2E", "#AE928A", "#ECC3A1", "#F7DAC3"]],
    ["579", "Electric Blue (#2997FF) | Dark Moss (#26392C)", ["#F5F7FA", "#E7EDF3", "#CBD9E6", "#3C5644", "#26392C", "#131E17", "#B068C0", "#9A42AE", "#783088", "#4B4E4E", "#212122", "#111212"], ["#202722", "#131614", "#090B0A", "#689C79", "#4B7759", "#32523D", "#CB8CDA", "#B651CD", "#9A2EB2", "#8395B3", "#ACC8DE", "#C8DEF0"]],
    ["580", "Cyber Rose (#FF477E) | Deep Sapphire (#142C4A)", ["#FAF5F6", "#F3E7EB", "#E6CBD4", "#22446F", "#142C4A", "#091627", "#D25D56", "#C4352C", "#9A261E", "#464A56", "#1F2025", "#101114"], ["#1A232E", "#0F141A", "#080A0D", "#367ACE", "#215AA1", "#143D71", "#E8837D", "#E4433A", "#CB2016", "#AE8599", "#ECB0B7", "#F7CCD4"]],
    ["581", "Hyper Cyan (#00F5FF) | Dark Walnut (#30251E)", ["#F5FAFA", "#E7F3F3", "#CBE6E6", "#765D4C", "#584437", "#3C2E25", "#68C0B6", "#42AEA2", "#30887E", "#595151", "#282424", "#161413"], ["#282320", "#171412", "#0B0A09", "#A17B63", "#7B5B47", "#553E30", "#8CDAD0", "#51CDBE", "#2EB2A2", "#7BA8B3", "#A0E4DE", "#BFF3F0"]],
    ["582", "Neon Gold (#FFE600) | Dark Aubergine (#332039)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#4F3458", "#332039", "#190F1C", "#A9C068", "#92AE42", "#718830", "#4F4751", "#221F23", "#121012"], ["#261F29", "#161217", "#0B090B", "#955DA7", "#714280", "#4E2C59", "#C6DA8C", "#ADCD51", "#90B22E", "#AEA580", "#ECE092", "#F7EFB8"]],
    ["583", "Plasma Pink (#F72585) | Dark Pine (#173B30)", ["#FAF5F7", "#F3E7ED", "#E6CBD9", "#285D4D", "#173B30", "#0A1A15", "#C464B1", "#B23E9B", "#8B2D78", "#474E4F", "#1F2121", "#101111"], ["#1C2C27", "#101816", "#080C0B", "#48BC99", "#309274", "#1F6650", "#DB8ACC", "#D04EB7", "#B62B9B", "#AD7F9B", "#EAA6BA", "#F5C5D5"]],
    ["584", "Laser Peach (#FFAB91) | Midnight Blue (#192944)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#294067", "#192944", "#0C1523", "#C66E62", "#B54A3B", "#8D372A", "#484955", "#202024", "#101113"], ["#1B222C", "#101319", "#080A0C", "#4473BF", "#2D5494", "#1D3967", "#DE9287", "#D45B4A", "#BA3927", "#AE999D", "#ECCEBD", "#F7E2D8"]],
    ["585", "Electric Jade (#00D68F) | Dark Crimson (#491F30)", ["#F5FAF8", "#E7F3EF", "#CBE6DD", "#6A3148", "#491F30", "#29111B", "#68C070", "#42AE4C", "#308838", "#55474F", "#251F22", "#141012"], ["#2B1C22", "#181114", "#0C080A", "#B74D77", "#8E3458", "#63223C", "#8CDA93", "#51CD5D", "#2EB23B", "#7BA29D", "#A0DBBC", "#BFECD8"]],
    ["586", "Cyber Lavender (#B388FF) | Dark Steel (#252D36)", ["#F6F5FA", "#EBE7F3", "#D4CBE6", "#3B4653", "#252D36", "#12161B", "#C06A68", "#AE4542", "#883330", "#4B4B51", "#212022", "#111112"], ["#202427", "#131416", "#090A0B", "#69819B", "#4C6076", "#334252", "#DA8E8C", "#CD5451", "#B2322E", "#9F92B3", "#D5C4DE", "#E6DBF0"]],
    ["587", "Neon Coral (#FF5E57) | Deep Teal (#103E43)", ["#FAF5F5", "#F3E7E7", "#E6CBCB", "#1D6169", "#103E43", "#061C1F", "#D65287", "#C92768", "#9E1A4F", "#454F54", "#1F2123", "#101113"], ["#1A2C2E", "#0F181A", "#080C0D", "#30C4D4", "#1C98A5", "#106A73", "#EC79A7", "#EA337D", "#D00F5D", "#AE8A91", "#ECB7AC", "#F7D1CB"]],
    ["588", "Hyper Mint (#00FFAB) | Dark Brown (#33271F)", ["#F5FAF8", "#E7F3EF", "#CBE6DD", "#514034", "#33271F", "#17110D", "#68C0B7", "#42AEA3", "#30887F", "#4F494A", "#221F20", "#121011"], ["#28231F", "#171412", "#0B0A09", "#A27B62", "#7C5B46", "#563E2F", "#8CDAD1", "#51CDBF", "#2EB2A3", "#7BAAA2", "#A0E7C5", "#BFF5DE"]],
    ["589", "Plasma Yellow (#F7FF00) | Dark Cobalt (#1A2B50)", ["#FAFAF5", "#F3F3E7", "#E6E6CB", "#2A4173", "#1A2B50", "#0E182E", "#CB725D", "#BB4E35", "#923A26", "#484A58", "#202026", "#111114"], ["#1B202D", "#101319", "#08090D", "#3F69C6", "#284C9A", "#19336C", "#E29583", "#DB5F43", "#C13D20", "#ADAA80", "#EAE792", "#F5F5B8"]],
    ["590", "Digital Rose (#FF6F91) | Black Forest (#172E24)", ["#FAF5F6", "#F3E7EA", "#E6CBD2", "#447E65", "#305F4B", "#204133", "#C068BA", "#AE42A6", "#883081", "#4E5957", "#232827", "#131615"], ["#1E2A24", "#111715", "#090C0A", "#56AE88", "#3C8666", "#285D46", "#DA8CD4", "#CD51C4", "#B22EA9", "#AE8D9D", "#ECBCBD", "#F7D5D8"]],
    ["591", "Cotton Candy (#FFB8D1) | Baby Blue (#A7D8F0)", ["#F5F8FA", "#E7EFF3", "#CBDDE6", "#A1214E", "#7B1438", "#560B25", "#4ADE60", "#1ED239", "#13A529", "#634451", "#2D1E24", "#190F13"], ["#2E1A21", "#1A0F13", "#0D0809", "#DC2768", "#AC154B", "#790B32", "#76EE88", "#2FEE4B", "#0BD529", "#9DA2B0", "#D2DCDA", "#E4ECED"]],
    ["592", "Bubblegum Pink (#F7A8C9) | Soft Lilac (#D9C4F0)", ["#F7F5FA", "#EDE7F3", "#D9CBE6", "#A12156", "#7B143F", "#560B2A", "#4ADE57", "#1ED22D", "#13A51F", "#634453", "#2D1E25", "#190F14"], ["#2E1A22", "#1A0F14", "#0D080A", "#DC2773", "#AC1554", "#790B39", "#76EE80", "#2FEE3F", "#0BD51C", "#A79EB0", "#E1D6DA", "#EFE8ED"]],
    ["593", "Powder Peach (#FFD0B5) | Baby Mint (#B8E8D5)", ["#F5F9F8", "#E8F2EE", "#CDE4DB", "#A15021", "#7B3A14", "#56270B", "#4ADECA", "#1ED2BA", "#13A592", "#634E47", "#2D2320", "#191310"], ["#2E211A", "#1A130F", "#0D0A08", "#DC6927", "#AC4C15", "#79330B", "#76EEDE", "#2FEED4", "#0BD5B9", "#A0A6AB", "#D7E0D2", "#E8F0E7"]],
    ["594", "Pastel Lemon (#FFF1A8) | Soft Periwinkle (#BFC8EF)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#2C4096", "#1D2D72", "#121D4F", "#D47B53", "#C65A29", "#9B441C", "#494B61", "#21212C", "#111218"], ["#1A1D2E", "#0F111A", "#08090D", "#3350D1", "#1E37A4", "#122473", "#EA9E7B", "#E86E36", "#CF4D12", "#AEA7A2", "#ECE3C4", "#F7F2DD"]],
    ["595", "Baby Lavender (#D9C8F0) | Pale Coral (#FFC5B5)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#592E94", "#411F70", "#2C134E", "#D2C857", "#C3B72D", "#998F1F", "#534761", "#251F2C", "#141018"], ["#221A2E", "#140F1A", "#0A080D", "#7636CE", "#5721A1", "#3B1471", "#E8E07D", "#E4D73A", "#CBBD16", "#AE9FA4", "#ECD6C8", "#F7E8E0"]],
    ["596", "Soft Aqua (#B9E9E5) | Pink Champagne (#F2CED6)", ["#F5F9F9", "#E8F2F1", "#CDE4E2", "#952D44", "#711E30", "#4E1320", "#54D379", "#2BC457", "#1D9A41", "#60464F", "#2C1F23", "#181013"], ["#2E1A1E", "#1A0F12", "#0D0809", "#CF3558", "#A2203D", "#721328", "#7CE99A", "#38E568", "#15CB47", "#A0A6AE", "#D7E1D6", "#E8F0EA"]],
    ["597", "Pastel Pistachio (#D5E8B8) | Powder Rose (#EBC3D0)", ["#F8F9F5", "#EEF2E8", "#DBE4CD", "#8D3551", "#6B243B", "#4A1728", "#5DCA70", "#36B94D", "#269139", "#5F4852", "#2B2025", "#181114"], ["#2D1B21", "#191013", "#0C0809", "#C4406A", "#99294D", "#6B1A34", "#83E194", "#44D95F", "#21BE3E", "#A6A6A5", "#E0E0C9", "#EEF0E1"]],
    ["598", "Baby Blue (#B8DDF0) | Soft Apricot (#F8D0B5)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#27739B", "#195676", "#0F3B52", "#DB4E64", "#CE223D", "#A2162C", "#485663", "#20262C", "#111519"], ["#1A272E", "#0F161A", "#080B0D", "#2B9ED8", "#1878A9", "#0D5376", "#EE768A", "#EE2F4E", "#D50B2C", "#ADA1A4", "#EAD9C8", "#F6EBE0"]],
    ["599", "Lilac Cream (#E6D5F0) | Pale Mint (#C8E8D7)", ["#F6F9F7", "#E9F1ED", "#D0E2D9", "#6C378B", "#502669", "#371849", "#BAC761", "#A6B63A", "#818E2A", "#57495F", "#27202B", "#161118"], ["#261B2C", "#161019", "#0B080C", "#9343C1", "#6F2C96", "#4D1C69", "#D3DE86", "#C3D548", "#A7BA26", "#A3A6AB", "#DCE0D2", "#EBF0E7"]],
    ["600", "Pastel Peach (#FFD5C2) | Baby Lavender (#D8C8ED)", ["#FDE4D8", "#FFD5C2", "#FFB999", "#5B338F", "#43236C", "#2D164B", "#CBC45D", "#BBB335", "#928C26", "#544860", "#26202B", "#141118"], ["#221B2D", "#141019", "#0A080D", "#793EC5", "#592899", "#3C196B", "#E2DB83", "#DAD043", "#C0B520", "#AEA2A7", "#ECDBCC", "#F7ECE3"]],
    ["601", "Soft Butter (#FFF0B5) | Powder Blue (#C5DDF0)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#2C6795", "#1D4C71", "#12344E", "#D4545B", "#C62A33", "#9B1D24", "#495361", "#21252C", "#111418"], ["#1A252E", "#0F151A", "#080A0D", "#348CD0", "#1F69A3", "#134872", "#EA7C82", "#E73742", "#CE131E", "#AEA7A4", "#ECE3C8", "#F7F2E0"]],
    ["602", "Pale Pink (#F6CEDB) | Mint Cream (#D0F0E2)", ["#F5F9F8", "#E8F2EE", "#CDE4DB", "#9F234B", "#791636", "#540D24", "#4ADE64", "#1ED23E", "#13A52D", "#634451", "#2D1E24", "#191013"], ["#2E1A20", "#1A0F13", "#0D0809", "#DC2762", "#AC1546", "#790B2F", "#76EE8C", "#2FEE51", "#0BD52F", "#A5A7AD", "#DEE3D5", "#EDF2EA"]],
    ["603", "Baby Coral (#F7B9AC) | Soft Lilac (#D9C9E8)", ["#F7F6F9", "#EDE9F1", "#D9D0E2", "#A13721", "#7B2614", "#56180B", "#4ADEAD", "#1ED297", "#13A575", "#634947", "#2D2020", "#191110"], ["#2E1D1A", "#1A110F", "#0D0908", "#DC4827", "#AC3015", "#791F0B", "#76EEC8", "#2FEEB1", "#0BD594", "#A79FAE", "#E1D7D7", "#EFE9EB"]],
    ["604", "Pastel Cyan (#C2E8ED) | Rose Milk (#F3D1DB)", ["#F5F9F9", "#E8F1F2", "#CDE2E4", "#952D4B", "#711E36", "#4E1324", "#54D370", "#2BC44C", "#1D9A38", "#604651", "#2C1F24", "#181013"], ["#2E1A20", "#1A0F12", "#0D0809", "#CF3562", "#A22046", "#72132F", "#7CE992", "#38E55C", "#15CB3B", "#A2A6AF", "#DAE0D9", "#EAF0EC"]],
    ["605", "Pale Apricot (#F9D9B9) | Baby Sage (#C8DDBD)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#587D45", "#405E31", "#2B4120", "#7768C0", "#5442AE", "#3F3088", "#53584F", "#252823", "#141613"], ["#22291E", "#131711", "#0A0C09", "#75AD58", "#56853D", "#3A5D28", "#988CDA", "#6451CD", "#432EB2", "#ADA3A5", "#EADCC9", "#F6ECE1"]],
    ["606", "Soft Orchid (#E8C6E8) | Buttercream (#F8EDC2)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#873B87", "#662966", "#471B47", "#94C266", "#78B040", "#5C892E", "#5D495E", "#2A212A", "#171117"], ["#2B1C2B", "#181018", "#0C080C", "#BA4ABA", "#903290", "#652065", "#B3D98B", "#8FCD50", "#70B22E", "#ADA7A7", "#EAE2CC", "#F6F1E3"]],
    ["607", "Powder Mint (#C6EADB) | Pastel Rose (#EBC6D0)", ["#F6F9F8", "#E9F2EE", "#CFE3DA", "#8C364E", "#6A2538", "#491825", "#5FC877", "#38B755", "#288F3F", "#5E4851", "#2B2024", "#181113"], ["#2C1B20", "#191012", "#0C0809", "#C24264", "#962B48", "#691B30", "#85DF9A", "#47D668", "#25BB47", "#A3A6AC", "#DBE1D3", "#EBF0E8"]],
    ["608", "Baby Yellow (#FFF2C2) | Pale Aqua (#C8EAE8)", ["#FDF5D8", "#FFF2C2", "#FFE999", "#388985", "#276764", "#194745", "#C56298", "#B33C7D", "#8C2B60", "#4C5B5E", "#22292A", "#121717"], ["#1C2C2B", "#101918", "#080C0C", "#47BDB6", "#2F938D", "#1E6762", "#DC88B8", "#D14C97", "#B62A79", "#AEA8A7", "#ECE3CC", "#F7F2E3"]],
    ["609", "Cotton Pink (#F5C8D7) | Sky Lavender (#C8CFF0)", ["#FAF5F6", "#F3E7EB", "#E6CBD4", "#2E4094", "#1F2D70", "#131D4E", "#D27F57", "#C35E2D", "#99471F", "#494B61", "#21212C", "#111218"], ["#1A1D2E", "#0F111A", "#08090D", "#3652CE", "#2138A1", "#142571", "#E89F7D", "#E4703A", "#CB4F16", "#AC9FAB", "#E9D7D2", "#F5E9E7"]],
    ["610", "Pastel Peach (#F5C9B5) | Soft Cyan (#C7E8EA)", ["#F6F9F9", "#E9F1F2", "#CFE1E3", "#A14921", "#7B3414", "#56230B", "#4ADEC2", "#1ED2B0", "#13A589", "#634C47", "#2D2220", "#191210"], ["#2E201A", "#1A120F", "#0D0908", "#DC6127", "#AC4515", "#792E0B", "#76EED8", "#2FEECB", "#0BD5B0", "#A3A6AF", "#DBE0D8", "#EBF0EC"]],
    ["611", "Pale Rose (#F3CED5) | Mint Blue (#BCE1DD)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#972B3F", "#731C2C", "#50111D", "#52D67B", "#28C85A", "#1B9D44", "#61464E", "#2C1F23", "#191012"], ["#2E1A1D", "#1A0F11", "#0D0809", "#D23150", "#A41D37", "#731124", "#7AEB9D", "#35E96C", "#11D04B", "#A1A4AC", "#D8DED4", "#E8EEE9"]],
    ["612", "Soft Lilac (#DCCBF0) | Peach Cream (#F7DCC6)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#5D3092", "#44206F", "#2E144D", "#D0CA58", "#C1BA2F", "#979221", "#544761", "#261F2B", "#141018"], ["#231A2E", "#140F19", "#0A080D", "#7C38CB", "#5C239E", "#3F156E", "#E6E27F", "#E1DB3D", "#C8C119", "#ADA3A8", "#EADDCD", "#F5EDE4"]],
    ["613", "Baby Sage (#D5E6C9) | Pink Cloud (#F3D0DE)", ["#F7F9F6", "#EDF1EA", "#D8E1D1", "#962C56", "#721D3F", "#4F122A", "#53D460", "#29C639", "#1C9B29", "#614653", "#2C1F25", "#181014"], ["#2E1A22", "#1A0F13", "#0D080A", "#D03473", "#A31F54", "#721339", "#7CEA86", "#37E748", "#13CE25", "#A6A5A8", "#E0E0CE", "#EEEFE4"]],
    ["614", "Pastel Blue (#C2D9F0) | Pale Lemon (#F7EEC1)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#2B6097", "#1C4773", "#113050", "#D65352", "#C82928", "#9D1C1B", "#495262", "#21252C", "#111419"], ["#1A242E", "#0F141A", "#080A0D", "#3182D2", "#1D61A4", "#114273", "#EB7A7A", "#E93535", "#D01111", "#ADA7A7", "#EAE2CC", "#F5F1E3"]],
    ["615", "Rose Milk (#F2D2D9) | Lavender Mist (#DED5EF)", ["#F6E3E7", "#F2D2D9", "#EAB1BD", "#553889", "#3E2767", "#2A1947", "#C5B862", "#B3A33C", "#8C7F2B", "#52495E", "#25202A", "#141117"], ["#211C2C", "#131019", "#0A080C", "#7047BD", "#522F93", "#381E67", "#DCCF88", "#D1BD4C", "#B6A12A", "#ACA1AB", "#E8DAD3", "#F4EBE8"]],
    ["616", "Soft Apricot (#F6D2BD) | Mint Frost (#CBE9DB)", ["#F6F9F7", "#E9F1ED", "#D0E2D9", "#A15021", "#7B3A14", "#56270B", "#4ADECA", "#1ED2BA", "#13A592", "#634E47", "#2D2320", "#191310"], ["#2E211A", "#1A130F", "#0D0A08", "#DC6A27", "#AC4D15", "#79340B", "#76EEDF", "#2FEED6", "#0BD5BB", "#A4A6AC", "#DCE1D3", "#ECF0E8"]],
    ["617", "Pale Periwinkle (#C8D0EF) | Cotton Cream (#F4E7D2)", ["#F7F0E3", "#F4E7D2", "#EED6AF", "#304492", "#20306F", "#14204D", "#D07B58", "#C15A2F", "#974421", "#4A4B61", "#21222B", "#111218"], ["#1A1E2E", "#0F1119", "#08090D", "#3A58CA", "#243D9E", "#16286F", "#E59E80", "#E06E3E", "#C74D1A", "#ACA5AA", "#E9E0D1", "#F5F0E6"]],
    ["618", "Baby Mint (#C3E8D8) | Powder Lavender (#DDD1EC)", ["#F6F9F8", "#E9F2EE", "#CFE3DA", "#5D3C86", "#442A65", "#2E1B46", "#C1BC66", "#AEA841", "#88832F", "#544A5E", "#26212A", "#141117"], ["#231C2B", "#141118", "#0A080C", "#7C4CB9", "#5C338F", "#3F2164", "#DAD58C", "#CDC651", "#B2AB2E", "#A2A6AB", "#DAE0D2", "#EAF0E8"]],
    ["619", "Soft Peach (#F8D5C3) | Pale Pistachio (#DCE8C7)", ["#F8F9F6", "#EEF1E9", "#DBE2D0", "#A14C21", "#7B3714", "#56250B", "#4ADEC6", "#1ED2B5", "#13A58D", "#634D47", "#2D2320", "#191310"], ["#2E201A", "#1A130F", "#0D0908", "#DC6627", "#AC4915", "#79310B", "#76EEDB", "#2FEED0", "#0BD5B5", "#A7A6A8", "#E2E0CD", "#F0F0E4"]],
    ["620", "Pastel Rose (#EFC5D0) | Icy Blue (#C8E2F0)", ["#F5F8FA", "#E8EFF3", "#CCDDE6", "#942E49", "#701F34", "#4E1323", "#57D274", "#2DC351", "#1F993C", "#604750", "#2C1F24", "#181013"], ["#2E1A1F", "#1A0F12", "#0D0809", "#CD385F", "#A02243", "#70152D", "#7EE797", "#3BE363", "#17CA42", "#A3A4B0", "#DCDEDA", "#EBEEED"]],
    ["621", "Cotton Lavender (#E3D4F1) | Baby Yellow (#F7EBC0)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#63338F", "#49236C", "#32164B", "#C9CB5D", "#B8BB35", "#909226", "#554860", "#27202B", "#151118"], ["#241B2D", "#151019", "#0A080D", "#853FC6", "#63289A", "#44196C", "#E0E283", "#D8DB43", "#BEC120", "#ADA6A6", "#EAE1CB", "#F5F0E2"]],
    ["622", "Pale Coral (#F3C4B9) | Soft Mint (#CDE9DB)", ["#F6F9F7", "#E9F1ED", "#D0E2D9", "#A03A22", "#7A2815", "#551A0C", "#4ADEB0", "#1ED29A", "#13A578", "#634947", "#2D2120", "#191110"], ["#2E1D1A", "#1A110F", "#0D0908", "#DC4A27", "#AC3215", "#79200B", "#76EEC9", "#2FEEB3", "#0BD596", "#A4A6AC", "#DDE1D3", "#ECF0E8"]],
    ["623", "Powder Blue (#C7DDF0) | Pale Rose (#F0D0D6)", ["#F5F8FA", "#E7EEF3", "#CBDBE6", "#8F3344", "#6C2330", "#4B1620", "#5DCB80", "#35BB60", "#269248", "#5F484F", "#2B2023", "#181113"], ["#2D1A1E", "#191011", "#0D0809", "#C63D57", "#9A273D", "#6C1828", "#82E3A0", "#42DC71", "#1EC250", "#A3A3B0", "#DBDDDA", "#EBEDED"]],
    ["624", "Baby Peach (#F7D2B9) | Lavender Cream (#E4D9F0)", ["#EEE8F5", "#E4D9F0", "#CFBBE6", "#A15421", "#7B3D14", "#56290B", "#4ADECE", "#1ED2BF", "#13A596", "#634F47", "#2D2320", "#191310"], ["#2E221A", "#1A130F", "#0D0A08", "#DC7027", "#AC5215", "#79370B", "#76EEE3", "#2FEEDC", "#0BD5C2", "#A9A3B0", "#E4DCDA", "#F1ECED"]],
    ["625", "Pastel Mint (#C9E9D8) | Soft Butter (#F5E9BC)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#3B865F", "#296546", "#1B462F", "#C066C2", "#AE40B0", "#882E89", "#4C5A55", "#222826", "#121615"], ["#1C2B23", "#111814", "#080C0A", "#4ABA7F", "#32905E", "#206540", "#D78BD9", "#C950CD", "#AE2EB2", "#ACA6A6", "#E9E1CA", "#F5F0E1"]],
    ["626", "Pink Frost (#F5D6E2) | Pale Cyan (#CDE9EB)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#972B55", "#731C3E", "#50112A", "#52D660", "#28C839", "#1B9D29", "#614653", "#2C1F25", "#191014"], ["#2E1A21", "#1A0F13", "#0D080A", "#D33270", "#A51D52", "#741138", "#79EB86", "#34E948", "#10CF26", "#A4A6AF", "#DDE1D8", "#ECF0EC"]],
    ["627", "Soft Lilac (#D9C9E9) | Baby Blue (#C4DDF0)", ["#F5F8FA", "#E7EEF3", "#CBDBE6", "#603B86", "#472965", "#301B46", "#C2C266", "#B0B040", "#89892E", "#55495E", "#26212A", "#151117"], ["#241C2B", "#141118", "#0A080C", "#824ABA", "#613290", "#422065", "#D9D98B", "#CDCD50", "#B2B22E", "#A2A3B0", "#DADDDA", "#EAEDED"]],
    ["628", "Pale Sage (#D5E2C9) | Powder Peach (#F6D4C0)", ["#F7F8F6", "#EDF0EA", "#D9DFD2", "#A15021", "#7B3A14", "#56270B", "#4ADECA", "#1ED2BA", "#13A592", "#634E47", "#2D2320", "#191310"], ["#2E211A", "#1A130F", "#0D0A08", "#DC6A27", "#AC4D15", "#79340B", "#76EEDF", "#2FEED6", "#0BD5BB", "#A6A4A8", "#E0DECE", "#EEEEE4"]],
    ["629", "Baby Rose (#F2C9D2) | Soft Aqua (#C6E7E4)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#972B42", "#731C2F", "#50111F", "#52D677", "#28C855", "#1B9D40", "#61464F", "#2C1F23", "#191013"], ["#2E1A1E", "#1A0F12", "#0D0809", "#D33255", "#A51D3B", "#741127", "#79EB99", "#34E967", "#10CF46", "#A3A5AE", "#DBE0D6", "#EBF0EA"]],
    ["630", "Lavender Pink (#E6D0E9) | Mint Cream (#D2EBDD)", ["#F6F9F7", "#E9F1ED", "#D0E2D9", "#794181", "#5B2E61", "#3F1E43", "#9FC068", "#85AE42", "#678830", "#5A4B5D", "#29212A", "#171217"], ["#291D2A", "#171118", "#0B090C", "#A753B2", "#803989", "#59255F", "#BBDA8C", "#9DCD51", "#7FB22E", "#A5A6AC", "#DFE1D4", "#EDF0E9"]],
    ["631", "Pale Lemon (#F5EDC0) | Soft Coral (#F4C9BF)", ["#FAF9F5", "#F3F2E7", "#E6E4CB", "#A03A22", "#7A2815", "#551A0C", "#4ADEB0", "#1ED29A", "#13A578", "#634947", "#2D2120", "#191110"], ["#2E1D1A", "#1A110F", "#0D0908", "#DC4A27", "#AC3215", "#79200B", "#76EEC9", "#2FEEB3", "#0BD596", "#ACA7A6", "#E9E2CB", "#F5F1E2"]],
    ["632", "Cotton Blue (#C7DDF0) | Pale Apricot (#F5D9C5)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#2D6495", "#1E4A71", "#13324E", "#D35458", "#C42B30", "#9A1D21", "#495361", "#21252C", "#111418"], ["#1A242E", "#0F151A", "#080A0D", "#3688CE", "#2166A1", "#144671", "#E87D81", "#E43A40", "#CB161C", "#ACA3A7", "#E9DCCD", "#F5ECE3"]],
    ["633", "Pastel Violet (#D8C8E9) | Baby Sage (#D2E4C9)", ["#F7F8F6", "#ECF0EA", "#D6DFD2", "#5F3B87", "#462966", "#2F1B47", "#C2C066", "#B0AD40", "#89872E", "#54495E", "#26212A", "#151117"], ["#231C2B", "#141018", "#0A080C", "#8049BB", "#5F3191", "#412065", "#DBD98B", "#CFCC4F", "#B4B12C", "#A5A5A8", "#DFDFCE", "#EDEFE4"]],
    ["634", "Soft Rose (#EFCBD5) | Powder Mint (#C6E7D9)", ["#F6F9F8", "#E9F1EE", "#D0E2DB", "#90324C", "#6D2237", "#4C1625", "#5BCD74", "#33BD51", "#24943C", "#5F4751", "#2B2024", "#181113"], ["#2D1A20", "#191012", "#0D0809", "#C83C63", "#9C2647", "#6D1830", "#81E497", "#40DD63", "#1DC342", "#A3A5AB", "#DBE0D3", "#EBF0E8"]],
    ["635", "Pale Aqua (#C9E7E7) | Baby Peach (#F6D3C1)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#A14C21", "#7B3714", "#56250B", "#4ADEC6", "#1ED2B5", "#13A58D", "#634D47", "#2D2320", "#191310"], ["#2E201A", "#1A130F", "#0D0908", "#DC6627", "#AC4915", "#79310B", "#76EEDB", "#2FEED0", "#0BD5B5", "#A3A5AE", "#DCE0D7", "#EBF0EB"]],
    ["636", "Pastel Lavender (#DDD0EF) | Soft Butter (#F5E8BE)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#5A358D", "#42246B", "#2D174A", "#CAC15D", "#B9AF36", "#918826", "#53485F", "#26202B", "#141118"], ["#221B2C", "#141019", "#0A080C", "#7741C3", "#582A98", "#3C1A6A", "#E0D985", "#D8CC46", "#BEB123", "#ACA6A6", "#E9E0CB", "#F5F0E2"]],
    ["637", "Powder Rose (#F0D1D9) | Baby Blue (#C4DDF0)", ["#F5F8FA", "#E7EEF3", "#CBDBE6", "#8F334B", "#6C2336", "#4B1624", "#5DCB77", "#35BB55", "#269240", "#5F4851", "#2B2024", "#181113"], ["#2D1B1F", "#191012", "#0D0809", "#C63F61", "#9A2845", "#6C192E", "#83E29A", "#43DB68", "#20C147", "#A2A3B0", "#DADDDA", "#EAEDED"]],
    ["638", "Mint Sorbet (#D2EEDB) | Pale Lilac (#E4D6EF)", ["#F6F9F7", "#E9F2EC", "#CFE3D6", "#653A88", "#4B2867", "#331A47", "#BEC464", "#ABB23E", "#858B2D", "#56495E", "#27212A", "#151117"], ["#251C2C", "#151018", "#0A080C", "#8948BC", "#673092", "#471F66", "#D6DB8A", "#C8D04E", "#ADB62B", "#A5A7AC", "#DFE2D3", "#EDF1E8"]],
    ["639", "Soft Peach (#F5D5C2) | Pastel Cyan (#C9E8EA)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#A15021", "#7B3A14", "#56270B", "#4ADECA", "#1ED2BA", "#13A592", "#634E47", "#2D2320", "#191310"], ["#2E211A", "#1A130F", "#0D0A08", "#DC6C27", "#AC4E15", "#79350B", "#76EEE0", "#2FEED7", "#0BD5BC", "#A3A6AF", "#DCE0D8", "#EBF0EC"]],
    ["640", "Baby Pink (#F5D1DC) | Lemon Cream (#F5EDC4)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#9A274B", "#751936", "#510F24", "#4DDA67", "#22CD42", "#16A130", "#624551", "#2C1F24", "#191013"], ["#2E1A20", "#1A0F12", "#0D0809", "#D72D61", "#A91945", "#770E2E", "#76EE8E", "#2FEE55", "#0BD533", "#ACA7A7", "#E9E2CC", "#F5F1E3"]],
    ["641", "Crimson Velvet (#8E3545) | Pale Champagne (#E8D6B8)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#AF475A", "#8E3545", "#6F2633", "#63C582", "#3CB462", "#2B8D4A", "#694D55", "#322327", "#1C1315"], ["#2C1C1E", "#191012", "#0C0809", "#BF465B", "#942E40", "#671D2A", "#88DDA4", "#4BD377", "#28B957", "#AAA2A5", "#E5DBC9", "#F2ECE1"]],
    ["642", "Royal Sapphire (#234E83) | Silver Pearl (#D4DDE8)", ["#F6F7F8", "#EAEDF0", "#D2D9DF", "#3366A6", "#234E83", "#173861", "#D25C56", "#C4342C", "#9A251E", "#4B5466", "#22262F", "#12151B"], ["#1A232E", "#0F141A", "#080A0D", "#357ACF", "#205AA1", "#133D71", "#E9827D", "#E54139", "#CC1D15", "#A6A3AE", "#DFDDD7", "#EEEDEB"]],
    ["643", "Emerald Velvet (#176B52) | Ivory Silk (#F0E7D4)", ["#F5EFE4", "#F0E7D4", "#E7D7B4", "#259070", "#176B52", "#0D4736", "#DA4EBE", "#CD23AB", "#A11785", "#475C58", "#202927", "#111715"], ["#1A2E28", "#0F1A16", "#080D0B", "#2DD7A4", "#19A97E", "#0E7757", "#EE76D6", "#EE2FC8", "#D50BAD", "#ABA5AA", "#E8E0D1", "#F4F0E7"]],
    ["644", "Purple Velvet (#674477) | Champagne Blush (#E6C6C5)", ["#F9F6F6", "#F1E9E9", "#E2D0D0", "#825995", "#674477", "#4E325B", "#B0C068", "#9AAE42", "#788830", "#5E5163", "#2C252E", "#18141A"], ["#261F29", "#151217", "#0B090B", "#8F5FA6", "#6C437F", "#4A2D58", "#CBDA8C", "#B6CD51", "#9AB22E", "#A99FA7", "#E5D6CD", "#F2E8E3"]],
    ["645", "Garnet Red (#82394B) | Antique Gold (#C7A76A)", ["#F9F8F6", "#F2EFE9", "#E3DDCF", "#A24C61", "#82394B", "#642938", "#68C07E", "#42AE5D", "#308846", "#654E57", "#302328", "#1B1316"], ["#2B1D20", "#181113", "#0C0809", "#B64E68", "#8C354B", "#612232", "#8CDA9F", "#51CD70", "#2EB24F", "#A39995", "#DBCDB1", "#EBE2CF"]],
    ["646", "Royal Teal (#246B70) | Pearl White (#E8E6DF)", ["#F0EFEB", "#E8E6DF", "#D7D4C7", "#348C93", "#246B70", "#174B4F", "#CC5C8D", "#BC346F", "#932555", "#4B5C61", "#22292C", "#121718"], ["#1B2C2D", "#101819", "#080C0D", "#3FBDC6", "#28939A", "#19676C", "#E283AC", "#DB4385", "#C12066", "#AAA5AD", "#E5E0D4", "#F2EFE9"]],
    ["647", "Cobalt Velvet (#294F87) | Warm Silver (#D2D1CC)", ["#F8F8F7", "#EEEEED", "#DADAD8", "#3A67A9", "#294F87", "#1C3A66", "#CE6559", "#BE3F31", "#952E22", "#4C5467", "#232630", "#12151B"], ["#1A222D", "#0F1319", "#080A0D", "#3B75C9", "#25569C", "#173A6D", "#E48980", "#DE4D3F", "#C42B1C", "#A5A1A9", "#DFD9CF", "#EDEBE5"]],
    ["648", "Amethyst (#76528B) | Champagne Cream (#E8D9C3)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#674A78", "#4C355A", "#34233E", "#B6C068", "#A1AE42", "#7D8830", "#564D5B", "#272229", "#151216"], ["#251F28", "#151217", "#0B090B", "#8A60A4", "#68447E", "#472D57", "#D0DA8C", "#BECD51", "#A2B22E", "#AAA3A7", "#E5DCCC", "#F2ECE3"]],
    ["649", "Burgundy Velvet (#713344) | Pale Gold (#D7BD82)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#91465B", "#713344", "#532330", "#68C07B", "#42AE5A", "#308844", "#604C55", "#2C2226", "#191215"], ["#2A1D21", "#181113", "#0C0809", "#B4506C", "#8B374E", "#612435", "#8CDA9D", "#51CD6D", "#2EB24C", "#A69D9A", "#E0D3B9", "#EEE6D5"]],
    ["650", "Emerald Jewel (#17644C) | Soft Platinum (#D8DDD8)", ["#F7F8F7", "#ECEEEC", "#D6DBD6", "#25896A", "#17644C", "#0D4030", "#D84FBE", "#CA25AB", "#9E1985", "#475A57", "#202726", "#111615"], ["#1A2E27", "#0F1A16", "#080D0B", "#2FD5A1", "#1BA77B", "#107555", "#ED78D7", "#EC32C9", "#D30DAE", "#A6A3AB", "#E0DDD2", "#EFEDE8"]],
    ["651", "Ruby Red (#A12D42) | Antique Ivory (#F1E4D0)", ["#F5EDE1", "#F1E4D0", "#E9D2AF", "#C23F57", "#A12D42", "#802032", "#57D17E", "#2EC25D", "#209846", "#6E4B54", "#352227", "#1E1215"], ["#2E1A1D", "#1A0F11", "#0D0809", "#CD3853", "#A02239", "#701525", "#7EE79F", "#3BE370", "#17CA4F", "#ABA5AA", "#E8DFD0", "#F4EFE6"]],
    ["652", "Sapphire Blue (#28568A) | Pale Silver (#DCE0E4)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#396FAC", "#28568A", "#1C4069", "#D05C58", "#C0342F", "#962521", "#4C5668", "#232730", "#12161C"], ["#1A232E", "#0F1419", "#080A0D", "#3A7DCA", "#245D9E", "#163F6F", "#E58380", "#E0433E", "#C7201A", "#A7A4AE", "#E2DED6", "#F0EEEA"]],
    ["653", "Jade Velvet (#28735C) | Warm Champagne (#EBDCC2)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#399579", "#28735C", "#1B5341", "#C960B4", "#B8389F", "#90287C", "#4C5E5B", "#222B29", "#121817"], ["#1B2C27", "#101916", "#080C0B", "#42C29B", "#2B9776", "#1B6A52", "#E086CE", "#D747BB", "#BD249F", "#AAA3A7", "#E6DDCC", "#F3EDE3"]],
    ["654", "Plum Velvet (#71446D) | Soft Pearl (#E9E2E8)", ["#F2EEF1", "#E9E2E8", "#D8CAD6", "#8F598A", "#71446D", "#553252", "#8CC068", "#6EAE42", "#548830", "#605160", "#2D252C", "#191419"], ["#281F27", "#171216", "#0B090B", "#A3619D", "#7D4578", "#572E53", "#ACDA8C", "#84CD51", "#65B22E", "#AAA4AE", "#E6DED7", "#F2EEEB"]],
    ["655", "Royal Maroon (#713448) | Antique Cream (#E8D9C7)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#91475F", "#713448", "#532434", "#68C077", "#42AE54", "#30883F", "#604C56", "#2C2227", "#191215"], ["#2A1D21", "#181113", "#0C090A", "#B35272", "#8A3853", "#602538", "#8CDA99", "#51CD66", "#2EB245", "#AAA3A8", "#E5DCCD", "#F2ECE4"]],
    ["656", "Deep Turquoise (#207B7B) | Pale Platinum (#D7DFDE)", ["#F7F8F8", "#ECEEEE", "#D6DBDB", "#2F9F9F", "#207B7B", "#155858", "#D45394", "#C52A78", "#9A1D5C", "#4A6064", "#212C2D", "#11191A"], ["#1A2E2E", "#0F191A", "#080D0D", "#33D0D0", "#1FA2A2", "#127171", "#E97BB3", "#E6378F", "#CC1470", "#A6A4AC", "#E0DED4", "#EEEEE9"]],
    ["657", "Imperial Blue (#293D77) | Champagne Gold (#D6C18B)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#3A5299", "#293D77", "#1C2B57", "#C97960", "#B85738", "#904128", "#4C4F63", "#23242D", "#121319"], ["#1B1F2C", "#101219", "#08090C", "#4262C2", "#2B4697", "#1B2F6A", "#E09C86", "#D76B47", "#BD4A24", "#A69E9C", "#E0D5BB", "#EEE7D7"]],
    ["658", "Ruby Wine (#81344A) | Rose Silver (#D9C4C7)", ["#F8F6F7", "#EFEBEC", "#DDD4D6", "#A14761", "#81344A", "#622536", "#66C27A", "#40B058", "#2E8942", "#654C56", "#2F2327", "#1B1315"], ["#2B1C20", "#181013", "#0C0809", "#BA496A", "#90314D", "#642034", "#8ADA9B", "#4FCE69", "#2DB348", "#A79EA8", "#E1D6CD", "#EFE8E4"]],
    ["659", "Forest Emerald (#205A43) | Pearl Beige (#E8DFD0)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#317C5E", "#205A43", "#13392A", "#C860BD", "#B739AA", "#8F2985", "#4A5754", "#212625", "#111514"], ["#1B2C25", "#101915", "#080C0B", "#43C18F", "#2C966C", "#1C694A", "#DE86D6", "#D548C7", "#BA26AB", "#AAA4AA", "#E5DED0", "#F2EEE6"]],
    ["660", "Royal Amethyst (#62447D) | Antique Silver (#C9C6D0)", ["#F7F7F8", "#EDECEE", "#D9D6DB", "#7C599B", "#62447D", "#4B3361", "#BEC068", "#ABAE42", "#858830", "#5C5165", "#2B252F", "#18141B"], ["#241E29", "#151217", "#0A090C", "#855BA9", "#634082", "#442A5A", "#D7DA8C", "#C9CD51", "#AEB22E", "#A39FAA", "#DCD6D0", "#EBE8E6"]],
    ["661", "Crimson (#C0394B) | Powder Blue (#C8DCEB)", ["#F6F8F9", "#E9EEF2", "#CFDAE3", "#91313D", "#6E212B", "#4C151C", "#5ACE84", "#31BF65", "#22964D", "#60474E", "#2B2023", "#181112"], ["#2D1A1D", "#190F11", "#0D0808", "#CA394E", "#9D2435", "#6E1622", "#80E5A4", "#3EE078", "#1AC758", "#A3A3AF", "#DCDDD8", "#EBEDEC"]],
    ["662", "Cobalt (#2457A7) | Pale Apricot (#F2D0B6)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#346ECA", "#2457A7", "#194384", "#DA5E4E", "#CD3623", "#A12617", "#4B5670", "#222835", "#12161F"], ["#1A212E", "#0F131A", "#080A0D", "#2D6FD7", "#1951A9", "#0E3777", "#EE8476", "#EE452F", "#D5220B", "#ACA1A4", "#E8D9C8", "#F4EBE0"]],
    ["663", "Emerald (#15966A) | Soft Rose (#EBC6CF)", ["#F9F5F6", "#F2E8EB", "#E4CDD4", "#22BC87", "#15966A", "#0D714E", "#DE4AC6", "#D21EB5", "#A5138D", "#47685F", "#20302C", "#111C18"], ["#1A2E27", "#0F1A16", "#080D0B", "#27DC9F", "#15AC79", "#0B7954", "#EE76DB", "#EE2FCF", "#D50BB4", "#AA9FA9", "#E6D6D0", "#F3E8E6"]],
    ["664", "Violet (#8E44AD) | Pale Mint (#D1E8DB)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#713A88", "#542867", "#3A1A47", "#B1C464", "#9BB23E", "#788B2D", "#58495E", "#28212A", "#161117"], ["#271C2B", "#161018", "#0B080C", "#9A48BC", "#753091", "#511F65", "#CADB8A", "#B4D04E", "#98B62B", "#A5A6AC", "#DEE0D3", "#EDF0E8"]],
    ["665", "Orange Peel (#E67E22) | Light Aqua (#C8E9E6)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#A15D21", "#7B4414", "#562E0B", "#4ADED9", "#1ED2CC", "#13A5A0", "#635147", "#2D2420", "#191410"], ["#2E231A", "#1A140F", "#0D0A08", "#DC7C27", "#AC5C15", "#793F0B", "#76EEEA", "#2FEEE8", "#0BD5CE", "#A3A6AE", "#DCE1D7", "#EBF0EB"]],
    ["666", "Ruby (#D7264D) | Soft Sage (#CEDBC4)", ["#F7F8F6", "#EDF0EB", "#D8DFD3", "#9F223D", "#79152B", "#540C1C", "#4ADE73", "#1ED250", "#13A53B", "#63444E", "#2D1E23", "#191012"], ["#2E1A1E", "#1A0F12", "#0D0809", "#DC2750", "#AC1537", "#790B24", "#76EE98", "#2FEE64", "#0BD543", "#A4A3A7", "#DDDCCC", "#ECEDE3"]],
    ["667", "Peacock (#087F8C) | Pale Peach (#F4D3BF)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#12A5B5", "#087F8C", "#035A63", "#DE4A85", "#D21E66", "#A5134D", "#436169", "#1E2C2F", "#0F191B"], ["#1A2C2E", "#0F181A", "#080C0D", "#27CBDC", "#159EAC", "#0B6E79", "#EE76A7", "#EE2F7D", "#D50B5D", "#ACA1A6", "#E9DACB", "#F5EBE2"]],
    ["668", "Golden Yellow (#E5B72C) | Dusty Indigo (#697AAB)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#47557B", "#333E5C", "#222A3F", "#C07C68", "#AE5B42", "#884430", "#4F4F5B", "#242329", "#131317"], ["#1F2129", "#121317", "#090A0B", "#5C70A7", "#415280", "#2B3759", "#DA9D8C", "#CD6D51", "#B24C2E", "#A99C89", "#E4D29F", "#F1E5C2"]],
    ["669", "Raspberry (#C2185B) | Pale Cyan (#C8E6EA)", ["#F6F9F9", "#E9F1F2", "#CFE1E3", "#A12154", "#7B143D", "#560B29", "#4ADE59", "#1ED230", "#13A521", "#634453", "#2D1E25", "#190F14"], ["#2E1A22", "#1A0F13", "#0D080A", "#DC276F", "#AC1551", "#790B37", "#76EE83", "#2FEE43", "#0BD520", "#A3A5AF", "#DCE0D8", "#EBEFEC"]],
    ["670", "Coral Red (#E76F65) | Deep Teal (#23636A)", ["#FAF5F5", "#F3E8E7", "#E6CDCB", "#34848C", "#23636A", "#164449", "#CB5D89", "#BA356B", "#912651", "#4B5A5F", "#21282B", "#121618"], ["#1B2B2D", "#101819", "#080C0D", "#40B7C4", "#298E99", "#1A636B", "#E183A9", "#D94480", "#BE2161", "#A98D94", "#E5BCB0", "#F2D5CE"]],
    ["671", "Royal Blue (#3155A4) | Butter Yellow (#F4E4A9)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#476DC1", "#3155A4", "#244283", "#CE6F5A", "#BF4B31", "#963722", "#4F566F", "#242835", "#13161F"], ["#1A202D", "#0F1319", "#08090D", "#3B67C9", "#254A9D", "#17326E", "#E59481", "#DF5E3F", "#C63C1B", "#ACA5A2", "#E9DFC4", "#F5EFDD"]],
    ["672", "Jade (#2B9A75) | Soft Lilac (#DCCBE8)", ["#F8F6F9", "#EEE9F1", "#DBD0E2", "#3CBC91", "#2B9A75", "#1E795B", "#D157BC", "#C22EA9", "#982084", "#4D6962", "#23322E", "#131D1A"], ["#1A2E27", "#0F1A16", "#080D0B", "#38CD9B", "#22A076", "#157052", "#E77ED6", "#E33BC7", "#CA17AC", "#A7A0AE", "#E2D8D7", "#F0E9EB"]],
    ["673", "Persimmon (#D85B35) | Pale Blue (#D2E3F0)", ["#E2ECF4", "#D2E3F0", "#B2D0E7", "#9E4124", "#782E17", "#531E0E", "#4ADEB7", "#1ED1A2", "#13A47E", "#624B48", "#2C2120", "#191211"], ["#2E1E1A", "#1A120F", "#0D0908", "#DB5329", "#AC3916", "#79250C", "#76EECE", "#2FEEBB", "#0BD59F", "#A5A5B0", "#DFDFDA", "#EDEFED"]],
    ["674", "Magenta (#B83280) | Soft Mint (#C8E8D9)", ["#F6F9F7", "#E9F1ED", "#D0E2D9", "#942E69", "#701F4E", "#4E1335", "#60D257", "#39C32D", "#29991F", "#604757", "#2C1F27", "#181015"], ["#2E1A25", "#1A0F15", "#0D080B", "#CE368E", "#A1216B", "#71144A", "#86E87D", "#47E43A", "#24CB16", "#A3A6AB", "#DCE0D3", "#EBF0E8"]],
    ["675", "Turquoise (#2A9D9A) | Warm Ivory (#F0E8D7)", ["#F5F0E6", "#F0E8D7", "#E6D7B8", "#3BBFBC", "#2A9D9A", "#1E7B79", "#D25697", "#C42C7C", "#9A1E5F", "#4D6A6D", "#233233", "#131D1D"], ["#1A2E2D", "#0F1A19", "#080D0D", "#36CECA", "#21A19E", "#14716F", "#E87DB5", "#E43A93", "#CB1675", "#ABA6AB", "#E8E0D2", "#F4F0E7"]],
    ["676", "Amber (#D49A24) | Dusty Plum (#91748D)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#6C5668", "#503F4D", "#372A35", "#84C068", "#65AE42", "#4D8830", "#575057", "#272327", "#161315"], ["#262225", "#151315", "#0B0A0B", "#92738D", "#6E546A", "#4C3949", "#A7DA8C", "#7CCD51", "#5CB22E", "#A69687", "#DFC99C", "#EEDFC0"]],
    ["677", "Vermilion (#D94C3D) | Pale Sage (#D1DCC7)", ["#F7F8F6", "#EDEFEB", "#D9DDD4", "#9D3124", "#772117", "#52150E", "#4BDDA3", "#1FD18A", "#14A46B", "#624748", "#2C2020", "#191111"], ["#2E1C1A", "#1A100F", "#0D0808", "#DB3A29", "#AC2416", "#79160C", "#76EEBE", "#2FEEA1", "#0BD583", "#A5A3A8", "#DEDDCD", "#EDEDE4"]],
    ["678", "Cerulean (#2980B9) | Soft Peach (#F4D1BB)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#286D9A", "#1A5175", "#103751", "#D94F5D", "#CC2435", "#A01826", "#485562", "#20262C", "#111519"], ["#1A262E", "#0F151A", "#080B0D", "#2E94D6", "#1A70A8", "#0F4D76", "#EE7783", "#ED3044", "#D40C21", "#ACA1A5", "#E9D9CA", "#F5EBE1"]],
    ["679", "Orchid (#B65FA7) | Pale Gold (#EADCA8)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#824077", "#622D59", "#441D3D", "#85C068", "#66AE42", "#4D8830", "#5C4B5A", "#2A2128", "#171216"], ["#2A1D28", "#181117", "#0C080B", "#B450A2", "#8B377C", "#612456", "#A5DA8C", "#79CD51", "#59B22E", "#AAA3A2", "#E6DDC4", "#F3EDDD"]],
    ["680", "Forest Green (#31845B) | Dusty Rose (#D8B0B4)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#43A575", "#31845B", "#236444", "#C662C6", "#B43BB4", "#8D2A8D", "#4F635B", "#242E2A", "#131A17"], ["#1C2C24", "#101914", "#080C0A", "#46BF83", "#2E9462", "#1D6743", "#DD88DC", "#D34BD1", "#B928B7", "#A69AA4", "#E0D0C8", "#EFE3E0"]],
    ["681", "Scarlet (#CF3F45) | Powder Mint (#C7E4D6)", ["#F6F9F7", "#EAF1ED", "#D1E1D8", "#962C30", "#721D20", "#4F1214", "#53D48F", "#29C672", "#1C9B57", "#61464A", "#2C1F21", "#181011"], ["#2E1A1B", "#1A0F10", "#0D0808", "#D1333A", "#A41E24", "#731216", "#7BEAAE", "#36E887", "#12CF68", "#A3A5AB", "#DBDFD2", "#EBEFE7"]],
    ["682", "Ultramarine (#3F51A5) | Soft Coral (#EFC1B6)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#384789", "#273367", "#192247", "#C58262", "#B3623C", "#8C4A2B", "#4C4C5E", "#22222A", "#121217"], ["#1C1F2C", "#101219", "#08090C", "#475CBD", "#2F4193", "#1E2B67", "#DCA388", "#D1774C", "#B6572A", "#AB9EA4", "#E7D5C8", "#F4E7E0"]],
    ["683", "Lime (#9ABF35) | Dark Plum (#51314E)", ["#F8FAF5", "#F0F3E8", "#DFE6CC", "#6F466B", "#51314E", "#351F33", "#8CC068", "#6EAE42", "#548830", "#574C57", "#272127", "#151215"], ["#281F27", "#171216", "#0B090B", "#A3619D", "#7C4577", "#562E52", "#ACDA8C", "#84CD51", "#65B22E", "#9A9D8B", "#CED4A2", "#E1E7C4"]],
    ["684", "Fuchsia (#D83C8B) | Pale Aqua (#C9E8E4)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#9C2662", "#771848", "#530E31", "#4CDC4B", "#21CF20", "#15A214", "#624556", "#2C1E26", "#191015"], ["#2E1A24", "#1A0F14", "#0D080A", "#DA2B83", "#AB1762", "#780D43", "#77EE76", "#31EE2F", "#0DD50B", "#A3A6AE", "#DCE0D6", "#EBF0EA"]],
    ["685", "Tangerine (#E98A32) | Dusty Blue (#8DA8B7)", ["#F6F8F8", "#EBEEEF", "#D4DBDD", "#A15E21", "#7B4514", "#562F0B", "#4ADEDA", "#1ED2CD", "#13A5A1", "#635147", "#2D2420", "#191410"], ["#2E231A", "#1A140F", "#0D0A08", "#DC7F27", "#AC5E15", "#79400B", "#76EEEC", "#2FEEEB", "#0BD5D1", "#9799A5", "#CACDC8", "#DEE2E0"]],
    ["686", "Teal (#178A87) | Pale Rose (#EFCFD4)", ["#F9F5F6", "#F2E8EA", "#E4CDD2", "#24B0AC", "#178A87", "#0E6563", "#DE4A98", "#D21E7D", "#A51360", "#476567", "#202E2F", "#111A1B"], ["#1A2E2D", "#0F1A19", "#080D0D", "#27DCD8", "#15ACA9", "#0B7976", "#EE76B5", "#EE2F93", "#D50B75", "#ABA1AA", "#E7D9D1", "#F4EAE7"]],
    ["687", "Burgundy (#873B51) | Soft Lemon (#F1E8B9)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#A74E68", "#873B51", "#692B3D", "#68C07B", "#42AE59", "#308843", "#674E58", "#302428", "#1C1316"], ["#2B1D21", "#181113", "#0C0809", "#B64E6D", "#8D354F", "#622235", "#8CDA9C", "#51CD6A", "#2EB249", "#ABA6A5", "#E8E0C9", "#F4F0E1"]],
    ["688", "Violet Blue (#6255B5) | Pale Apricot (#F2D1B7)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#473D84", "#332B63", "#221C44", "#C0A068", "#AE8742", "#886830", "#4F4A5D", "#24212A", "#131117"], ["#1F1D2B", "#121118", "#09080C", "#5C4EB6", "#41358D", "#2B2262", "#DABD8C", "#CDA051", "#B2822E", "#ACA1A5", "#E8D9C8", "#F4EBE0"]],
    ["689", "Poppy Red (#E94B43) | Soft Mint (#C9E8D9)", ["#F6F9F7", "#E9F1ED", "#D0E2D9", "#A12721", "#7B1914", "#560F0B", "#4ADE9B", "#1ED281", "#13A563", "#634547", "#2D1F20", "#191010"], ["#2E1B1A", "#1A100F", "#0D0808", "#DC3127", "#AC1D15", "#79110B", "#76EEB9", "#2FEE99", "#0BD57B", "#A3A6AB", "#DCE0D3", "#EBF0E8"]],
    ["690", "Peacock Green (#287D73) | Pale Lavender (#DED4EB)", ["#F7F6F9", "#EDEAF1", "#D8D1E1", "#399F93", "#287D73", "#1B5C54", "#CC5CA1", "#BC3488", "#932569", "#4C6162", "#222C2D", "#121919"], ["#1B2D2B", "#101918", "#080D0C", "#3DC6B7", "#279A8D", "#186C62", "#E382BD", "#DC42A0", "#C21E82", "#A8A2AF", "#E2DAD8", "#F0EBEC"]],
    ["691", "Mango (#E9A23B) | Dusty Violet (#8A789E)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#60536F", "#473C53", "#302839", "#C0BE68", "#AEAB42", "#888530", "#554F59", "#262328", "#151316"], ["#242127", "#141316", "#0A090B", "#816D97", "#604F73", "#42354F", "#DAD78C", "#CDC951", "#B2AE2E", "#AA988C", "#E6CBA3", "#F2E0C5"]],
    ["692", "Raspberry Pink (#D34E78) | Pale Pistachio (#D9E4C3)", ["#F8F9F6", "#EEF1E9", "#DBE2D0", "#962B4E", "#721C38", "#4F1125", "#52D669", "#28C844", "#1B9D32", "#614651", "#2C1F24", "#181013"], ["#2E1A20", "#1A0F13", "#0D0809", "#D13365", "#A41E48", "#731230", "#7BEA90", "#36E857", "#12CF35", "#A7A5A7", "#E1DFCC", "#EFEFE3"]],
    ["693", "Ocean Blue (#287A9B) | Soft Butter (#F0E7B9)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#3897BE", "#287A9B", "#1C5E79", "#D4546F", "#C62A4B", "#9B1D37", "#4C606D", "#232D33", "#12191D"], ["#1A282E", "#0F171A", "#080B0D", "#34A3D0", "#1F7DA3", "#135772", "#EA7C93", "#E7375C", "#CE133A", "#ABA5A5", "#E8E0C9", "#F4F0E1"]],
    ["694", "Orchid Purple (#9655A3) | Pale Peach (#F3D2BD)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#73457D", "#56315E", "#3B2041", "#A4C068", "#8BAE42", "#6B8830", "#594C5C", "#282229", "#161217"], ["#271E29", "#161217", "#0B090C", "#9D59AC", "#783E84", "#53295C", "#C0DA8C", "#A4CD51", "#87B22E", "#ACA1A6", "#E8DACA", "#F5EBE2"]],
    ["695", "Jade Green (#318A70) | Powder Rose (#EAC8D1)", ["#F9F6F6", "#F2E9EB", "#E3CFD3", "#43AB8D", "#318A70", "#236A55", "#C860B2", "#B7399D", "#8F297A", "#4F6561", "#242F2D", "#131B19"], ["#1B2C27", "#101916", "#080C0B", "#43C19C", "#2C9677", "#1C6952", "#DE86CC", "#D548B8", "#BA269C", "#AA9FAA", "#E6D7D0", "#F3E9E6"]],
    ["696", "Coral Orange (#E97C57) | Dusty Navy (#52677F)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#69809B", "#52677F", "#3F5064", "#C06B68", "#AE4642", "#883330", "#585B65", "#292A30", "#17181B"], ["#202328", "#121416", "#090A0B", "#66809F", "#495F79", "#314154", "#DA8F8C", "#CD5651", "#B2342E", "#AA9091", "#E6C0AC", "#F2D8CB"]],
    ["697", "Amethyst Blue (#655DA8) | Pale Mint (#D1E9DA)", ["#F6F9F7", "#EAF1EC", "#D1E1D6", "#4B467C", "#36325D", "#242140", "#C09C68", "#AE8242", "#886430", "#504C5C", "#242229", "#131217"], ["#1F1E29", "#121217", "#09090C", "#625AAA", "#463F82", "#2F2A5A", "#DABB8C", "#CD9C51", "#B27E2E", "#A5A6AC", "#DEE1D3", "#EDF0E8"]],
    ["698", "Marigold (#D9A326) | Soft Lilac (#DCD1E9)", ["#F7F6F9", "#EDEAF1", "#D8D1E1", "#A07922", "#7A5B15", "#553F0C", "#4AC1DE", "#1EAFD2", "#1389A5", "#635747", "#2D2720", "#191610"], ["#2E281A", "#1A160F", "#0D0B08", "#DCA627", "#AC7F15", "#79580B", "#76D6EE", "#2FC8EE", "#0BADD5", "#A7A1AF", "#E2D9D8", "#F0EBEB"]],
    ["699", "Cherry Red (#C9364B) | Pale Cyan (#CBE7E8)", ["#F6F9F9", "#E9F1F1", "#D0E2E2", "#952D3C", "#711E2A", "#4E131B", "#54D382", "#2BC462", "#1D9A4A", "#60464D", "#2C1F22", "#181012"], ["#2E1A1D", "#1A0F11", "#0D0808", "#CE364C", "#A12133", "#711421", "#7DE8A4", "#3AE477", "#16CB57", "#A4A5AE", "#DCE0D7", "#ECF0EB"]],
    ["700", "Lagoon (#318B89) | Soft Apricot (#F1D4BD)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#43ACAA", "#318B89", "#236B6A", "#C86097", "#B7397B", "#8F295E", "#4F6568", "#242F31", "#131B1C"], ["#1B2C2C", "#101919", "#080C0C", "#43C1BF", "#2C9694", "#1C6967", "#DE86B4", "#D54891", "#BA2673", "#ABA2A6", "#E8DACA", "#F4EBE2"]],
    ["701", "Chalk White (#F3F2ED) | Graphite (#30343A)", ["#F9F8F6", "#F3F2ED", "#E3E1D4", "#484D55", "#30343A", "#1B1D21", "#C07168", "#AE4D42", "#883930", "#4E4C52", "#222123", "#121213"], ["#222325", "#141415", "#0A0A0B", "#75808E", "#565F6B", "#3A414A", "#DA918C", "#CD5A51", "#B2382E", "#ACA8AF", "#E8E3D9", "#F5F2EC"]],
    ["702", "Warm Porcelain (#F2EAE0) | Deep Espresso (#342820)", ["#F8F4EF", "#F2EAE0", "#E7D7C2", "#524135", "#342820", "#18120E", "#68C0B7", "#42AEA3", "#30887F", "#4F494A", "#221F20", "#121011"], ["#28231F", "#171412", "#0B0A09", "#A17C62", "#7B5C46", "#553F2F", "#8CDAD3", "#51CDC2", "#2EB2A7", "#ACA6AD", "#E8E1D5", "#F4F0E9"]],
    ["703", "Cloud White (#EEF1F2) | Midnight Navy (#1D2D44)", ["#F6F8F8", "#EEF1F2", "#D7DEE1", "#2F4565", "#1D2D44", "#0F1824", "#C07068", "#AE4C42", "#883830", "#494B55", "#202024", "#111113"], ["#1D222B", "#111418", "#080A0C", "#4D79B7", "#34598E", "#223D63", "#DA938C", "#CD5C51", "#B23A2E", "#ABA7B0", "#E7E3DA", "#F3F2ED"]],
    ["704", "Ivory Paper (#F5F0E5) | Forest Shadow (#294638)", ["#FAF8F4", "#F5F0E5", "#EBDFC7", "#3E6452", "#294638", "#182A21", "#C068BF", "#AE42AC", "#883086", "#4C5251", "#222323", "#121313"], ["#1F2824", "#121714", "#090B0A", "#60A483", "#447E62", "#2D5743", "#DA8CD8", "#CD51CA", "#B22EAF", "#ACA7AE", "#E9E3D6", "#F5F2EA"]],
    ["705", "Soft Pearl (#EAE8E4) | Deep Plum (#443149)", ["#F3F2F0", "#EAE8E4", "#D8D5CD", "#604766", "#443149", "#2B1E2E", "#A6C068", "#8EAE42", "#6E8830", "#544C56", "#252126", "#141214"], ["#262027", "#151316", "#0B090B", "#92689C", "#6E4B77", "#4C3252", "#C2DA8C", "#A8CD51", "#8BB22E", "#AAA6AE", "#E6E0D6", "#F3F0EA"]],
    ["706", "Cotton White (#F7F5F0) | Dark Teal (#1D4144)", ["#F9F8F5", "#F7F5F0", "#E9E4D5", "#2F6165", "#1D4144", "#0F2324", "#C0688D", "#AE4270", "#883055", "#495055", "#202224", "#111213"], ["#1D2A2B", "#111818", "#080C0C", "#4DAFB7", "#34878E", "#225E63", "#DA8CAC", "#CD5185", "#B22E66", "#ADA8B0", "#EAE4DA", "#F5F3ED"]],
    ["707", "Pale Stone (#E2DFD7) | Charcoal Blue (#303C4A)", ["#F8F8F7", "#EFEEEC", "#DDDAD6", "#465567", "#303C4A", "#1D252F", "#C06B68", "#AE4642", "#883330", "#4E4F56", "#232326", "#121315"], ["#202328", "#121416", "#090A0B", "#66809F", "#495F79", "#314154", "#DA8F8C", "#CD5651", "#B2342E", "#A8A4AB", "#E3DED2", "#F1EEE7"]],
    ["708", "Antique White (#EFE4D3) | Deep Burgundy (#512B3A)", ["#F4EDE3", "#EFE4D3", "#E6D2B4", "#703F52", "#512B3A", "#341A24", "#68C071", "#42AE4D", "#308839", "#574A52", "#272124", "#151113"], ["#291E23", "#171214", "#0C090A", "#AA5A7A", "#833F5A", "#5B2A3D", "#8CDA94", "#51CD5E", "#2EB23C", "#ABA5AA", "#E7DFD1", "#F4EFE6"]],
    ["709", "Moon White (#F0F0EC) | Dark Olive (#3B422D)", ["#F8F8F7", "#F0F0EC", "#DEDED5", "#565F43", "#3B422D", "#23271A", "#6877C0", "#4254AE", "#303F88", "#51504E", "#242322", "#131312"], ["#252720", "#151613", "#0A0B09", "#8A9B69", "#68764C", "#475233", "#8C99DA", "#5166CD", "#2E45B2", "#ABA7AF", "#E8E3D8", "#F4F2EC"]],
    ["710", "Linen White (#F1EBDD) | Midnight Green (#193B32)", ["#F6F3EC", "#F1EBDD", "#E6DABF", "#2A5D4F", "#193B32", "#0B1B17", "#C068AB", "#AE4294", "#883073", "#484E50", "#202122", "#101112"], ["#1C2B27", "#111816", "#080C0B", "#4DB79B", "#348E76", "#226352", "#DA8CC7", "#CD51B0", "#B22E94", "#ABA6AC", "#E8E1D4", "#F4F0E9"]],
    ["711", "Frost Gray (#E5E9EC) | Deep Sapphire (#233A5B)", ["#F1F3F4", "#E5E9EC", "#CDD5DB", "#34527D", "#233A5B", "#15253B", "#C46C63", "#B2483D", "#8B352C", "#4B4E5B", "#212328", "#111316"], ["#1C222C", "#101418", "#080A0C", "#4677BD", "#2F5892", "#1E3C66", "#DC9089", "#D1584D", "#B7362A", "#A9A6AF", "#E4E1D8", "#F1F0EC"]],
    ["712", "Porcelain Beige (#EEE4D7) | Dark Mahogany (#482D25)", ["#F3EEE6", "#EEE4D7", "#E3D1B9", "#684338", "#482D25", "#2A1A15", "#68C0A9", "#42AE91", "#308870", "#554B4C", "#252121", "#141111"], ["#29211E", "#171311", "#0C0909", "#AD6A58", "#854D3D", "#5D3428", "#8CDAC4", "#51CDAA", "#2EB28D", "#ABA5AB", "#E7DFD2", "#F3EFE7"]],
    ["713", "Snow Cream (#F7F4EA) | Deep Emerald (#194E3D)", ["#FBF9F4", "#F7F4EA", "#EDE5CC", "#29715A", "#194E3D", "#0D2C22", "#CC5CB7", "#BC34A3", "#93257F", "#485453", "#202424", "#111313"], ["#1B2D27", "#101916", "#080D0B", "#3FC69A", "#289A75", "#196C51", "#E283D1", "#DB43C0", "#C120A5", "#ADA8AF", "#EAE4D8", "#F5F2EC"]],
    ["714", "Pale Limestone (#DEDCD4) | Deep Indigo (#2D3152)", ["#F8F8F7", "#EEEEEC", "#DBDBD6", "#414671", "#2D3152", "#1C1F35", "#C08A68", "#AE6C42", "#885230", "#4D4C58", "#232127", "#121215"], ["#1E2029", "#121217", "#09090C", "#5B63A8", "#404781", "#2A2F59", "#DAAB8C", "#CD8251", "#B2632E", "#A8A3AA", "#E2DDD1", "#F0EDE7"]],
    ["715", "Cloud Cream (#F3EDE4) | Dark Wine (#4A2935)", ["#F9F6F2", "#F3EDE4", "#E7DAC7", "#693D4D", "#4A2935", "#2D1820", "#68C074", "#42AE51", "#30883C", "#564950", "#262023", "#141113"], ["#291F22", "#171214", "#0C090A", "#A85C77", "#814158", "#5A2B3C", "#8CDA96", "#51CD62", "#2EB241", "#ACA7AE", "#E8E2D6", "#F5F1EA"]],
    ["716", "Soft White (#F5F5F2) | Dark Copper (#51382D)", ["#F8F8F6", "#F5F5F2", "#E4E4DB", "#704F41", "#51382D", "#34231C", "#68C0AF", "#42AE99", "#308877", "#574E4E", "#272223", "#151212"], ["#29221F", "#171312", "#0C0A09", "#A8745C", "#815541", "#5A3A2B", "#8CDACB", "#51CDB5", "#2EB299", "#ACA8B0", "#E9E4DA", "#F5F3ED"]],
    ["717", "Mist White (#E9EEF0) | Deep Pine (#1D4435)", ["#F5F7F8", "#E9EEF0", "#D0DBE0", "#2F6550", "#1D4435", "#0F241C", "#C068B6", "#AE42A1", "#88307D", "#495150", "#202223", "#111212"], ["#1D2B25", "#111815", "#080C0B", "#4DB78E", "#348E6B", "#22634A", "#DA8CD1", "#CD51BF", "#B22EA3", "#AAA7B0", "#E6E2DA", "#F2F1ED"]],
    ["718", "Warm Chalk (#F1E8D8) | Midnight Violet (#332747)", ["#F6F1E8", "#F1E8D8", "#E8D7B9", "#4B3B66", "#332747", "#1E162A", "#C0B568", "#AEA042", "#887C30", "#4F4955", "#232025", "#131114"], ["#221F29", "#141217", "#0A090C", "#795BA8", "#594081", "#3C2A59", "#DAD08C", "#CDBE51", "#B2A22E", "#ABA6AB", "#E8E0D2", "#F4F0E8"]],
    ["719", "Pale Ivory (#F4EEDC) | Deep Ocean (#1C4254)", ["#F8F5EC", "#F4EEDC", "#ECE0BC", "#2C5F77", "#1C4254", "#102733", "#CA5E71", "#BA364D", "#922639", "#495059", "#202327", "#111315"], ["#1B272D", "#101619", "#080B0C", "#409AC4", "#297599", "#1A516B", "#E18394", "#D9445F", "#BE213E", "#ACA7AC", "#E9E2D4", "#F5F1E8"]],
    ["720", "Porcelain Gray (#E4E7E8) | Dark Cocoa (#40312A)", ["#EFF1F1", "#E4E7E8", "#CED4D5", "#5D4940", "#40312A", "#251C17", "#68C0B0", "#42AE9A", "#308878", "#534C4D", "#242122", "#131112"], ["#272220", "#161412", "#0B0A09", "#9D7767", "#78584A", "#533C32", "#8CDACA", "#51CDB4", "#2EB298", "#A9A5AE", "#E4E0D7", "#F1F0EB"]],
    ["721", "Soft Linen (#F0E9DB) | Deep Teal (#19474B)", ["#F5F2EA", "#F0E9DB", "#E5D8BD", "#29696E", "#19474B", "#0D2729", "#CA5E8B", "#BA366D", "#922653", "#485257", "#202325", "#111314"], ["#1B2B2D", "#101819", "#080C0C", "#40BAC4", "#299099", "#1A656B", "#E183AB", "#D94483", "#BE2164", "#ABA6AC", "#E8E1D3", "#F4F0E8"]],
    ["722", "White Sand (#F3EBDD) | Charcoal Green (#303C32)", ["#F8F4ED", "#F3EBDD", "#EADABE", "#47584A", "#303C32", "#1B231D", "#A368C0", "#8A42AE", "#6B3088", "#4E4F50", "#222223", "#121212"], ["#222622", "#131514", "#0A0B0A", "#749079", "#556D59", "#3A4B3D", "#BF8CDA", "#A351CD", "#862EB2", "#ACA6AC", "#E8E1D4", "#F5F0E9"]],
    ["723", "Pale Fog (#E8ECEC) | Dark Garnet (#512936)", ["#F3F5F5", "#E8ECEC", "#D1DADA", "#713C4D", "#512936", "#331921", "#68C077", "#42AE55", "#308840", "#574951", "#272023", "#151113"], ["#2A1E22", "#171113", "#0C090A", "#AD5673", "#853C54", "#5C2739", "#8CDA99", "#51CD66", "#2EB245", "#AAA6AF", "#E5E2D8", "#F2F1EC"]],
    ["724", "Warm Pearl (#E9E2D5) | Deep Cobalt (#263E64)", ["#F8F8F6", "#F0EEEA", "#DFDBD2", "#375686", "#263E64", "#182944", "#C46E64", "#B34A3D", "#8C372C", "#4B4F5E", "#22232A", "#121317"], ["#1C222C", "#101319", "#080A0C", "#4775BD", "#2F5693", "#1E3A67", "#DC9288", "#D15B4C", "#B63A2A", "#AAA4AB", "#E6DED2", "#F2EEE7"]],
    ["725", "Snow Linen (#F6F2E8) | Dark Walnut (#3D2B22)", ["#FAF9F4", "#F6F2E8", "#EBE2CA", "#5C4336", "#3D2B22", "#201611", "#68C0B2", "#42AE9C", "#308879", "#524A4B", "#232021", "#131111"], ["#29221F", "#171412", "#0C0A09", "#A8755C", "#815641", "#5A3A2B", "#8CDACC", "#51CDB7", "#2EB29B", "#ACA8AE", "#E9E3D7", "#F5F2EB"]],
    ["726", "Cloud Beige (#E8DFD0) | Deep Spruce (#1D4439)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#2F6556", "#1D4439", "#0F241E", "#C068AD", "#AE4296", "#883074", "#495151", "#202223", "#111213"], ["#1D2B27", "#111816", "#080C0B", "#4DB799", "#348E74", "#226350", "#DA8CC9", "#CD51B2", "#B22E96", "#AAA4AA", "#E5DED0", "#F2EEE6"]],
    ["727", "Frost Pearl (#E9EEF0) | Dark Aubergine (#3D2942)", ["#F5F7F8", "#E9EEF0", "#D0DBE0", "#593E60", "#3D2942", "#231726", "#A5C068", "#8DAE42", "#6D8830", "#524954", "#242024", "#131114"], ["#262028", "#161217", "#0B090B", "#9563A1", "#71477B", "#4E3055", "#C2DA8C", "#A7CD51", "#8AB22E", "#AAA7B0", "#E6E2DA", "#F2F1ED"]],
    ["728", "Ivory Mist (#F2EBDC) | Deep Marine (#193B50)", ["#F7F3EB", "#F2EBDC", "#E8DABD", "#285774", "#193B50", "#0D212E", "#CD5B69", "#BD3343", "#942431", "#484E58", "#202226", "#111214"], ["#1A262D", "#101619", "#080B0D", "#3D93C7", "#276F9B", "#184D6C", "#E3828E", "#DC4254", "#C21E32", "#ACA6AC", "#E8E1D4", "#F4F0E8"]],
    ["729", "Chalk Beige (#E9E1D5) | Dark Burgundy (#4D2937)", ["#F8F8F6", "#F0EEEA", "#DFDBD2", "#6C3D4F", "#4D2937", "#301821", "#68C072", "#42AE4E", "#30883A", "#564951", "#262023", "#151113"], ["#291E22", "#171214", "#0C090A", "#AA5A79", "#833F59", "#5B2A3D", "#8CDA95", "#51CD60", "#2EB23E", "#AAA4AB", "#E6DED2", "#F2EEE7"]],
    ["730", "Soft Porcelain (#F4F0EA) | Deep Moss (#354532)", ["#FAF8F5", "#F4F0EA", "#E7DDCF", "#4C6149", "#354532", "#202B1E", "#8668C0", "#6742AE", "#4E3088", "#505150", "#232423", "#131313"], ["#222721", "#131613", "#0A0B09", "#74976D", "#55734F", "#3A4F35", "#A68CDA", "#7A51CD", "#5A2EB2", "#ACA7AF", "#E9E3D8", "#F5F2EC"]],
    ["731", "Pale Silver (#E1E5E8) | Dark Indigo (#282B4D)", ["#EDEFF1", "#E1E5E8", "#CAD1D7", "#3C406C", "#282B4D", "#181A2F", "#C08D68", "#AE6F42", "#885530", "#4C4A57", "#222126", "#121115"], ["#1E1F29", "#111217", "#09090C", "#595FAC", "#3E4384", "#292D5C", "#DAAD8C", "#CD8651", "#B2672E", "#A8A5AE", "#E3DFD7", "#F1EFEB"]],
    ["732", "Antique Linen (#E9DDC9) | Dark Forest (#1E4432)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#30654C", "#1E4432", "#0F251B", "#C068BE", "#AE42AB", "#883085", "#495150", "#202322", "#111312"], ["#1D2B24", "#111815", "#080C0A", "#4FB585", "#368C63", "#236244", "#DA8CD8", "#CD51CA", "#B22EAF", "#AAA3A8", "#E6DDCE", "#F2EDE4"]],
    ["733", "Snow Pearl (#F2F3F0) | Deep Mahogany (#44291F)", ["#F8F8F7", "#F2F3F0", "#DEE1D9", "#653F31", "#44291F", "#251610", "#68C0AC", "#42AE95", "#308874", "#54494A", "#242020", "#131111"], ["#2A211D", "#181311", "#0C0908", "#B46C50", "#8B4E37", "#613524", "#8CDAC8", "#51CDB1", "#2EB295", "#ACA8B0", "#E8E4DA", "#F4F2ED"]],
    ["734", "Warm White (#F4EDE1) | Midnight Teal (#143D40)", ["#F9F6F0", "#F4EDE1", "#EADBC2", "#236064", "#143D40", "#081C1E", "#CD5B8C", "#BD336E", "#942454", "#464F53", "#1F2123", "#101113"], ["#1A2C2D", "#101919", "#080C0D", "#3DBDC7", "#27939B", "#18676C", "#E382AC", "#DC4284", "#C21E65", "#ACA7AD", "#E9E2D5", "#F5F1EA"]],
    ["735", "Pale Cloud (#E8EAEB) | Dark Plum (#422D43)", ["#F3F4F4", "#E8EAEB", "#D2D6D8", "#5F4360", "#422D43", "#271A28", "#98C068", "#7DAE42", "#608830", "#534B54", "#252125", "#141114"], ["#272027", "#161316", "#0B090B", "#9A689C", "#754B77", "#513252", "#B6DA8C", "#94CD51", "#76B22E", "#AAA6AF", "#E5E1D8", "#F2F0EC"]],
    ["736", "Cotton Cream (#F5EBDD) | Deep Slate (#303E4B)", ["#F9F4ED", "#F5EBDD", "#EDD9BC", "#455869", "#303E4B", "#1E2730", "#C06869", "#AE4244", "#883032", "#4E4F57", "#232326", "#131315"], ["#202428", "#121416", "#090A0B", "#64839F", "#486279", "#304354", "#DA8C8E", "#CD5155", "#B22E33", "#ACA6AC", "#E9E1D4", "#F5F0E9"]],
    ["737", "Moonstone White (#E7E9E6) | Dark Olive (#3A402B)", ["#F1F2F1", "#E7E9E6", "#D2D6D0", "#555D41", "#3A402B", "#212518", "#687BC0", "#4259AE", "#304388", "#51504E", "#232322", "#131312"], ["#252720", "#151613", "#0B0B09", "#8D9C68", "#6A774B", "#495232", "#8C9CDA", "#516ACD", "#2E49B2", "#A9A6AE", "#E5E1D7", "#F2F0EB"]],
    ["738", "Soft Ivory (#F0E7D9) | Deep Wine (#4B2835)", ["#F5F0E8", "#F0E7D9", "#E6D5BB", "#6A3C4D", "#4B2835", "#2E1720", "#68C073", "#42AE50", "#30883B", "#564950", "#262023", "#141113"], ["#291E22", "#171214", "#0C090A", "#AA5A77", "#833F58", "#5B2A3C", "#8CDA96", "#51CD61", "#2EB23F", "#ABA5AB", "#E8E0D3", "#F4F0E8"]],
    ["739", "Mist Cream (#EDE9E0) | Dark Pine (#1A4133)", ["#F4F2ED", "#EDE9E0", "#DFD7C5", "#2B634F", "#1A4133", "#0C2119", "#C265B5", "#B03FA0", "#892E7C", "#485050", "#202222", "#101212"], ["#1C2B26", "#101816", "#080C0B", "#49BB92", "#31916E", "#20654C", "#DB8BD0", "#CF4FBD", "#B42CA1", "#ABA6AD", "#E7E1D5", "#F3F0E9"]],
    ["740", "Pale Porcelain (#E8E4DC) | Midnight Blue (#1D3150)", ["#F0EDE9", "#E8E4DC", "#D8D1C3", "#2E4972", "#1D3150", "#101C2F", "#C76C61", "#B6473A", "#8E342A", "#494C58", "#202126", "#111115"], ["#1B222C", "#101319", "#080A0C", "#4575C0", "#2D5695", "#1D3A68", "#DE9087", "#D4584A", "#BA3627", "#AAA5AC", "#E5DFD4", "#F2EFE8"]],
    ["741", "Rose Gold (#B76E79) | Midnight Navy (#1A2941)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#2B4163", "#1A2941", "#0C1421", "#C27065", "#B04C3F", "#89382E", "#484954", "#201F23", "#101013"], ["#1C222B", "#101318", "#080A0C", "#4975BB", "#315691", "#203A65", "#DB948B", "#CF5E4F", "#B43C2C", "#A08D98", "#D6BCB6", "#E7D5D3"]],
    ["742", "Champagne (#D9BE91) | Deep Plum (#3C2942)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#583E60", "#3C2942", "#221726", "#A9C068", "#92AE42", "#718830", "#524954", "#242024", "#131114"], ["#262028", "#161217", "#0B090B", "#9263A1", "#6E477B", "#4C3055", "#C6DA8C", "#AECD51", "#91B22E", "#A79D9D", "#E1D4BD", "#EFE7D8"]],
    ["743", "Copper (#B87345) | Dark Emerald (#173D32)", ["#F9F7F6", "#F2ECE9", "#E3D6CF", "#27604F", "#173D32", "#0A1C17", "#C562B0", "#B33C9A", "#8C2B77", "#474F50", "#1F2122", "#101112"], ["#1C2C27", "#101916", "#080C0B", "#45BE9B", "#2E9376", "#1D6651", "#DD88CB", "#D24BB6", "#B7299A", "#A08E8E", "#D7BDA6", "#E8D6C7"]],
    ["744", "Antique Brass (#A88C52) | Deep Burgundy (#462633)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#653A4B", "#462633", "#29151D", "#68C070", "#42AE4C", "#308838", "#544950", "#252023", "#141112"], ["#291E23", "#171214", "#0C090A", "#A95B7B", "#82405B", "#5A2A3E", "#8CDA93", "#51CD5C", "#2EB23A", "#9D9390", "#D2C5AA", "#E4DCCA"]],
    ["745", "Platinum (#C8CDD2) | Obsidian (#1B1D22)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#565D6C", "#3F4450", "#2A2E37", "#C07A68", "#AE5842", "#884230", "#525158", "#252427", "#141416"], ["#222326", "#131415", "#0A0A0B", "#737B92", "#545B6E", "#393E4C", "#DA9E8C", "#CD6E51", "#B24D2E", "#A3A0AA", "#DCD8D1", "#EBEAE6"]],
    ["746", "Bronze (#A8784E) | Midnight Blue (#1D304A)", ["#F9F7F6", "#F1EDEA", "#E1D8D1", "#2E486C", "#1D304A", "#0F1A2A", "#C36B64", "#B1473E", "#8A342D", "#494B56", "#202125", "#111114"], ["#1C222B", "#101418", "#080A0C", "#4879BC", "#305992", "#1F3D66", "#DB908A", "#D0584E", "#B6362B", "#9D8F90", "#D2BFA9", "#E4D7C9"]],
    ["747", "Pewter (#9EA5AA) | Dark Teal (#183E43)", ["#F7F7F8", "#EDEDEE", "#D8D8DA", "#285F66", "#183E43", "#0B1F22", "#C76188", "#B63A69", "#8E2A50", "#484F54", "#202124", "#101213"], ["#1B2A2C", "#101819", "#080C0C", "#43B2C1", "#2C8996", "#1C5F69", "#DE86A8", "#D5487E", "#BA265F", "#9B98A2", "#CFCCC5", "#E2E1DD"]],
    ["748", "Copper Rose (#BD8178) | Deep Indigo (#292A4B)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#3D3E6A", "#292A4B", "#18192E", "#C09268", "#AE7542", "#885A30", "#4C4A57", "#222026", "#121114"], ["#1E1F29", "#121217", "#09090C", "#5B5DA9", "#404282", "#2A2C5A", "#DAB08C", "#CD8B51", "#B26C2E", "#A19198", "#D8C1B6", "#E9D9D2"]],
    ["749", "Silver (#BFC5CC) | Dark Forest (#1C3B30)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#2E5C4C", "#1C3B30", "#0D1C17", "#C068B3", "#AE429E", "#88307B", "#494E4F", "#202122", "#111112"], ["#1D2A26", "#111815", "#090C0B", "#53B28F", "#39896C", "#255F4A", "#DA8CCF", "#CD51BC", "#B22EA0", "#A19FA9", "#D9D6CF", "#E9E8E5"]],
    ["750", "Antique Gold (#BEA166) | Deep Sapphire (#192E4D)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#294670", "#192E4D", "#0D192B", "#CB685D", "#BB4235", "#923026", "#484B57", "#202025", "#111114"], ["#1B222D", "#101319", "#080A0D", "#3F75C6", "#28569A", "#193A6C", "#E28C83", "#DB5243", "#C13020", "#A19794", "#D9CBB0", "#E9E0CF"]],
    ["751", "Rose Bronze (#A87977) | Dark Walnut (#392A24)", ["#F8F6F6", "#EFEBEB", "#DDD4D4", "#574239", "#392A24", "#1D1512", "#68C0AD", "#42AE97", "#308875", "#514A4C", "#232021", "#121111"], ["#282220", "#161412", "#0B0A09", "#A07565", "#7A5648", "#553A30", "#8CDAC8", "#51CDB1", "#2EB295", "#9D8F98", "#D2BFB5", "#E4D7D2"]],
    ["752", "Brushed Steel (#9CA8B2) | Deep Aubergine (#39273E)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#553C5C", "#39273E", "#1F1522", "#A7C068", "#8FAE42", "#6F8830", "#514953", "#232024", "#131113"], ["#262028", "#161216", "#0B090B", "#9365A0", "#6F487A", "#4D3055", "#C4DA8C", "#AACD51", "#8DB22E", "#9A99A4", "#CECDC7", "#E1E2DF"]],
    ["753", "Burnished Gold (#A88B4B) | Midnight Green (#173A32)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#3B8776", "#296658", "#1B473C", "#C266A9", "#B04092", "#892E71", "#4C5A5A", "#222928", "#121716"], ["#1C2B28", "#101817", "#080C0B", "#49BBA1", "#31917B", "#206555", "#DB8BC5", "#CF4FAC", "#B42C8F", "#9D938F", "#D2C4A8", "#E4DBC9"]],
    ["754", "Pale Copper (#C38B6B) | Dark Slate (#2A3540)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#404E5D", "#2A3540", "#171E25", "#C06868", "#AE4242", "#883030", "#4D4D53", "#222124", "#121213"], ["#202427", "#121416", "#090A0B", "#67829D", "#4A6178", "#324253", "#DA8C8C", "#CD5151", "#B22E2E", "#A29395", "#DAC4B2", "#EADBD0"]],
    ["755", "Silver Pearl (#C6CBD0) | Dark Wine (#472B38)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#654051", "#472B38", "#2B1921", "#68C06B", "#42AE46", "#308833", "#554A51", "#252023", "#141113"], ["#281F23", "#171214", "#0B090A", "#A26280", "#7C465F", "#562F41", "#8CDA8F", "#51CD56", "#2EB234", "#A3A0AA", "#DBD8D0", "#EBE9E6"]],
    ["756", "Old Brass (#9D854D) | Deep Teal (#174448)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#26666C", "#174448", "#0B2426", "#CC5C8B", "#BC346D", "#932553", "#475156", "#202224", "#101214"], ["#1A2B2D", "#101819", "#080C0D", "#3DBCC6", "#27919A", "#18656C", "#E382AB", "#DC4283", "#C21E64", "#9B928F", "#CFC3A9", "#E2DAC9"]],
    ["757", "Antique Silver (#AEB4BA) | Deep Plum (#3B2A42)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#563F60", "#3B2A42", "#221826", "#ADC068", "#97AE42", "#758830", "#514A54", "#242024", "#131114"], ["#252028", "#151216", "#0B090B", "#8E65A0", "#6B487A", "#4A3055", "#CADA8C", "#B4CD51", "#98B22E", "#9E9BA5", "#D4D1C9", "#E5E4E1"]],
    ["758", "Rose Champagne (#D0A59B) | Dark Cobalt (#23375A)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#344E7C", "#23375A", "#15233A", "#C47264", "#B24E3E", "#8B3A2D", "#4B4D5B", "#212228", "#111216"], ["#1C222C", "#101318", "#080A0C", "#4873BC", "#305492", "#1F3966", "#DB958A", "#D05F4E", "#B63D2B", "#A5989F", "#DECCC0", "#EDE1DA"]],
    ["759", "Bronze Gold (#A78350) | Deep Pine (#1C3F31)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#2E604C", "#1C3F31", "#0D2018", "#C068B7", "#AE42A3", "#88307F", "#49504F", "#202222", "#111212"], ["#1D2B25", "#111815", "#080C0B", "#4FB58C", "#368C69", "#236248", "#DA8CD2", "#CD51C1", "#B22EA6", "#9D9190", "#D2C2AA", "#E4DACA"]],
    ["760", "Platinum Gray (#BFC4C8) | Dark Mahogany (#422B24)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#614138", "#422B24", "#251713", "#68C0A9", "#42AE91", "#308870", "#534A4C", "#242021", "#131111"], ["#29211E", "#171312", "#0C0909", "#A96D5B", "#824F40", "#5A352A", "#8CDAC4", "#51CDAB", "#2EB28E", "#A19EA8", "#D9D6CE", "#E9E8E4"]],
    ["761", "Copper Penny (#B56F4A) | Midnight Violet (#30243F)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#49385E", "#30243F", "#1A1322", "#C0BB68", "#AEA842", "#888330", "#4E4853", "#221F24", "#121013"], ["#231F29", "#141217", "#0A090B", "#7F5FA6", "#5E437F", "#402D58", "#DAD58C", "#CDC651", "#B2AB2E", "#9F8D8F", "#D6BCA8", "#E7D5C8"]],
    ["762", "Brushed Nickel (#A8B0B5) | Dark Emerald (#174435)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#276752", "#174435", "#0B221A", "#C95FB7", "#B937A3", "#91277F", "#475150", "#202222", "#101212"], ["#1B2D27", "#101916", "#080C0B", "#41C397", "#2A9873", "#1A6A4F", "#E085D1", "#D846C0", "#BE23A5", "#9D9AA4", "#D2D0C8", "#E4E3E0"]],
    ["763", "Champagne Gold (#D3BC8D) | Deep Maroon (#472535)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#67384E", "#472535", "#29151E", "#68C06A", "#42AE45", "#308833", "#554850", "#252023", "#141113"], ["#291E23", "#171214", "#0C090A", "#AC5980", "#843E5F", "#5C2941", "#8CDA8E", "#51CD55", "#2EB233", "#A59D9C", "#DFD3BC", "#EEE6D7"]],
    ["764", "Pewter Silver (#A5ADB2) | Dark Ocean (#193A4D)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#295670", "#193A4D", "#0D202B", "#CB5D6C", "#BB3547", "#922634", "#484E57", "#202225", "#111214"], ["#1B262D", "#101619", "#080B0D", "#3F94C6", "#28709A", "#194D6C", "#E28390", "#DB4357", "#C12035", "#9C9AA4", "#D1CFC7", "#E3E3DF"]],
    ["765", "Rose Metal (#B98285) | Deep Forest (#203F31)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#335F4B", "#203F31", "#102119", "#C068BC", "#AE42A9", "#883084", "#4A504F", "#202222", "#111212"], ["#1E2A24", "#111715", "#090C0A", "#58AD86", "#3D8564", "#285D45", "#DA8CD6", "#CD51C7", "#B22EAC", "#A0919B", "#D7C2BA", "#E8D9D5"]],
    ["766", "Antique Bronze (#9E7955) | Dark Sapphire (#1C3353)", ["#F8F7F6", "#F0EDEA", "#DFD9D2", "#2C4B76", "#1C3353", "#0F1E32", "#C9675F", "#B94137", "#912F27", "#494C59", "#202127", "#111215"], ["#1B222D", "#101419", "#080A0C", "#4177C3", "#2A5898", "#1A3C6A", "#E08C85", "#D85246", "#BE3023", "#9B8F91", "#CFBFAB", "#E2D7CB"]],
    ["767", "Soft Platinum (#C7CDD0) | Deep Aubergine (#38253E)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#543A5C", "#38253E", "#1E1322", "#A9C068", "#92AE42", "#718830", "#504853", "#231F24", "#131013"], ["#261F28", "#161217", "#0B090B", "#9461A3", "#70457D", "#4D2E57", "#C4DA8C", "#ABCD51", "#8EB22E", "#A3A0AA", "#DBD8D0", "#EBEAE6"]],
    ["768", "Warm Brass (#AD9258) | Dark Teal (#193F43)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#296066", "#193F43", "#0C2022", "#C5638A", "#B43C6C", "#8D2B52", "#485054", "#202224", "#101213"], ["#1C2A2C", "#101819", "#080C0C", "#46B3BF", "#2E8A94", "#1D6067", "#DD88AA", "#D34B81", "#B92862", "#9E9492", "#D4C6AC", "#E5DDCB"]],
    ["769", "Copper Gold (#B88956) | Midnight Charcoal (#25282D)", ["#F9F7F6", "#F1EDE9", "#E2D9D0", "#3D4148", "#25282D", "#101214", "#C07268", "#AE4F42", "#883B30", "#4B494E", "#201F21", "#111011"], ["#222325", "#141415", "#0A0A0B", "#757F8F", "#565E6C", "#3A404A", "#DA968C", "#CD6251", "#B2412E", "#A09391", "#D7C4AB", "#E8DBCB"]],
    ["770", "Silver Mist (#C1C8CD) | Deep Burgundy (#482735)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#673B4E", "#482735", "#2B161F", "#68C06E", "#42AE4A", "#308837", "#554950", "#252023", "#141113"], ["#291E23", "#171214", "#0C090A", "#A95B7C", "#82405C", "#5A2A3F", "#8CDA91", "#51CD5A", "#2EB238", "#A29FA9", "#DAD7CF", "#EAE9E5"]],
    ["771", "Pale Rose Gold (#D2A9A0) | Dark Pine (#1D3B30)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#305B4B", "#1D3B30", "#0D1D17", "#C068B4", "#AE429F", "#88307C", "#494E4F", "#202122", "#111212"], ["#1E2A25", "#111815", "#090C0B", "#55AF8E", "#3B876B", "#275E4A", "#DA8CCF", "#CD51BC", "#B22EA0", "#A599A0", "#DFCDC2", "#EDE2DB"]],
    ["772", "Old Copper (#A76C50) | Deep Indigo (#252C4B)", ["#F9F7F6", "#F1ECEA", "#E1D6D1", "#38416B", "#252C4B", "#151A2D", "#C08468", "#AE6442", "#884C30", "#4B4A57", "#212126", "#111114"], ["#1E202A", "#111218", "#09090C", "#5566AF", "#3B4987", "#27315E", "#DAA48C", "#CD7851", "#B2582E", "#9D8D90", "#D2BBAA", "#E4D5CA"]],
    ["773", "Antique Platinum (#BEC2C5) | Dark Olive (#333A2A)", ["#F7F7F8", "#EDEDEE", "#D8D8DA", "#4D5740", "#333A2A", "#1C2016", "#686EC0", "#4249AE", "#303688", "#4F4E4D", "#232221", "#121212"], ["#242721", "#151613", "#0A0B09", "#85976D", "#63734F", "#444F35", "#8C90DA", "#5158CD", "#2E36B2", "#A19EA7", "#D9D5CD", "#E9E7E3"]],
    ["774", "Bronze Rose (#B27D78) | Midnight Green (#183B32)", ["#F8F6F6", "#F0EBEA", "#DFD4D2", "#295D50", "#183B32", "#0A1B17", "#C166AB", "#AF4094", "#882E73", "#484E50", "#1F2122", "#101112"], ["#1C2B27", "#111816", "#080C0B", "#4ABA9D", "#329078", "#206553", "#D98BC7", "#CD50AF", "#B22E92", "#9F9098", "#D5C0B6", "#E6D8D2"]],
    ["775", "Brushed Champagne (#CDBA91) | Deep Plum (#3B2942)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#563E60", "#3B2942", "#221726", "#ADC068", "#96AE42", "#748830", "#514954", "#242024", "#131114"], ["#262028", "#151217", "#0B090B", "#8F63A1", "#6C477B", "#4A3055", "#C9DA8C", "#B2CD51", "#96B22E", "#A49C9D", "#DDD2BD", "#ECE6D8"]],
    ["776", "Gunmetal Silver (#929DA5) | Dark Walnut (#392A24)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#574239", "#392A24", "#1D1512", "#68C0AD", "#42AE97", "#308875", "#514A4C", "#232021", "#121111"], ["#282220", "#161412", "#0B0A09", "#A07565", "#7A5648", "#553A30", "#8CDAC8", "#51CDB1", "#2EB295", "#9897A1", "#CBCAC3", "#DFDFDC"]],
    ["777", "Copper Blush (#C08B7A) | Deep Teal (#173F42)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#276165", "#173F42", "#0B1F21", "#C9608D", "#B8386F", "#902855", "#475054", "#202123", "#101213"], ["#1B2B2C", "#101819", "#080C0C", "#42B9C2", "#2B8F97", "#1B646A", "#E086AC", "#D74784", "#BD2465", "#A29398", "#D9C4B6", "#E9DBD3"]],
    ["778", "Antique Pewter (#9BA4A6) | Dark Wine (#482D39)", ["#F7F8F8", "#EDEEEE", "#D8DADA", "#664252", "#482D39", "#2C1B23", "#68C06D", "#42AE48", "#308835", "#554B51", "#252124", "#141113"], ["#282023", "#171214", "#0B090A", "#A1637F", "#7B475E", "#553040", "#8CDA90", "#51CD58", "#2EB236", "#9A98A1", "#CECCC3", "#E1E1DD"]],
    ["779", "Muted Gold (#B9A16D) | Dark Forest (#1B4031)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#2C624C", "#1B4031", "#0D2018", "#C068B8", "#AE42A4", "#883080", "#48504F", "#202222", "#111212"], ["#1C2B25", "#111815", "#080C0B", "#4DB78C", "#348E69", "#226348", "#DA8CD3", "#CD51C2", "#B22EA7", "#A09796", "#D7CBB2", "#E8E0D0"]],
    ["780", "Rose Silver (#C6B7B9) | Midnight Blue (#1B2D49)", ["#F8F7F7", "#EEECEC", "#DBD6D6", "#2C456B", "#1B2D49", "#0E1828", "#C66C62", "#B4483B", "#8D352A", "#484B56", "#202025", "#111114"], ["#1B222C", "#101319", "#080A0C", "#4675BF", "#2E5694", "#1D3A67", "#DD9188", "#D35A4B", "#B93828", "#A39CA5", "#DBD2C9", "#EBE5E1"]],
    ["781", "Desert Ochre (#C18B43) | Deep Forest (#244435)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#38634F", "#244435", "#14271E", "#C068BD", "#AE42AA", "#883085", "#4B5150", "#212323", "#111313"], ["#1E2924", "#121715", "#090C0A", "#5AAA85", "#3F8363", "#2A5B44", "#DA8CD7", "#CD51C9", "#B22EAE", "#A2938D", "#DAC4A6", "#EADBC7"]],
    ["782", "Burnt Clay (#A85F45) | Pale Sage (#D8DFC9)", ["#F8F8F6", "#EEF0EB", "#DADFD3", "#864F3C", "#65392A", "#46261B", "#66C1AB", "#41AE94", "#2F8873", "#5D4E4D", "#2A2322", "#171312"], ["#2B201C", "#181311", "#0C0908", "#B9684A", "#8F4B32", "#643220", "#8CDAC7", "#51CDB0", "#2EB294", "#A6A4A8", "#E0DECE", "#EFEEE4"]],
    ["783", "Canyon Brown (#8B5944) | Soft Turquoise (#B9DEDA)", ["#F6F9F8", "#EAF1F0", "#D1E1DF", "#A97159", "#8B5944", "#6E4533", "#68C0AE", "#42AE98", "#308876", "#685755", "#312827", "#1C1615"], ["#2A211E", "#181311", "#0C0A09", "#AF6F55", "#87513B", "#5E3727", "#8CDAC9", "#51CDB3", "#2EB297", "#A0A4AC", "#D7DDD3", "#E8EEE8"]],
    ["784", "Dune Beige (#D4B991) | Dark Teal (#21464B)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#33656C", "#21464B", "#12292C", "#C06889", "#AE426B", "#883051", "#4A5257", "#212325", "#111314"], ["#1D292B", "#111718", "#080C0C", "#4FA9B5", "#36828C", "#235A62", "#DA8CA9", "#CD5180", "#B22E60", "#A69C9D", "#DFD2BD", "#EEE5D8"]],
    ["785", "Rust Orange (#B65C35) | Pale Blue (#D0E1E9)", ["#F6F8F9", "#EAEEF1", "#D1DAE1", "#924E30", "#6F3820", "#4D2514", "#58D0B8", "#2FC1A4", "#219780", "#604E4A", "#2B2321", "#181311"], ["#2D201A", "#19120F", "#0D0908", "#CA663A", "#9E4924", "#6F3116", "#80E5D1", "#3EE0C0", "#1AC7A5", "#A5A4AF", "#DEDED8", "#EDEEEB"]],
    ["786", "Earthy Olive (#77774B) | Rose Beige (#DCC5B6)", ["#F9F7F6", "#F1ECEA", "#E1D6D1", "#949461", "#77774B", "#5C5C38", "#6894C0", "#4278AE", "#305C88", "#625F57", "#2E2C28", "#1A1916"], ["#282820", "#161612", "#0B0B09", "#A0A065", "#7A7A48", "#555530", "#8CB3DA", "#518FCD", "#2E70B2", "#A79FA4", "#E2D6C8", "#F0E8E0"]],
    ["787", "Canyon Rose (#B97A72) | Dark Moss (#3F5039)", ["#F8F6F6", "#F0EBEA", "#DFD4D2", "#576D4F", "#3F5039", "#2A3625", "#7D68C0", "#5C42AE", "#453088", "#525451", "#252624", "#141513"], ["#222721", "#141613", "#0A0B09", "#77996C", "#58744E", "#3C5035", "#9E8CDA", "#6E51CD", "#4D2EB2", "#A09097", "#D7BFB4", "#E8D8D1"]],
    ["788", "Dry Grass (#A69A68) | Deep Plum (#493343)", ["#F8F8F6", "#F0EFEB", "#DFDDD3", "#66495E", "#493343", "#2E202A", "#7BC068", "#5AAE42", "#448830", "#554C54", "#262225", "#141214"], ["#272125", "#161315", "#0B090B", "#9A6A8D", "#754D6A", "#513449", "#9DDA8C", "#6DCD51", "#4CB22E", "#9C9695", "#D1C9B1", "#E4DFCF"]],
    ["789", "Desert Stone (#B49C80) | Midnight Blue (#273B52)", ["#F8F7F6", "#F0EDEB", "#DFD8D3", "#3A5472", "#273B52", "#172534", "#C06B68", "#AE4642", "#883330", "#4C4E58", "#222327", "#121315"], ["#1D232A", "#111418", "#090A0C", "#537FB2", "#395E89", "#25405F", "#DA8F8C", "#CD5651", "#B2342E", "#9F969A", "#D6CAB8", "#E7DFD4"]],
    ["790", "Burnt Amber (#C07832) | Sage Gray (#A7B19A)", ["#F7F8F7", "#EDEEEC", "#D9DBD6", "#95602D", "#71471E", "#4E3013", "#54D3D2", "#2BC4C3", "#1D9A99", "#60524A", "#2C2521", "#181411"], ["#2E241A", "#1A140F", "#0D0A08", "#CF8135", "#A26020", "#724213", "#7CE9E8", "#38E5E4", "#15CBCA", "#9D9B9F", "#D2D0C0", "#E4E4DA"]],
    ["791", "Terracotta Earth (#B96F53) | Pale Mint (#D1E5D8)", ["#F6F8F7", "#EAF0EC", "#D2DFD6", "#86503B", "#653A29", "#46271B", "#66C2AD", "#40B097", "#2E8975", "#5D4E4D", "#2A2322", "#171312"], ["#2B201C", "#181311", "#0C0908", "#BA694A", "#904C32", "#653320", "#8BD9C8", "#50CDB1", "#2EB294", "#A5A5AB", "#DEDFD2", "#EDEFE8"]],
    ["792", "Sand Dune (#D8C5A5) | Forest Green (#315640)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#467459", "#315640", "#20392A", "#B868C0", "#A442AE", "#803088", "#4F5653", "#232625", "#131514"], ["#1F2923", "#121714", "#090B0A", "#5DA67B", "#427F5B", "#2C583E", "#D28CDA", "#C151CD", "#A62EB2", "#A69FA1", "#E0D6C3", "#EFE8DC"]],
    ["793", "Clay Brown (#93634C) | Powder Lavender (#D9D0E3)", ["#F7F6F8", "#EDEBF0", "#D8D3DF", "#7D5645", "#5E3F31", "#412A20", "#68C0AF", "#42AE99", "#308877", "#5B504F", "#292323", "#171313"], ["#29221E", "#171311", "#0C0A09", "#AC7357", "#84543D", "#5C3928", "#8CDACC", "#51CDB7", "#2EB29B", "#A7A1AD", "#E1D9D6", "#EFEBEA"]],
    ["794", "Desert Rose (#C48C82) | Dark Olive (#454831)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#616547", "#454831", "#2B2D1E", "#6889C0", "#426AAE", "#305188", "#54524F", "#252423", "#141313"], ["#262720", "#161613", "#0B0B09", "#959B69", "#71764C", "#4E5233", "#8CA9DA", "#5180CD", "#2E60B2", "#A2939A", "#DAC5B9", "#EADCD5"]],
    ["795", "Ochre Gold (#C19543) | Deep Navy (#283A53)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#3B5273", "#283A53", "#182435", "#C06F68", "#AE4B42", "#883730", "#4C4E59", "#222227", "#121215"], ["#1D232A", "#111418", "#090A0C", "#547BB0", "#3A5B88", "#263E5F", "#DA928C", "#CD5B51", "#B2392E", "#A2958D", "#DAC7A6", "#EADEC7"]],
    ["796", "Warm Taupe (#A18C78) | Pine Green (#315344)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#46715E", "#315344", "#1F372C", "#C068BB", "#AE42A7", "#883082", "#4F5555", "#232625", "#131514"], ["#1F2824", "#121715", "#090B0A", "#60A486", "#447E64", "#2D5745", "#DA8CD5", "#CD51C6", "#B22EAB", "#9B9398", "#D0C5B6", "#E3DCD2"]],
    ["797", "Burnt Sienna (#A65D42) | Pale Cream (#EDE1CA)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#874F3B", "#663929", "#47261B", "#66C2AC", "#40B095", "#2E8974", "#5D4E4D", "#2A2322", "#171312"], ["#2B201C", "#181310", "#0C0908", "#BB6849", "#914B31", "#653220", "#8BDBC8", "#4FCFB1", "#2CB495", "#ABA4A8", "#E7DECE", "#F3EEE5"]],
    ["798", "Canyon Sand (#D0B18C) | Dark Burgundy (#58313D)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#774555", "#58313D", "#3B2028", "#68C079", "#42AE57", "#308841", "#594C53", "#282225", "#161214"], ["#291F22", "#171213", "#0C090A", "#A85C74", "#814155", "#5A2B3A", "#8CDA9A", "#51CD68", "#2EB247", "#A59B9C", "#DED0BC", "#EDE4D7"]],
    ["799", "Earthy Copper (#AC704E) | Sage Mint (#C7D8C5)", ["#F7F8F6", "#ECEFEB", "#D6DDD4", "#825840", "#62402D", "#442B1D", "#68C0B4", "#42AE9F", "#30887C", "#5C504E", "#2A2423", "#171312"], ["#2A221D", "#181311", "#0C0A08", "#B47450", "#8B5537", "#613A24", "#8CDACE", "#51CDBB", "#2EB29F", "#A3A2A7", "#DBDCCD", "#EBECE3"]],
    ["800", "Desert Moss (#85835E) | Warm Blush (#E5C5BD)", ["#F9F6F6", "#F1EBE9", "#E2D4D0", "#716E51", "#54523B", "#3A3828", "#689BC0", "#4280AE", "#306288", "#585552", "#282625", "#161514"], ["#272621", "#161613", "#0B0B09", "#99966C", "#74724E", "#504F35", "#8CB6DA", "#5195CD", "#2E77B2", "#A99FA6", "#E4D6CA", "#F1E8E2"]],
    ["801", "Golden Clay (#C2924E) | Deep Slate (#35434C)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#4B5D69", "#35434C", "#222B31", "#C06872", "#AE424E", "#88303A", "#505157", "#242426", "#131315"], ["#212427", "#131516", "#090A0B", "#6A879A", "#4D6575", "#344551", "#DA8C93", "#CD515D", "#B22E3B", "#A29490", "#DAC6A9", "#EADDC9"]],
    ["802", "Rustic Rose (#B77C7B) | Dark Forest (#294735)", ["#F8F6F6", "#F0EAEA", "#DFD2D2", "#3D664D", "#294735", "#182A1F", "#B768C0", "#A342AE", "#7F3088", "#4C5250", "#222323", "#121313"], ["#1F2823", "#121714", "#090B0A", "#5FA67B", "#437F5B", "#2D583E", "#D18CDA", "#C051CD", "#A52EB2", "#A09099", "#D6C0B6", "#E7D8D3"]],
    ["803", "Dried Fern (#89906B) | Burnt Umber (#754B36)", ["#F8F8F7", "#EEEFEC", "#DADDD6", "#956249", "#754B36", "#573626", "#68C0B2", "#42AE9C", "#308879", "#625351", "#2D2624", "#191514"], ["#2A221D", "#181311", "#0C0A09", "#B37252", "#8A5338", "#603825", "#8CDACC", "#51CDB7", "#2EB29B", "#979495", "#C9C6B2", "#DDDCD0"]],
    ["804", "Sandstone Pink (#D1A58E) | Deep Teal (#275358)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#397279", "#275358", "#183639", "#C0688B", "#AE426D", "#883053", "#4C555A", "#222628", "#121516"], ["#1D292B", "#111718", "#080C0C", "#4FAAB5", "#36838C", "#235B62", "#DA8CAB", "#CD5182", "#B22E63", "#A5989C", "#DECCBC", "#EDE1D7"]],
    ["805", "Canyon Ochre (#B77C35) | Pale Sage (#D7DDC5)", ["#F8F8F6", "#EEF0EB", "#DADFD3", "#926530", "#6F4B20", "#4D3314", "#58CAD0", "#2FBAC1", "#219297", "#60534A", "#2B2521", "#181411"], ["#2E251A", "#19150F", "#0D0A08", "#CA893A", "#9E6724", "#6F4716", "#80E0E5", "#3ED8E0", "#1ABEC7", "#A6A3A7", "#E0DDCD", "#EEEDE3"]],
    ["806", "Dusty Earth (#9D846C) | Deep Indigo (#343B5A)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#495178", "#343B5A", "#22273E", "#C08468", "#AE6442", "#884C30", "#4F4E5B", "#242329", "#131316"], ["#1F2128", "#121317", "#09090B", "#5F6CA6", "#434E7F", "#2D3558", "#DAA48C", "#CD7851", "#B2582E", "#9B9296", "#CFC2B2", "#E2DAD0"]],
    ["807", "Red Clay (#A9553D) | Pale Aqua (#C7E2DE)", ["#F6F8F8", "#EAF0EF", "#D2DFDD", "#8B4A37", "#693526", "#492318", "#61C7AB", "#3AB694", "#2A8E73", "#5E4D4C", "#2B2222", "#181212"], ["#2C1F1B", "#191210", "#0C0908", "#C06045", "#95442D", "#682D1D", "#87DEC6", "#4AD4AD", "#27BA90", "#A3A4AC", "#DBDED4", "#EBEEE9"]],
    ["808", "Golden Dune (#D0AA6F) | Dark Spruce (#29493D)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#3D6858", "#29493D", "#182C25", "#C068B5", "#AE42A0", "#88307C", "#4C5253", "#222424", "#121313"], ["#1F2925", "#121715", "#090B0B", "#5DA78C", "#428069", "#2C5948", "#DA8CD0", "#CD51BD", "#B22EA1", "#A59996", "#DECEB3", "#EDE2D0"]],
    ["809", "Earth Brown (#805B43) | Pale Rose (#E6CCCA)", ["#F9F6F6", "#F1EAEA", "#E1D1D1", "#9E7358", "#805B43", "#634532", "#68C0B6", "#42AEA2", "#30887E", "#655754", "#2F2827", "#1B1615"], ["#29231E", "#171412", "#0C0A09", "#AC7959", "#84593E", "#5C3D29", "#8CDAD0", "#51CDBE", "#2EB2A2", "#A9A0A8", "#E5D8CE", "#F2EAE5"]],
    ["810", "Muted Terracotta (#B87961) | Deep Blue Gray (#3D5363)", ["#F9F6F6", "#F1EBE9", "#E2D4D0", "#526D81", "#3D5363", "#2B3B47", "#C0686E", "#AE424A", "#883037", "#52555D", "#25262A", "#141517"], ["#1F2428", "#121517", "#090A0B", "#6287A1", "#46657B", "#2F4555", "#DA8C93", "#CD515C", "#B22E3A", "#A08F93", "#D7BFAF", "#E8D7CD"]],
    ["811", "Dry Sage (#929A7A) | Dark Mahogany (#4A3027)", ["#F8F8F7", "#EEEEEC", "#DBDBD6", "#69473B", "#4A3027", "#2D1C17", "#68C0AB", "#42AE94", "#308873", "#564B4C", "#262122", "#141112"], ["#29211E", "#171312", "#0C0A09", "#AB6E58", "#83503E", "#5B3629", "#8CDAC7", "#51CDAF", "#2EB292", "#989698", "#CBC9B6", "#DFDFD3"]],
    ["812", "Desert Copper (#B97851) | Pale Lavender (#DDD4E8)", ["#F7F6F8", "#EDEAF0", "#D9D2DF", "#87583B", "#664029", "#472B1B", "#66C2B6", "#40B0A2", "#2E897E", "#5D504D", "#2A2422", "#171312"], ["#2B221C", "#181310", "#0C0A08", "#BA7449", "#905531", "#643A20", "#8ADAD1", "#4FCEBF", "#2DB3A3", "#A7A2AE", "#E2DAD7", "#F0EBEB"]],
    ["813", "Sandstone Gray (#A89A87) | Deep Emerald (#275343)", ["#F8F7F7", "#EFEDEC", "#DDD8D6", "#3A735E", "#275343", "#18352A", "#C068B4", "#AE429F", "#88307C", "#4C5554", "#222525", "#121414"], ["#1D2A25", "#111815", "#090C0B", "#53B28F", "#39896C", "#255F4A", "#DA8CCF", "#CD51BC", "#B22EA0", "#9D969B", "#D2C9BA", "#E4DFD6"]],
    ["814", "Warm Clay (#C18B70) | Midnight Blue (#263951)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#395271", "#263951", "#172333", "#C06D68", "#AE4842", "#883530", "#4B4E58", "#222227", "#121215"], ["#1D232A", "#111418", "#090A0C", "#537CB2", "#395C89", "#253F5F", "#DA918C", "#CD5951", "#B2372E", "#A29396", "#DAC4B3", "#EADBD1"]],
    ["815", "Rustic Olive (#858052) | Pale Peach (#EBD0BA)", ["#FAF7F5", "#F3EDE8", "#E6D8CC", "#76724B", "#585536", "#3C3A24", "#689BC0", "#4281AE", "#306388", "#595651", "#282624", "#161513"], ["#28271F", "#171612", "#0B0B09", "#A19B62", "#7B7646", "#55512F", "#8CBADA", "#519ACD", "#2E7CB2", "#AAA1A5", "#E6D9C9", "#F3EBE1"]],
    ["816", "Burnt Walnut (#754D39) | Soft Mint (#C9E0D2)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#94654D", "#754D39", "#573829", "#68C0B2", "#42AE9C", "#308879", "#625351", "#2D2625", "#191514"], ["#2A221E", "#181311", "#0C0A09", "#B07354", "#87543A", "#5E3926", "#8CDACC", "#51CDB8", "#2EB29C", "#A3A4AA", "#DCDED1", "#EBEEE6"]],
    ["817", "Earthy Coral (#C17A68) | Deep Pine (#2C4A3A)", ["#F9F6F6", "#F1EBE9", "#E2D4D0", "#416853", "#2C4A3A", "#1A2E23", "#BD68C0", "#AA42AE", "#853088", "#4D5352", "#222424", "#121413"], ["#1F2823", "#121714", "#090B0A", "#61A380", "#457D5F", "#2E5741", "#D68CDA", "#C851CD", "#AD2EB2", "#A29095", "#DABFB1", "#EAD8CF"]],
    ["818", "Dune Gold (#C6A56B) | Dark Plum (#493248)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#664865", "#493248", "#2E1F2E", "#90C068", "#73AE42", "#588830", "#554C56", "#262126", "#141214"], ["#272027", "#161316", "#0B090B", "#9B6999", "#764C74", "#523350", "#AFDA8C", "#89CD51", "#6AB22E", "#A39895", "#DBCCB2", "#EBE1D0"]],
    ["819", "Canyon Taupe (#A48B79) | Deep Ocean (#244A5A)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#36677B", "#244A5A", "#162F3A", "#C26578", "#B03F56", "#892E40", "#4B535B", "#212428", "#121416"], ["#1C272B", "#101618", "#080B0C", "#4999BB", "#317491", "#205065", "#DB8B9A", "#CF4F68", "#B42C47", "#9C9398", "#D1C4B6", "#E3DBD3"]],
    ["820", "Rusted Copper (#A96546) | Pale Pistachio (#D7DFC0)", ["#F8F8F6", "#EFF0EA", "#DDDFD2", "#86533C", "#653C2A", "#46281B", "#66C1AF", "#41AE99", "#2F8877", "#5D4F4D", "#2A2322", "#171312"], ["#2B211C", "#181311", "#0C0908", "#B96E4C", "#8F5033", "#643621", "#8CDACB", "#51CDB6", "#2EB29A", "#A6A4A6", "#E0DECB", "#EEEEE2"]],
    ["821", "Moonstone Blue (#8BA9C2) | Dark Amethyst (#3D3151)", ["#F6F7F8", "#EAEDF0", "#D2D9DF", "#55466F", "#3D3151", "#271F35", "#C0B568", "#AEA042", "#887C30", "#524C58", "#252127", "#141215"], ["#231F28", "#141217", "#0A090B", "#7A61A3", "#5A457C", "#3D2E56", "#DAD08C", "#CDBE51", "#B2A22E", "#9799A7", "#C9CDCC", "#DEE2E3"]],
    ["822", "Celestial Pink (#DDA9B9) | Midnight Teal (#173D42)", ["#F9F6F7", "#F1E9EC", "#E2D0D6", "#275E65", "#173D42", "#0B1E21", "#C96088", "#B83869", "#902850", "#474F54", "#202123", "#101213"], ["#1B2A2C", "#101819", "#080C0C", "#42B3C2", "#2B8A97", "#1B606A", "#E086A8", "#D7477E", "#BD245E", "#A799A5", "#E2CDC9", "#F0E2E1"]],
    ["823", "Nebula Purple (#78649A) | Pale Stardust (#E5DCEB)", ["#EFE9F2", "#E5DCEB", "#D2C1DD", "#5B4E74", "#433857", "#2D253C", "#C0B368", "#AE9E42", "#887B30", "#544E5A", "#262328", "#141316"], ["#232027", "#141216", "#0A090B", "#7B669F", "#5B4979", "#3E3154", "#DAD08C", "#CDBD51", "#B2A12E", "#A9A3AF", "#E4DDD8", "#F1EDEC"]],
    ["824", "Cosmic Navy (#1B2A49) | Solar Peach (#F2C5A8)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#2C406B", "#1B2A49", "#0E1628", "#C67362", "#B4503B", "#8D3B2A", "#484A56", "#202025", "#111114"], ["#1B212C", "#101319", "#08090C", "#466DBF", "#2E4F94", "#1D3567", "#DD9788", "#D3634B", "#B94228", "#AC9FA2", "#E8D6C4", "#F4E8DD"]],
    ["825", "Aurora Teal (#3B8884) | Moonlight Gray (#D9E1E5)", ["#F6F8F8", "#EBEEEF", "#D4DBDD", "#4EA8A3", "#3B8884", "#2B6A67", "#C06898", "#AE427D", "#883060", "#516466", "#252F30", "#141B1B"], ["#1D2B2A", "#111818", "#080C0C", "#4EB6B0", "#358D88", "#22625F", "#DA8CB7", "#CD5196", "#B22E78", "#A7A4AE", "#E1DED6", "#EFEEEA"]],
    ["826", "Stardust Violet (#A28DB5) | Deep Space (#20223A)", ["#F7F6F8", "#EDEBEF", "#D9D4DD", "#343759", "#20223A", "#0F101D", "#C08D68", "#AE7042", "#885530", "#4A4752", "#201F23", "#111012"], ["#1F1F29", "#121217", "#09090C", "#5C62A8", "#414681", "#2B2F5A", "#DAAC8C", "#CD8551", "#B2662E", "#9C93A4", "#D0C5C8", "#E3DCE0"]],
    ["827", "Lunar Silver (#C5CFD7) | Cosmic Burgundy (#482D43)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#66425F", "#482D43", "#2C1B29", "#84C068", "#64AE42", "#4C8830", "#554B54", "#252125", "#141114"], ["#282026", "#171216", "#0B090B", "#A16395", "#7B4771", "#55304E", "#A4DA8C", "#77CD51", "#57B22E", "#A3A1AB", "#DBD9D2", "#EAEAE7"]],
    ["828", "Meteor Brown (#6D5147) | Aurora Mint (#C1E3D8)", ["#F6F9F8", "#E9F1EE", "#D0E2DB", "#8A695D", "#6D5147", "#523C34", "#68C0AB", "#42AE94", "#308873", "#5F5555", "#2C2727", "#191515"], ["#272220", "#161312", "#0B0A09", "#9E7566", "#785649", "#533A31", "#8CDAC8", "#51CDB1", "#2EB295", "#A2A5AB", "#DADFD2", "#EAEFE8"]],
    ["829", "Galaxy Blue (#3B5B8A) | Pale Comet (#E2E4EC)", ["#EFF0F4", "#E2E4EC", "#C9CDDC", "#4E73AA", "#3B5B8A", "#2B456C", "#C07068", "#AE4C42", "#883830", "#515768", "#252831", "#14161C"], ["#1D222B", "#111418", "#080A0C", "#4D77B7", "#34588E", "#223C63", "#DA938C", "#CD5D51", "#B23B2E", "#A8A5AF", "#E3DFD8", "#F1EFEC"]],
    ["830", "Solar Rose (#CE8796) | Deep Cosmos (#24243A)", ["#F9F6F6", "#F1E9EB", "#E2D0D4", "#393958", "#24243A", "#12121E", "#C09468", "#AE7842", "#885C30", "#4B4852", "#211F23", "#111013"], ["#202028", "#121217", "#09090B", "#6363A1", "#47477B", "#303055", "#DAB38C", "#CD8F51", "#B2702E", "#A4929E", "#DDC3BF", "#ECDAD9"]],
    ["831", "Nebula Teal (#367D83) | Lunar Cream (#EDE3D1)", ["#F9F8F6", "#F1EEE9", "#E2DBD0", "#499CA3", "#367D83", "#275F64", "#C1678D", "#AF416F", "#892F55", "#506166", "#252D30", "#14191B"], ["#1C2A2B", "#111818", "#080C0C", "#4CB0B9", "#33888F", "#215F64", "#DA8CAC", "#CD5185", "#B22E66", "#ABA5AA", "#E7DFD0", "#F3EFE6"]],
    ["832", "Cosmic Plum (#61466F) | Stardust Blue (#B9C9DE)", ["#F6F7F9", "#EAEDF1", "#D1D8E1", "#7C5C8C", "#61466F", "#493354", "#B2C068", "#9DAE42", "#7A8830", "#5C5261", "#2B252D", "#181419"], ["#252028", "#151216", "#0B090B", "#8C65A0", "#69487A", "#483055", "#CDDA8C", "#B9CD51", "#9DB22E", "#A09FAC", "#D7D7D4", "#E8E9E9"]],
    ["833", "Aurora Green (#4B8A6B) | Space Charcoal (#292F39)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#3F4856", "#292F39", "#16191F", "#C07268", "#AE4F42", "#883B30", "#4C4B51", "#212023", "#121113"], ["#212327", "#131416", "#090A0B", "#6D7C97", "#4F5C73", "#353F4F", "#DA968C", "#CD6251", "#B2412E", "#8A9395", "#B6C4B2", "#D0DBD0"]],
    ["834", "Moonlight Lavender (#C8BFDD) | Deep Sapphire (#263A62)", ["#F7F6F8", "#ECEAF0", "#D6D2DF", "#385183", "#263A62", "#182642", "#C47464", "#B2513E", "#8B3C2D", "#4B4E5D", "#222329", "#121317"], ["#1C212C", "#101318", "#080A0C", "#486FBC", "#305192", "#1F3766", "#DB978A", "#D0634E", "#B6422B", "#A39DAC", "#DCD4D4", "#EBE7E9"]],
    ["835", "Solar Gold (#C99E43) | Midnight Violet (#322747)", ["#FAF8F5", "#F3EFE8", "#E6DDCC", "#4A3B66", "#322747", "#1D162A", "#C0B268", "#AE9D42", "#887A30", "#4F4955", "#232025", "#121114"], ["#221F29", "#141217", "#0A090C", "#765BA8", "#574081", "#3B2A59", "#DACE8C", "#CDBA51", "#B29E2E", "#A3978D", "#DCCAA6", "#EBE0C7"]],
    ["836", "Galaxy Rose (#B97991) | Deep Forest (#1D4536)", ["#F8F6F7", "#F0EAEC", "#DFD2D6", "#2F6651", "#1D4536", "#0F251D", "#C068B5", "#AE42A0", "#88307C", "#495151", "#202323", "#111312"], ["#1C2B26", "#111815", "#080C0B", "#4BB88F", "#338E6C", "#21634A", "#DA8CD0", "#CD51BD", "#B22EA1", "#A08F9D", "#D7BFBD", "#E8D7D8"]],
    ["837", "Celestial Gray (#A4B1BF) | Cosmic Teal (#1E454B)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#2F656D", "#1E454B", "#10272B", "#C26588", "#B03F69", "#892E50", "#495157", "#202325", "#111314"], ["#1C292B", "#101718", "#080C0C", "#49ACBB", "#318491", "#205C65", "#DB8BA8", "#CF4F7E", "#B42C5E", "#9C9BA6", "#D1D0CB", "#E3E4E2"]],
    ["838", "Nebula Peach (#D8A18B) | Midnight Blue (#1E3152)", ["#F9F6F5", "#F2EBE8", "#E4D4CD", "#2F4874", "#1E3152", "#111D31", "#C66F62", "#B54B3B", "#8D372A", "#494C58", "#212126", "#111215"], ["#1B212C", "#101319", "#080A0C", "#4572C0", "#2D5395", "#1D3868", "#DE9387", "#D45C4A", "#BA3A27", "#A6979C", "#E0CBBB", "#EFE0D7"]],
    ["839", "Stardust Mint (#B8D9CC) | Dark Aubergine (#3B2A43)", ["#F6F8F8", "#EAF0EE", "#D2DFDB", "#563F61", "#3B2A43", "#221827", "#B0C068", "#9AAE42", "#788830", "#514A54", "#242025", "#131114"], ["#252028", "#151217", "#0B090B", "#8D63A0", "#6A477A", "#492F54", "#CBDA8C", "#B6CD51", "#9AB22E", "#A0A3A9", "#D7DCCF", "#E8ECE5"]],
    ["840", "Lunar Coral (#D98D7E) | Deep Indigo (#2D3153)", ["#F9F6F5", "#F2EAE8", "#E4D2CD", "#414672", "#2D3153", "#1C1F36", "#C08A68", "#AE6C42", "#885230", "#4D4C59", "#232127", "#121215"], ["#1E2029", "#121217", "#09090C", "#5B63A9", "#404782", "#2A305A", "#DAAB8C", "#CD8251", "#B2632E", "#A79399", "#E1C5B7", "#EFDCD4"]],
    ["841", "Cosmic Sage (#829B8A) | Space Burgundy (#4C2B3C)", ["#F7F8F7", "#ECEEED", "#D6DBD9", "#6B3F56", "#4C2B3C", "#2F1A25", "#69C068", "#44AE42", "#328830", "#564A52", "#262124", "#151113"], ["#291F24", "#171214", "#0B090A", "#A75D83", "#804262", "#592C43", "#8DDA8C", "#53CD51", "#31B22E", "#95969C", "#C7C9BB", "#DCDFD6"]],
    ["842", "Aurora Lavender (#A89BC6) | Dark Ocean (#183D50)", ["#F7F6F8", "#ECEAF0", "#D6D2DF", "#275A74", "#183D50", "#0C222E", "#CE5A6D", "#BF3148", "#962235", "#484F58", "#202226", "#101214"], ["#1A272D", "#0F1619", "#080B0D", "#3B99C9", "#25749D", "#17506E", "#E58190", "#DF3F58", "#C61B36", "#9D96A8", "#D2C9CD", "#E4DFE4"]],
    ["843", "Meteor Silver (#AEB8C4) | Deep Plum (#402A44)", ["#F7F7F8", "#ECEDEF", "#D6D8DD", "#5D3F62", "#402A44", "#261828", "#A1C068", "#88AE42", "#698830", "#534A55", "#242025", "#141114"], ["#271F28", "#161217", "#0B090B", "#9763A1", "#73477B", "#4F3055", "#BFDA8C", "#A2CD51", "#85B22E", "#9E9CA7", "#D4D2CC", "#E5E5E3"]],
    ["844", "Celestial Gold (#D0B36E) | Midnight Green (#173D35)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#276054", "#173D35", "#0A1C18", "#C562A9", "#B33C91", "#8C2B70", "#474F50", "#1F2122", "#101112"], ["#1C2C28", "#101917", "#080C0B", "#45BEA5", "#2E937E", "#1D6657", "#DD88C4", "#D24BAB", "#B7298E", "#A59B96", "#DED0B3", "#EDE4D0"]],
    ["845", "Solar Cyan (#7EC8D0) | Deep Charcoal (#272E39)", ["#F6F9F9", "#E9F1F2", "#CFE1E3", "#3D4756", "#272E39", "#14181E", "#C07268", "#AE4E42", "#883A30", "#4C4B51", "#212023", "#111113"], ["#202327", "#131416", "#090A0B", "#697C9B", "#4C5C76", "#333F52", "#DA958C", "#CD6051", "#B23E2E", "#949FAA", "#C5D7D0", "#DBE9E6"]],
    ["846", "Galaxy Peach (#E3B49D) | Cosmic Blue (#253D5C)", ["#FAF6F5", "#F3EBE8", "#E6D3CC", "#37567D", "#253D5C", "#17273C", "#C26C66", "#B04740", "#89342E", "#4B4F5B", "#222328", "#121316"], ["#1C232B", "#101418", "#080A0C", "#497BBA", "#315B90", "#203E64", "#DA8F8A", "#CE574F", "#B3352D", "#A99B9F", "#E4D1C1", "#F1E4DB"]],
    ["847", "Nebula Moss (#77917C) | Starfield Purple (#3C304F)", ["#F7F8F7", "#ECEEED", "#D6DBD9", "#54456D", "#3C304F", "#261E33", "#C0B668", "#AEA242", "#887E30", "#524B58", "#242127", "#141215"], ["#231F28", "#141217", "#0A090B", "#7B62A2", "#5B467C", "#3E2F56", "#DAD18C", "#CDBF51", "#B2A32E", "#939499", "#C3C6B7", "#D9DDD3"]],
    ["848", "Moonstone Rose (#D1A3AA) | Deep Teal (#19464A)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#29686D", "#19464A", "#0D2628", "#C95F8B", "#B9376D", "#912753", "#485256", "#202325", "#111314"], ["#1B2B2D", "#101819", "#080C0C", "#41B9C3", "#2A8F98", "#1A646A", "#E085AB", "#D84683", "#BE2364", "#A598A2", "#DECCC5", "#EDE1DD"]],
    ["849", "Cosmic Mint (#9ECDBF) | Dark Sapphire (#20375A)", ["#F6F8F8", "#EAF0EE", "#D2DFDB", "#314F7C", "#20375A", "#132239", "#C86B60", "#B74639", "#8F3329", "#4A4D5B", "#212228", "#111216"], ["#1B222C", "#101319", "#080A0C", "#4375C1", "#2C5696", "#1C3A69", "#DE8F86", "#D55748", "#BA3526", "#9BA0A6", "#CFD8CB", "#E2EAE2"]],
    ["850", "Lunar Violet (#9184B4) | Space Brown (#3E302A)", ["#F7F6F8", "#ECEBF0", "#D6D3DF", "#5B4840", "#3E302A", "#231B17", "#68C0AE", "#42AE98", "#308876", "#524B4D", "#242122", "#131112"], ["#272220", "#161413", "#0B0A09", "#9B7768", "#76584B", "#513C32", "#8CDACA", "#51CDB4", "#2EB298", "#9892A4", "#CBC2C8", "#DFDAE0"]],
    ["851", "Aurora Blue (#648EAD) | Midnight Rose (#462D3D)", ["#F6F8F8", "#EAEEF0", "#D2DBDF", "#644258", "#462D3D", "#2B1B25", "#74C068", "#51AE42", "#3C8830", "#544B53", "#252124", "#141113"], ["#282025", "#161215", "#0B090A", "#9F668A", "#794968", "#543147", "#97DA8C", "#63CD51", "#42B22E", "#8F94A3", "#BEC5C6", "#D5DCDE"]],
    ["852", "Stardust Coral (#D79A8C) | Deep Forest (#244737)", ["#F9F6F5", "#F2EAE8", "#E4D2CD", "#376751", "#244737", "#14291F", "#C068BC", "#AE42A9", "#883084", "#4B5251", "#212323", "#111313"], ["#1E2A24", "#111715", "#090C0A", "#56AD86", "#3C8564", "#275C44", "#DA8CD6", "#CD51C7", "#B22EAC", "#A6969C", "#E0C9BC", "#EEDFD7"]],
    ["853", "Celestial Teal (#498B8B) | Pale Moon (#E8E4D8)", ["#F8F8F6", "#F0EEEB", "#DFDAD3", "#60A7A7", "#498B8B", "#386E6E", "#C06894", "#AE4278", "#88305C", "#556568", "#283031", "#161B1C"], ["#1E2929", "#121717", "#090C0C", "#59ACAC", "#3E8484", "#295C5C", "#DA8CB3", "#CD518F", "#B22E70", "#AAA5AB", "#E5DFD2", "#F2EFE8"]],
    ["854", "Nebula Gray (#8995A6) | Dark Wine (#482A39)", ["#F7F7F8", "#ECEDEF", "#D6D8DD", "#663F52", "#482A39", "#2C1922", "#68C068", "#42AE42", "#308830", "#554A51", "#252024", "#141113"], ["#281F24", "#171214", "#0B090A", "#A46082", "#7E4461", "#572D42", "#8CDA8C", "#51CD51", "#2EB22E", "#9795A1", "#C9C7C3", "#DDDEDD"]],
    ["855", "Solar Lavender (#C2A9D3) | Cosmic Brown (#49352D)", ["#F8F6F8", "#EEEAF0", "#DBD2DF", "#674D42", "#49352D", "#2D201B", "#68C0AD", "#42AE97", "#308875", "#554D4E", "#262222", "#141212"], ["#28221F", "#171312", "#0B0A09", "#A17562", "#7B5646", "#553A2F", "#8CDACA", "#51CDB4", "#2EB298", "#A299AA", "#DACDD1", "#EAE2E6"]],
    ["856", "Galaxy Emerald (#3D8066) | Lunar Pink (#E8C8D3)", ["#F9F6F7", "#F1E9EC", "#E2D0D6", "#519F81", "#3D8066", "#2D624E", "#C068B6", "#AE42A2", "#88307E", "#52625E", "#262E2C", "#141A18"], ["#1D2A25", "#111815", "#090C0B", "#52B18D", "#39886A", "#255E49", "#DA8CD0", "#CD51BE", "#B22EA2", "#AA9FAA", "#E5D7D1", "#F2E9E6"]],
    ["857", "Moonstone Gold (#D3C18D) | Deep Violet (#3C2C4B)", ["#F9F8F6", "#F1EFE9", "#E2DDD0", "#564169", "#3C2C4B", "#251A2F", "#BFC068", "#ACAE42", "#868830", "#524A57", "#242126", "#131115"], ["#241F28", "#141217", "#0A090B", "#8360A4", "#62447E", "#432D57", "#D8DA8C", "#CACD51", "#AFB22E", "#A59E9C", "#DFD5BC", "#EEE7D7"]],
    ["858", "Starfield Blue (#54728E) | Pale Aurora (#D5E7E1)", ["#F6F8F8", "#EAF0EE", "#D2DFDB", "#4A6278", "#35485A", "#23313E", "#C06869", "#AE4243", "#883031", "#50525B", "#242529", "#131416"], ["#1F2428", "#121417", "#090A0B", "#6083A4", "#44627D", "#2D4357", "#DA8C8E", "#CD5154", "#B22E32", "#A6A5AD", "#E0E0D5", "#EEF0EA"]],
    ["859", "Cosmic Rose (#B57B8B) | Midnight Pine (#1C3D34)", ["#F8F6F7", "#F0EAEC", "#DFD2D6", "#2E5E51", "#1C3D34", "#0D1E19", "#C068AC", "#AE4295", "#883074", "#494F50", "#202122", "#111212"], ["#1D2A27", "#111816", "#080C0B", "#52B399", "#388A74", "#256050", "#DA8CC7", "#CD51B0", "#B22E94", "#9F909C", "#D6C0BB", "#E7D8D7"]],
    ["860", "Deep Nebula (#292743) | Stardust Champagne (#E7D6BE)", ["#F9F8F6", "#F2EEE9", "#E3DACF", "#3E3B62", "#292743", "#171626", "#C09B68", "#AE8042", "#886230", "#4C4954", "#222024", "#121114"], ["#201F28", "#121217", "#09090B", "#645EA5", "#48437E", "#302D57", "#DAB98C", "#CD9951", "#B27B2E", "#A9A2A6", "#E5DBCB", "#F2ECE2"]],
    ["861", "Ink Black (#171923) | Arctic White (#E8F0F5)", ["#F5F8FA", "#E8F0F5", "#CBDEEA", "#4F5573", "#393E56", "#262A3B", "#C08468", "#AE6542", "#884D30", "#514F5A", "#242328", "#141316"], ["#202127", "#131316", "#090A0B", "#67709D", "#4A5278", "#323853", "#DAA58C", "#CD7951", "#B2592E", "#AAA7B1", "#E5E3DB", "#F2F2EE"]],
    ["862", "Midnight Navy (#17263F) | Pale Lemon (#F2E8B5)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#273D62", "#17263F", "#0A121E", "#C66E62", "#B54A3B", "#8D372A", "#474953", "#1F1F23", "#101013"], ["#1B222C", "#101319", "#080A0C", "#4573C0", "#2D5495", "#1D3968", "#DE9287", "#D45B4A", "#BA3927", "#ACA6A4", "#E8E0C8", "#F4F0E0"]],
    ["863", "Dark Emerald (#153D32) | Powder Pink (#EFCBD5)", ["#F9F5F6", "#F2E8EB", "#E4CDD4", "#256050", "#153D32", "#091B16", "#C960B1", "#B8389B", "#902878", "#474F50", "#1F2121", "#101112"], ["#1B2C28", "#101916", "#080C0B", "#42C29F", "#2B9779", "#1B6A54", "#E086CC", "#D747B7", "#BD249B", "#ABA0AB", "#E7D8D2", "#F4E9E7"]],
    ["864", "Deep Plum (#38223E) | Pale Mint (#D0E8DC)", ["#F6F9F7", "#EAF1ED", "#D1E1D8", "#55365D", "#38223E", "#1D1121", "#A7C068", "#8FAE42", "#6F8830", "#504753", "#231F23", "#121013"], ["#271E29", "#161217", "#0B090C", "#985BA8", "#734081", "#4F2A59", "#C3DA8C", "#A9CD51", "#8CB22E", "#A5A6AC", "#DEE0D4", "#EDF0E8"]],
    ["865", "Charcoal (#292E34) | Soft Peach (#F2D2BD)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#404750", "#292E34", "#15171B", "#C06C68", "#AE4742", "#883430", "#4C4B50", "#212022", "#111112"], ["#222426", "#131415", "#0A0A0B", "#738192", "#54606E", "#39424C", "#DA8F8C", "#CD5651", "#B2342E", "#ACA1A6", "#E8DACA", "#F4EBE2"]],
    ["866", "Deep Teal (#153F45) | Pale Lavender (#DED4ED)", ["#E9E3F2", "#DED4ED", "#C8B6E2", "#246069", "#153F45", "#0A1F23", "#CD5B85", "#BE3266", "#95234D", "#475055", "#1F2124", "#101213"], ["#1A2B2D", "#101819", "#080C0D", "#3BB7C9", "#258D9C", "#17626D", "#E480A6", "#DE3F7B", "#C41C5B", "#A8A2AF", "#E2DAD9", "#F0EBEC"]],
    ["867", "Dark Burgundy (#4A2332) | Pale Aqua (#CBE6E4)", ["#F6F9F8", "#EAF1F0", "#D1E1DF", "#6A364A", "#4A2332", "#2C141D", "#68C072", "#42AE4E", "#30883A", "#564850", "#251F23", "#141012"], ["#2A1D22", "#181114", "#0C090A", "#B25377", "#893958", "#5F253C", "#8CDA95", "#51CD5F", "#2EB23D", "#A4A5AE", "#DCE0D6", "#ECEFEA"]],
    ["868", "Graphite Blue (#283A4D) | Pale Apricot (#F2D5BD)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#3C536C", "#283A4D", "#18232F", "#C06968", "#AE4342", "#883130", "#4C4E57", "#222226", "#121215"], ["#1E2429", "#111417", "#090A0C", "#5981AC", "#3E6084", "#29425C", "#DA8D8C", "#CD5351", "#B2312E", "#ACA2A6", "#E8DBCA", "#F4ECE2"]],
    ["869", "Dark Pine (#1C3D30) | Pale Rose (#EBD0D4)", ["#F9F6F6", "#F1E9EA", "#E2D0D2", "#2E5E4B", "#1C3D30", "#0D1E17", "#C068B6", "#AE42A2", "#88307E", "#494F4F", "#202122", "#111212"], ["#1D2A25", "#111815", "#080C0B", "#52B38D", "#388A6A", "#256049", "#DA8CD1", "#CD51BF", "#B22EA3", "#AAA1AA", "#E6D9D1", "#F3EBE7"]],
    ["870", "Midnight Violet (#302442) | Soft Butter (#F0E5B9)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#483861", "#302442", "#1A1325", "#C0B768", "#AEA342", "#887F30", "#4E4854", "#221F24", "#121013"], ["#231E29", "#141217", "#0A090C", "#7A5BA9", "#5A4082", "#3D2A5A", "#DAD18C", "#CDBF51", "#B2A32E", "#ABA5A5", "#E8DFC9", "#F4EFE1"]],
    ["871", "Deep Chocolate (#38271F) | Pale Celadon (#D4E5D2)", ["#F6F8F6", "#EBF0EB", "#D3DFD3", "#573E33", "#38271F", "#1B120E", "#68C0B0", "#42AE9A", "#308878", "#50494A", "#221F20", "#121011"], ["#29221F", "#171312", "#0C0A09", "#A8745C", "#815541", "#5A3A2B", "#8CDACB", "#51CDB5", "#2EB299", "#A6A5AA", "#DFDFD1", "#EEEFE6"]],
    ["872", "Dark Sapphire (#1C3455) | Rose Mist (#E9CDD3)", ["#F9F6F6", "#F1E9EB", "#E2D0D4", "#2C4C78", "#1C3455", "#101F33", "#CB665D", "#BA4035", "#912E26", "#494C59", "#202127", "#111215"], ["#1B222D", "#101419", "#080A0D", "#4077C4", "#295899", "#1A3C6B", "#E18B83", "#D95044", "#BE2E21", "#AAA0AA", "#E6D8D1", "#F2EAE6"]],
    ["873", "Dark Olive (#343B27) | Soft Cyan (#D0E8E8)", ["#F6F9F9", "#EAF1F1", "#D1E1E1", "#4F583D", "#343B27", "#1C2014", "#6875C0", "#4252AE", "#303D88", "#4F4E4C", "#232221", "#121211"], ["#252720", "#151613", "#0A0B09", "#8A9D67", "#68784A", "#475332", "#8C98DA", "#5164CD", "#2E43B2", "#A5A6AE", "#DEE0D7", "#EDF0EB"]],
    ["874", "Black Cherry (#3E1E2B) | Pale Sand (#E8D6BD)", ["#F9F8F5", "#F2EEE8", "#E4DBCD", "#5E3143", "#3E1E2B", "#200F15", "#68C070", "#42AE4C", "#308838", "#52464E", "#231F21", "#131011"], ["#2A1D23", "#181114", "#0C090A", "#B0547A", "#883A5A", "#5F263D", "#8CDA93", "#51CD5C", "#2EB23A", "#AAA2A6", "#E5DBCA", "#F2ECE2"]],
    ["875", "Deep Slate (#293743) | Soft Coral (#F0C7BA)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#3E5161", "#293743", "#172027", "#C0686B", "#AE4246", "#883033", "#4C4D54", "#222225", "#121214"], ["#1F2428", "#121517", "#090A0B", "#6285A2", "#46637C", "#2F4456", "#DA8C8F", "#CD5156", "#B22E34", "#AB9FA5", "#E8D6C9", "#F4E9E1"]],
    ["876", "Midnight Green (#143B32) | Pale Lilac (#DFD4E9)", ["#F7F6F8", "#EDEAF0", "#D9D2DF", "#358D78", "#246B5A", "#174A3E", "#CA5DAE", "#B93697", "#912675", "#4B5C5B", "#222929", "#121716"], ["#1B2D28", "#101917", "#080C0B", "#41C3A6", "#2A987F", "#1A6A58", "#E085C7", "#D846B0", "#BE2394", "#A8A2AF", "#E2DAD8", "#F0EBEB"]],
    ["877", "Dark Mahogany (#442820) | Mint Cream (#D4E8D9)", ["#F6F8F7", "#EAF0EC", "#D2DFD6", "#653E32", "#442820", "#251511", "#68C0A8", "#42AE90", "#30886F", "#54494A", "#242021", "#131111"], ["#2A201D", "#181311", "#0C0909", "#B26853", "#894B39", "#5F3225", "#8CDAC4", "#51CDAB", "#2EB28E", "#A6A6AB", "#DFE0D3", "#EEF0E8"]],
    ["878", "Dark Heather (#423147) | Pale Apricot (#F2D7C1)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#5D4764", "#423147", "#291E2C", "#A8C068", "#90AE42", "#6F8830", "#534C55", "#252125", "#141214"], ["#252027", "#151316", "#0B090B", "#8F699A", "#6C4C75", "#4A3351", "#C4DA8C", "#AACD51", "#8DB22E", "#ACA2A7", "#E8DBCC", "#F4ECE3"]],
    ["879", "Charcoal Teal (#233A3D) | Pale Rosewater (#EBD2D3)", ["#F9F6F6", "#F1E9EA", "#E2D0D2", "#37585C", "#233A3D", "#121F20", "#C06889", "#AE426B", "#883051", "#4B4E53", "#212123", "#111213"], ["#1F2729", "#121617", "#090B0B", "#5F9DA6", "#43787F", "#2D5358", "#DA8CA9", "#CD5180", "#B22E60", "#AAA1AA", "#E6DAD1", "#F3EBE6"]],
    ["880", "Deep Indigo (#24294D) | Vanilla Mist (#F0E6D1)", ["#F4EEE1", "#F0E6D1", "#E8D6B1", "#373D6D", "#24294D", "#15182E", "#C08968", "#AE6B42", "#885130", "#4B4957", "#212026", "#111114"], ["#1D1F2A", "#111218", "#09090C", "#515DB2", "#384289", "#252C5F", "#DAA98C", "#CD8051", "#B2602E", "#ABA5AA", "#E8E0D0", "#F4EFE6"]],
    ["881", "Dark Copper (#593729) | Frost Blue (#D4E5F1)", ["#E4EEF5", "#D4E5F1", "#B4D3E8", "#794E3C", "#593729", "#3B231A", "#68C0AD", "#42AE97", "#308875", "#5A4D4D", "#282222", "#161212"], ["#2A211D", "#181311", "#0C0909", "#B36E52", "#8A5038", "#603625", "#8CDAC9", "#51CDB3", "#2EB297", "#A6A5B0", "#DFDFDA", "#EEEFED"]],
    ["882", "Deep Forest (#1D4030) | Soft Lavender (#E1D8EE)", ["#ECE7F4", "#E1D8EE", "#CBBAE3", "#2F614A", "#1D4030", "#0E2118", "#C068BC", "#AE42A9", "#883084", "#49504F", "#202222", "#111212"], ["#1D2A24", "#111815", "#080C0A", "#50B486", "#378B64", "#246145", "#DA8CD6", "#CD51C8", "#B22EAD", "#A8A2B0", "#E3DCD9", "#F1ECEC"]],
    ["883", "Midnight Gray (#292E37) | Pale Peach (#F0D4C1)", ["#FAF7F5", "#F3ECE7", "#E6D6CB", "#404753", "#292E37", "#15181D", "#C07468", "#AE5142", "#883C30", "#4C4B51", "#212023", "#111112"], ["#212326", "#131416", "#0A0A0B", "#6F7C95", "#515C71", "#373F4E", "#DA988C", "#CD6451", "#B2432E", "#ABA2A7", "#E8DACC", "#F4EBE3"]],
    ["884", "Dark Maroon (#4A2433) | Mint Frost (#D2E9DF)", ["#F6F9F8", "#EAF1EE", "#D1E1DA", "#6A374B", "#4A2433", "#2C141E", "#68C071", "#42AE4D", "#308839", "#564850", "#251F23", "#141013"], ["#2A1E22", "#181114", "#0C090A", "#B05479", "#873A59", "#5E263C", "#8CDA93", "#51CD5D", "#2EB23B", "#A5A6AD", "#DFE1D4", "#EDF0E9"]],
    ["885", "Deep Ocean (#153D52) | Soft Rose (#ECCFD3)", ["#F9F6F6", "#F1E9EA", "#E2D0D2", "#235A77", "#153D52", "#0B222E", "#D45468", "#C62A42", "#9B1D30", "#474F58", "#202226", "#101214"], ["#1A272E", "#0F161A", "#080B0D", "#349AD0", "#1F75A3", "#135172", "#EA7C8C", "#E73752", "#CE1330", "#AAA1AA", "#E6D9D1", "#F3EAE6"]],
    ["886", "Black Plum (#33233A) | Pale Sage (#D6E3CE)", ["#F7F8F6", "#EDF0EA", "#D9DFD2", "#4E3858", "#33233A", "#1A111E", "#AFC068", "#99AE42", "#778830", "#4F4852", "#221F23", "#121013"], ["#251F28", "#151217", "#0B090B", "#8F61A3", "#6C457C", "#4A2E56", "#C9DA8C", "#B3CD51", "#97B22E", "#A6A5A9", "#E0DFCF", "#EEEFE5"]],
    ["887", "Dark Walnut (#3D2B23) | Pale Cyan (#CFE8E9)", ["#F6F9F9", "#EAF1F1", "#D1E1E1", "#5C4237", "#3D2B23", "#201612", "#68C0AF", "#42AE99", "#308877", "#524A4B", "#232021", "#131111"], ["#29221F", "#171312", "#0B0A09", "#A6745F", "#7F5543", "#583A2D", "#8CDACA", "#51CDB4", "#2EB298", "#A5A6AF", "#DEE0D8", "#EDF0EB"]],
    ["888", "Deep Jade (#194A3D) | Warm Ivory (#F0E7D6)", ["#F5F0E6", "#F0E7D6", "#E6D6B7", "#296D5B", "#194A3D", "#0D2821", "#C95FB0", "#B9379A", "#912778", "#485353", "#202323", "#111313"], ["#1B2D28", "#101917", "#080C0B", "#41C3A1", "#2A987B", "#1A6A55", "#E085CB", "#D846B5", "#BE2399", "#ABA5AB", "#E8E0D2", "#F4F0E7"]],
    ["889", "Dark Cobalt (#1E345B) | Soft Apricot (#F0D5BF)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#2E4B7E", "#1E345B", "#11203A", "#CB6C5D", "#BA4835", "#913526", "#494C5B", "#212228", "#111216"], ["#1B212D", "#101319", "#080A0D", "#406FC4", "#295199", "#1A376B", "#E19183", "#D95A44", "#BE3921", "#ABA2A6", "#E8DBCB", "#F4ECE2"]],
    ["890", "Midnight Moss (#2B3B2D) | Pale Lilac (#E0D7EB)", ["#EBE5F1", "#E0D7EB", "#CBBBDE", "#415844", "#2B3B2D", "#172119", "#9F68C0", "#8542AE", "#673088", "#4D4E4E", "#222222", "#121212"], ["#212722", "#131613", "#090B0A", "#6D9773", "#4F7254", "#354F39", "#BD8CDA", "#A051CD", "#822EB2", "#A8A2AF", "#E3DBD8", "#F0ECEC"]],
    ["891", "Deep Wine (#4B2738) | Frost Mint (#D1E9DF)", ["#F6F9F8", "#EAF1EE", "#D1E1DA", "#6A3B51", "#4B2738", "#2D1721", "#68C06A", "#42AE45", "#308833", "#564951", "#262023", "#141113"], ["#291E23", "#171214", "#0C090A", "#AC5980", "#843E5F", "#5C2941", "#8CDA8E", "#51CD55", "#2EB233", "#A5A6AD", "#DEE1D4", "#EDF0E9"]],
    ["892", "Dark Steel (#313A43) | Pale Butter (#F0E8BC)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#48545F", "#313A43", "#1D2329", "#C06868", "#AE4242", "#883030", "#4F4E54", "#232225", "#121214"], ["#212426", "#131416", "#090A0B", "#6E8296", "#506172", "#36424F", "#DA8C8C", "#CD5151", "#B22E2E", "#ABA6A6", "#E8E0CA", "#F4F0E1"]],
    ["893", "Dark Redwood (#4D2D28) | Soft Aqua (#D0E8E5)", ["#F6F9F8", "#EAF1F0", "#D1E1DF", "#6C423C", "#4D2D28", "#2F1B18", "#68C0A0", "#42AE86", "#308867", "#564B4D", "#262122", "#151112"], ["#29201E", "#171211", "#0C0909", "#AC6359", "#84473E", "#5C3029", "#8CDABD", "#51CD9F", "#2EB281", "#A5A6AE", "#DEE0D6", "#EDF0EA"]],
    ["894", "Deep Spruce (#183E36) | Rosewater (#EACDD1)", ["#F9F6F6", "#F1E9EA", "#E2D0D2", "#296055", "#183E36", "#0B1D19", "#C464A8", "#B23E90", "#8B2D6F", "#484F51", "#202122", "#101212"], ["#1C2C28", "#101817", "#080C0B", "#48BCA3", "#30927D", "#1F6657", "#DB8AC4", "#D04EAB", "#B62B8E", "#AAA0AA", "#E6D8D0", "#F3EAE6"]],
    ["895", "Midnight Charcoal (#22262E) | Pale Gold (#E8D9A9)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#545D6E", "#3D4452", "#292E38", "#C07768", "#AE5442", "#883F30", "#525158", "#252428", "#141416"], ["#212326", "#131416", "#0A0A0B", "#6E7B96", "#505B72", "#363E4F", "#DA9A8C", "#CD6751", "#B2462E", "#AAA3A2", "#E5DCC4", "#F2ECDD"]],
    ["896", "Dark Amethyst (#3A2A4A) | Soft Peach (#F1D3C2)", ["#FAF6F5", "#F3EBE7", "#E6D4CB", "#533E69", "#3A2A4A", "#23192D", "#C0C068", "#AEAE42", "#888830", "#514A56", "#242026", "#131114"], ["#241F29", "#141217", "#0A090B", "#825DA7", "#614280", "#422C59", "#DADA8C", "#CDCD51", "#B2B22E", "#ABA1A7", "#E8DACC", "#F4EBE3"]],
    ["897", "Deep Petrol (#163E48) | Pale Rose (#EBD0D5)", ["#F9F6F6", "#F1E9EB", "#E2D0D4", "#255E6C", "#163E48", "#0A2026", "#CD5B7D", "#BE325C", "#952345", "#474F56", "#1F2224", "#101214"], ["#1A292D", "#101719", "#080C0D", "#3CACC8", "#26849C", "#185C6D", "#E4819E", "#DD406F", "#C31D4F", "#AAA1AB", "#E6D9D2", "#F3EBE7"]],
    ["898", "Black Olive (#292E22) | Frost Lavender (#DED9EF)", ["#EBE8F4", "#DED9EF", "#C4BBE4", "#636E54", "#49523D", "#323829", "#686EC0", "#424AAE", "#303788", "#555553", "#272625", "#151514"], ["#242621", "#151613", "#0A0B0A", "#86966E", "#647250", "#454F36", "#8C93DA", "#515CCD", "#2E3AB2", "#A8A3B0", "#E2DCD9", "#F0ECED"]],
    ["899", "Dark Mulberry (#48263D) | Pale Mint (#D3E9DD)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#673A59", "#48263D", "#2B1624", "#77C068", "#55AE42", "#408830", "#554953", "#252024", "#141113"], ["#291E26", "#171215", "#0C090B", "#AB5891", "#833E6D", "#5B294B", "#9ADA8C", "#67CD51", "#46B22E", "#A5A6AC", "#DFE1D4", "#EEF0E9"]],
    ["900", "Deep Graphite (#292F35) | Warm Cream (#F0E7D6)", ["#F5F0E6", "#F0E7D6", "#E6D6B7", "#404851", "#292F35", "#15181B", "#C06868", "#AE4242", "#883030", "#4C4B50", "#212022", "#111112"], ["#212426", "#131416", "#0A0A0B", "#728293", "#53616F", "#38424D", "#DA8C8C", "#CD5151", "#B22E2E", "#ABA5AB", "#E8E0D2", "#F4F0E7"]],
    ["901", "Coral Reef (#FF8066) | Deep Ocean (#153B50)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#235875", "#153B50", "#0A202D", "#D35567", "#C52B41", "#9A1D2F", "#474E58", "#1F2226", "#101214"], ["#1A272E", "#0F161A", "#080B0D", "#3599CF", "#2074A2", "#135072", "#E97C8C", "#E53852", "#CB1530", "#AE9194", "#ECC1B0", "#F7D9CF"]],
    ["902", "Tropical Mint (#6FD7B5) | Midnight Plum (#34213D)", ["#F5FAF8", "#E8F3EF", "#CCE6DD", "#50355C", "#34213D", "#1B1020", "#B1C068", "#9BAE42", "#788830", "#4F4753", "#221F23", "#121013"], ["#261E29", "#151217", "#0B090C", "#905BA9", "#6D4082", "#4B2A5A", "#CBDA8C", "#B6CD51", "#9AB22E", "#91A2A4", "#C1DBC8", "#D8ECE0"]],
    ["903", "Mango Orange (#FFA34D) | Deep Teal (#164B50)", ["#FAF7F5", "#F3EDE7", "#E6D9CB", "#246E75", "#164B50", "#0B2A2D", "#D25789", "#C32D6B", "#991F51", "#475358", "#202326", "#101314"], ["#1A2C2E", "#0F191A", "#080C0D", "#38C0CD", "#2295A0", "#156870", "#E77EA9", "#E33B80", "#CA1760", "#AE988F", "#ECCCA9", "#F7E1C9"]],
    ["904", "Flamingo Pink (#F47C91) | Dark Forest (#214332)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#34634C", "#214332", "#11251B", "#C068C0", "#AE42AE", "#883088", "#4A5150", "#212322", "#111312"], ["#1E2A24", "#111814", "#090C0A", "#55AF82", "#3B8761", "#275E42", "#DA8CDA", "#CD51CD", "#B22EB2", "#AC909D", "#E9C0BD", "#F5D8D8"]],
    ["905", "Caribbean Aqua (#50C8C2) | Deep Burgundy (#51283A)", ["#F5F9F9", "#E8F2F2", "#CDE4E4", "#713B53", "#51283A", "#331824", "#68C06D", "#42AE48", "#308835", "#574952", "#272024", "#151113"], ["#2A1E23", "#181114", "#0C090A", "#AF557C", "#873B5C", "#5E273F", "#8CDA91", "#51CD59", "#2EB237", "#8B9FA7", "#B8D7CC", "#D1E9E3"]],
    ["906", "Sunburst Yellow (#F9D342) | Dark Indigo (#292D55)", ["#FAF9F5", "#F3F1E7", "#E6E2CB", "#3C4175", "#292D55", "#191C37", "#C08C68", "#AE6E42", "#885430", "#4C4B59", "#222127", "#121116"], ["#1D1F2A", "#111218", "#09090C", "#545CB0", "#3A4188", "#262B5F", "#DAAC8C", "#CD8451", "#B2652E", "#ADA18D", "#EADAA5", "#F6EBC7"]],
    ["907", "Hibiscus Red (#D94B62) | Tropical Green (#277B58)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#389D73", "#277B58", "#1A5A3F", "#CC5BC3", "#BC33B1", "#93248A", "#4C605A", "#222C29", "#121917"], ["#1A2D25", "#101915", "#080D0B", "#3DC78E", "#279B6B", "#186C4A", "#E382DB", "#DC42CF", "#C21EB4", "#A78694", "#E1B1AF", "#EFCDCE"]],
    ["908", "Lagoon Blue (#36A6C8) | Warm Coral (#F28A76)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#2D7C94", "#1E5D70", "#13404D", "#D25677", "#C42C55", "#9A1E40", "#495861", "#21272B", "#111618"], ["#1A292E", "#0F171A", "#080C0D", "#36AACE", "#2183A1", "#145B71", "#E87D9A", "#E43A67", "#CB1646", "#AC9398", "#E8C4B5", "#F4DBD2"]],
    ["909", "Papaya Pink (#F7A58B) | Deep Sapphire (#1D3760)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#2D4E83", "#1D3760", "#11233E", "#CE675A", "#BF4131", "#962F22", "#494D5C", "#212229", "#111216"], ["#1A222D", "#0F1319", "#080A0D", "#3B73C9", "#25549D", "#17396E", "#E58B81", "#DF503F", "#C62D1B", "#AD989C", "#EACCBB", "#F5E1D7"]],
    ["910", "Island Green (#37A77B) | Sunset Rose (#EBA0A0)", ["#FAF5F5", "#F3E7E7", "#E6CBCB", "#338E6B", "#236B4F", "#164A36", "#CB5DBF", "#BB35AC", "#922686", "#4B5C58", "#212927", "#121715"], ["#1B2D26", "#101915", "#080D0B", "#40C490", "#29996D", "#1A6B4B", "#E183D7", "#D944C9", "#BE21AE", "#AA97A0", "#E6CBC2", "#F3E0DB"]],
    ["911", "Tropical Turquoise (#26B7AE) | Burnt Orange (#C65C32)", ["#F5FAFA", "#E7F3F3", "#CBE6E6", "#964A2C", "#72351D", "#4F2312", "#53D4B8", "#29C6A4", "#1C9B80", "#614D4A", "#2C2221", "#181211"], ["#2E1F1A", "#1A120F", "#0D0908", "#D16032", "#A3441E", "#722D12", "#7BEAD3", "#36E8C2", "#12CFA7", "#839CA3", "#ABD2C6", "#C7E5DE"]],
    ["912", "Mango Cream (#F6C46A) | Deep Plum (#482B48)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#664066", "#482B48", "#2C192C", "#94C068", "#78AE42", "#5C8830", "#554A56", "#252025", "#141114"], ["#281F28", "#171217", "#0B090B", "#A361A3", "#7D457D", "#572E57", "#B3DA8C", "#8FCD51", "#70B22E", "#AC9E95", "#E9D6B1", "#F5E8CF"]],
    ["913", "Hibiscus (#E75D80) | Sea Glass (#A8DCD3)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#A12141", "#7B142E", "#560B1E", "#4ADE6E", "#1ED24A", "#13A537", "#63444E", "#2D1E23", "#190F13"], ["#2E1A1F", "#1A0F12", "#0D0809", "#DC2756", "#AC153C", "#790B27", "#76EE94", "#2FEE5E", "#0BD53D", "#9DA3AA", "#D2DDD1", "#E4EDE6"]],
    ["914", "Palm Green (#347B58) | Coral Sand (#F2B69C)", ["#FAF6F5", "#F3EBE7", "#E6D4CB", "#479B72", "#347B58", "#255C41", "#C068C0", "#AE42AD", "#883087", "#4F605A", "#242C29", "#131917"], ["#1C2B24", "#111814", "#080C0A", "#4DB783", "#348E62", "#226343", "#DA8CD8", "#CD51CB", "#B22EB0", "#AC9C9F", "#E8D1C0", "#F4E5DA"]],
    ["915", "Ocean Cyan (#28A9C5) | Sunset Orange (#E87945)", ["#F5F9FA", "#E7F1F3", "#CBE2E6", "#A14A21", "#7B3514", "#56230B", "#4ADEC3", "#1ED2B1", "#13A58A", "#634D47", "#2D2220", "#191210"], ["#2E201A", "#1A130F", "#0D0908", "#DC6227", "#AC4615", "#792F0B", "#76EED9", "#2FEECD", "#0BD5B2", "#8399A7", "#ACCDCD", "#C8E2E3"]],
    ["916", "Guava Pink (#F28C9D) | Deep Teal (#1C5557)", ["#FAF5F6", "#F3E7E9", "#E6CBD0", "#2C787A", "#1C5557", "#103435", "#CB5C90", "#BB3473", "#922558", "#49565A", "#202527", "#111415"], ["#1B2C2D", "#101919", "#080C0D", "#3FC1C6", "#28969A", "#19696C", "#E283AF", "#DB4389", "#C1206A", "#AC939F", "#E8C5C1", "#F4DCDB"]],
    ["917", "Pineapple Gold (#F5C84C) | Tropical Navy (#203C58)", ["#FAF8F5", "#F3F0E7", "#E6DFCB", "#31557A", "#203C58", "#132537", "#C66161", "#B53A3A", "#8D2A2A", "#4A4F5A", "#212327", "#111316"], ["#1B242C", "#101419", "#080A0C", "#4582C0", "#2D6195", "#1D4268", "#DE8787", "#D44A4A", "#BA2727", "#AC9F8F", "#E9D7A8", "#F5E9C9"]],
    ["918", "Seafoam Green (#75CBB3) | Watermelon Red (#E65B66)", ["#F6F9F8", "#E9F2EF", "#CFE3DD", "#A1212B", "#7B141C", "#560B11", "#4ADE89", "#1ED26A", "#13A551", "#634449", "#2D1E21", "#190F11"], ["#2E1A1B", "#1A0F10", "#0D0808", "#DC2736", "#AC1521", "#790B14", "#76EEA9", "#2FEE80", "#0BD561", "#93A0A4", "#C3D8C7", "#D9E9DF"]],
    ["919", "Sunset Coral (#F18B72) | Caribbean Blue (#298DA8)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#3CAAC8", "#298DA8", "#1D7086", "#D65278", "#C82856", "#9D1B40", "#4C6571", "#233036", "#121C1F"], ["#1A292E", "#0F171A", "#080C0D", "#32B0D3", "#1D88A5", "#115F74", "#EB799A", "#E93468", "#CF1047", "#AB9397", "#E8C4B4", "#F4DBD1"]],
    ["920", "Tropical Orchid (#C46DB2) | Palm Shadow (#274B3D)", ["#F9F6F8", "#F1E9F0", "#E2D0DF", "#3B6A58", "#274B3D", "#172D25", "#C068B6", "#AE42A2", "#88307E", "#4C5353", "#222424", "#121313"], ["#1E2925", "#121715", "#090C0B", "#59AC8C", "#3E8469", "#295C48", "#DA8CD0", "#CD51BE", "#B22EA2", "#A28DA4", "#DABBC7", "#EAD5DF"]],
    ["921", "Island Peach (#FFB58D) | Deep Ocean Green (#15504B)", ["#FAF6F5", "#F3EBE7", "#E6D4CB", "#23756E", "#15504B", "#0A2D2A", "#D3559F", "#C52B85", "#9A1D67", "#475457", "#1F2425", "#101314"], ["#1A2E2C", "#0F1A19", "#080D0C", "#35CFC2", "#20A297", "#13726A", "#E97CBB", "#E5389D", "#CB157F", "#AE9B9C", "#ECD1BC", "#F7E5D7"]],
    ["922", "Lagoon Mint (#72D5C3) | Hibiscus Purple (#753C76)", ["#F5F9F9", "#E8F2F1", "#CDE4E2", "#945095", "#753C76", "#582B59", "#96C068", "#7AAE42", "#5E8830", "#624F63", "#2D242E", "#1A131A"], ["#291E2A", "#171117", "#0C090C", "#AC58AD", "#843D85", "#5C285D", "#B4DA8C", "#91CD51", "#73B22E", "#92A2A7", "#C2DBCC", "#D8ECE3"]],
    ["923", "Papaya Orange (#F18B43) | Sea Glass (#B4DED4)", ["#F6F9F8", "#E9F1EF", "#D0E2DD", "#A15621", "#7B3F14", "#562A0B", "#4ADED2", "#1ED2C3", "#13A599", "#635047", "#2D2320", "#191310"], ["#2E221A", "#1A140F", "#0D0A08", "#DC7327", "#AC5415", "#79390B", "#76EEE4", "#2FEEDE", "#0BD5C4", "#9FA4AA", "#D6DDD1", "#E7EEE7"]],
    ["924", "Coral Pink (#F58B91) | Deep Lagoon (#17535B)", ["#FAF5F5", "#F3E7E8", "#E6CBCD", "#257580", "#17535B", "#0D3338", "#D45384", "#C62965", "#9B1C4C", "#47555B", "#202528", "#111416"], ["#1A2B2E", "#0F181A", "#080C0D", "#32BFD1", "#1E94A3", "#126772", "#EA7BA6", "#E8367B", "#CF125B", "#AC939D", "#E9C4BD", "#F5DBD8"]],
    ["925", "Mango Yellow (#F5C45D) | Tropical Plum (#57334F)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#75486B", "#57334F", "#3B2135", "#80C068", "#60AE42", "#488830", "#594C58", "#282227", "#161215"], ["#281F26", "#171216", "#0B090B", "#A46095", "#7E4471", "#572D4E", "#A1DA8C", "#73CD51", "#53B22E", "#AC9E93", "#E9D6AE", "#F5E8CD"]],
    ["926", "Caribbean Green (#27A68A) | Warm Sand (#EBD0A6)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#38C8A8", "#27A68A", "#1B846D", "#D751B2", "#CA269C", "#9F1979", "#4C6C68", "#223431", "#121E1C"], ["#1A2E29", "#0F1A17", "#080D0C", "#30D4AF", "#1CA687", "#10745E", "#EC79CC", "#EB33B8", "#D20F9C", "#AAA1A1", "#E6D9C3", "#F3EBDD"]],
    ["927", "Sunset Magenta (#D94F83) | Ocean Slate (#31566A)", ["#FAF5F7", "#F3E7EC", "#E6CBD6", "#44718A", "#31566A", "#213D4C", "#C06875", "#AE4252", "#88303D", "#4F565F", "#23272B", "#131518"], ["#1D262A", "#111518", "#090B0C", "#5290B3", "#386D8A", "#254B60", "#DA8C97", "#CD5163", "#B22E42", "#A7879A", "#E1B2B9", "#EFCED5"]],
    ["928", "Island Turquoise (#46BEB6) | Burnt Sienna (#A95E43)", ["#F5F9F9", "#E8F2F1", "#CDE4E2", "#874F3B", "#663929", "#47261B", "#66C2AC", "#40B095", "#2E8974", "#5D4E4D", "#2A2322", "#171312"], ["#2B201C", "#181310", "#0C0908", "#BB6749", "#914A31", "#653220", "#8BDBC7", "#4FCFB0", "#2CB494", "#899DA4", "#B5D4C8", "#CEE7E0"]],
    ["929", "Guava Coral (#EE8B7B) | Deep Forest (#20523C)", ["#FAF6F5", "#F3E9E7", "#E6D0CB", "#317456", "#20523C", "#123224", "#C464BE", "#B23EAB", "#8B2D85", "#4A5552", "#212524", "#111413"], ["#1C2C25", "#101815", "#080C0A", "#48BC89", "#309267", "#1F6647", "#DB8AD6", "#D04EC8", "#B62BAD", "#AB9399", "#E7C4B6", "#F3DBD3"]],
    ["930", "Tropical Sky (#66C2DD) | Sunset Rose (#D98991)", ["#F5F9FA", "#E7F1F3", "#CBE2E6", "#8F333C", "#6C232A", "#4B161B", "#5DCB89", "#35BB6B", "#269251", "#5F484D", "#2B2022", "#181112"], ["#2D1B1C", "#191011", "#0D0808", "#C63F4C", "#9A2833", "#6C1921", "#83E2A9", "#43DB80", "#20C160", "#909EAC", "#BED5D4", "#D6E7E9"]],
    ["931", "Palm Shadow (#315B48) | Golden Papaya (#F0B64F)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#457A62", "#315B48", "#203E30", "#C068BC", "#AE42A9", "#883084", "#4F5756", "#232726", "#131615"], ["#1E2924", "#121715", "#090C0A", "#5AAA86", "#3F8264", "#2A5A44", "#DA8CD5", "#CD51C6", "#B22EAB", "#AB9C90", "#E8D1A9", "#F4E5C9"]],
    ["932", "Ocean Breeze (#75C6D1) | Dark Cherry (#652D42)", ["#F5F9F9", "#E8F1F2", "#CDE2E4", "#85405A", "#652D42", "#461E2D", "#68C072", "#42AE4F", "#30883B", "#5D4B54", "#2A2126", "#171214"], ["#2B1D22", "#181114", "#0C080A", "#B54F75", "#8C3656", "#62233A", "#8CDA96", "#51CD61", "#2EB23F", "#939FAA", "#C3D6D0", "#D9E8E6"]],
    ["933", "Hibiscus Coral (#E77C73) | Lagoon Green (#3B8C7B)", ["#FAF5F5", "#F3E8E7", "#E6CDCB", "#4EAC98", "#3B8C7B", "#2C6E60", "#C068A6", "#AE428E", "#88306E", "#516564", "#25302F", "#141B1A"], ["#1C2B28", "#111817", "#080C0B", "#4DB7A1", "#348E7B", "#226355", "#DA8CC3", "#CD51A9", "#B22E8C", "#A99097", "#E5C0B4", "#F2D8D1"]],
    ["934", "Island Gold (#E9B85B) | Midnight Teal (#17444B)", ["#FAF8F5", "#F3EFE7", "#E6DDCB", "#26656F", "#17444B", "#0B2529", "#CD5B84", "#BE3265", "#95234D", "#475157", "#202325", "#101314"], ["#1A2B2D", "#101819", "#080C0D", "#3CB5C8", "#268C9C", "#18626D", "#E481A5", "#DD407A", "#C31D5A", "#AA9C92", "#E6D2AD", "#F2E5CC"]],
    ["935", "Sea Glass (#A4D9D0) | Deep Raspberry (#9A3E60)", ["#F6F9F8", "#E9F1F0", "#D0E2DF", "#873B56", "#66293F", "#471B2A", "#66C272", "#40B04F", "#2E893B", "#5D4953", "#2A2125", "#171114"], ["#2B1C22", "#181013", "#0C080A", "#BA4974", "#903155", "#64203A", "#8ADA94", "#4FCE5F", "#2DB33E", "#9CA3AA", "#D1DCD0", "#E3ECE6"]],
    ["936", "Tropical Rose (#EBA1A8) | Dark Cobalt (#244C72)", ["#FAF5F5", "#F3E7E8", "#E6CBCD", "#346695", "#244C72", "#173551", "#CC5B5D", "#BC3335", "#932426", "#4B5361", "#22252C", "#121419"], ["#1A242D", "#101519", "#080A0D", "#3D83C7", "#27629B", "#18436C", "#E38283", "#DC4243", "#C21E20", "#AA97A2", "#E6CBC4", "#F3E0DD"]],
    ["937", "Coconut Cream (#F1E1C8) | Palm Green (#39765B)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#4D9575", "#39765B", "#295843", "#C068BB", "#AE42A8", "#883083", "#515F5B", "#252C2A", "#141917"], ["#1D2A24", "#111815", "#090C0A", "#54B087", "#3A8865", "#265F45", "#DA8CD5", "#CD51C6", "#B22EAB", "#ABA4A8", "#E8DECE", "#F4EEE4"]],
    ["938", "Coral Sunset (#F28A68) | Ocean Navy (#1B3956)", ["#FAF6F5", "#F3EAE7", "#E6D2CB", "#2B5379", "#1B3956", "#0F2234", "#CD5B5C", "#BD3334", "#942425", "#484E5A", "#202227", "#111215"], ["#1A242D", "#101419", "#080A0D", "#3D83C7", "#27629B", "#18436C", "#E38283", "#DC4243", "#C21E20", "#AC9395", "#E8C4B1", "#F4DBCF"]],
    ["939", "Mango Pink (#F5A3A0) | Deep Jade (#1B5A4B)", ["#FAF5F5", "#F3E7E7", "#E6CBCB", "#2A7E6A", "#1B5A4B", "#0F382E", "#CE5AB0", "#BF319A", "#962278", "#485757", "#202626", "#111514"], ["#1A2D29", "#0F1917", "#080D0B", "#3BC9A7", "#259D80", "#176E59", "#E581CB", "#DF3FB5", "#C61B99", "#AC98A0", "#E9CCC2", "#F5E1DB"]],
    ["940", "Lagoon Teal (#2D9D9B) | Pale Papaya (#F4D1A8)", ["#FAF8F5", "#F3EEE7", "#E6DBCB", "#3EBFBD", "#2D9D9B", "#207C7A", "#D05896", "#C12F7A", "#97215E", "#4D6A6D", "#233233", "#131D1E"], ["#1A2E2D", "#0F1919", "#080D0D", "#39CCC8", "#239F9C", "#156F6D", "#E67EB5", "#E13C93", "#C71975", "#ACA1A2", "#E9D9C4", "#F5EBDD"]],
    ["941", "Monochrome Graphite (#343A40) | Silver Gray (#BFC5CC)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#4C535B", "#343A40", "#1F2327", "#C06868", "#AE4242", "#883030", "#4F4E53", "#232225", "#131214"], ["#222426", "#131415", "#0A0A0B", "#74828F", "#55616C", "#3A424A", "#DA8C8E", "#CD5154", "#B22E32", "#A19FA9", "#D9D6CF", "#E9E8E5"]],
    ["942", "Slate Charcoal (#303943) | Pale Slate (#C9D2DA)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#465260", "#303943", "#1C2229", "#C06A68", "#AE4542", "#883330", "#4E4E54", "#232225", "#121214"], ["#212427", "#131416", "#090A0B", "#6C8198", "#4E6073", "#35424F", "#DA8D8C", "#CD5351", "#B2312E", "#A3A1AC", "#DCDAD3", "#EBEBE8"]],
    ["943", "Ink Blue (#26364D) | Steel Blue (#91A7BC)", ["#F6F7F8", "#EBEDF0", "#D3D8DF", "#394E6D", "#26364D", "#16202F", "#C07068", "#AE4C42", "#883830", "#4B4D57", "#212226", "#121215"], ["#1E232A", "#111418", "#090A0C", "#557AAF", "#3B5A87", "#273D5E", "#DA938C", "#CD5C51", "#B23A2E", "#9899A6", "#CBCDCA", "#DFE2E1"]],
    ["944", "Deep Navy (#192D46) | Powder Navy (#B5C4D5)", ["#F6F7F8", "#EAEDF0", "#D2D9DF", "#294569", "#192D46", "#0C1725", "#C76660", "#B64039", "#8E2E29", "#484B55", "#202024", "#101113"], ["#1B232C", "#101419", "#080A0C", "#437BC1", "#2C5B96", "#1C3E69", "#DE8B86", "#D55048", "#BA2E26", "#9F9EAB", "#D6D6D2", "#E7E8E7"]],
    ["945", "Forest Shadow (#243A31) | Sage Gray (#A8B9A7)", ["#F7F8F7", "#ECEEEC", "#D6DBD6", "#39584B", "#243A31", "#121E19", "#C068B8", "#AE42A4", "#883080", "#4B4E4F", "#212122", "#111212"], ["#202824", "#121715", "#090B0A", "#63A188", "#477B66", "#305546", "#DA8CD2", "#CD51C1", "#B22EA6", "#9D9CA1", "#D2D2C4", "#E4E5DD"]],
    ["946", "Dark Emerald (#194738) | Soft Emerald (#A4C8B5)", ["#F6F8F7", "#EBF0ED", "#D3DFD8", "#296A55", "#194738", "#0C261D", "#C860B6", "#B739A1", "#8F297D", "#485251", "#202323", "#101312"], ["#1B2C27", "#101916", "#080C0B", "#43C197", "#2C9673", "#1C694F", "#DE86CF", "#D548BD", "#BA26A1", "#9C9FA4", "#D1D7C8", "#E3E9E0"]],
    ["947", "Deep Teal (#16464A) | Pale Teal (#A6CECB)", ["#F6F8F8", "#EAF0F0", "#D2DFDF", "#25686E", "#16464A", "#0B2527", "#CF588B", "#BF306D", "#952153", "#475256", "#202325", "#101314"], ["#1A2C2D", "#0F1919", "#080C0D", "#3BBFC9", "#25949D", "#17676E", "#E581AB", "#DF3F83", "#C61B64", "#9CA0A9", "#D1D8CE", "#E4EAE5"]],
    ["948", "Midnight Purple (#352A46) | Lavender Gray (#BEB4CB)", ["#F7F6F8", "#EDEBEF", "#D9D4DD", "#4D3F64", "#352A46", "#1F182A", "#C0B668", "#AEA242", "#887E30", "#504A55", "#232025", "#131114"], ["#231F28", "#141217", "#0A090B", "#7B61A3", "#5B457D", "#3E2E57", "#DAD18C", "#CDBF51", "#B2A32E", "#A19BA9", "#D9D1CE", "#E9E4E5"]],
    ["949", "Deep Plum (#482F46) | Dusty Mauve (#BCA5B9)", ["#F8F7F8", "#EFECEE", "#DDD6DA", "#654563", "#482F46", "#2D1C2B", "#8DC068", "#6FAE42", "#558830", "#554B55", "#262125", "#141114"], ["#272027", "#161216", "#0B090B", "#9E669A", "#784975", "#533151", "#AEDA8C", "#87CD51", "#68B22E", "#A198A5", "#D8CCC9", "#E8E1E1"]],
    ["950", "Dark Burgundy (#542D3B) | Pale Wine (#D0A7B2)", ["#F8F6F7", "#F0EAEC", "#DFD2D6", "#734153", "#542D3B", "#371C26", "#68C074", "#42AE51", "#30883C", "#584B52", "#272124", "#161114"], ["#291E22", "#171214", "#0C090A", "#AA5A76", "#833F57", "#5B2A3B", "#8CDA97", "#51CD63", "#2EB242", "#A599A4", "#DECDC7", "#EDE2DF"]],
    ["951", "Espresso (#382B24) | Mushroom Beige (#B8A99A)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#564339", "#382B24", "#1C1512", "#68C0B3", "#42AE9E", "#30887B", "#504A4C", "#232021", "#121111"], ["#282320", "#161412", "#0B0A09", "#9F7A66", "#795A49", "#543D31", "#8CDACE", "#51CDBB", "#2EB29F", "#A0999F", "#D7CDC0", "#E8E2DA"]],
    ["952", "Dark Cocoa (#49342C) | Cocoa Cream (#D4BCA9)", ["#F8F7F6", "#F0EDEA", "#DFD9D2", "#674B41", "#49342C", "#2D1F1A", "#68C0AD", "#42AE96", "#308874", "#554C4E", "#262122", "#141212"], ["#28221F", "#171312", "#0B0A09", "#A37461", "#7D5545", "#573A2E", "#8CDAC9", "#51CDB2", "#2EB296", "#A69DA2", "#DFD3C4", "#EEE6DD"]],
    ["953", "Deep Olive (#42452D) | Soft Olive (#B6BA91)", ["#F8F8F6", "#EFEFEB", "#DDDDD4", "#5E6243", "#42452D", "#282A1A", "#6889C0", "#426AAE", "#305188", "#53514E", "#252322", "#141312"], ["#272720", "#161612", "#0B0B09", "#979E66", "#727849", "#4F5331", "#8CA9DA", "#517FCD", "#2E5FB2", "#A09C9D", "#D6D2BD", "#E7E6D8"]],
    ["954", "Dark Moss (#354A39) | Pale Moss (#B8C8AD)", ["#F7F8F6", "#EDEFEB", "#D9DDD4", "#4B6751", "#354A39", "#213024", "#A468C0", "#8C42AE", "#6C3088", "#505351", "#232524", "#131413"], ["#212722", "#131613", "#090B0A", "#6C9874", "#4E7355", "#354F3A", "#C18CDA", "#A651CD", "#892EB2", "#A09FA3", "#D7D7C6", "#E8E9DE"]],
    ["955", "Deep Cobalt (#233F73) | Powder Cobalt (#A8BDE0)", ["#F5F7F9", "#E8ECF2", "#CDD6E4", "#335696", "#233F73", "#172B51", "#CD6C5B", "#BE4732", "#953423", "#4B5062", "#22242C", "#121319"], ["#1A212D", "#101319", "#08090D", "#3B6DC9", "#254F9C", "#17356D", "#E48F80", "#DE573F", "#C4351C", "#9D9DAD", "#D2D3D5", "#E4E6E9"]],
    ["956", "Dark Sapphire (#1F385D) | Soft Sapphire (#9EB5D1)", ["#F6F7F9", "#EAEDF1", "#D1D8E1", "#2F5080", "#1F385D", "#12233C", "#CA695E", "#BA4336", "#923126", "#494E5C", "#212228", "#111216"], ["#1B222D", "#101419", "#080A0C", "#4075C4", "#295699", "#1A3A6B", "#E18D83", "#D95344", "#BE3121", "#9B9BAA", "#CFD1D0", "#E2E5E6"]],
    ["957", "Deep Violet (#45335D) | Pale Violet (#C4B6DA)", ["#F7F6F8", "#ECEAF0", "#D6D2DF", "#5E477C", "#45335D", "#2F2240", "#C0BA68", "#AEA642", "#888130", "#544C5C", "#262229", "#151217"], ["#231E29", "#141217", "#0A090C", "#7C5BA8", "#5C4081", "#3F2A59", "#DAD48C", "#CDC451", "#B2A92E", "#A29CAC", "#DAD1D3", "#EAE5E8"]],
    ["958", "Dark Heather (#534258) | Heather Gray (#C2B5C7)", ["#F8F7F8", "#EEECEF", "#DAD6DD", "#6E5974", "#534258", "#3B2E3E", "#A8C068", "#90AE42", "#6F8830", "#58505A", "#282429", "#161416"], ["#252126", "#151316", "#0B0A0B", "#8D6F95", "#6A5171", "#49374E", "#C4DA8C", "#AACD51", "#8DB22E", "#A29BA8", "#DAD1CD", "#EAE5E4"]],
    ["959", "Deep Copper (#70452F) | Soft Copper (#C69B7F)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#905C42", "#70452F", "#513120", "#68C0B2", "#42AE9C", "#308879", "#60514F", "#2C2523", "#191413"], ["#2B211C", "#181311", "#0C0A08", "#B8704B", "#8E5233", "#633721", "#8CDACD", "#51CDB9", "#2EB29D", "#A39699", "#DBC9B8", "#EBDFD4"]],
    ["960", "Dark Bronze (#55452F) | Pale Bronze (#C8B58A)", ["#F9F8F6", "#F1EFEA", "#E1DDD1", "#745F43", "#55452F", "#382D1E", "#68B9C0", "#42A5AE", "#308188", "#59514F", "#282423", "#161313"], ["#29251F", "#171512", "#0C0A09", "#A8885C", "#816641", "#5A462B", "#8CD3DA", "#51C3CD", "#2EA8B2", "#A39B9C", "#DCD1BB", "#EBE5D6"]],
    ["961", "Charcoal Gray (#2D3238) | Cloud Gray (#BFC7CD)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#444B54", "#2D3238", "#181B1F", "#C06C68", "#AE4742", "#883430", "#4D4C51", "#222123", "#121113"], ["#222426", "#131415", "#0A0A0B", "#748190", "#55606D", "#3A424B", "#DA8F8C", "#CD5651", "#B2342E", "#A19FA9", "#D9D6CF", "#E9E9E5"]],
    ["962", "Iron Blue (#344A5B) | Mist Blue (#B8CBD7)", ["#F6F8F8", "#EAEEF0", "#D2DBDF", "#496479", "#344A5B", "#23323F", "#C0686E", "#AE4249", "#883036", "#4F535B", "#242529", "#131417"], ["#1F2429", "#121517", "#090A0B", "#5F87A6", "#43657F", "#2D4558", "#DA8C91", "#CD5159", "#B22E37", "#A0A0AB", "#D7D8D2", "#E8E9E7"]],
    ["963", "Midnight Green (#193C35) | Pale Green (#B5D0C2)", ["#F6F8F7", "#EBEFED", "#D4DDD9", "#2A5E53", "#193C35", "#0B1C19", "#C068A6", "#AE428E", "#88306E", "#484F50", "#202122", "#101112"], ["#1C2B28", "#111817", "#080C0B", "#4CB9A2", "#338F7C", "#216456", "#DA8CC2", "#CD51A8", "#B22E8B", "#9FA1A7", "#D6D9CC", "#E7EBE3"]],
    ["964", "Deep Pine (#244638) | Sage Mist (#B5C8B6)", ["#F7F8F7", "#ECEFEC", "#D6DDD6", "#376653", "#244638", "#142820", "#C068B8", "#AE42A4", "#883080", "#4B5251", "#212323", "#111313"], ["#1E2925", "#111715", "#090C0A", "#58AD89", "#3D8567", "#285D47", "#DA8CD3", "#CD51C2", "#B22EA7", "#9F9FA4", "#D6D7C8", "#E7E9E0"]],
    ["965", "Dark Teal (#1B4849) | Seafoam Gray (#B1CECA)", ["#F6F8F8", "#EBEFEF", "#D4DDDD", "#2C6A6B", "#1B4849", "#0E2828", "#C66291", "#B43B75", "#8D2A59", "#485256", "#202325", "#111314"], ["#1B2C2C", "#101819", "#080C0C", "#46BCBF", "#2E9294", "#1D6667", "#DD88B1", "#D34B8C", "#B9286D", "#9FA0A8", "#D5D8CE", "#E6EAE5"]],
    ["966", "Deep Rose (#6A3A4B) | Pale Rose (#D5B6BD)", ["#F8F6F7", "#F0EBEC", "#DFD3D6", "#884F63", "#6A3A4B", "#4D2936", "#68C075", "#42AE52", "#30883D", "#5E4E57", "#2B2327", "#181315"], ["#291E22", "#171214", "#0C090A", "#A95B76", "#824057", "#5A2A3B", "#8CDA98", "#51CD64", "#2EB243", "#A69CA6", "#E0D1CA", "#EEE5E2"]],
    ["967", "Dark Raspberry (#743A55) | Muted Pink (#D3A9BA)", ["#F8F6F7", "#F0EAED", "#DFD2D9", "#934E6E", "#743A55", "#57293E", "#68C06B", "#42AE46", "#308833", "#614E59", "#2D2329", "#191316"], ["#2A1E23", "#171114", "#0C090A", "#AE567F", "#863C5E", "#5D2840", "#8CDA8F", "#51CD56", "#2EB234", "#A599A5", "#DFCDC9", "#EEE2E1"]],
    ["968", "Dark Terracotta (#754734) | Soft Clay (#D0A58F)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#955E47", "#754734", "#573324", "#68C0AD", "#42AE97", "#308875", "#625250", "#2D2524", "#191413"], ["#2B211D", "#181311", "#0C0908", "#B56D4F", "#8C4F36", "#623523", "#8CDAC9", "#51CDB3", "#2EB297", "#A5989D", "#DECCBC", "#EDE1D8"]],
    ["969", "Deep Walnut (#47342B) | Pale Walnut (#C8B6A7)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#654C40", "#47342B", "#2B1F19", "#68C0B1", "#42AE9B", "#308878", "#554C4E", "#252122", "#141212"], ["#28221F", "#171412", "#0B0A09", "#A27662", "#7C5746", "#563B2F", "#8CDACB", "#51CDB6", "#2EB29A", "#A39CA1", "#DCD1C4", "#EBE5DD"]],
    ["970", "Dark Mahogany (#502F27) | Warm Taupe (#C5AA99)", ["#F8F7F6", "#F0EDEA", "#DFD9D2", "#70453A", "#502F27", "#321C17", "#68C0A5", "#42AE8D", "#30886D", "#574B4C", "#272122", "#151112"], ["#2A201E", "#181211", "#0C0909", "#AF6655", "#87493B", "#5E3127", "#8CDAC1", "#51CDA6", "#2EB289", "#A3999F", "#DBCEC0", "#EAE2DA"]],
    ["971", "Midnight Indigo (#242D55) | Misty Indigo (#AAB3D2)", ["#F6F6F8", "#EAEBF0", "#D2D4DF", "#364276", "#242D55", "#151B36", "#C08468", "#AE6442", "#884C30", "#4B4B59", "#212127", "#111115"], ["#1C1F2B", "#111218", "#08090C", "#4D60B7", "#34448E", "#222D63", "#DAA58C", "#CD7951", "#B2592E", "#9D9BAA", "#D3D0D1", "#E4E4E6"]],
    ["972", "Dark Periwinkle (#414B79) | Pale Periwinkle (#C0C9E1)", ["#F6F7F9", "#EAECF1", "#D1D6E1", "#566197", "#414B79", "#30385C", "#C08468", "#AE6542", "#884D30", "#535363", "#26262E", "#15151A"], ["#1E2029", "#121317", "#09090C", "#5A68AA", "#3F4B82", "#2A325A", "#DAA58C", "#CD7951", "#B2592E", "#A29FAD", "#D9D7D5", "#E9E9EA"]],
    ["973", "Deep Amethyst (#503D68) | Soft Amethyst (#C4B5D4)", ["#F7F6F8", "#EDEBF0", "#D8D3DF", "#695286", "#503D68", "#3A2B4C", "#C0BB68", "#AEA842", "#888330", "#574F5F", "#28242B", "#161318"], ["#231F28", "#141217", "#0A090B", "#7F60A4", "#5E447E", "#402D57", "#DAD58C", "#CDC651", "#B2AB2E", "#A29BAA", "#DAD1D1", "#EAE5E7"]],
    ["974", "Dark Orchid (#67436D) | Pale Orchid (#D4B8D7)", ["#F8F6F8", "#EFEAF0", "#DDD2DF", "#83598A", "#67436D", "#4D3152", "#A0C068", "#87AE42", "#688830", "#5E5160", "#2B252C", "#181419"], ["#271F28", "#161217", "#0B090B", "#9962A1", "#74467B", "#502F55", "#BDDA8C", "#9FCD51", "#81B22E", "#A69CAB", "#DFD2D2", "#EEE5E7"]],
    ["975", "Deep Jade (#1F5847) | Pale Jade (#B3D5C5)", ["#F6F8F7", "#EAF0ED", "#D2DFD9", "#307A64", "#1F5847", "#12372C", "#C860B3", "#B7399E", "#8F297B", "#495755", "#212625", "#111514"], ["#1B2C27", "#101916", "#080C0B", "#43C19B", "#2C9676", "#1C6952", "#DE86CD", "#D548B9", "#BA269D", "#9FA2A7", "#D5DBCD", "#E6ECE3"]],
    ["976", "Dark Turquoise (#176B70) | Pale Turquoise (#ACD8D6)", ["#F6F9F8", "#EAF1F0", "#D1E1DF", "#258F95", "#176B70", "#0D484C", "#DB4D8C", "#CF216E", "#A31554", "#475C61", "#20292B", "#111718"], ["#1A2D2E", "#0F191A", "#080C0D", "#2AD0D9", "#17A2AA", "#0D7177", "#EE76AC", "#EE2F84", "#D50B65", "#9EA2AB", "#D3DCD2", "#E5ECE7"]],
    ["977", "Deep Ocean (#174C68) | Pale Ocean (#AFCBD8)", ["#F6F8F9", "#EAEEF1", "#D1DAE1", "#25698D", "#174C68", "#0D3144", "#D94F64", "#CC243E", "#A0182D", "#47535F", "#20252A", "#111417"], ["#1A272E", "#0F161A", "#080B0D", "#2E9CD6", "#1A77A8", "#0F5276", "#EE778A", "#ED304E", "#D40C2C", "#9EA0AB", "#D4D8D2", "#E6E9E8"]],
    ["978", "Dark Cerulean (#28617C) | Soft Cerulean (#B5D2DE)", ["#F6F8F9", "#E9EFF1", "#D0DDE2", "#397E9E", "#28617C", "#1B465B", "#CB5C70", "#BB344C", "#922538", "#4C5964", "#22282E", "#12161A"], ["#1B272D", "#101619", "#080B0D", "#3F9AC6", "#28759A", "#19516C", "#E28394", "#DB435E", "#C1203C", "#9FA1AC", "#D6DAD4", "#E7EBE9"]],
    ["979", "Deep Sienna (#70432F) | Pale Sienna (#D1AB92)", ["#F9F7F6", "#F1ECE9", "#E2D6D0", "#905A42", "#70432F", "#512F20", "#68C0AF", "#42AE99", "#308877", "#60514F", "#2C2423", "#191413"], ["#2B211C", "#181311", "#0C0908", "#B86D4B", "#8E4F33", "#633521", "#8CDACB", "#51CDB5", "#2EB299", "#A5999D", "#DECEBD", "#EDE2D8"]],
    ["980", "Dark Rust (#81432E) | Soft Rust (#D3A18A)", ["#F9F7F6", "#F2ECE9", "#E3D6CF", "#A25940", "#81432E", "#613120", "#60C7AE", "#39B697", "#298E75", "#65514E", "#2F2523", "#1B1413"], ["#2C201B", "#191210", "#0C0908", "#C16343", "#96472C", "#69301C", "#86DEC9", "#48D5B3", "#26BA96", "#A5979C", "#DFCBBB", "#EEE0D6"]],
    ["981", "Deep Ochre (#80602C) | Pale Ochre (#D8C18C)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#A27B3D", "#80602C", "#60471E", "#5EBCC9", "#37A9B8", "#278490", "#65594E", "#2F2923", "#1A1713"], ["#2C261B", "#191510", "#0C0B08", "#C39241", "#976E2A", "#694C1A", "#85D5E0", "#46C6D8", "#23ABBE", "#A69E9C", "#E0D5BC", "#EFE7D7"]],
    ["982", "Dark Mustard (#79632B) | Soft Mustard (#D7C48D)", ["#F9F8F5", "#F2EFE8", "#E4DDCD", "#9B803C", "#79632B", "#59481D", "#60B1C8", "#399BB7", "#29788F", "#635A4E", "#2E2923", "#1A1712"], ["#2C271B", "#191610", "#0C0B08", "#C19D43", "#96782C", "#69531C", "#86CCDE", "#48B7D5", "#269BBA", "#A69E9C", "#E0D6BC", "#EEE8D7"]],
    ["983", "Deep Sage (#536347) | Pale Sage (#C1CEAD)", ["#F8F8F6", "#EEF0EB", "#DADFD3", "#6C7F5E", "#536347", "#3D4933", "#6E68C0", "#4A42AE", "#373088", "#585A55", "#282927", "#161715"], ["#232721", "#141613", "#0A0B09", "#7F976D", "#5E734F", "#404F35", "#928CDA", "#5B51CD", "#392EB2", "#A2A0A3", "#DAD8C6", "#EAEADE"]],
    ["984", "Dark Fern (#3E5B43) | Soft Fern (#B4C9B1)", ["#F7F8F6", "#ECEFEB", "#D6DDD4", "#54785A", "#3E5B43", "#2B402F", "#A368C0", "#8A42AE", "#6B3088", "#525754", "#252726", "#141615"], ["#202721", "#131613", "#090B0A", "#699B72", "#4C7653", "#335238", "#BF8CDA", "#A351CD", "#862EB2", "#9F9FA3", "#D6D7C7", "#E7E9DF"]],
    ["985", "Dark Steel (#424B54) | Pale Steel (#C1CBD2)", ["#F7F7F8", "#ECEDEF", "#D6D8DD", "#596470", "#424B54", "#2D343B", "#C06868", "#AE4242", "#883030", "#535359", "#262528", "#141416"], ["#222426", "#131416", "#0A0A0B", "#738292", "#54616E", "#39424C", "#DA8C8C", "#CD5151", "#B22E2E", "#A2A0AA", "#DAD8D1", "#EAE9E6"]],
    ["986", "Deep Pewter (#515C62) | Soft Pewter (#C3CBCE)", ["#F7F8F8", "#ECEEEE", "#D6DBDB", "#69767D", "#515C62", "#3C4549", "#C06875", "#AE4252", "#88303D", "#57585D", "#28282B", "#161618"], ["#222425", "#141515", "#0A0A0B", "#75868E", "#56646B", "#3A444A", "#DA8C99", "#CD5166", "#B22E45", "#A2A0A9", "#DAD8CF", "#EAE9E5"]],
    ["987", "Dark Lilac (#5A4A71) | Pale Lilac (#C9BEDB)", ["#F7F6F8", "#ECEAF0", "#D6D2DF", "#73608E", "#5A4A71", "#443756", "#C0B868", "#AEA442", "#888030", "#5A5361", "#2A262D", "#171519"], ["#232027", "#141216", "#0A090B", "#7D679D", "#5D4A78", "#3F3253", "#DAD38C", "#CDC251", "#B2A72E", "#A39DAC", "#DCD4D3", "#EBE7E8"]],
    ["988", "Deep Lavender (#63577C) | Soft Lavender (#CEC5DF)", ["#F7F6F8", "#ECEAF0", "#D6D2DF", "#7C6F97", "#63577C", "#4D4362", "#C0B168", "#AE9B42", "#887830", "#5D5664", "#2B282F", "#18161B"], ["#232127", "#141316", "#0A090B", "#7A6A99", "#5A4D74", "#3D3450", "#DACC8C", "#CDB851", "#B29C2E", "#A49FAD", "#DDD6D4", "#ECE8E9"]],
    ["989", "Dark Rosewood (#68424C) | Pale Rosewood (#D1ADB3)", ["#F8F6F6", "#F0EAEB", "#DFD2D4", "#855864", "#68424C", "#4D2F37", "#68C07C", "#42AE5B", "#308844", "#5E5057", "#2B2427", "#181416"], ["#282022", "#161213", "#0B090A", "#A06574", "#7A4855", "#55303A", "#8CDA9F", "#51CD6F", "#2EB24E", "#A59AA4", "#DECFC7", "#EDE3DF"]],
    ["990", "Deep Coral (#9A5148) | Pale Coral (#E2B8AE)", ["#F9F6F6", "#F2EAE9", "#E3D1CF", "#814740", "#61332D", "#43221D", "#68C09E", "#42AE84", "#308866", "#5C4C4E", "#2A2223", "#171212"], ["#2A1F1D", "#181211", "#0C0909", "#B25C51", "#894138", "#5F2B25", "#8CDABB", "#51CD9D", "#2EB27F", "#A89CA3", "#E3D2C6", "#F1E5DE"]],
    ["991", "Dark Sand (#76614C) | Pale Sand (#D7C4A9)", ["#F9F8F6", "#F1EEEA", "#E1DAD1", "#937A62", "#76614C", "#5B4A39", "#68C0C0", "#42AEAE", "#308888", "#625957", "#2E2928", "#1A1716"], ["#282420", "#161412", "#0B0A09", "#9F8266", "#796149", "#544231", "#8CDADA", "#51CDCD", "#2EB2B2", "#A69EA2", "#E0D6C4", "#EEE8DD"]],
    ["992", "Deep Taupe (#675B50) | Soft Taupe (#C9BCAF)", ["#F8F7F6", "#EFEDEB", "#DDD9D4", "#837467", "#675B50", "#4E443B", "#68C0BE", "#42AEAB", "#308885", "#5E5758", "#2C2828", "#181616"], ["#262421", "#161413", "#0B0A0A", "#938172", "#6F6053", "#4D4238", "#8CDAD6", "#51CDC8", "#2EB2AD", "#A39DA3", "#DCD3C6", "#EBE6DF"]],
    ["993", "Dark Blue Gray (#344454) | Pale Blue Gray (#B8C7D3)", ["#F6F7F8", "#EBEDEF", "#D4D9DD", "#495E72", "#344454", "#222D38", "#C06868", "#AE4242", "#883030", "#4F5159", "#242428", "#131316"], ["#202428", "#121417", "#090A0B", "#6382A1", "#47617B", "#304255", "#DA8C8C", "#CD5151", "#B22E2E", "#A09FAA", "#D7D6D1", "#E8E9E6"]],
    ["994", "Deep Storm (#3D4D59) | Soft Storm (#B6C5CF)", ["#F6F8F8", "#EBEEEF", "#D4DBDD", "#536776", "#3D4D59", "#2A363E", "#C0686E", "#AE424A", "#883037", "#52535A", "#252629", "#141516"], ["#202427", "#131516", "#090A0B", "#69869B", "#4C6476", "#334552", "#DA8C91", "#CD515A", "#B22E38", "#A09FA9", "#D6D6D0", "#E7E8E6"]],
    ["995", "Dark Eucalyptus (#3C6257) | Pale Eucalyptus (#B6D0C4)", ["#F6F8F7", "#EBEFED", "#D4DDD9", "#518072", "#3C6257", "#2A463E", "#C068AD", "#AE4297", "#883075", "#52595A", "#252829", "#141616"], ["#1F2826", "#121715", "#090B0B", "#62A28F", "#467C6C", "#2F564A", "#DA8CC9", "#CD51B3", "#B22E97", "#A0A1A7", "#D6D9CC", "#E7EBE3"]],
    ["996", "Deep Laurel (#385D4C) | Pale Laurel (#B5CDBB)", ["#F6F8F7", "#EBEFEC", "#D4DDD6", "#4D7B66", "#385D4C", "#264135", "#C068BC", "#AE42A9", "#883084", "#505857", "#242827", "#141615"], ["#1F2824", "#121715", "#090B0A", "#61A385", "#457D63", "#2E5744", "#DA8CD6", "#CD51C8", "#B22EAD", "#9FA0A5", "#D6D8CA", "#E7EAE1"]],
    ["997", "Dark Berry (#693C55) | Pale Berry (#D1B0C2)", ["#F8F6F7", "#F0EBED", "#DFD3D8", "#87516F", "#693C55", "#4D2A3D", "#6DC068", "#48AE42", "#358830", "#5E4F59", "#2B2328", "#181316"], ["#291F24", "#171215", "#0B090A", "#A65F86", "#7F4364", "#582D45", "#90DA8C", "#57CD51", "#35B22E", "#A59AA7", "#DED0CC", "#EDE3E3"]],
    ["998", "Deep Mulberry (#653B60) | Pale Mulberry (#D0B4CF)", ["#F8F6F8", "#EFEBEF", "#DDD4DD", "#83507D", "#653B60", "#492945", "#89C068", "#6BAE42", "#518830", "#5D4E5C", "#2B232A", "#181317"], ["#281F27", "#171216", "#0B090B", "#A4609C", "#7E4477", "#572D52", "#A9DA8C", "#80CD51", "#60B22E", "#A59BA9", "#DED1D0", "#EDE4E6"]],
    ["999", "Dark Copper Rose (#86534D) | Pale Copper Rose (#D8B6AE)", ["#F9F6F6", "#F1EBEA", "#E1D3D1", "#A26B64", "#86534D", "#6A403B", "#68C09D", "#42AE83", "#308865", "#665557", "#312728", "#1C1616"], ["#29201F", "#171212", "#0B0909", "#A6665F", "#7F4943", "#58312D", "#8CDABA", "#51CD9B", "#2EB27D", "#A69CA3", "#E0D1C6", "#EFE5DE"]],
    ["1000", "Midnight Obsidian (#17191F) | Moonstone Silver (#C9CED5)", ["#F7F7F8", "#ECEDEE", "#D6D9DB", "#545A6E", "#3D4252", "#292D38", "#C07F68", "#AE5E42", "#884730", "#525058", "#252428", "#141316"], ["#212226", "#131416", "#0A0A0B", "#6E7995", "#505971", "#363C4E", "#DA9D8C", "#CD6D51", "#B24C2E", "#A3A0AB", "#DCD8D2", "#EBEAE7"]]
  ];

  let activeRandomPalette = null;
  let activeRandomIndex = -1;

  const RANDOM_CSS_VARS = [
    '--paper', '--surface', '--recess',
    '--secondary', '--secondary-hover', '--secondary-dark', '--on-secondary',
    '--accent', '--accent-hover', '--accent-dark', '--accent-text', '--on-accent',
    '--heading', '--ink', '--muted',
    '--border', '--shadow-color', '--dither-color',
    '--paper-glass', '--paper-glass-strong',
  ];

  const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

  function hexToRgb(hex) {
    const clean = (hex || '#000000').replace('#', '');
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
  }

  function rgbToHex(r, g, b) {
    const toHex = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }
    return [h * 360, s * 100, l * 100];
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    s = clamp(s, 0, 100) / 100;
    l = clamp(l, 0, 100) / 100;
    if (s === 0) {
      const v = Math.round(l * 255);
      return [v, v, v];
    }
    const hue2rgb = (p, q, t) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    };
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    return [
      Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
      Math.round(hue2rgb(p, q, h) * 255),
      Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
    ];
  }

  const hslToHex = (h, s, l) => {
    const [r, g, b] = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
  };

  function mixHex(hexA, hexB, weightB = 0.5) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const w = clamp(weightB, 0, 1);
    return rgbToHex(
      a[0] + (b[0] - a[0]) * w,
      a[1] + (b[1] - a[1]) * w,
      a[2] + (b[2] - a[2]) * w
    );
  }

  function getLuminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function getContrastRatio(hexA, hexB) {
    const l1 = getLuminance(hexA);
    const l2 = getLuminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function pickReadableText(bgHex, lightCandidate = '#F7F5F0', darkCandidate = '#111011') {
    const cLight = getContrastRatio(bgHex, lightCandidate);
    const cDark = getContrastRatio(bgHex, darkCandidate);
    if (cLight >= cDark) return cLight >= 4.5 ? lightCandidate : '#FFFFFF';
    return cDark >= 4.5 ? darkCandidate : '#000000';
  }

  function buildRandomThemeVars(entry, isDark) {
    const modeHexes = isDark ? entry[3] : entry[2];
    const [
      surface, paper, recess,
      secondaryHover, secondary, secondaryDark,
      accentHover, accent, accentDark,
      muted, ink, heading,
    ] = modeHexes;

    const accentText = getContrastRatio(paper, accentDark) >= 4.5 && !isDark
      ? accentDark
      : (getContrastRatio(paper, accent) >= 4.5 ? accent : pickReadableText(paper, '#F5F2EC', '#111011'));
    const onSecondary = pickReadableText(secondary, isDark ? heading : surface, '#111011');
    const onAccent = pickReadableText(accent, '#FAF7F0', '#111011');

    const [pr, pg, pb] = hexToRgb(paper);
    const [sr, sg, sb] = hexToRgb(surface);

    return {
      '--paper': paper,
      '--surface': surface,
      '--recess': recess,
      '--secondary': secondary,
      '--secondary-hover': secondaryHover,
      '--secondary-dark': secondaryDark,
      '--on-secondary': onSecondary,
      '--accent': accent,
      '--accent-hover': accentHover,
      '--accent-dark': accentDark,
      '--accent-text': accentText,
      '--on-accent': onAccent,
      '--heading': heading,
      '--ink': ink,
      '--muted': muted,
      '--border': secondaryDark,
      '--shadow-color': secondaryDark,
      '--dither-color': secondary,
      '--paper-glass': `rgba(${pr}, ${pg}, ${pb}, 0.78)`,
      '--paper-glass-strong': `rgba(${sr}, ${sg}, ${sb}, 0.92)`,
    };
  }

  function clearRandomThemeVars() {
    const rootStyle = document.documentElement.style;
    RANDOM_CSS_VARS.forEach((v) => rootStyle.removeProperty(v));
  }

  function applyActiveRandomVars() {
    if (currentPalette !== 'random' || !activeRandomPalette) {
      clearRandomThemeVars();
      return;
    }
    const isDark = document.documentElement.dataset.theme === 'dark';
    const vars = buildRandomThemeVars(activeRandomPalette, isDark);
    const rootStyle = document.documentElement.style;
    Object.entries(vars).forEach(([k, v]) => rootStyle.setProperty(k, v));

    const randomBtn = document.querySelector('#palette-random-btn');
    if (randomBtn) {
      const [pid, ptitle] = activeRandomPalette;
      randomBtn.title = `[${pid}] ${ptitle}`;
    }
  }

  function pickRandomPaletteIndex() {
    if (!RANDOM_PALETTES.length) return -1;
    let lastIdx = -1;
    try {
      const savedLast = parseInt(sessionStorage.getItem('tegar-1bit-last-random-idx'), 10);
      if (!Number.isNaN(savedLast)) lastIdx = savedLast;
    } catch (err) { }

    let nextIdx = Math.floor(Math.random() * RANDOM_PALETTES.length);
    if (RANDOM_PALETTES.length > 1 && (nextIdx === lastIdx || nextIdx === activeRandomIndex)) {
      nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (RANDOM_PALETTES.length - 1))) % RANDOM_PALETTES.length;
    }

    activeRandomIndex = nextIdx;
    activeRandomPalette = RANDOM_PALETTES[nextIdx];
    try {
      sessionStorage.setItem('tegar-1bit-last-random-idx', String(nextIdx));
    } catch (err) { }
    return nextIdx;
  }

  const getThemeRGB = () => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const isColor = document.documentElement.dataset.palette === 'color';
    const isRandom = document.documentElement.dataset.palette === 'random';

    if (isRandom && activeRandomPalette) {
      const vars = buildRandomThemeVars(activeRandomPalette, isDark);
      return {
        ink: hexToRgb(vars['--dither-color']),
        paper: hexToRgb(vars['--recess']),
      };
    }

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

  /* 3B. IDLE 1-BIT CITY & PLANE ANIMATION */
  const cityCanvas = $('#city-canvas');
  let cityColors = {
    sky: '#ffffff',
    far: '#cccccc',
    near: '#000000',
    window: '#ffffff',
    plane: '#000000',
    accent: '#000000',
    skyDetail: '#000000',
  };
  let cityRafId = null;
  let cityLastTime = 0;
  let cityOffsetFar = 0;
  let cityOffsetNear = 0;
  let cityOffsetSky = 0;

  function readCityThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    const isDark = document.documentElement.dataset.theme === 'dark';
    const recess = styles.getPropertyValue('--recess').trim() || (isDark ? '#000000' : '#ffffff');
    const dither = styles.getPropertyValue('--dither-color').trim() || (isDark ? '#ffffff' : '#000000');
    const accent = styles.getPropertyValue('--accent').trim() || dither;
    const muted = styles.getPropertyValue('--muted').trim() || dither;

    cityColors = {
      sky: recess,
      far: mixHex(recess, dither, isDark ? 0.32 : 0.25),
      near: dither,
      window: recess,
      plane: dither,
      accent,
      skyDetail: mixHex(recess, muted, isDark ? 0.65 : 0.4),
    };
  }

  const FAR_BUILDINGS = [
    { w: 18, h: 24 }, { w: 12, h: 34 }, { w: 20, h: 20 }, { w: 14, h: 40 },
    { w: 16, h: 28 }, { w: 22, h: 32 }, { w: 10, h: 18 }, { w: 18, h: 36 },
    { w: 14, h: 26 }, { w: 24, h: 30 }, { w: 12, h: 22 }, { w: 20, h: 38 },
  ];

  const NEAR_BUILDINGS = [
    { w: 22, h: 18, win: true }, { w: 16, h: 28, win: true }, { w: 12, h: 14, win: false },
    { w: 26, h: 24, win: true }, { w: 18, h: 34, win: true }, { w: 14, h: 16, win: false },
    { w: 20, h: 22, win: true }, { w: 24, h: 30, win: true }, { w: 16, h: 18, win: true },
    { w: 22, h: 26, win: true }, { w: 14, h: 12, win: false }, { w: 18, h: 20, win: true },
  ];

  const FAR_LOOP_W = FAR_BUILDINGS.reduce((sum, b) => sum + b.w, 0);
  const NEAR_LOOP_W = NEAR_BUILDINGS.reduce((sum, b) => sum + b.w, 0);

  function drawPixelPlane(ctx, x, y, timeMs) {
    const px = Math.round(x);
    const py = Math.round(y);
    const { plane, accent, skyDetail } = cityColors;

    // Contrail (scrolling dashes behind tail)
    ctx.fillStyle = skyDetail;
    const trailShift = Math.floor(timeMs / 90) % 6;
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(px - 6 - i * 6 - trailShift, py + 4, 3, 1);
    }

    // Fuselage & nose
    ctx.fillStyle = plane;
    ctx.fillRect(px, py + 3, 18, 3);
    ctx.fillRect(px + 18, py + 4, 3, 2);
    ctx.fillRect(px + 14, py + 2, 3, 1);

    // Tail fin
    ctx.fillRect(px, py, 2, 3);
    ctx.fillRect(px + 2, py + 1, 2, 2);

    // Wing
    ctx.fillRect(px + 7, py + 6, 6, 1);
    ctx.fillRect(px + 6, py + 7, 5, 1);

    // Cockpit & blinking tail beacon
    ctx.fillStyle = accent;
    ctx.fillRect(px + 15, py + 3, 2, 1);
    if (Math.floor(timeMs / 500) % 2 === 0) {
      ctx.fillRect(px + 1, py, 1, 1);
    }
  }

  function drawCityFrame(timeMs = 0) {
    if (!cityCanvas) return;
    const w = 240;
    const h = 80;
    if (cityCanvas.width !== w || cityCanvas.height !== h) {
      cityCanvas.width = w;
      cityCanvas.height = h;
    }

    const ctx = cityCanvas.getContext('2d');
    const isDark = document.documentElement.dataset.theme === 'dark';

    // Sky
    ctx.fillStyle = cityColors.sky;
    ctx.fillRect(0, 0, w, h);

    // Drifting stars (dark) or pixel clouds (light)
    ctx.fillStyle = cityColors.skyDetail;
    const skyScroll = Math.floor(cityOffsetSky) % w;
    for (let i = 0; i < 8; i++) {
      const sx = ((i * 34 + 10 - skyScroll) % w + w) % w;
      const sy = 6 + ((i * 11) % 24);
      if (isDark) {
        ctx.fillRect(sx, sy, 1, 1);
      } else if (i % 2 === 0) {
        ctx.fillRect(sx, sy, 10, 2);
        ctx.fillRect(sx + 2, sy - 2, 6, 2);
      }
    }

    // Far skyline (slower parallax)
    ctx.fillStyle = cityColors.far;
    let fx = -(Math.floor(cityOffsetFar) % FAR_LOOP_W);
    while (fx < w) {
      for (const b of FAR_BUILDINGS) {
        if (fx + b.w > 0 && fx < w) {
          ctx.fillRect(fx, h - b.h - 2, b.w - 1, b.h + 2);
        }
        fx += b.w;
      }
    }

    // Near skyline (faster parallax)
    let nx = -(Math.floor(cityOffsetNear) % NEAR_LOOP_W);
    while (nx < w) {
      for (const b of NEAR_BUILDINGS) {
        if (nx + b.w > 0 && nx < w) {
          ctx.fillStyle = cityColors.near;
          ctx.fillRect(nx, h - b.h, b.w - 1, b.h);

          if (b.win) {
            for (let wy = h - b.h + 4; wy < h - 5; wy += 5) {
              for (let wx = nx + 3; wx < nx + b.w - 4; wx += 4) {
                const isLit = ((wx * 7 + wy * 13) & 3) === 0;
                ctx.fillStyle = isLit ? cityColors.accent : cityColors.window;
                ctx.fillRect(wx, wy, 2, 2);
              }
            }
          }
        }
        nx += b.w;
      }
    }

    // Ground line
    ctx.fillStyle = cityColors.near;
    ctx.fillRect(0, h - 2, w, 2);

    // Plane cruising straight at constant altitude
    drawPixelPlane(ctx, 138, 17, timeMs);
  }

  function animateCity(now) {
    if (!cityLastTime) cityLastTime = now;
    const dt = Math.min((now - cityLastTime) / 1000, 0.05);
    cityLastTime = now;

    cityOffsetSky += 6 * dt;
    cityOffsetFar += 14 * dt;
    cityOffsetNear += 34 * dt;

    drawCityFrame(now);
    cityRafId = requestAnimationFrame(animateCity);
  }

  function initCityAnimation() {
    if (!cityCanvas) return;
    readCityThemeColors();
    drawCityFrame(0);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (cityRafId) cancelAnimationFrame(cityRafId);
    cityLastTime = 0;
    cityRafId = requestAnimationFrame(animateCity);
  }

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

  function renderAudioBars(waveform = null, count = 32, maxHeightPx = 56) {
    const fallback = [30, 55, 80, 45, 95, 60, 75, 40, 85, 50, 65, 35];
    const source = Array.isArray(waveform) && waveform.length > 0 ? waveform : fallback.map((v) => v / 100);
    const bars = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor((i / count) * source.length);
      const val = Math.max(0.16, Math.min(1, Number(source[idx]) || 0.25));
      const h = Math.max(6, Math.round(val * maxHeightPx));
      bars.push(
        `<span class="audio-preview-bar" style="height:${h}px"></span>`
      );
    }
    return `<div class="audio-preview-waveform" aria-hidden="true">${bars.join('')}</div>`;
  }

  function formatAudioTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
    const total = Math.floor(seconds);
    const mins = Math.floor(total / 60);
    const secs = String(total % 60).padStart(2, '0');
    return `${mins}:${secs}`;
  }

  function parseLRC(raw) {
    if (typeof raw !== 'string' || raw.trim() === '') return [];
    const lines = raw.split(/\r?\n/);
    const entries = [];
    const timeRegex = /\[(\d{1,2}):(\d{2})(?:[.:](\d{1,3}))?\]/g;

    for (const line of lines) {
      let match;
      const times = [];
      timeRegex.lastIndex = 0;
      while ((match = timeRegex.exec(line)) !== null) {
        const mins = Number(match[1]);
        const secs = Number(match[2]);
        const fracRaw = match[3] ? match[3].padEnd(3, '0').slice(0, 3) : '0';
        const ms = Number(fracRaw);
        times.push(mins * 60 + secs + ms / 1000);
      }
      const text = line.replace(timeRegex, '').trim();
      if (times.length > 0 && text) {
        times.forEach((time) => entries.push({ time, text }));
      }
    }

    entries.sort((a, b) => a.time - b.time);
    return entries;
  }

  function renderMediaCardPreview(type, item) {
    const previewSrc =
      typeof item.previewSrc === 'string' && item.previewSrc.trim() !== ''
        ? item.previewSrc
        : item.src;
    const hasSrc = typeof previewSrc === 'string' && previewSrc.trim() !== '';
    const title = localize(item.title);

    if (hasSrc) {
      if (type === 'IMG') {
        return `
          <div class="dither-50 media-preview-blend media-protected relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
            <div class="media-preview-frame relative flex h-full max-w-full items-center justify-center bg-[var(--recess)]">
              <img
                src="${previewSrc}"
                alt="${title}"
                loading="lazy"
                draggable="false"
                class="media-preview-img block h-full w-auto max-w-full object-contain"
              />
              <span class="media-preview-tint" aria-hidden="true"></span>
            </div>
            <span class="media-shield" aria-hidden="true"></span>
          </div>
        `;
      }
      if (type === 'VID') {
        const isImagePreview = /\.(gif|webp|png|jpe?g|avif)(\?.*)?$/i.test(previewSrc);
        if (isImagePreview) {
          return `
            <div class="dither-50 media-preview-blend media-protected relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
              <div class="media-preview-frame relative flex h-full max-w-full items-center justify-center bg-[var(--recess)]">
                <img
                  src="${previewSrc}"
                  alt="${title}"
                  loading="lazy"
                  draggable="false"
                  class="media-preview-img block h-full w-auto max-w-full object-contain"
                />
                <span class="media-preview-tint" aria-hidden="true"></span>
              </div>
              <span class="border-1bit absolute right-2 bottom-2 z-[3] bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--on-accent)]">▶</span>
              <span class="media-shield" aria-hidden="true"></span>
            </div>
          `;
        }
        const posterAttr = item.poster ? ` poster="${item.poster}"` : '';
        return `
          <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
            <video src="${item.src}"${posterAttr} muted playsinline preload="metadata" class="h-full w-full object-cover"></video>
            <span class="border-1bit absolute right-2 bottom-2 bg-[var(--accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--on-accent)]">▶</span>
          </div>
        `;
      }
      if (type === 'AUD') {
        const durationBadge = item.duration
          ? `<span class="audio-duration-badge border-1bit absolute right-2 bottom-2 bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--heading)]">${item.duration}</span>`
          : '';
        return `
          <div class="relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--recess)] px-4 py-5">
            ${renderAudioBars(item.waveform, 32, 68)}
            ${durationBadge}
          </div>
        `;
      }
      if (type === 'MDL') {
        return `
          <div class="dither-50 media-preview-blend media-protected relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--recess)]">
            <div class="media-preview-frame relative flex h-full max-w-full items-center justify-center bg-[var(--recess)]">
              <img
                src="${previewSrc}"
                alt="${title}"
                loading="lazy"
                draggable="false"
                class="media-preview-img block h-full w-auto max-w-full object-contain"
              />
              <span class="media-preview-tint" aria-hidden="true"></span>
            </div>
            <span class="border-1bit absolute right-2 bottom-2 bg-[var(--surface)] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[var(--heading)]">3D</span>
            <span class="media-shield" aria-hidden="true"></span>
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

  // Gallery zoom/pan state (IMG only)
  const GALLERY_MIN_ZOOM = 0.5;
  const GALLERY_MAX_ZOOM = 4;
  const GALLERY_STEP = 0.25;
  let galleryZoom = 1;
  let galleryPanX = 0;
  let galleryPanY = 0;
  let cleanupGalleryListeners = null;
  let cleanupAudioPlayerListeners = null;

  function destroyAudioPlayerControls() {
    if (typeof cleanupAudioPlayerListeners === 'function') {
      cleanupAudioPlayerListeners();
      cleanupAudioPlayerListeners = null;
    }
  }

  function initCustomAudioPlayer(entry) {
    destroyAudioPlayerControls();
    const audio = mediaModalStage?.querySelector('#custom-audio-el');
    const waveWrap = mediaModalStage?.querySelector('#audio-sc-waveform');
    const barEls = waveWrap ? [...waveWrap.querySelectorAll('.audio-sc-bar')] : [];
    const curTimeEl = mediaModalStage?.querySelector('#audio-current-time');
    const durTimeEl = mediaModalStage?.querySelector('#audio-duration-time');
    const playBtn = mediaModalStage?.querySelector('#audio-play-btn');
    const playIcon = mediaModalStage?.querySelector('#audio-play-icon');
    const backBtn = mediaModalStage?.querySelector('#audio-back-btn');
    const fwdBtn = mediaModalStage?.querySelector('#audio-fwd-btn');
    const repeatBtn = mediaModalStage?.querySelector('#audio-repeat-btn');
    const lyricsBtn = mediaModalStage?.querySelector('#audio-lyrics-btn');
    const lyricsWrap = mediaModalStage?.querySelector('#audio-lyrics-wrap');
    const lyricsScroll = mediaModalStage?.querySelector('#audio-lyrics-scroll');

    if (!audio || !waveWrap || !playBtn) return;

    const fallbackDuration = (() => {
      if (typeof entry.item.duration === 'string' && entry.item.duration.includes(':')) {
        const [m, s] = entry.item.duration.split(':').map(Number);
        if (Number.isFinite(m) && Number.isFinite(s)) return m * 60 + s;
      }
      return 0;
    })();

    const PLAY_SVG = `<svg width="20" height="20" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="2" height="10"/><rect x="4" y="2" width="2" height="8"/><rect x="6" y="3" width="2" height="6"/><rect x="8" y="4" width="2" height="4"/><rect x="10" y="5" width="1" height="2"/></svg>`;
    const STOP_SVG = `<svg width="20" height="20" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="8" height="8"/></svg>`;

    let isScrubbing = false;
    let hoverIdx = -1;
    let lyricsOpen = false;
    let lrcLines = [];
    let lrcLineEls = [];
    let activeLrcIdx = -1;

    function renderLyricsContent() {
      if (!lyricsScroll) return;
      if (!lrcLines.length) {
        lrcLineEls = [];
        lyricsScroll.innerHTML = `<div class="audio-no-lyrics">${t('audioNoLyrics')}</div>`;
        return;
      }
      lyricsScroll.innerHTML = lrcLines
        .map(
          (line, idx) =>
            `<button type="button" class="audio-lyric-line" data-lrc-idx="${idx}" data-lrc-time="${line.time}">${line.text.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</button>`
        )
        .join('');
      lrcLineEls = [...lyricsScroll.querySelectorAll('.audio-lyric-line')];
      activeLrcIdx = -1;
      syncActiveLyric();
    }

    function syncActiveLyric() {
      if (!lrcLines.length || !lrcLineEls.length) return;
      const cur = audio.currentTime;
      let nextIdx = -1;
      for (let i = 0; i < lrcLines.length; i++) {
        if (cur >= lrcLines[i].time) {
          nextIdx = i;
        } else {
          break;
        }
      }
      if (nextIdx === activeLrcIdx) return;
      activeLrcIdx = nextIdx;
      lrcLineEls.forEach((el, i) => {
        el.classList.toggle('is-active', i === nextIdx);
        el.classList.toggle('is-past', nextIdx >= 0 && i < nextIdx);
      });
      if (lyricsOpen && nextIdx >= 0 && lrcLineEls[nextIdx] && lyricsScroll) {
        const activeEl = lrcLineEls[nextIdx];
        const targetTop = activeEl.offsetTop - (lyricsScroll.clientHeight / 2) + (activeEl.offsetHeight / 2);
        lyricsScroll.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    }

    if (typeof entry.item.lrc === 'string' && entry.item.lrc.trim() !== '') {
      lrcLines = parseLRC(entry.item.lrc);
      renderLyricsContent();
    } else if (typeof entry.item.lrcSrc === 'string' && entry.item.lrcSrc.trim() !== '') {
      renderLyricsContent();
      fetch(entry.item.lrcSrc)
        .then((res) => (res.ok ? res.text() : ''))
        .then((text) => {
          lrcLines = parseLRC(text);
          renderLyricsContent();
        })
        .catch(() => {
          lrcLines = [];
          renderLyricsContent();
        });
    } else {
      renderLyricsContent();
    }

    function getEffectiveDuration() {
      return Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : fallbackDuration;
    }

    function updateWaveColors() {
      const dur = getEffectiveDuration();
      const ratio = dur > 0 ? Math.max(0, Math.min(1, audio.currentTime / dur)) : 0;
      const playedCount = Math.floor(ratio * barEls.length);
      barEls.forEach((bar, i) => {
        bar.classList.toggle('is-played', i < playedCount);
        bar.classList.toggle('is-hovered', hoverIdx >= 0 && i <= hoverIdx && i >= playedCount);
      });
    }

    function updateTimes() {
      if (curTimeEl) curTimeEl.textContent = formatAudioTime(audio.currentTime);
      const dur = getEffectiveDuration();
      if (durTimeEl && dur > 0) durTimeEl.textContent = formatAudioTime(dur);
      updateWaveColors();
      syncActiveLyric();
    }

    function updatePlayState() {
      const playing = !audio.paused && !audio.ended;
      if (playIcon) playIcon.innerHTML = playing ? STOP_SVG : PLAY_SVG;
      playBtn.setAttribute('aria-label', playing ? 'Stop audio' : 'Play audio');
      playBtn.classList.toggle('is-playing', playing);
    }

    function seekFromClientX(clientX) {
      const rect = waveWrap.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const dur = getEffectiveDuration();
      if (dur > 0) {
        audio.currentTime = ratio * dur;
        updateTimes();
      }
    }

    const onPlayClick = () => {
      if (audio.paused || audio.ended) {
        audio.play().catch(() => {});
      } else {
        audio.pause();
      }
    };

    const onBackClick = () => {
      audio.currentTime = Math.max(0, audio.currentTime - 5);
      updateTimes();
    };

    const onFwdClick = () => {
      const dur = getEffectiveDuration();
      audio.currentTime = dur > 0 ? Math.min(dur, audio.currentTime + 5) : audio.currentTime + 5;
      updateTimes();
    };

    const onRepeatClick = () => {
      audio.loop = !audio.loop;
      repeatBtn?.setAttribute('aria-pressed', String(audio.loop));
      repeatBtn?.classList.toggle('is-active', audio.loop);
    };

    const onLyricsClick = () => {
      lyricsOpen = !lyricsOpen;
      lyricsBtn?.setAttribute('aria-pressed', String(lyricsOpen));
      lyricsBtn?.classList.toggle('is-active', lyricsOpen);
      lyricsWrap?.classList.toggle('is-open', lyricsOpen);
      lyricsWrap?.setAttribute('aria-hidden', String(!lyricsOpen));
      if (lyricsOpen) {
        syncActiveLyric();
      }
    };

    const onLyricLineClick = (e) => {
      const btn = e.target.closest('[data-lrc-time]');
      if (!btn) return;
      const targetTime = Number(btn.dataset.lrcTime);
      if (Number.isFinite(targetTime)) {
        audio.currentTime = Math.max(0, targetTime);
        updateTimes();
      }
    };

    const onWavePointerDown = (e) => {
      isScrubbing = true;
      waveWrap.setPointerCapture?.(e.pointerId);
      seekFromClientX(e.clientX);
    };

    const onWavePointerMove = (e) => {
      const rect = waveWrap.getBoundingClientRect();
      if (rect.width > 0) {
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        hoverIdx = Math.min(barEls.length - 1, Math.floor(ratio * barEls.length));
      }
      if (isScrubbing) {
        seekFromClientX(e.clientX);
      } else {
        updateWaveColors();
      }
    };

    const onWavePointerUp = () => {
      isScrubbing = false;
    };

    const onWavePointerLeave = () => {
      hoverIdx = -1;
      isScrubbing = false;
      updateWaveColors();
    };

    const onKeyDown = (e) => {
      if (!mediaModal || mediaModal.classList.contains('hidden')) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        onPlayClick();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onBackClick();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onFwdClick();
      }
    };

    playBtn.addEventListener('click', onPlayClick);
    backBtn?.addEventListener('click', onBackClick);
    fwdBtn?.addEventListener('click', onFwdClick);
    repeatBtn?.addEventListener('click', onRepeatClick);
    lyricsBtn?.addEventListener('click', onLyricsClick);
    lyricsScroll?.addEventListener('click', onLyricLineClick);
    waveWrap.addEventListener('pointerdown', onWavePointerDown);
    waveWrap.addEventListener('pointermove', onWavePointerMove);
    waveWrap.addEventListener('pointerup', onWavePointerUp);
    waveWrap.addEventListener('pointercancel', onWavePointerUp);
    waveWrap.addEventListener('pointerleave', onWavePointerLeave);
    audio.addEventListener('loadedmetadata', updateTimes);
    audio.addEventListener('timeupdate', updateTimes);
    audio.addEventListener('play', updatePlayState);
    audio.addEventListener('pause', updatePlayState);
    audio.addEventListener('ended', updatePlayState);
    document.addEventListener('keydown', onKeyDown);

    updateTimes();
    updatePlayState();

    cleanupAudioPlayerListeners = () => {
      playBtn.removeEventListener('click', onPlayClick);
      backBtn?.removeEventListener('click', onBackClick);
      fwdBtn?.removeEventListener('click', onFwdClick);
      repeatBtn?.removeEventListener('click', onRepeatClick);
      lyricsBtn?.removeEventListener('click', onLyricsClick);
      lyricsScroll?.removeEventListener('click', onLyricLineClick);
      waveWrap.removeEventListener('pointerdown', onWavePointerDown);
      waveWrap.removeEventListener('pointermove', onWavePointerMove);
      waveWrap.removeEventListener('pointerup', onWavePointerUp);
      waveWrap.removeEventListener('pointercancel', onWavePointerUp);
      waveWrap.removeEventListener('pointerleave', onWavePointerLeave);
      audio.removeEventListener('loadedmetadata', updateTimes);
      audio.removeEventListener('timeupdate', updateTimes);
      audio.removeEventListener('play', updatePlayState);
      audio.removeEventListener('pause', updatePlayState);
      audio.removeEventListener('ended', updatePlayState);
      document.removeEventListener('keydown', onKeyDown);
    };
  }

  function parseVTT(raw) {
    if (typeof raw !== 'string' || raw.trim() === '') return [];
    const blocks = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split(/\n\n+/);
    const cues = [];
    const toSec = (ts) => {
      const parts = ts.trim().split(':');
      if (parts.length === 3) {
        return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + parseFloat(parts[2]);
      }
      if (parts.length === 2) {
        return Number(parts[0]) * 60 + parseFloat(parts[1]);
      }
      return 0;
    };
    for (const block of blocks) {
      const lines = block.trim().split('\n');
      const timeIdx = lines.findIndex((l) => l.includes('-->'));
      if (timeIdx === -1) continue;
      const [startRaw, endRaw] = lines[timeIdx].split('-->');
      const start = toSec(startRaw);
      const end = toSec((endRaw || '').trim().split(/\s+/)[0]);
      const text = lines
        .slice(timeIdx + 1)
        .join('\n')
        .replace(/<[^>]+>/g, '')
        .trim();
      if (Number.isFinite(start) && Number.isFinite(end) && end >= start && text) {
        cues.push({ start, end, text });
      }
    }
    return cues;
  }

  let cleanupVideoPlayerListeners = null;

  function destroyVideoPlayerControls() {
    if (typeof cleanupVideoPlayerListeners === 'function') {
      cleanupVideoPlayerListeners();
      cleanupVideoPlayerListeners = null;
    }
  }

  function initCustomVideoPlayer(entry) {
    destroyVideoPlayerControls();
    const wrap = mediaModalStage?.querySelector('#video-player-wrap');
    const viewport = mediaModalStage?.querySelector('#video-viewport');
    const transformEl = mediaModalStage?.querySelector('#video-transform');
    const video = mediaModalStage?.querySelector('#custom-video-el');
    const zoomIndicator = mediaModalStage?.querySelector('#video-zoom-indicator');
    const zoomInBtn = mediaModalStage?.querySelector('#video-zoom-in');
    const zoomOutBtn = mediaModalStage?.querySelector('#video-zoom-out');
    const zoomResetBtn = mediaModalStage?.querySelector('#video-zoom-reset');
    const progressWrap = mediaModalStage?.querySelector('#video-progress-wrap');
    const progressFill = mediaModalStage?.querySelector('#video-progress-fill');
    const curTimeEl = mediaModalStage?.querySelector('#video-current-time');
    const durTimeEl = mediaModalStage?.querySelector('#video-duration-time');
    const playBtn = mediaModalStage?.querySelector('#video-play-btn');
    const playIcon = mediaModalStage?.querySelector('#video-play-icon');
    const centerPlayBtn = mediaModalStage?.querySelector('#video-center-play');
    const backBtn = mediaModalStage?.querySelector('#video-back-btn');
    const fwdBtn = mediaModalStage?.querySelector('#video-fwd-btn');
    const muteBtn = mediaModalStage?.querySelector('#video-mute-btn');
    const muteIcon = mediaModalStage?.querySelector('#video-mute-icon');
    const repeatBtn = mediaModalStage?.querySelector('#video-repeat-btn');
    const subBtn = mediaModalStage?.querySelector('#video-sub-btn');
    const subOverlay = mediaModalStage?.querySelector('#video-sub-overlay');
    const subNotice = mediaModalStage?.querySelector('#video-sub-notice');
    const speedBtn = mediaModalStage?.querySelector('#video-speed-btn');
    const speedPopover = mediaModalStage?.querySelector('#video-speed-popover');
    const speedCloseBtn = mediaModalStage?.querySelector('#video-speed-close');
    const speedReadout = mediaModalStage?.querySelector('#video-speed-readout');
    const speedSlider = mediaModalStage?.querySelector('#video-speed-slider');
    const speedMinusBtn = mediaModalStage?.querySelector('#video-speed-minus');
    const speedPlusBtn = mediaModalStage?.querySelector('#video-speed-plus');
    const speedPresetBtns = speedPopover ? [...speedPopover.querySelectorAll('[data-speed-preset]')] : [];

    if (!wrap || !video || !playBtn) return;

    const PLAY_SVG = `<svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="2" height="10"/><rect x="4" y="2" width="2" height="8"/><rect x="6" y="3" width="2" height="6"/><rect x="8" y="4" width="2" height="4"/><rect x="10" y="5" width="1" height="2"/></svg>`;
    const PAUSE_SVG = `<svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="2" y="2" width="3" height="8"/><rect x="7" y="2" width="3" height="8"/></svg>`;
    const VOL_ON_SVG = `<svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="1" y="4" width="2" height="4"/><rect x="3" y="3" width="2" height="6"/><rect x="5" y="2" width="1" height="8"/><rect x="8" y="4" width="1" height="4"/><rect x="10" y="2" width="1" height="8"/></svg>`;
    const VOL_OFF_SVG = `<svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><rect x="1" y="4" width="2" height="4"/><rect x="3" y="3" width="2" height="6"/><rect x="5" y="2" width="1" height="8"/><rect x="8" y="4" width="1" height="1"/><rect x="10" y="4" width="1" height="1"/><rect x="9" y="5" width="1" height="2"/><rect x="8" y="7" width="1" height="1"/><rect x="10" y="7" width="1" height="1"/></svg>`;

    let isScrubbing = false;
    let noticeTimer = null;
    let subEnabled = false;
    let vttCues = [];
    let speedMenuOpen = false;
    let currentSpeed = 1;

    // Zoom & pan state (matching photo full view)
    let vidZoom = 1;
    let vidPanX = 0;
    let vidPanY = 0;
    const activePointers = new Map();
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX = 0;
    let panStartY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;
    let didDragMove = false;

    const clampVidZoom = (z) => Math.min(GALLERY_MAX_ZOOM, Math.max(GALLERY_MIN_ZOOM, z));

    function updateVidTransform(instant = false) {
      if (!viewport || !transformEl || !zoomIndicator) return;
      if (vidZoom <= 1) {
        vidPanX = 0;
        vidPanY = 0;
      } else {
        const rect = viewport.getBoundingClientRect();
        const maxX = Math.max(0, (rect.width * (vidZoom - 1)) / 2 + 120);
        const maxY = Math.max(0, (rect.height * (vidZoom - 1)) / 2 + 120);
        vidPanX = clamp(vidPanX, -maxX, maxX);
        vidPanY = clamp(vidPanY, -maxY, maxY);
      }
      transformEl.style.transition = instant ? 'none' : 'transform 0.14s steps(4, end)';
      transformEl.style.transform = `translate3d(${vidPanX}px, ${vidPanY}px, 0) scale(${vidZoom})`;
      viewport.classList.toggle('is-zoomed', vidZoom > 1);
      zoomIndicator.textContent = `${Math.round(vidZoom * 100)}%`;
    }

    function setVidZoom(nextZoom, instant = false) {
      vidZoom = clampVidZoom(Math.round(nextZoom * 100) / 100);
      updateVidTransform(instant);
    }

    const onVidZoomIn = () => setVidZoom(vidZoom + GALLERY_STEP);
    const onVidZoomOut = () => setVidZoom(vidZoom - GALLERY_STEP);
    const onVidZoomReset = () => {
      vidPanX = 0;
      vidPanY = 0;
      setVidZoom(1);
    };

    if (typeof entry.item.subSrc === 'string' && entry.item.subSrc.trim() !== '') {
      fetch(entry.item.subSrc)
        .then((res) => (res.ok ? res.text() : ''))
        .then((txt) => {
          vttCues = parseVTT(txt);
          updateSubtitle();
        })
        .catch(() => {
          vttCues = [];
        });
    }

    function setPlaybackSpeed(rate) {
      const clamped = Math.round(clamp(Number(rate) || 1, 0.25, 3.0) * 100) / 100;
      currentSpeed = clamped;
      video.playbackRate = clamped;
      if (speedReadout) speedReadout.textContent = `${clamped.toFixed(2)}x`;
      if (speedSlider) speedSlider.value = String(clamped);
      speedPresetBtns.forEach((btn) => {
        const presetVal = Number(btn.dataset.speedPreset);
        const active = Math.abs(presetVal - clamped) < 0.01;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    function setSpeedMenuOpen(open) {
      speedMenuOpen = open;
      speedPopover?.classList.toggle('is-open', open);
      speedPopover?.setAttribute('aria-hidden', String(!open));
      speedBtn?.setAttribute('aria-pressed', String(open));
      speedBtn?.classList.toggle('is-active', open);
    }

    function showNoSubNotice() {
      if (!subNotice) return;
      subNotice.textContent = t('videoNoSubtitles');
      subNotice.classList.add('is-visible');
      if (noticeTimer) clearTimeout(noticeTimer);
      noticeTimer = setTimeout(() => {
        subNotice.classList.remove('is-visible');
      }, 2200);
    }

    function updateSubtitle() {
      if (!subOverlay) return;
      if (!subEnabled || !vttCues.length) {
        subOverlay.textContent = '';
        subOverlay.classList.remove('is-visible');
        return;
      }
      const cur = video.currentTime;
      const active = vttCues.find((c) => cur >= c.start && cur <= c.end);
      if (active) {
        subOverlay.textContent = active.text;
        subOverlay.classList.add('is-visible');
      } else {
        subOverlay.textContent = '';
        subOverlay.classList.remove('is-visible');
      }
    }

    function updateTimes() {
      const cur = video.currentTime || 0;
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (curTimeEl) curTimeEl.textContent = formatAudioTime(cur);
      if (durTimeEl) durTimeEl.textContent = formatAudioTime(dur);
      if (progressFill) {
        const pct = dur > 0 ? Math.max(0, Math.min(100, (cur / dur) * 100)) : 0;
        progressFill.style.width = `${pct}%`;
      }
      updateSubtitle();
    }

    function updatePlayState() {
      const playing = !video.paused && !video.ended;
      if (playIcon) playIcon.innerHTML = playing ? PAUSE_SVG : PLAY_SVG;
      playBtn.setAttribute('aria-label', playing ? t('videoPauseAria') : t('videoPlayAria'));
      centerPlayBtn?.classList.toggle('is-hidden', playing);
    }

    function updateMuteState() {
      if (muteIcon) muteIcon.innerHTML = video.muted || video.volume === 0 ? VOL_OFF_SVG : VOL_ON_SVG;
    }

    function seekFromClientX(clientX) {
      if (!progressWrap) return;
      const rect = progressWrap.getBoundingClientRect();
      if (rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (dur > 0) {
        video.currentTime = ratio * dur;
        updateTimes();
      }
    }

    const togglePlay = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    const onBack = () => {
      video.currentTime = Math.max(0, video.currentTime - 5);
      updateTimes();
    };

    const onFwd = () => {
      const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      video.currentTime = dur > 0 ? Math.min(dur, video.currentTime + 5) : video.currentTime + 5;
      updateTimes();
    };

    const onMute = () => {
      video.muted = !video.muted;
      updateMuteState();
    };

    const onRepeat = () => {
      video.loop = !video.loop;
      repeatBtn?.setAttribute('aria-pressed', String(video.loop));
      repeatBtn?.classList.toggle('is-active', video.loop);
    };

    const onSubToggle = () => {
      subEnabled = !subEnabled;
      subBtn?.setAttribute('aria-pressed', String(subEnabled));
      subBtn?.classList.toggle('is-active', subEnabled);
      if (subEnabled && !vttCues.length) {
        showNoSubNotice();
      } else {
        subNotice?.classList.remove('is-visible');
      }
      updateSubtitle();
    };

    const onSpeedBtnClick = (e) => {
      e.stopPropagation();
      setSpeedMenuOpen(!speedMenuOpen);
    };

    const onSpeedCloseClick = (e) => {
      e.stopPropagation();
      setSpeedMenuOpen(false);
    };

    const onSpeedSliderInput = () => {
      setPlaybackSpeed(parseFloat(speedSlider.value));
    };

    const onSpeedMinusClick = () => {
      setPlaybackSpeed(currentSpeed - 0.05);
    };

    const onSpeedPlusClick = () => {
      setPlaybackSpeed(currentSpeed + 0.05);
    };

    const onSpeedPresetClick = (e) => {
      const btn = e.target.closest('[data-speed-preset]');
      if (!btn) return;
      setPlaybackSpeed(parseFloat(btn.dataset.speedPreset));
    };

    const onWrapClick = (e) => {
      if (speedMenuOpen && !e.target.closest('#video-speed-popover') && !e.target.closest('#video-speed-btn')) {
        setSpeedMenuOpen(false);
      }
    };

    const onViewportClick = (e) => {
      if (e.target.closest('.gallery-toolbar') || e.target.closest('#video-controls') || e.target.closest('#video-speed-popover')) return;
      if (didDragMove) {
        didDragMove = false;
        return;
      }
      togglePlay();
    };

    const onViewportWheel = (e) => {
      if (e.target.closest('#video-speed-popover') || e.target.closest('#video-controls')) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? GALLERY_STEP : -GALLERY_STEP;
      setVidZoom(vidZoom + delta, true);
    };

    const onViewportDblClick = (e) => {
      if (e.target.closest('.gallery-toolbar') || e.target.closest('#video-controls') || e.target.closest('#video-speed-popover')) return;
      e.preventDefault();
      if (vidZoom > 1) {
        onVidZoomReset();
      } else {
        setVidZoom(2);
      }
    };

    const onViewportPointerDown = (e) => {
      if (e.target.closest('.gallery-toolbar') || e.target.closest('#video-controls') || e.target.closest('#video-speed-popover') || e.target.closest('#video-center-play')) return;
      viewport?.setPointerCapture?.(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      didDragMove = false;

      if (activePointers.size === 2) {
        isDragging = false;
        const pts = [...activePointers.values()];
        pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        pinchStartZoom = vidZoom;
      } else if (activePointers.size === 1 && vidZoom > 1) {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        panStartX = vidPanX;
        panStartY = vidPanY;
        viewport?.classList.add('is-dragging');
      }
    };

    const onViewportPointerMove = (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = [...activePointers.values()];
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        setVidZoom(pinchStartZoom * (dist / pinchStartDist), true);
        didDragMove = true;
      } else if (isDragging && vidZoom > 1) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        if (Math.hypot(dx, dy) > 4) didDragMove = true;
        vidPanX = panStartX + dx;
        vidPanY = panStartY + dy;
        updateVidTransform(true);
      }
    };

    const onViewportPointerUp = (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) pinchStartDist = 0;
      if (activePointers.size === 0) {
        isDragging = false;
        viewport?.classList.remove('is-dragging');
      }
    };

    const onProgDown = (e) => {
      isScrubbing = true;
      progressWrap?.setPointerCapture?.(e.pointerId);
      seekFromClientX(e.clientX);
    };
    const onProgMove = (e) => {
      if (isScrubbing) seekFromClientX(e.clientX);
    };
    const onProgUp = () => {
      isScrubbing = false;
    };

    const onKeyDown = (e) => {
      if (!mediaModal || mediaModal.classList.contains('hidden')) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onBack();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onFwd();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        onVidZoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        onVidZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        onVidZoomReset();
      }
    };

    zoomInBtn?.addEventListener('click', onVidZoomIn);
    zoomOutBtn?.addEventListener('click', onVidZoomOut);
    zoomResetBtn?.addEventListener('click', onVidZoomReset);
    playBtn.addEventListener('click', togglePlay);
    centerPlayBtn?.addEventListener('click', togglePlay);
    backBtn?.addEventListener('click', onBack);
    fwdBtn?.addEventListener('click', onFwd);
    muteBtn?.addEventListener('click', onMute);
    repeatBtn?.addEventListener('click', onRepeat);
    subBtn?.addEventListener('click', onSubToggle);
    speedBtn?.addEventListener('click', onSpeedBtnClick);
    speedCloseBtn?.addEventListener('click', onSpeedCloseClick);
    speedSlider?.addEventListener('input', onSpeedSliderInput);
    speedMinusBtn?.addEventListener('click', onSpeedMinusClick);
    speedPlusBtn?.addEventListener('click', onSpeedPlusClick);
    speedPopover?.addEventListener('click', onSpeedPresetClick);
    wrap.addEventListener('click', onWrapClick);
    viewport?.addEventListener('click', onViewportClick);
    viewport?.addEventListener('wheel', onViewportWheel, { passive: false });
    viewport?.addEventListener('dblclick', onViewportDblClick);
    viewport?.addEventListener('pointerdown', onViewportPointerDown);
    viewport?.addEventListener('pointermove', onViewportPointerMove);
    viewport?.addEventListener('pointerup', onViewportPointerUp);
    viewport?.addEventListener('pointercancel', onViewportPointerUp);
    progressWrap?.addEventListener('pointerdown', onProgDown);
    progressWrap?.addEventListener('pointermove', onProgMove);
    progressWrap?.addEventListener('pointerup', onProgUp);
    progressWrap?.addEventListener('pointercancel', onProgUp);
    video.addEventListener('loadedmetadata', updateTimes);
    video.addEventListener('timeupdate', updateTimes);
    video.addEventListener('play', updatePlayState);
    video.addEventListener('pause', updatePlayState);
    video.addEventListener('ended', updatePlayState);
    document.addEventListener('keydown', onKeyDown);

    setPlaybackSpeed(1);
    updateVidTransform(true);
    updateTimes();
    updatePlayState();
    updateMuteState();

    // Autoplay on full view
    video.play().catch(() => {});

    cleanupVideoPlayerListeners = () => {
      if (noticeTimer) clearTimeout(noticeTimer);
      zoomInBtn?.removeEventListener('click', onVidZoomIn);
      zoomOutBtn?.removeEventListener('click', onVidZoomOut);
      zoomResetBtn?.removeEventListener('click', onVidZoomReset);
      playBtn.removeEventListener('click', togglePlay);
      centerPlayBtn?.removeEventListener('click', togglePlay);
      backBtn?.removeEventListener('click', onBack);
      fwdBtn?.removeEventListener('click', onFwd);
      muteBtn?.removeEventListener('click', onMute);
      repeatBtn?.removeEventListener('click', onRepeat);
      subBtn?.removeEventListener('click', onSubToggle);
      speedBtn?.removeEventListener('click', onSpeedBtnClick);
      speedCloseBtn?.removeEventListener('click', onSpeedCloseClick);
      speedSlider?.removeEventListener('input', onSpeedSliderInput);
      speedMinusBtn?.removeEventListener('click', onSpeedMinusClick);
      speedPlusBtn?.removeEventListener('click', onSpeedPlusClick);
      speedPopover?.removeEventListener('click', onSpeedPresetClick);
      wrap.removeEventListener('click', onWrapClick);
      viewport?.removeEventListener('click', onViewportClick);
      viewport?.removeEventListener('wheel', onViewportWheel);
      viewport?.removeEventListener('dblclick', onViewportDblClick);
      viewport?.removeEventListener('pointerdown', onViewportPointerDown);
      viewport?.removeEventListener('pointermove', onViewportPointerMove);
      viewport?.removeEventListener('pointerup', onViewportPointerUp);
      viewport?.removeEventListener('pointercancel', onViewportPointerUp);
      progressWrap?.removeEventListener('pointerdown', onProgDown);
      progressWrap?.removeEventListener('pointermove', onProgMove);
      progressWrap?.removeEventListener('pointerup', onProgUp);
      progressWrap?.removeEventListener('pointercancel', onProgUp);
      video.removeEventListener('loadedmetadata', updateTimes);
      video.removeEventListener('timeupdate', updateTimes);
      video.removeEventListener('play', updatePlayState);
      video.removeEventListener('pause', updatePlayState);
      video.removeEventListener('ended', updatePlayState);
      document.removeEventListener('keydown', onKeyDown);
    };
  }

  let cleanupModelViewerListeners = null;

  function destroyModelViewerControls() {
    if (typeof cleanupModelViewerListeners === 'function') {
      cleanupModelViewerListeners();
      cleanupModelViewerListeners = null;
    }
  }

  function initModelViewerControls() {
    destroyModelViewerControls();
    const wrap = mediaModalStage?.querySelector('#model-viewer-wrap');
    const mv = mediaModalStage?.querySelector('#custom-model-viewer');
    const statusEl = mediaModalStage?.querySelector('#model-status-badge');
    const resetBtn = mediaModalStage?.querySelector('#model-reset-btn');
    const rotateBtn = mediaModalStage?.querySelector('#model-rotate-btn');
    const zoomInBtn = mediaModalStage?.querySelector('#model-zoom-in-btn');
    const zoomOutBtn = mediaModalStage?.querySelector('#model-zoom-out-btn');

    if (!wrap || !mv) return;

    let isAutoRotating = true;
    let currentFov = 45;

    const setStatus = (key) => {
      if (statusEl) statusEl.textContent = t(key);
    };

    const onLoad = () => setStatus('modelReady');
    const onError = () => setStatus('modelError');

    const onReset = () => {
      mv.cameraOrbit = '0deg 75deg auto';
      mv.cameraTarget = 'auto auto auto';
      currentFov = 45;
      mv.fieldOfView = `${currentFov}deg`;
      mv.resetTurntableRotation?.();
    };

    const onToggleRotate = () => {
      isAutoRotating = !isAutoRotating;
      if (isAutoRotating) {
        mv.setAttribute('auto-rotate', '');
      } else {
        mv.removeAttribute('auto-rotate');
      }
      rotateBtn?.setAttribute('aria-pressed', String(isAutoRotating));
      rotateBtn?.classList.toggle('is-active', isAutoRotating);
    };

    const onZoomIn = () => {
      currentFov = Math.max(15, currentFov - 6);
      mv.fieldOfView = `${currentFov}deg`;
    };

    const onZoomOut = () => {
      currentFov = Math.min(75, currentFov + 6);
      mv.fieldOfView = `${currentFov}deg`;
    };

    const blockAction = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    mv.addEventListener('load', onLoad);
    mv.addEventListener('error', onError);
    resetBtn?.addEventListener('click', onReset);
    rotateBtn?.addEventListener('click', onToggleRotate);
    zoomInBtn?.addEventListener('click', onZoomIn);
    zoomOutBtn?.addEventListener('click', onZoomOut);
    wrap.addEventListener('contextmenu', blockAction);
    wrap.addEventListener('dragstart', blockAction);
    wrap.addEventListener('copy', blockAction);

    cleanupModelViewerListeners = () => {
      mv.removeEventListener('load', onLoad);
      mv.removeEventListener('error', onError);
      resetBtn?.removeEventListener('click', onReset);
      rotateBtn?.removeEventListener('click', onToggleRotate);
      zoomInBtn?.removeEventListener('click', onZoomIn);
      zoomOutBtn?.removeEventListener('click', onZoomOut);
      wrap.removeEventListener('contextmenu', blockAction);
      wrap.removeEventListener('dragstart', blockAction);
      wrap.removeEventListener('copy', blockAction);
    };
  }

  function syncFullscreenBtn() {
    if (!mediaModalFsBtn) return;
    const isNativeFs = Boolean(document.fullscreenElement);
    mediaModalFsBtn.textContent = isNativeFs ? t('mediaFullscreenExit') : t('mediaFullscreenEnter');
  }

  function destroyGalleryControls() {
    destroyAudioPlayerControls();
    destroyVideoPlayerControls();
    destroyModelViewerControls();
    if (typeof cleanupGalleryListeners === 'function') {
      cleanupGalleryListeners();
      cleanupGalleryListeners = null;
    }
    galleryZoom = 1;
    galleryPanX = 0;
    galleryPanY = 0;
  }

  function initImageGalleryViewer() {
    destroyGalleryControls();
    const viewport = mediaModalStage?.querySelector('#gallery-viewport');
    const transformEl = mediaModalStage?.querySelector('#gallery-transform');
    const zoomIndicator = mediaModalStage?.querySelector('#gallery-zoom-indicator');
    const zoomInBtn = mediaModalStage?.querySelector('#gallery-zoom-in');
    const zoomOutBtn = mediaModalStage?.querySelector('#gallery-zoom-out');
    const zoomResetBtn = mediaModalStage?.querySelector('#gallery-zoom-reset');
    if (!viewport || !transformEl || !zoomIndicator) return;

    const activePointers = new Map();
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let panStartX = 0;
    let panStartY = 0;
    let pinchStartDist = 0;
    let pinchStartZoom = 1;

    const clampZoom = (z) => Math.min(GALLERY_MAX_ZOOM, Math.max(GALLERY_MIN_ZOOM, z));

    function updateTransform(instant = false) {
      if (galleryZoom <= 1) {
        galleryPanX = 0;
        galleryPanY = 0;
      } else {
        const rect = viewport.getBoundingClientRect();
        const maxX = Math.max(0, (rect.width * (galleryZoom - 1)) / 2 + 120);
        const maxY = Math.max(0, (rect.height * (galleryZoom - 1)) / 2 + 120);
        galleryPanX = clamp(galleryPanX, -maxX, maxX);
        galleryPanY = clamp(galleryPanY, -maxY, maxY);
      }

      transformEl.style.transition = instant ? 'none' : 'transform 0.14s steps(4, end)';
      transformEl.style.transform = `translate3d(${galleryPanX}px, ${galleryPanY}px, 0) scale(${galleryZoom})`;
      viewport.classList.toggle('is-zoomed', galleryZoom > 1);
      zoomIndicator.textContent = `${Math.round(galleryZoom * 100)}%`;
    }

    function setZoom(nextZoom, instant = false) {
      galleryZoom = clampZoom(Math.round(nextZoom * 100) / 100);
      updateTransform(instant);
    }

    const onZoomIn = () => setZoom(galleryZoom + GALLERY_STEP);
    const onZoomOut = () => setZoom(galleryZoom - GALLERY_STEP);
    const onZoomReset = () => {
      galleryPanX = 0;
      galleryPanY = 0;
      setZoom(1);
    };

    const onWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? GALLERY_STEP : -GALLERY_STEP;
      setZoom(galleryZoom + delta, true);
    };

    const onDblClick = (e) => {
      e.preventDefault();
      if (galleryZoom > 1) {
        onZoomReset();
      } else {
        setZoom(2);
      }
    };

    const onPointerDown = (e) => {
      if (e.target.closest('.gallery-toolbar')) return;
      viewport.setPointerCapture?.(e.pointerId);
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        isDragging = false;
        const pts = [...activePointers.values()];
        pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        pinchStartZoom = galleryZoom;
      } else if (activePointers.size === 1 && galleryZoom > 1) {
        isDragging = true;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        panStartX = galleryPanX;
        panStartY = galleryPanY;
        viewport.classList.add('is-dragging');
      }
    };

    const onPointerMove = (e) => {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 2) {
        const pts = [...activePointers.values()];
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
        setZoom(pinchStartZoom * (dist / pinchStartDist), true);
      } else if (isDragging && galleryZoom > 1) {
        galleryPanX = panStartX + (e.clientX - dragStartX);
        galleryPanY = panStartY + (e.clientY - dragStartY);
        updateTransform(true);
      }
    };

    const onPointerUp = (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) pinchStartDist = 0;
      if (activePointers.size === 0) {
        isDragging = false;
        viewport.classList.remove('is-dragging');
      }
    };

    const blockAction = (e) => {
      e.preventDefault();
      e.stopPropagation();
      return false;
    };

    const onKeyDown = (e) => {
      if (!mediaModal || mediaModal.classList.contains('hidden')) return;
      if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        onZoomIn();
      } else if (e.key === '-' || e.key === '_') {
        e.preventDefault();
        onZoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        onZoomReset();
      }
    };

    zoomInBtn?.addEventListener('click', onZoomIn);
    zoomOutBtn?.addEventListener('click', onZoomOut);
    zoomResetBtn?.addEventListener('click', onZoomReset);
    viewport.addEventListener('wheel', onWheel, { passive: false });
    viewport.addEventListener('dblclick', onDblClick);
    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);
    viewport.addEventListener('contextmenu', blockAction);
    viewport.addEventListener('dragstart', blockAction);
    viewport.addEventListener('copy', blockAction);
    document.addEventListener('keydown', onKeyDown);

    updateTransform(true);

    cleanupGalleryListeners = () => {
      zoomInBtn?.removeEventListener('click', onZoomIn);
      zoomOutBtn?.removeEventListener('click', onZoomOut);
      zoomResetBtn?.removeEventListener('click', onZoomReset);
      viewport.removeEventListener('wheel', onWheel);
      viewport.removeEventListener('dblclick', onDblClick);
      viewport.removeEventListener('pointerdown', onPointerDown);
      viewport.removeEventListener('pointermove', onPointerMove);
      viewport.removeEventListener('pointerup', onPointerUp);
      viewport.removeEventListener('pointercancel', onPointerUp);
      viewport.removeEventListener('contextmenu', blockAction);
      viewport.removeEventListener('dragstart', blockAction);
      viewport.removeEventListener('copy', blockAction);
      document.removeEventListener('keydown', onKeyDown);
    };
  }

  function populateMediaModal(entry) {
    const { type, code, item } = entry;
    const mediaLabels = MEDIA_LABELS[currentLang] || MEDIA_LABELS.en;
    const category = mediaLabels[type] || type;
    const title = localize(item.title);
    const desc = localize(item.description);
    const displayDate = item.fullDate || item.year;
    const hasSrc = typeof item.src === 'string' && item.src.trim() !== '';

    destroyGalleryControls();

    $('#media-modal-window-label').textContent = `${code} // ${t('mediaFullscreenSuffix')}`;
    $('#media-modal-code').textContent = code;
    $('#media-modal-type').textContent = category;
    $('#media-modal-year').textContent = displayDate;
    $('#media-modal-title').textContent = title;
    const mediaDescEl = $('#media-modal-desc');
    const mediaDescWrap = $('#media-modal-desc-wrap');
    const mediaDescToggle = $('#media-modal-desc-toggle');
    if (mediaDescEl) mediaDescEl.textContent = desc;
    if (mediaDescWrap && mediaDescToggle) {
      mediaDescWrap.classList.remove('is-expanded');
      mediaDescToggle.setAttribute('aria-expanded', 'false');
      mediaDescToggle.textContent = t('descMore');
      mediaDescToggle.classList.add('hidden');
      requestAnimationFrame(() => {
        if (mediaDescEl && mediaDescEl.scrollWidth > mediaDescEl.clientWidth + 2) {
          mediaDescToggle.classList.remove('hidden');
        } else if (mediaDescEl && mediaDescEl.scrollHeight > mediaDescEl.clientHeight + 2) {
          mediaDescToggle.classList.remove('hidden');
        }
      });
    }
    syncFullscreenBtn();

    if (!mediaModalStage) return;

    if (hasSrc) {
      if (type === 'IMG') {
        mediaModalStage.classList.add('gallery-stage-mode');
        mediaModalStage.innerHTML = `
          <div id="gallery-viewport" class="gallery-viewport media-protected" tabindex="0">
            <div id="gallery-transform" class="gallery-transform">
              <img
                src="${item.src}"
                alt="${title}"
                draggable="false"
                class="gallery-image border-1bit shadow-1bit"
              />
              <span class="media-shield" aria-hidden="true"></span>
            </div>

            <div class="gallery-toolbar border-1bit shadow-1bit" role="group" aria-label="Image zoom controls">
              <button id="gallery-zoom-out" type="button" class="gallery-ctrl-btn" aria-label="Zoom out">−</button>
              <button id="gallery-zoom-reset" type="button" class="gallery-ctrl-btn" aria-label="Reset zoom to 100%">1:1</button>
              <button id="gallery-zoom-in" type="button" class="gallery-ctrl-btn" aria-label="Zoom in">+</button>
            </div>

            <div id="gallery-zoom-indicator" class="gallery-zoom-indicator border-1bit shadow-1bit" aria-live="polite">
              100%
            </div>
          </div>
        `;
        initImageGalleryViewer();
      } else {
        mediaModalStage.classList.remove('gallery-stage-mode');
        if (type === 'VID') {
          mediaModalStage.classList.add('gallery-stage-mode');
          const posterAttr = item.poster ? ` poster="${item.poster}"` : '';
          mediaModalStage.innerHTML = `
            <div id="video-player-wrap" class="video-player-wrap">
              <div id="video-viewport" class="gallery-viewport video-viewport" tabindex="0">
                <div id="video-transform" class="gallery-transform video-transform">
                  <video
                    id="custom-video-el"
                    src="${item.src}"${posterAttr}
                    autoplay
                    playsinline
                    preload="auto"
                    class="video-player-el border-1bit shadow-1bit"
                  ></video>
                </div>

                <button id="video-center-play" type="button" class="video-center-play border-1bit shadow-1bit" aria-label="${t('videoPlayAria')}">
                  <svg width="24" height="24" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="1" width="2" height="10"/>
                    <rect x="4" y="2" width="2" height="8"/>
                    <rect x="6" y="3" width="2" height="6"/>
                    <rect x="8" y="4" width="2" height="4"/>
                    <rect x="10" y="5" width="1" height="2"/>
                  </svg>
                </button>
              </div>

              <!-- Top Zoom Toolbar & Indicator (same UI as Photo viewer, positioned at top) -->
              <div class="gallery-toolbar video-zoom-toolbar border-1bit shadow-1bit" role="group" aria-label="Video zoom controls">
                <button id="video-zoom-out" type="button" class="gallery-ctrl-btn" aria-label="Zoom out">−</button>
                <button id="video-zoom-reset" type="button" class="gallery-ctrl-btn" aria-label="Reset zoom to 100%">1:1</button>
                <button id="video-zoom-in" type="button" class="gallery-ctrl-btn" aria-label="Zoom in">+</button>
              </div>

              <div id="video-zoom-indicator" class="gallery-zoom-indicator video-zoom-indicator border-1bit shadow-1bit" aria-live="polite">
                100%
              </div>

              <div id="video-sub-notice" class="video-sub-notice border-1bit" role="status" aria-live="polite">${t('videoNoSubtitles')}</div>
              <div id="video-sub-overlay" class="video-sub-overlay" aria-live="polite"></div>

              <!-- Pixelated Floating Playback Speed Popover -->
              <div id="video-speed-popover" class="video-speed-popover border-1bit shadow-1bit" aria-hidden="true" role="dialog" aria-label="${t('videoSpeedAria')}">
                <div class="video-speed-header">
                  <button id="video-speed-close" type="button" class="video-speed-back" aria-label="Close playback speed">&lt;</button>
                  <span class="text-[11px] font-bold tracking-wider uppercase">${t('videoSpeedLabel')}</span>
                  <span class="w-5 shrink-0"></span>
                </div>
                <div id="video-speed-readout" class="video-speed-readout">1.00x</div>
                <div class="video-speed-slider-row">
                  <button id="video-speed-minus" type="button" class="video-ctrl-btn border-1bit" aria-label="Decrease speed">−</button>
                  <input id="video-speed-slider" type="range" min="0.25" max="3.0" step="0.05" value="1" class="video-speed-slider" aria-label="${t('videoSpeedAria')}" />
                  <button id="video-speed-plus" type="button" class="video-ctrl-btn border-1bit" aria-label="Increase speed">+</button>
                </div>
                <div class="video-speed-presets">
                  <button type="button" data-speed-preset="1.0" class="video-speed-preset border-1bit is-active" aria-pressed="true">1.0</button>
                  <button type="button" data-speed-preset="1.25" class="video-speed-preset border-1bit" aria-pressed="false">1.25</button>
                  <button type="button" data-speed-preset="1.5" class="video-speed-preset border-1bit" aria-pressed="false">1.5</button>
                  <button type="button" data-speed-preset="1.75" class="video-speed-preset border-1bit" aria-pressed="false">1.75</button>
                  <button type="button" data-speed-preset="2.0" class="video-speed-preset border-1bit" aria-pressed="false">2.0</button>
                  <button type="button" data-speed-preset="3.0" class="video-speed-preset border-1bit" aria-pressed="false">3.0</button>
                </div>
              </div>

              <!-- Always-Visible Pixel Video Player Controls -->
              <div id="video-controls" class="video-controls border-1bit shadow-1bit">
                <div id="video-progress-wrap" class="video-progress-wrap" role="slider" aria-label="${t('videoSeekAria')}" tabindex="0">
                  <div id="video-progress-fill" class="video-progress-fill"></div>
                </div>
                <div class="video-controls-row">
                  <div class="video-controls-group">
                    <button id="video-repeat-btn" type="button" aria-pressed="false" aria-label="${t('videoRepeatAria')}" title="${t('videoRepeatAria')}" class="video-ctrl-btn border-1bit">
                      <svg width="15" height="15" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                        <rect x="2" y="2" width="7" height="1"/>
                        <rect x="8" y="1" width="1" height="3"/>
                        <rect x="9" y="2" width="1" height="1"/>
                        <rect x="1" y="3" width="1" height="3"/>
                        <rect x="10" y="6" width="1" height="3"/>
                        <rect x="3" y="9" width="7" height="1"/>
                        <rect x="3" y="8" width="1" height="3"/>
                        <rect x="2" y="9" width="1" height="1"/>
                      </svg>
                    </button>
                    <span id="video-current-time" class="video-time">0:00</span>
                  </div>

                  <div class="video-controls-group">
                    <button id="video-speed-btn" type="button" aria-pressed="false" aria-label="${t('videoSpeedAria')}" title="${t('videoSpeedLabel')}" class="video-ctrl-btn border-1bit">
                      <svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                        <rect x="3" y="1" width="6" height="1"/>
                        <rect x="2" y="2" width="1" height="1"/>
                        <rect x="9" y="2" width="1" height="1"/>
                        <rect x="1" y="3" width="1" height="6"/>
                        <rect x="10" y="3" width="1" height="6"/>
                        <rect x="2" y="9" width="1" height="1"/>
                        <rect x="9" y="9" width="1" height="1"/>
                        <rect x="3" y="10" width="6" height="1"/>
                        <rect x="5" y="6" width="2" height="2"/>
                        <rect x="7" y="5" width="1" height="1"/>
                        <rect x="8" y="4" width="1" height="1"/>
                      </svg>
                    </button>
                    <button id="video-back-btn" type="button" aria-label="${t('videoRewindAria')}" title="-5s" class="video-ctrl-btn border-1bit">
                      <span class="text-[10px] font-bold">-5</span>
                    </button>
                    <button id="video-play-btn" type="button" aria-label="${t('videoPlayAria')}" class="video-ctrl-btn video-play-main border-1bit">
                      <span id="video-play-icon" class="inline-flex"></span>
                    </button>
                    <button id="video-fwd-btn" type="button" aria-label="${t('videoForwardAria')}" title="+5s" class="video-ctrl-btn border-1bit">
                      <span class="text-[10px] font-bold">+5</span>
                    </button>
                    <button id="video-mute-btn" type="button" aria-label="${t('videoMuteAria')}" class="video-ctrl-btn border-1bit">
                      <span id="video-mute-icon" class="inline-flex"></span>
                    </button>
                  </div>

                  <div class="video-controls-group">
                    <span id="video-duration-time" class="video-time text-[var(--muted)]">0:00</span>
                    <button id="video-sub-btn" type="button" aria-pressed="false" aria-label="${t('videoSubtitleAria')}" title="${t('videoSubtitleAria')}" class="video-ctrl-btn border-1bit">
                      <svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                        <rect x="1" y="2" width="10" height="1"/>
                        <rect x="1" y="9" width="10" height="1"/>
                        <rect x="1" y="3" width="1" height="6"/>
                        <rect x="10" y="3" width="1" height="6"/>
                        <rect x="3" y="5" width="3" height="1"/>
                        <rect x="7" y="5" width="2" height="1"/>
                        <rect x="3" y="7" width="6" height="1"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
          initCustomVideoPlayer(entry);
        } else if (type === 'AUD') {
          const waveData = Array.isArray(item.waveform) && item.waveform.length > 0
            ? item.waveform
            : [0.4, 0.7, 0.9, 0.6, 0.85, 0.95, 0.5, 0.8];
          const barsHtml = waveData
            .map((v) => {
              const pct = Math.max(16, Math.min(100, Math.round(v * 100)));
              return `<span class="audio-sc-bar" style="height:${pct}%"></span>`;
            })
            .join('');
          const initDur = item.duration || '0:00';
          mediaModalStage.innerHTML = `
            <div class="audio-player-card border-1bit shadow-1bit-dither w-full max-w-2xl rounded-sm bg-[var(--surface)] p-5 sm:p-7">
              <audio id="custom-audio-el" src="${item.src}" preload="metadata"></audio>

              <!-- Collapsible Apple Music-style Pixelated Lyrics Box -->
              <div id="audio-lyrics-wrap" class="audio-lyrics-wrap" aria-hidden="true">
                <div class="audio-lyrics-inner">
                  <div class="audio-lyrics-box border-1bit bg-[var(--recess)]">
                    <div id="audio-lyrics-scroll" class="audio-lyrics-scroll"></div>
                  </div>
                </div>
              </div>

              <!-- SoundCloud-style Pixelated Waveform Seek Bar -->
              <div class="border-1bit bg-[var(--recess)] p-3 sm:p-4">
                <div id="audio-sc-waveform" class="audio-sc-waveform" role="slider" aria-label="Audio waveform seek bar" tabindex="0">
                  ${barsHtml}
                </div>
                <div class="mt-2.5 flex items-center justify-between text-[11px] font-bold tracking-wider">
                  <span id="audio-current-time" class="text-[var(--accent-text)]">0:00</span>
                  <span id="audio-duration-time" class="text-[var(--muted)]">${initDur}</span>
                </div>
              </div>

              <!-- Apple Music-style Pixelated Transport Controls + Repeat -->
              <div class="mt-6 flex items-center justify-center gap-3 sm:gap-5">
                <button
                  id="audio-repeat-btn"
                  type="button"
                  aria-pressed="false"
                  aria-label="Toggle repeat"
                  title="Repeat"
                  class="audio-transport-btn audio-repeat-btn border-1bit"
                >
                  <svg width="18" height="18" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                    <rect x="2" y="2" width="7" height="1"/>
                    <rect x="8" y="1" width="1" height="3"/>
                    <rect x="9" y="2" width="1" height="1"/>
                    <rect x="1" y="3" width="1" height="3"/>
                    <rect x="10" y="6" width="1" height="3"/>
                    <rect x="3" y="9" width="7" height="1"/>
                    <rect x="3" y="8" width="1" height="3"/>
                    <rect x="2" y="9" width="1" height="1"/>
                  </svg>
                </button>

                <button
                  id="audio-back-btn"
                  type="button"
                  aria-label="Rewind 5 seconds"
                  title="-5s"
                  class="audio-transport-btn border-1bit"
                >
                  <svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                    <rect x="5" y="2" width="1" height="8"/>
                    <rect x="4" y="3" width="1" height="6"/>
                    <rect x="3" y="4" width="1" height="4"/>
                    <rect x="2" y="5" width="1" height="2"/>
                    <rect x="10" y="2" width="1" height="8"/>
                    <rect x="9" y="3" width="1" height="6"/>
                    <rect x="8" y="4" width="1" height="4"/>
                    <rect x="7" y="5" width="1" height="2"/>
                  </svg>
                  <span class="text-[10px] font-bold">-5</span>
                </button>

                <button
                  id="audio-play-btn"
                  type="button"
                  aria-label="Play audio"
                  title="Play / Stop"
                  class="audio-play-btn border-1bit shadow-1bit"
                >
                  <span id="audio-play-icon" class="flex items-center justify-center"></span>
                </button>

                <button
                  id="audio-fwd-btn"
                  type="button"
                  aria-label="Forward 5 seconds"
                  title="+5s"
                  class="audio-transport-btn border-1bit"
                >
                  <span class="text-[10px] font-bold">+5</span>
                  <svg width="16" height="16" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                    <rect x="1" y="2" width="1" height="8"/>
                    <rect x="2" y="3" width="1" height="6"/>
                    <rect x="3" y="4" width="1" height="4"/>
                    <rect x="4" y="5" width="1" height="2"/>
                    <rect x="6" y="2" width="1" height="8"/>
                    <rect x="7" y="3" width="1" height="6"/>
                    <rect x="8" y="4" width="1" height="4"/>
                    <rect x="9" y="5" width="1" height="2"/>
                  </svg>
                </button>

                <button
                  id="audio-lyrics-btn"
                  type="button"
                  aria-pressed="false"
                  aria-label="${t('audioLyricsToggleAria')}"
                  title="${t('audioLyricsToggleAria')}"
                  class="audio-transport-btn audio-lyrics-btn border-1bit"
                >
                  <svg width="18" height="18" viewBox="0 0 12 12" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">
                    <rect x="1" y="2" width="10" height="1"/>
                    <rect x="1" y="5" width="7" height="1"/>
                    <rect x="1" y="8" width="5" height="1"/>
                    <rect x="9" y="5" width="1" height="4"/>
                    <rect x="10" y="5" width="2" height="1"/>
                    <rect x="7" y="8" width="3" height="2"/>
                  </svg>
                </button>
              </div>
            </div>
          `;
          initCustomAudioPlayer(entry);
        } else if (type === 'MDL') {
          mediaModalStage.classList.add('gallery-stage-mode');
          const posterAttr = item.previewSrc ? ` poster="${item.previewSrc}"` : '';
          mediaModalStage.innerHTML = `
            <div id="model-viewer-wrap" class="model-viewer-wrap media-protected">
              <model-viewer
                id="custom-model-viewer"
                src="${item.src}"${posterAttr}
                alt="${title}"
                camera-controls
                auto-rotate
                touch-action="pan-y"
                shadow-intensity="1"
                exposure="1"
                field-of-view="45deg"
                interaction-prompt="none"
                loading="eager"
                class="pixel-model-viewer"
              ></model-viewer>

              <div class="model-hud-top">
                <span class="border-1bit bg-[var(--surface)] px-2 py-1 text-[10px] font-bold tracking-wider uppercase text-[var(--heading)]">
                  ${t('modelViewOnly')}
                </span>
                <span id="model-status-badge" class="border-1bit bg-[var(--surface)] px-2 py-1 text-[10px] font-bold tracking-wider uppercase text-[var(--accent-text)]">
                  ${t('modelLoading')}
                </span>
              </div>

              <div class="model-toolbar border-1bit shadow-1bit" role="group" aria-label="3D model viewer controls">
                <button id="model-zoom-out-btn" type="button" class="model-ctrl-btn" aria-label="Zoom out">−</button>
                <button id="model-zoom-in-btn" type="button" class="model-ctrl-btn" aria-label="Zoom in">+</button>
                <button id="model-rotate-btn" type="button" aria-pressed="true" class="model-ctrl-btn is-active">${t('modelAutoRotate')}</button>
                <button id="model-reset-btn" type="button" class="model-ctrl-btn">${t('modelReset')}</button>
              </div>

              <div class="model-hint-badge border-1bit">
                ${t('modelHint')}
              </div>
            </div>
          `;
          initModelViewerControls();
        }
      }
    } else {
      mediaModalStage.classList.remove('gallery-stage-mode');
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

    destroyGalleryControls();
    pauseActiveMediaPlayback();
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => { });
    }

    activeMediaKey = null;
    mediaModal.classList.remove('is-open');
    mediaModal.classList.add('is-closing');

    const finishClose = () => {
      mediaModalCloseTimer = null;
      if (mediaModalStage) {
        mediaModalStage.classList.remove('gallery-stage-mode');
        mediaModalStage.innerHTML = '';
      }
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

  $('#media-modal-desc-toggle')?.addEventListener('click', () => {
    const wrap = $('#media-modal-desc-wrap');
    const btn = $('#media-modal-desc-toggle');
    if (!wrap || !btn) return;
    const expanded = wrap.classList.toggle('is-expanded');
    btn.setAttribute('aria-expanded', String(expanded));
    btn.textContent = expanded ? t('descLess') : t('descMore');
  });

  /* 9. LANGUAGE, LIGHT/DARK THEME & MONO/COLOR PALETTE TOGGLES */
  const langToggleBtn = $('#lang-toggle');
  const themeToggleBtn = $('#theme-toggle');
  const themeToggleIcon = $('#theme-toggle-icon');
  const themeToggleLabel = $('#theme-toggle-label');
  const paletteMonoBtn = $('#palette-mono-btn');
  const paletteColorBtn = $('#palette-color-btn');
  const paletteRandomBtn = $('#palette-random-btn');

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
    paletteRandomBtn?.setAttribute('aria-pressed', String(currentPalette === 'random'));
    if (paletteRandomBtn && currentPalette !== 'random') {
      paletteRandomBtn.removeAttribute('title');
    }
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
    applyActiveRandomVars();
    updateThemeToggleButton();
    updatePaletteButtons();
    renderHeroSphere();
    readCityThemeColors();
    drawCityFrame(performance.now());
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
      if (savedPalette === 'mono' || savedPalette === 'color' || savedPalette === 'random') {
        palette = savedPalette;
      }
    } catch (err) {
    }
    currentPalette = palette;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.palette = palette;
    if (palette === 'random') {
      pickRandomPaletteIndex();
      applyActiveRandomVars();
    } else {
      clearRandomThemeVars();
    }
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
    if (nextPalette !== 'random' && currentPalette === nextPalette) return;
    runPixelThemeTransition(triggerBtn, event, () => {
      currentPalette = nextPalette;
      document.documentElement.dataset.palette = nextPalette;
      if (nextPalette === 'random') {
        pickRandomPaletteIndex();
      } else {
        clearRandomThemeVars();
      }
      try {
        localStorage.setItem('tegar-1bit-palette', nextPalette);
      } catch (err) {
      }
      syncThemeUI();
    });
  }

  paletteMonoBtn?.addEventListener('click', (e) => switchPalette('mono', paletteMonoBtn, e));
  paletteColorBtn?.addEventListener('click', (e) => switchPalette('color', paletteColorBtn, e));
  paletteRandomBtn?.addEventListener('click', (e) => switchPalette('random', paletteRandomBtn, e));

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
    initCityAnimation();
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
