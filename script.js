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
      paletteAria: 'Switch color theme between Mono, Random, and Color',
      paletteMono: 'MONO',
      paletteColor: 'COLOR',
      paletteRandom: 'RANDOM',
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
      paletteAria: 'Ubah tema warna antara Mono, Acak, dan Warna',
      paletteMono: 'MONO',
      paletteColor: 'WARNA',
      paletteRandom: 'ACAK',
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

  const RANDOM_PALETTES = [
    ["Midnight Navy", "#0B132B", "Ice Blue", "#DCEAF7"],
    ["Charcoal", "#242424", "Champagne", "#F3E5C8"],
    ["Obsidian", "#171717", "Silver Mist", "#D9DDE2"],
    ["Deep Ocean", "#102A43", "Seafoam", "#B8E0D2"],
    ["Forest Green", "#183A2D", "Cream", "#F5F0E1"],
    ["Dark Slate", "#263238", "Cloud White", "#ECEFF1"],
    ["Royal Navy", "#14213D", "Soft Gold", "#F4D58D"],
    ["Dark Plum", "#32174D", "Lavender", "#DCC6F0"],
    ["Espresso", "#38251D", "Vanilla", "#F5E6CA"],
    ["Deep Burgundy", "#4A1728", "Blush Pink", "#F4C7D0"],
    ["Midnight Teal", "#123C40", "Pale Aqua", "#C5E8E7"],
    ["Graphite", "#30343B", "Pearl", "#E8E6E3"],
    ["Dark Olive", "#343D22", "Sage", "#C5D1B0"],
    ["Ink Blue", "#172554", "Powder Blue", "#C7DDF2"],
    ["Deep Maroon", "#471D2A", "Rose Quartz", "#EBC7D1"],
    ["Dark Chocolate", "#302018", "Sand", "#E8D5B7"],
    ["Pine Green", "#174A36", "Mint", "#C1E8D0"],
    ["Storm Gray", "#3A4149", "Frost", "#E3E8ED"],
    ["Aubergine", "#402344", "Lilac", "#D9BCE8"],
    ["Deep Cyan", "#123D4A", "Ice Mint", "#C8ECEA"],
    ["Black", "#101010", "Arctic White", "#F5F5F5"],
    ["Navy Blue", "#172A45", "Warm Beige", "#E8D8C3"],
    ["Dark Emerald", "#064E3B", "Pale Mint", "#D1FAE5"],
    ["Burgundy", "#581C32", "Ivory", "#FFF1E6"],
    ["Deep Indigo", "#29245C", "Light Periwinkle", "#D8D7F5"],
    ["Dark Terracotta", "#783F2C", "Peach", "#FFD6C2"],
    ["Midnight Purple", "#241638", "Pale Violet", "#E8DDF5"],
    ["Deep Moss", "#34432F", "Linen", "#F1EBDD"],
    ["Dark Cobalt", "#153E75", "Sky Blue", "#C8E3FA"],
    ["Dark Rose", "#702D45", "Pale Rose", "#F8DDE5"],
    ["Deep Teal", "#164E63", "Powder Cyan", "#CFFAFE"],
    ["Slate Blue", "#334155", "Mist Blue", "#DBEAFE"],
    ["Dark Mahogany", "#49291E", "Almond", "#EEDCC8"],
    ["Dark Jade", "#14532D", "Celadon", "#D1E7C5"],
    ["Dark Orchid", "#512E5F", "Orchid Mist", "#EADCF2"],
    ["Deep Rust", "#78350F", "Apricot", "#FED7AA"],
    ["Charcoal Blue", "#253247", "Pale Steel", "#CBD5E1"],
    ["Dark Wine", "#5B2333", "Soft Coral", "#F6C5B9"],
    ["Deep Pine", "#1C4532", "Pale Lime", "#E4F2C2"],
    ["Dark Sapphire", "#142F5A", "Glacier Blue", "#D5E9FA"],
    ["Midnight Black", "#121212", "Warm White", "#FAF7F0"],
    ["Graphite Gray", "#343A40", "Soft Lavender", "#E6DFF2"],
    ["Deep Brown", "#3D2B1F", "Dusty Pink", "#E8C4C4"],
    ["Dark Cyan", "#164E5A", "Pale Yellow", "#FDF1C7"],
    ["Deep Violet", "#39235B", "Mint Cream", "#DDF5E8"],
    ["Dark Green", "#1B4332", "Light Peach", "#FFE0CC"],
    ["Deep Blue", "#1E3A8A", "Pale Gold", "#FDE9B2"],
    ["Dark Crimson", "#641E2D", "Soft Gray", "#E5E1E6"],
    ["Dark Turquoise", "#164E52", "Pale Coral", "#F8D1C5"],
    ["Dark Taupe", "#51443C", "Cream White", "#F7F0E5"],
    ["Midnight Green", "#12372A", "Pale Pink", "#F8DDE8"],
    ["Deep Slate", "#263746", "Pale Peach", "#FFE3D1"],
    ["Dark Plum Wine", "#48243C", "Soft Mint", "#D6F0E3"],
    ["Dark Bronze", "#51402B", "Champagne White", "#F5E8CC"],
    ["Deep Ocean Blue", "#123456", "Pale Lilac", "#E8DFF5"],
    ["Dark Fern", "#294936", "Soft Lemon", "#F8F3C5"],
    ["Dark Steel", "#374151", "Pale Aqua", "#D8F3F0"],
    ["Dark Copper", "#713F2A", "Powder Rose", "#F5D5D0"],
    ["Deep Aubergine", "#35203E", "Soft Butter", "#F5E8B5"],
    ["Dark Lagoon", "#164B50", "Pale Sage", "#DCE8D5"],
    ["Crimson", "#9B2226", "Cream", "#FFF3E0"],
    ["Cobalt", "#00509D", "Soft Yellow", "#FFF1B8"],
    ["Emerald", "#087F5B", "Ivory", "#FFFDF2"],
    ["Royal Purple", "#6A4C93", "Pale Pink", "#FCE4EC"],
    ["Terracotta", "#C65D3B", "Warm White", "#FFF4E6"],
    ["Ocean Blue", "#0077B6", "Mist Gray", "#EAF2F8"],
    ["Burgundy", "#800F2F", "Blush", "#FFE5EC"],
    ["Forest", "#2D6A4F", "Linen", "#F4F1DE"],
    ["Indigo", "#4338CA", "Lavender", "#EDE9FE"],
    ["Teal", "#0F766E", "Mint Cream", "#E0F2E9"],
    ["Rust", "#B45309", "Pale Sand", "#FEF3C7"],
    ["Plum", "#7E3F8F", "Soft Lilac", "#F3E8FF"],
    ["Sapphire", "#1D4ED8", "Ice Blue", "#DBEAFE"],
    ["Olive", "#667C32", "Pale Cream", "#F7F5D5"],
    ["Coral", "#E76F51", "Soft Peach", "#FFF0E5"],
    ["Magenta", "#A41367", "Powder Pink", "#FCE7F3"],
    ["Jade", "#16876A", "Pale Mint", "#D1FAE5"],
    ["Amber", "#B7791F", "Vanilla", "#FFF7D6"],
    ["Cerulean", "#168AAD", "Pale Cyan", "#E0FBFC"],
    ["Mulberry", "#843B62", "Rose Mist", "#F8E1EB"],
    ["Slate Blue", "#475569", "Ivory", "#F8FAFC"],
    ["Steel Blue", "#4682B4", "Soft Cream", "#FFF8E7"],
    ["Dusty Blue", "#6B8E9F", "Warm Beige", "#EDE0D4"],
    ["Sage Green", "#879B76", "Off White", "#F8F7F0"],
    ["Dusty Rose", "#B76E79", "Pale Ivory", "#FFF6EE"],
    ["Muted Teal", "#5F8D89", "Cloud White", "#F5F8F7"],
    ["Mauve", "#967AA1", "Soft White", "#F7F2F8"],
    ["Warm Taupe", "#8B7765", "Linen White", "#FAF5EF"],
    ["Smoky Blue", "#607D8B", "Pale Silver", "#E8EEF0"],
    ["Olive Gray", "#777C63", "Warm Ivory", "#F4F0E6"],
    ["Clay", "#A26752", "Pale Sand", "#F3E5D5"],
    ["Dusty Lavender", "#9585B5", "Snow White", "#F8F7FC"],
    ["Muted Burgundy", "#90566B", "Pale Rose", "#F7E7EA"],
    ["Eucalyptus", "#739B87", "Pale Mint", "#E6F2EA"],
    ["Storm Blue", "#55758A", "Mist White", "#EDF3F6"],
    ["Cocoa", "#8B6F5C", "Almond Cream", "#F5E9D8"],
    ["Muted Plum", "#805D78", "Pale Lilac", "#F1E8F1"],
    ["Desert Sage", "#A3A987", "Soft Beige", "#F3F0E4"],
    ["Antique Rose", "#C08081", "Cream White", "#FFF7F0"],
    ["Pewter", "#727C85", "Pearl White", "#F3F4F6"],
    ["Electric Blue", "#2563EB", "Midnight Navy", "#0B132B"],
    ["Neon Green", "#39FF14", "Charcoal", "#202020"],
    ["Electric Purple", "#8B5CF6", "Deep Black", "#111111"],
    ["Hot Pink", "#FF1493", "Dark Plum", "#32174D"],
    ["Cyber Cyan", "#00E5FF", "Obsidian", "#171717"],
    ["Neon Orange", "#FF6B00", "Dark Chocolate", "#302018"],
    ["Electric Lime", "#A3FF12", "Dark Olive", "#343D22"],
    ["Bright Magenta", "#E6007E", "Midnight Blue", "#101B3F"],
    ["Neon Yellow", "#F5FF00", "Dark Slate", "#263238"],
    ["Laser Red", "#FF1744", "Deep Burgundy", "#4A1728"],
    ["Bright Turquoise", "#00C9A7", "Dark Teal", "#123C40"],
    ["Vivid Violet", "#9D4EDD", "Midnight Purple", "#241638"],
    ["Neon Peach", "#FF9E7A", "Charcoal Blue", "#253247"],
    ["Electric Teal", "#00BFA6", "Dark Forest", "#183A2D"],
    ["Bright Coral", "#FF5A5F", "Deep Navy", "#14213D"],
    ["Neon Lavender", "#C77DFF", "Dark Graphite", "#30343B"],
    ["Vivid Gold", "#FFD60A", "Deep Black", "#121212"],
    ["Electric Mint", "#00F5A0", "Dark Pine", "#174A36"],
    ["Bright Cyan", "#00B4D8", "Dark Sapphire", "#142F5A"],
    ["Neon Rose", "#FF4D8D", "Deep Aubergine", "#402344"],
    ["White", "#FFFFFF", "Black", "#000000"],
    ["Snow White", "#FFFAFA", "Midnight Blue", "#191970"],
    ["Ivory", "#FFFFF0", "Dark Emerald", "#004B38"],
    ["Cream", "#FFFDD0", "Dark Burgundy", "#5C1020"],
    ["Beige", "#F5F5DC", "Charcoal", "#242424"],
    ["Pearl", "#FDEEF4", "Deep Navy", "#0A192F"],
    ["Linen", "#FAF0E6", "Forest Green", "#143D2B"],
    ["Antique White", "#FAEBD7", "Dark Brown", "#2C1A12"],
    ["Ghost White", "#F8F8FF", "Indigo", "#1C1B4B"],
    ["Floral White", "#FFFAF0", "Dark Teal", "#0D3438"],
    ["Seashell", "#FFF5EE", "Dark Plum", "#301934"],
    ["Alice Blue", "#F0F8FF", "Midnight Green", "#003B36"],
    ["Mint Cream", "#F5FFFA", "Dark Slate", "#202B33"],
    ["Old Lace", "#FDF5E6", "Dark Olive", "#303820"],
    ["White Smoke", "#F5F5F5", "Dark Maroon", "#3D101F"],
    ["Snow", "#FFFAFA", "Deep Purple", "#2B1745"],
    ["Floral Cream", "#FFF8E7", "Dark Cobalt", "#102A56"],
    ["Pale Ivory", "#FFFFE8", "Dark Chocolate", "#352016"],
    ["Soft White", "#F8F4F0", "Dark Forest", "#1B3528"],
    ["Cotton White", "#FDFDFD", "Dark Graphite", "#252525"],
    ["Sky Blue", "#87CEEB", "Coral", "#FF7F50"],
    ["Lavender", "#B57EDC", "Mint", "#98FF98"],
    ["Peach", "#FFCBA4", "Teal", "#008080"],
    ["Rose Pink", "#FFB6C1", "Sage", "#9CAF88"],
    ["Lemon", "#FFF44F", "Cobalt", "#0047AB"],
    ["Aqua", "#7FFFD4", "Terracotta", "#E2725B"],
    ["Lilac", "#C8A2C8", "Olive", "#808000"],
    ["Salmon", "#FA8072", "Powder Blue", "#B0E0E6"],
    ["Periwinkle", "#CCCCFF", "Apricot", "#FBCEB1"],
    ["Turquoise", "#40E0D0", "Burgundy", "#800020"],
    ["Orchid", "#DA70D6", "Seafoam", "#93E9BE"],
    ["Tangerine", "#F28500", "Sky Gray", "#B0C4DE"],
    ["Butter Yellow", "#FDE68A", "Dusty Blue", "#6B8E9F"],
    ["Blush Pink", "#DE8FA5", "Forest Green", "#228B22"],
    ["Pale Cyan", "#AFEEEE", "Burnt Orange", "#CC5500"],
    ["Powder Pink", "#FADADD", "Slate Blue", "#6A7BA2"],
    ["Soft Mint", "#AAF0D1", "Mauve", "#967AA1"],
    ["Golden Yellow", "#FFD700", "Royal Purple", "#663399"],
    ["Light Coral", "#F08080", "Deep Teal", "#006D77"],
    ["Pale Green", "#98FB98", "Raspberry", "#C2185B"],
    ["Arctic Blue", "#D6F1FF", "Midnight Charcoal", "#1C252E"],
    ["Glacier", "#C7E9F1", "Dark Ocean", "#0C3445"],
    ["Pale Sand", "#EAD7B7", "Deep Espresso", "#24160F"],
    ["Rosewater", "#F4C2C2", "Dark Wine", "#451A2D"],
    ["Frost Green", "#D7EAD5", "Deep Forest", "#173A2B"],
    ["Cloud Gray", "#DCE1E7", "Midnight Slate", "#202A36"],
    ["Moonlight", "#E6E6FA", "Dark Indigo", "#242052"],
    ["Pale Gold", "#EAD8A6", "Dark Bronze", "#40321D"],
    ["Ice Lavender", "#E5D9F2", "Deep Plum", "#3B1F43"],
    ["Sea Salt", "#E4F1EE", "Deep Teal", "#103B3B"],
    ["Soft Apricot", "#F7D7B5", "Dark Copper", "#512C20"],
    ["Silver Blue", "#C5D5E8", "Dark Navy", "#17243A"],
    ["Pale Rose", "#F2D5D9", "Dark Crimson", "#501B2D"],
    ["Sage Mist", "#D5E1D1", "Dark Olive", "#343C27"],
    ["Moon Gray", "#D4D9DF", "Graphite", "#252B32"],
    ["Vanilla Cream", "#F5E6C8", "Dark Mahogany", "#3A2118"],
    ["Lavender Mist", "#E6D6F2", "Deep Violet", "#332044"],
    ["Pale Aqua", "#C8E8E4", "Midnight Blue", "#142D3E"],
    ["Dusty Peach", "#EBC4AA", "Dark Terracotta", "#653522"],
    ["Frost White", "#EAF4F4", "Dark Pine", "#193C32"],
    ["Carbon", "#202124", "Soft Gold", "#E8C77B"],
    ["Deep Navy", "#101D35", "Copper", "#B87333"],
    ["Dark Emerald", "#0B3D2E", "Champagne", "#F7E7CE"],
    ["Black Cherry", "#2B101B", "Rose Gold", "#B76E79"],
    ["Midnight Purple", "#21152E", "Antique Gold", "#C5A253"],
    ["Dark Graphite", "#292D32", "Platinum", "#D5D8DC"],
    ["Deep Ocean", "#092B40", "Bronze", "#CD7F32"],
    ["Dark Forest", "#142B20", "Brass", "#B5A642"],
    ["Obsidian", "#151515", "Pearl Silver", "#C0C0C0"],
    ["Deep Burgundy", "#3D1425", "Antique Rose", "#C08081"],
    ["Dark Sapphire", "#102448", "Pale Gold", "#DCC78F"],
    ["Espresso", "#281A14", "Rose Gold", "#D4A08A"],
    ["Midnight Teal", "#103A3A", "Silver", "#C9D1D9"],
    ["Deep Aubergine", "#321B35", "Copper Rose", "#B76E79"],
    ["Dark Slate", "#202B33", "Muted Gold", "#BFA46F"],
    ["Black Olive", "#242A1D", "Warm Champagne", "#E8D5B5"],
    ["Deep Indigo", "#1B1B42", "Platinum White", "#E5E4E2"],
    ["Dark Chocolate", "#2B1B14", "Antique Brass", "#A88B4A"],
    ["Deep Maroon", "#3A1524", "Soft Champagne", "#F1DFC5"],
    ["Midnight Charcoal", "#191C22", "Frost Silver", "#DCE0E5"],
    ["Abyss Blue", "#071D33", "Arctic Mint", "#C9F2E8"],
    ["Carbon Black", "#1B1B1B", "Desert Rose", "#D9A5A5"],
    ["Deep Lagoon", "#073B4C", "Buttercream", "#FFF1C1"],
    ["Black Olive", "#20251C", "Pale Pistachio", "#DDE8B5"],
    ["Ink Purple", "#251438", "Powder Peach", "#F6D3BD"],
    ["Dark Petrol", "#123B45", "Pale Apricot", "#F9DCC4"],
    ["Raven Black", "#191923", "Icy Lilac", "#DCD6F7"],
    ["Deep Cypress", "#153B32", "Porcelain", "#F0EEE7"],
    ["Dark Merlot", "#421D2F", "Pale Champagne", "#F2DFC4"],
    ["Shadow Blue", "#263B50", "Soft Butter", "#F7E7A9"],
    ["Deep Lichen", "#34452D", "Pale Rosewater", "#F2D6D3"],
    ["Dark Aubergine", "#301B32", "Misty Aqua", "#CBE9E5"],
    ["Iron Gray", "#292F36", "Pale Lemon", "#F3F0C5"],
    ["Deep Arctic", "#12334A", "Soft Coral", "#F2B8A0"],
    ["Dark Juniper", "#183C38", "Powder Lavender", "#DDD3EF"],
    ["Black Plum", "#291729", "Warm Porcelain", "#F1E8DF"],
    ["Deep Clay", "#623B32", "Pale Celadon", "#D5E7D2"],
    ["Dark Spruce", "#153C30", "Soft Apricot", "#F5D5B5"],
    ["Midnight Steel", "#202F3D", "Pale Blush", "#F1D5DD"],
    ["Deep Mulberry", "#47263C", "Ice Green", "#D4EFE2"],
    ["Petrol Blue", "#164B5A", "Pale Peach", "#FFE0CF"],
    ["Dark Pine", "#1B3A2F", "Light Lemon", "#F5F0B8"],
    ["Deep Garnet", "#581F36", "Pale Mint", "#D8F0E3"],
    ["Dark Amethyst", "#35204D", "Soft Ivory", "#F5EDE0"],
    ["Burnt Umber", "#5A3023", "Pale Sky", "#D7EAF5"],
    ["Deep Fjord", "#153B50", "Warm Blush", "#F5D3CB"],
    ["Black Forest", "#152B23", "Pale Orchid", "#E8D5E8"],
    ["Dark Pewter", "#343B40", "Soft Sand", "#E9DCC8"],
    ["Deep Plum", "#44253E", "Pale Butter", "#F4E8B8"],
    ["Midnight Moss", "#26392C", "Powder Blue", "#D4E5F2"],
    ["Dark Cocoa", "#3B2925", "Pale Mint", "#D4E9DC"],
    ["Deep Storm", "#293746", "Soft Coral", "#F5C6B5"],
    ["Dark Seaweed", "#183D39", "Pale Lilac", "#E1D6F0"],
    ["Dark Garnet", "#4B202B", "Vanilla Mist", "#F6EBD5"],
    ["Deep Ink", "#20263A", "Pale Sage", "#D7E2CC"],
    ["Dark Walnut", "#38291F", "Soft Pink", "#F1D2D5"],
    ["Deep Spruce", "#183F36", "Pale Gold", "#EEDFAF"],
    ["Dark Heather", "#453044", "Pale Aqua", "#D2ECEA"],
    ["Charcoal Green", "#29372E", "Warm Ivory", "#F5EDDD"],
    ["Deep Blue Gray", "#263849", "Pale Peach", "#F5D8C6"],
    ["Midnight Cobalt", "#142C50", "Frost Lavender", "#E4DDF5"],
    ["Deep Olive", "#3D4428", "Rosewater", "#F0D1D0"],
    ["Dark Sienna", "#603A2C", "Pale Turquoise", "#C8E8E5"],
    ["Black Teal", "#102D30", "Soft Cream", "#F6EBD8"],
    ["Deep Ink Violet", "#302445", "Pale Coral", "#F4C8BC"],
    ["Dark Redwood", "#512B28", "Mint Frost", "#D8F0E5"],
    ["Midnight Forest", "#193B2D", "Soft Lilac", "#E1D6EC"],
    ["Deep Charcoal Blue", "#243445", "Pale Yellow", "#F6EDC2"],
    ["Dark Plum Brown", "#3B2835", "Soft Sage", "#D8E2D0"],
    ["Deep Atlantic", "#0D3C52", "Pale Rose", "#F2D5D9"],
    ["Black Spruce", "#19352E", "Champagne Pink", "#EFD5CA"],
    ["Dark Slate Violet", "#39334C", "Pale Mint", "#D9EEE3"],
    ["Deep Copper Brown", "#593526", "Ice Blue", "#D6E9F4"],
    ["Midnight Fern", "#203A2C", "Soft Lavender", "#E5DCF0"],
    ["Dark Ash", "#343434", "Pale Peach", "#F3D9C6"],
    ["Deep Ocean Green", "#16434A", "Butter Ivory", "#F4EBCB"],
    ["Dark Wineberry", "#4A233B", "Soft Aqua", "#CDE8E5"],
    ["Shadow Green", "#293D32", "Pale Rose", "#F0D5D8"],
    ["Deep Steel Blue", "#263C51", "Vanilla Cream", "#F3E7CF"],
    ["Black Iris", "#29243C", "Pale Celadon", "#D8E9D5"],
    ["Antique Blue", "#496B83", "Soft Apricot", "#F6D5BB"],
    ["Muted Forest", "#55735B", "Pale Rose", "#EED4D2"],
    ["Dusty Teal", "#548B8B", "Warm Ivory", "#F4EDE1"],
    ["Muted Indigo", "#5B5B8A", "Pale Peach", "#F7DDC8"],
    ["Mushroom Taupe", "#88786D", "Powder Blue", "#D7E6EE"],
    ["Desert Clay", "#A56B52", "Soft Sage", "#DCE4D2"],
    ["Muted Plum", "#806078", "Pale Butter", "#F3E8C1"],
    ["Smoky Green", "#657C6A", "Pale Pink", "#F1DCE0"],
    ["Dusty Navy", "#53677E", "Warm Cream", "#F3E8D5"],
    ["Muted Terracotta", "#B66C54", "Pale Mint", "#DCEFE5"],
    ["Grayish Lavender", "#9187A8", "Soft Peach", "#F5D8C6"],
    ["Muted Olive", "#85835B", "Powder Rose", "#F1D9D8"],
    ["Vintage Teal", "#568A86", "Pale Lemon", "#F4EFCB"],
    ["Dusty Cocoa", "#967768", "Soft Blue", "#D7E6F2"],
    ["Muted Berry", "#985C73", "Pale Sage", "#E0E6D6"],
    ["Vintage Moss", "#78866B", "Cream White", "#F5F0E5"],
    ["Smoky Violet", "#786A91", "Soft Apricot", "#F3D9C2"],
    ["Muted Steel", "#748493", "Pale Coral", "#F2D2C7"],
    ["Dusty Copper", "#A66C55", "Soft Lavender", "#E5DDF0"],
    ["Vintage Rosewood", "#95616A", "Pale Aqua", "#D8ECE8"],
    ["Antique Sage", "#9AA58A", "Deep Wine", "#522B39"],
    ["Pale Denim", "#A7C4D4", "Burnt Umber", "#68402E"],
    ["Dusty Lilac", "#B4A1C8", "Deep Forest", "#254B3A"],
    ["Warm Stone", "#B8A99A", "Dark Teal", "#19434A"],
    ["Muted Coral", "#D58C7A", "Deep Navy", "#19304A"],
    ["Soft Pistachio", "#C7D6A5", "Dark Plum", "#40263D"],
    ["Vintage Blue", "#829DB1", "Dark Chocolate", "#39271F"],
    ["Pale Mauve", "#C6A5B5", "Deep Olive", "#42452C"],
    ["Dusty Peach", "#D9A88F", "Midnight Green", "#193C35"],
    ["Soft Eucalyptus", "#A9C2AD", "Dark Burgundy", "#512536"],
    ["Antique Lavender", "#B3A4C8", "Dark Walnut", "#402D24"],
    ["Faded Teal", "#8AB6B1", "Deep Charcoal", "#28343A"],
    ["Pale Terracotta", "#D9A18D", "Dark Pine", "#203D32"],
    ["Muted Periwinkle", "#A7ADD4", "Dark Cocoa", "#44312B"],
    ["Soft Rosewood", "#C38C91", "Deep Indigo", "#292A50"],
    ["Pale Celadon", "#C3D9C4", "Dark Copper", "#633D2E"],
    ["Vintage Apricot", "#E2B99A", "Deep Slate", "#33424D"],
    ["Dusty Cyan", "#A6C8C8", "Dark Merlot", "#4C2837"],
    ["Pale Heather", "#C5B3CC", "Deep Spruce", "#234439"],
    ["Soft Sandstone", "#D4B99D", "Dark Sapphire", "#20375A"],
    ["Marigold", "#EAA221", "Deep Teal", "#104E55"],
    ["Papaya Orange", "#FFB347", "Midnight Blue", "#192C48"],
    ["Raspberry Red", "#D7265E", "Dark Forest", "#174532"],
    ["Peacock Blue", "#006D77", "Pale Gold", "#EAD7A1"],
    ["Pumpkin", "#E87524", "Deep Navy", "#172B4D"],
    ["Fuchsia", "#D946A6", "Dark Emerald", "#064E3B"],
    ["Tangerine", "#F77F00", "Deep Indigo", "#312E62"],
    ["Cerise", "#DE3163", "Dark Teal", "#123C40"],
    ["Goldenrod", "#DAA520", "Midnight Purple", "#302044"],
    ["Persimmon", "#EC5800", "Deep Forest", "#173B2F"],
    ["Caribbean Blue", "#00A6A6", "Dark Burgundy", "#512536"],
    ["Vermilion", "#E34234", "Deep Cobalt", "#172B63"],
    ["Orchid Pink", "#E78AC3", "Dark Slate", "#29323C"],
    ["Lime Green", "#8BC34A", "Dark Aubergine", "#3A2444"],
    ["Sunflower", "#FFC300", "Dark Ocean", "#153B4A"],
    ["Flame Orange", "#E85D04", "Midnight Green", "#12372A"],
    ["Bright Raspberry", "#C9184A", "Deep Olive", "#41452B"],
    ["Aqua Blue", "#00B4D8", "Dark Plum", "#39213E"],
    ["Mango Yellow", "#FFB703", "Deep Sapphire", "#142D4E"],
    ["Scarlet", "#E63946", "Dark Pine", "#183D31"],
    ["Powder Rose", "#F4D7DB", "Deep Teal", "#174A4A"],
    ["Pale Butter", "#F7EDB2", "Dark Cobalt", "#1C355E"],
    ["Soft Peach", "#F7D4BC", "Deep Emerald", "#15543E"],
    ["Ice Mint", "#D6F2E4", "Dark Burgundy", "#57283A"],
    ["Pale Lavender", "#E6DDF3", "Deep Brown", "#443027"],
    ["Warm Ivory", "#F4E8D2", "Midnight Blue", "#172C4A"],
    ["Pale Coral", "#F5C8BD", "Dark Forest", "#193C2E"],
    ["Soft Cyan", "#D5F0F0", "Dark Plum", "#432541"],
    ["Pale Pistachio", "#E2EBCB", "Deep Navy", "#1B2F4A"],
    ["Rose Mist", "#F3DDE2", "Dark Olive", "#41442D"],
    ["Vanilla", "#F5E6C8", "Deep Teal", "#173F43"],
    ["Soft Periwinkle", "#D9DDF4", "Dark Mahogany", "#4A2A22"],
    ["Pale Apricot", "#F9DCC8", "Deep Indigo", "#282B54"],
    ["Frost Blue", "#D8EAF5", "Dark Maroon", "#4C2635"],
    ["Soft Mint", "#D5F0E3", "Dark Copper", "#613D2D"],
    ["Pale Lilac", "#E9DDF0", "Deep Pine", "#1D4234"],
    ["Cream Peach", "#F4DCCB", "Dark Slate", "#303E4A"],
    ["Soft Lemon", "#F5F0C0", "Deep Plum", "#432640"],
    ["Pale Aqua", "#D2EBE8", "Dark Walnut", "#3F2B23"],
    ["Frost Pink", "#F3DDE3", "Deep Sapphire", "#1D3454"],
    ["Gunmetal", "#2B303A", "Antique Silver", "#A7ADB5"],
    ["Dark Pewter", "#353B42", "Brushed Gold", "#B89B5E"],
    ["Midnight Blue", "#101E35", "Burnished Copper", "#A76543"],
    ["Black Olive", "#25291D", "Old Brass", "#A28A48"],
    ["Deep Wine", "#3B1C2A", "Rose Gold", "#C58B83"],
    ["Dark Steel", "#29343D", "Champagne Gold", "#D6C29A"],
    ["Charcoal Brown", "#30251F", "Copper Penny", "#AD684F"],
    ["Deep Emerald", "#103C32", "Antique Bronze", "#A67C52"],
    ["Black Plum", "#281C2B", "Silver Gray", "#BFC4CA"],
    ["Dark Sapphire", "#172C4A", "Muted Brass", "#B6A16B"],
    ["Carbon Gray", "#262A2E", "Pewter Silver", "#AEB5BC"],
    ["Deep Mahogany", "#3D241D", "Antique Gold", "#C3A05D"],
    ["Midnight Teal", "#123B3B", "Brushed Platinum", "#C8D0D4"],
    ["Dark Mulberry", "#402334", "Copper Rose", "#B87979"],
    ["Deep Forest", "#18372B", "Pale Bronze", "#C5A477"],
    ["Black Cherry", "#351725", "Soft Silver", "#C3C6CC"],
    ["Dark Iron", "#30363B", "Antique Champagne", "#D3BD91"],
    ["Deep Indigo", "#222345", "Rose Gold", "#C99A91"],
    ["Espresso Black", "#251A16", "Warm Platinum", "#C9C0B5"],
    ["Dark Jade", "#153D35", "Aged Brass", "#A9985A"],
    ["Cosmic Purple", "#30204F", "Stardust Pink", "#E9B9D0"],
    ["Nebula Blue", "#172B5C", "Lunar Silver", "#C9D4E5"],
    ["Galaxy Black", "#171725", "Cosmic Cyan", "#80D8E8"],
    ["Solar Orange", "#E66A36", "Space Navy", "#17243D"],
    ["Aurora Green", "#2A6651", "Polar Lavender", "#D9CFF0"],
    ["Celestial Blue", "#244C78", "Moonstone", "#D7E2EB"],
    ["Meteor Gray", "#34343D", "Solar Gold", "#E9C46A"],
    ["Eclipse Purple", "#392A53", "Aurora Mint", "#A8DCC8"],
    ["Deep Cosmos", "#141B35", "Nebula Rose", "#D8A6C1"],
    ["Starfield Teal", "#164B55", "Moonlight Cream", "#F0E8D8"],
    ["Lunar Violet", "#493A66", "Cosmic Peach", "#F2C6B6"],
    ["Solar Burgundy", "#642C43", "Stardust Blue", "#B8CDE0"],
    ["Aurora Navy", "#203A59", "Celestial Mint", "#BCE3D4"],
    ["Nebula Plum", "#4B304E", "Silver Moon", "#D5D1DF"],
    ["Space Charcoal", "#252B37", "Meteor Gold", "#C6A15B"],
    ["Cosmic Forest", "#1C4538", "Lunar Pink", "#E6C9D5"],
    ["Galaxy Indigo", "#292B61", "Stardust Lavender", "#D8D0ED"],
    ["Eclipse Teal", "#173E46", "Solar Peach", "#F3C5A5"],
    ["Deep Space Green", "#18362D", "Cosmic Beige", "#E4D7C2"],
    ["Midnight Galaxy", "#171B2E", "Aurora Coral", "#E8A18C"],
    ["Desert Dune", "#C5A77D", "Deep Ocean", "#183B4B"],
    ["Sahara Sand", "#D8C29D", "Forest Shadow", "#294436"],
    ["Canyon Clay", "#A96F50", "Arctic Blue", "#C9E0EC"],
    ["Dried Sage", "#8B9677", "Dark Walnut", "#443126"],
    ["Desert Rose", "#C58B86", "Midnight Teal", "#163F43"],
    ["Sandstone", "#C8A78B", "Deep Indigo", "#27304F"],
    ["Terracotta Dust", "#B76E54", "Pine Shadow", "#203B30"],
    ["Pale Dune", "#E4D2B7", "Dark Slate", "#34414A"],
    ["Canyon Red", "#A34D3D", "Soft Sand", "#E8D9C3"],
    ["Desert Olive", "#9B956B", "Deep Plum", "#442C40"],
    ["Burnt Sienna", "#A0522D", "Pale Aqua", "#CBE7E4"],
    ["Golden Sand", "#D9B879", "Dark Forest", "#1D3B2F"],
    ["Earth Brown", "#795548", "Frost White", "#E8E5DD"],
    ["Clay Rose", "#BC817C", "Dark Sapphire", "#1C3151"],
    ["Desert Moss", "#7B8060", "Pale Lavender", "#E4DDF0"],
    ["Warm Terracotta", "#C4775A", "Deep Teal", "#19484A"],
    ["Dusty Earth", "#A18B78", "Midnight Green", "#183D34"],
    ["Ochre", "#CC7722", "Dark Navy", "#1C2C48"],
    ["Desert Taupe", "#AA927B", "Deep Burgundy", "#542C3B"],
    ["Copper Sand", "#C28C65", "Forest Night", "#1D3A30"],
    ["Abyssal Green", "#092C25", "Pale Mineral", "#D7E8D8"],
    ["Black Sapphire", "#101D38", "Frosted Pearl", "#E2E8F0"],
    ["Deep Charcoal", "#20252B", "Warm Apricot", "#F2C6A5"],
    ["Shadow Plum", "#352039", "Pale Wisteria", "#E6D8F0"],
    ["Dark Cypress", "#17372D", "Powder Cream", "#F0E8D5"],
    ["Midnight Petrol", "#103743", "Soft Sandstone", "#E5D2BA"],
    ["Black Garnet", "#351A28", "Pale Champagne", "#EBDCC6"],
    ["Deep Raven", "#171B27", "Silver Blue", "#C7D7E8"],
    ["Dark Juniper", "#193A36", "Pale Buttercup", "#F0E8B5"],
    ["Ink Charcoal", "#252A32", "Dusty Coral", "#E5A99B"],
    ["Deep Hematite", "#30343B", "Pale Fern", "#D5E4CC"],
    ["Dark Aubergine", "#33213C", "Soft Porcelain", "#F0E8EF"],
    ["Black Forest", "#172F25", "Warm Linen", "#E9E0D0"],
    ["Deep Mariner", "#142F46", "Pale Rose Quartz", "#E8CBD3"],
    ["Dark Sepia", "#38271D", "Icy Mint", "#D4E9DF"],
    ["Midnight Amethyst", "#292039", "Pale Honey", "#F0DFB0"],
    ["Deep Spruce", "#163D35", "Silver Mist", "#D5E0E1"],
    ["Charcoal Violet", "#302D3C", "Soft Apricot", "#F1D0B7"],
    ["Dark Oxblood", "#471F2C", "Pale Sage", "#D6E2D0"],
    ["Deep Flint", "#303D45", "Warm Pearl", "#EDE5D9"],
    ["Black Teak", "#30251D", "Frosted Aqua", "#CDE8E7"],
    ["Deep Lagoon", "#103C43", "Pale Orchid", "#E4D1E8"],
    ["Dark Cobalt", "#172E52", "Soft Rose", "#EBCBD0"],
    ["Shadow Olive", "#353B25", "Pale Peach", "#F3D9C6"],
    ["Midnight Berry", "#3B1F39", "Frost Green", "#D5E8D8"],
    ["Dark Ironwood", "#352820", "Pale Bluebell", "#D5DDF0"],
    ["Deep Fjord", "#143E52", "Vanilla Frost", "#F1E9D5"],
    ["Blackened Jade", "#173C36", "Pale Coral", "#F1CFC5"],
    ["Dark Mulberry", "#43243C", "Soft Celadon", "#D7E7D5"],
    ["Midnight Slate", "#252F3A", "Rosewater", "#EED0D2"],
    ["Dark Chestnut", "#472A22", "Pale Cyan", "#D0E9EA"],
    ["Deep Aubergine", "#37233E", "Soft Lemon", "#F1E8B9"],
    ["Black Spruce", "#18362C", "Pale Lavender", "#E1D7EE"],
    ["Dark Marine", "#173448", "Creamy Peach", "#F4D8C3"],
    ["Deep Charcoal Green", "#26372F", "Dusty Lilac", "#D9CBE5"],
    ["Shadow Burgundy", "#482431", "Pale Mint", "#D3E9DC"],
    ["Dark Basalt", "#353A40", "Buttercream", "#F2E6C4"],
    ["Deep Mahogany", "#44271E", "Powder Mint", "#D3E8DC"],
    ["Midnight Teal", "#103D42", "Soft Rosewood", "#E6C1BE"],
    ["Dark Iris", "#302849", "Pale Almond", "#EBDCC8"],
    ["Black Olive", "#292E21", "Frost Blue", "#D6E5F0"],
    ["Deep Wine", "#4B1F35", "Pale Pistachio", "#DDE8C8"],
    ["Dark Ocean", "#12384C", "Soft Peach", "#F2D0B8"],
    ["Charcoal Plum", "#342A35", "Pale Aqua", "#D3E9E5"],
    ["Deep Pine", "#173E30", "Rose Mist", "#EACFD7"],
    ["Dark Bronze", "#493824", "Pale Silver", "#D8DCE0"],
    ["Midnight Indigo", "#20264A", "Soft Apricot", "#F1D4BD"],
    ["Dark Heather", "#443449", "Mint Frost", "#D7EAE2"],
    ["Deep Sable", "#382C27", "Powder Blue", "#D3E2F0"],
    ["Black Lagoon", "#123A3C", "Pale Butter", "#F2E9BF"],
    ["Dark Redwood", "#4A2925", "Soft Lavender", "#E1D7ED"],
    ["Deep Graphite", "#252B30", "Champagne Mist", "#E8DCC9"],
    ["Dark Emerald Shadow", "#164233", "Pale Rose", "#F0D5D8"],
    ["Midnight Copper", "#3C2B25", "Ice Green", "#D3EAE0"],
    ["Deep Blue Slate", "#28394B", "Soft Ivory", "#F1E9DB"],
    ["Dark Plum Wine", "#432638", "Pale Apricot", "#F3D8C2"],
    ["Black Walnut", "#2C211C", "Frosted Lilac", "#E0D8EF"],
    ["Dark Seagrass", "#24463A", "Pale Lemon", "#F0EBC5"],
    ["Midnight Ocean", "#112F43", "Dusty Pink", "#E7C4CD"],
    ["Deep Amaranth", "#4A2137", "Soft Mint", "#D8EBDF"],
    ["Alpine Green", "#355B45", "Glacier White", "#E8F1ED"],
    ["Fjord Blue", "#365F73", "Pale Sand", "#E9DDC9"],
    ["Mountain Sage", "#82977C", "Deep Cocoa", "#44362C"],
    ["Nordic Blue", "#54778C", "Snow Pearl", "#F0F3F5"],
    ["Glacier Teal", "#4F8886", "Warm Linen", "#F0E9DC"],
    ["Alpine Moss", "#667B56", "Pale Lavender", "#E3DDEF"],
    ["Polar Navy", "#243D57", "Frost Mint", "#D7ECE5"],
    ["Mountain Stone", "#85827A", "Deep Forest", "#284537"],
    ["Fjord Gray", "#687B84", "Pale Rose", "#E9D6D7"],
    ["Evergreen Mist", "#759582", "Dark Slate", "#35434A"],
    ["Glacier Blue", "#80AFC4", "Charcoal", "#303C46"],
    ["Nordic Pine", "#315C4B", "Soft Cream", "#F1EBD9"],
    ["Mountain Heather", "#8B819A", "Deep Plum", "#46364B"],
    ["Polar Sage", "#A0B39A", "Dark Teal", "#214A4D"],
    ["Alpine Slate", "#506B77", "Pale Peach", "#F0D8C5"],
    ["Icy Juniper", "#7FA6A0", "Deep Charcoal", "#303B3D"],
    ["Fjord Moss", "#758B70", "Soft Pink", "#E9D1D4"],
    ["Nordic Stone", "#A4A9A4", "Deep Navy", "#263B50"],
    ["Glacier Lavender", "#B1B5D0", "Dark Pine", "#234335"],
    ["Alpine Clay", "#A57C69", "Frost White", "#EDF0EC"],
    ["Mountain Blue", "#607D99", "Pale Butter", "#F0E7BD"],
    ["Arctic Spruce", "#3D6B5A", "Soft Blush", "#EED9D8"],
    ["Nordic Taupe", "#988B7B", "Deep Ocean", "#1F4655"],
    ["Polar Gray", "#A1AFB5", "Dark Burgundy", "#542B3B"],
    ["Alpine Fern", "#739078", "Pale Apricot", "#F0D7C0"],
    ["Icy Periwinkle", "#9DA9CA", "Dark Walnut", "#40332B"],
    ["Fjord Green", "#477B72", "Warm Pearl", "#F0E8D8"],
    ["Mountain Plum", "#795E78", "Frost Blue", "#DCE8F1"],
    ["Arctic Moss", "#A0AD8B", "Deep Charcoal", "#303B32"],
    ["Nordic Ocean", "#356B83", "Pale Rosewater", "#EED7D7"],
    ["Glacier Sage", "#B3C2AE", "Dark Mahogany", "#493026"],
    ["Alpine Violet", "#776A92", "Cream White", "#F3EFE7"],
    ["Polar Teal", "#669A98", "Deep Indigo", "#29374F"],
    ["Mountain Ash", "#8C9695", "Soft Peach", "#F1D9C9"],
    ["Arctic Pine", "#36594B", "Pale Cyan", "#D5E9E9"],
    ["Fjord Lavender", "#A29AB5", "Dark Espresso", "#3E3029"],
    ["Nordic Blue Gray", "#708B9C", "Pale Lemon", "#F1EDC9"],
    ["Alpine Eucalyptus", "#85A596", "Deep Plum", "#493247"],
    ["Glacier Stone", "#C2C9C8", "Dark Forest", "#254638"],
    ["Polar Heather", "#A89AAE", "Deep Sapphire", "#273E5C"],
    ["Vintage Mustard", "#C49A42", "Dusty Navy", "#394D65"],
    ["Antique Rose", "#BD858B", "Olive Brown", "#62513D"],
    ["Faded Denim", "#6E879C", "Burnt Sienna", "#A75D43"],
    ["Old Olive", "#77734F", "Powder Rose", "#E5C6C5"],
    ["Retro Coral", "#D77F6A", "Deep Teal", "#315B5B"],
    ["Vintage Mauve", "#9C788D", "Antique Cream", "#E9DCC5"],
    ["Faded Terracotta", "#B77A61", "Dusty Sage", "#A0AA91"],
    ["Retro Blue", "#52738B", "Warm Sand", "#DCC7A8"],
    ["Antique Plum", "#76566E", "Muted Gold", "#C2A36A"],
    ["Vintage Moss", "#78866C", "Old Rose", "#C48B8C"],
    ["Retro Burgundy", "#793D4B", "Pale Mustard", "#E4CB85"],
    ["Faded Emerald", "#4D7964", "Antique Peach", "#E6BBA7"],
    ["Dusty Copper", "#A76D55", "Vintage Blue", "#718BA0"],
    ["Old Lavender", "#9B8AA7", "Deep Olive", "#55583C"],
    ["Retro Brick", "#A84F3F", "Pale Sage", "#C6CDB2"],
    ["Vintage Cocoa", "#80614E", "Powder Blue", "#B9CEDB"],
    ["Antique Teal", "#4D7C7B", "Soft Marigold", "#E6C67C"],
    ["Faded Berry", "#985E70", "Muted Mint", "#B8D0C3"],
    ["Old Denim", "#526A80", "Dusty Apricot", "#D9A98E"],
    ["Retro Forest", "#46664D", "Pale Rose", "#E1C5C6"],
    ["Vintage Clay", "#B77F69", "Deep Petrol", "#31515B"],
    ["Antique Gold", "#B99A58", "Dusty Plum", "#806A82"],
    ["Faded Rosewood", "#A46E70", "Muted Teal", "#6F9690"],
    ["Retro Sage", "#929B7D", "Burnt Brown", "#6D4937"],
    ["Old Cobalt", "#3E5E86", "Antique Pink", "#D7A7A8"],
    ["Vintage Apricot", "#D6A17F", "Deep Moss", "#485A40"],
    ["Antique Mauve", "#A18191", "Dusty Mustard", "#B99B5A"],
    ["Faded Pine", "#5D7864", "Warm Rose", "#D9B0A8"],
    ["Retro Plum", "#754E73", "Pale Ochre", "#DCC48D"],
    ["Vintage Slate", "#667B83", "Old Ivory", "#E8DDC8"],
    ["Antique Fern", "#819273", "Dusty Coral", "#C98576"],
    ["Faded Navy", "#435A70", "Muted Peach", "#E2BBA5"],
    ["Old Burgundy", "#774653", "Antique Sage", "#A4AA8C"],
    ["Retro Copper", "#B36E4D", "Faded Lavender", "#B5A4BB"],
    ["Vintage Olive", "#8A835B", "Dusty Blue", "#8196A6"],
    ["Antique Teak", "#80604A", "Pale Mint", "#D0DDD0"],
    ["Retro Rose", "#C27E87", "Deep Forest", "#3B5B47"],
    ["Faded Turquoise", "#73A5A0", "Antique Brown", "#684C3D"],
    ["Vintage Heather", "#89738C", "Old Cream", "#E7DDC9"],
    ["Dusty Maroon", "#8B5360", "Muted Gold", "#C4A66A"],
    ["Retro Moss", "#73815E", "Faded Coral", "#D48D7D"],
    ["Antique Blue Gray", "#748A98", "Burnt Orange", "#B86C3E"],
    ["Vintage Wine", "#754457", "Pale Pistachio", "#D7D9B5"],
    ["Faded Clay", "#B9846D", "Dusty Indigo", "#5C6284"],
    ["Retro Eucalyptus", "#799B89", "Antique Rose", "#C99798"],
    ["Vintage Walnut", "#775B49", "Pale Blue", "#CBD9E1"],
    ["Old Teal", "#4D7774", "Mustard Cream", "#E7D29C"],
    ["Antique Violet", "#8D7697", "Burnt Sienna", "#A45E45"],
    ["Retro Sand", "#C6A77D", "Deep Burgundy", "#633746"],
    ["Faded Emerald", "#59816A", "Dusty Lilac", "#B7A7C5"],
    ["Neon Arctic", "#38E8FF", "Carbon Black", "#171A20"],
    ["Laser Violet", "#A855F7", "Deep Navy", "#121B36"],
    ["Hyper Lime", "#B7FF00", "Dark Graphite", "#262A30"],
    ["Electric Coral", "#FF5263", "Midnight Teal", "#103A40"],
    ["Cyber Pink", "#FF4FA3", "Deep Indigo", "#25204A"],
    ["Plasma Blue", "#367BFF", "Obsidian", "#15171C"],
    ["Neon Tangerine", "#FF7900", "Dark Forest", "#17372B"],
    ["Digital Mint", "#00F0B5", "Dark Plum", "#38233F"],
    ["Ultraviolet", "#8F00FF", "Carbon Gray", "#24242B"],
    ["Electric Rose", "#FF3D81", "Dark Sapphire", "#162B50"],
    ["Acid Yellow", "#D4FF00", "Midnight Green", "#123A30"],
    ["Laser Cyan", "#00D9FF", "Deep Burgundy", "#441E30"],
    ["Neon Peach", "#FF9770", "Dark Violet", "#31203F"],
    ["Hyper Blue", "#246BFD", "Deep Brown", "#34251E"],
    ["Cyber Green", "#00E676", "Dark Slate", "#26343C"],
    ["Electric Magenta", "#F000B8", "Midnight Charcoal", "#1A1D24"],
    ["Plasma Orange", "#FF6D24", "Dark Ocean", "#12374A"],
    ["Neon Lavender", "#C77DFF", "Black Olive", "#252B20"],
    ["Laser Turquoise", "#00D5C0", "Dark Wine", "#3F1E2B"],
    ["Bright Lemon", "#EFFF00", "Deep Plum", "#3B2341"],
    ["Cyber Blue", "#00A3FF", "Dark Espresso", "#2A201C"],
    ["Neon Red", "#FF304F", "Deep Forest", "#173B2D"],
    ["Hyper Pink", "#FF65BD", "Dark Teal", "#123B40"],
    ["Electric Amber", "#FFC400", "Deep Indigo", "#22274A"],
    ["Laser Green", "#4DFF88", "Dark Maroon", "#421D2A"],
    ["Plasma Purple", "#B45EFF", "Charcoal Blue", "#202D3C"],
    ["Neon Aqua", "#00FFC6", "Dark Chocolate", "#33241E"],
    ["Digital Orange", "#FF8533", "Midnight Purple", "#251A39"],
    ["Electric Blue", "#2997FF", "Dark Moss", "#26392C"],
    ["Cyber Rose", "#FF477E", "Deep Sapphire", "#142C4A"],
    ["Hyper Cyan", "#00F5FF", "Dark Walnut", "#30251E"],
    ["Neon Gold", "#FFE600", "Dark Aubergine", "#332039"],
    ["Plasma Pink", "#F72585", "Dark Pine", "#173B30"],
    ["Laser Peach", "#FFAB91", "Midnight Blue", "#192944"],
    ["Electric Jade", "#00D68F", "Dark Crimson", "#491F30"],
    ["Cyber Lavender", "#B388FF", "Dark Steel", "#252D36"],
    ["Neon Coral", "#FF5E57", "Deep Teal", "#103E43"],
    ["Hyper Mint", "#00FFAB", "Dark Brown", "#33271F"],
    ["Plasma Yellow", "#F7FF00", "Dark Cobalt", "#1A2B50"],
    ["Digital Rose", "#FF6F91", "Black Forest", "#172E24"],
    ["Cotton Candy", "#FFB8D1", "Baby Blue", "#A7D8F0"],
    ["Bubblegum Pink", "#F7A8C9", "Soft Lilac", "#D9C4F0"],
    ["Powder Peach", "#FFD0B5", "Baby Mint", "#B8E8D5"],
    ["Pastel Lemon", "#FFF1A8", "Soft Periwinkle", "#BFC8EF"],
    ["Baby Lavender", "#D9C8F0", "Pale Coral", "#FFC5B5"],
    ["Soft Aqua", "#B9E9E5", "Pink Champagne", "#F2CED6"],
    ["Pastel Pistachio", "#D5E8B8", "Powder Rose", "#EBC3D0"],
    ["Baby Blue", "#B8DDF0", "Soft Apricot", "#F8D0B5"],
    ["Lilac Cream", "#E6D5F0", "Pale Mint", "#C8E8D7"],
    ["Pastel Peach", "#FFD5C2", "Baby Lavender", "#D8C8ED"],
    ["Soft Butter", "#FFF0B5", "Powder Blue", "#C5DDF0"],
    ["Pale Pink", "#F6CEDB", "Mint Cream", "#D0F0E2"],
    ["Baby Coral", "#F7B9AC", "Soft Lilac", "#D9C9E8"],
    ["Pastel Cyan", "#C2E8ED", "Rose Milk", "#F3D1DB"],
    ["Pale Apricot", "#F9D9B9", "Baby Sage", "#C8DDBD"],
    ["Soft Orchid", "#E8C6E8", "Buttercream", "#F8EDC2"],
    ["Powder Mint", "#C6EADB", "Pastel Rose", "#EBC6D0"],
    ["Baby Yellow", "#FFF2C2", "Pale Aqua", "#C8EAE8"],
    ["Cotton Pink", "#F5C8D7", "Sky Lavender", "#C8CFF0"],
    ["Pastel Peach", "#F5C9B5", "Soft Cyan", "#C7E8EA"],
    ["Pale Rose", "#F3CED5", "Mint Blue", "#BCE1DD"],
    ["Soft Lilac", "#DCCBF0", "Peach Cream", "#F7DCC6"],
    ["Baby Sage", "#D5E6C9", "Pink Cloud", "#F3D0DE"],
    ["Pastel Blue", "#C2D9F0", "Pale Lemon", "#F7EEC1"],
    ["Rose Milk", "#F2D2D9", "Lavender Mist", "#DED5EF"],
    ["Soft Apricot", "#F6D2BD", "Mint Frost", "#CBE9DB"],
    ["Pale Periwinkle", "#C8D0EF", "Cotton Cream", "#F4E7D2"],
    ["Baby Mint", "#C3E8D8", "Powder Lavender", "#DDD1EC"],
    ["Soft Peach", "#F8D5C3", "Pale Pistachio", "#DCE8C7"],
    ["Pastel Rose", "#EFC5D0", "Icy Blue", "#C8E2F0"],
    ["Cotton Lavender", "#E3D4F1", "Baby Yellow", "#F7EBC0"],
    ["Pale Coral", "#F3C4B9", "Soft Mint", "#CDE9DB"],
    ["Powder Blue", "#C7DDF0", "Pale Rose", "#F0D0D6"],
    ["Baby Peach", "#F7D2B9", "Lavender Cream", "#E4D9F0"],
    ["Pastel Mint", "#C9E9D8", "Soft Butter", "#F5E9BC"],
    ["Pink Frost", "#F5D6E2", "Pale Cyan", "#CDE9EB"],
    ["Soft Lilac", "#D9C9E9", "Baby Blue", "#C4DDF0"],
    ["Pale Sage", "#D5E2C9", "Powder Peach", "#F6D4C0"],
    ["Baby Rose", "#F2C9D2", "Soft Aqua", "#C6E7E4"],
    ["Lavender Pink", "#E6D0E9", "Mint Cream", "#D2EBDD"],
    ["Pale Lemon", "#F5EDC0", "Soft Coral", "#F4C9BF"],
    ["Cotton Blue", "#C7DDF0", "Pale Apricot", "#F5D9C5"],
    ["Pastel Violet", "#D8C8E9", "Baby Sage", "#D2E4C9"],
    ["Soft Rose", "#EFCBD5", "Powder Mint", "#C6E7D9"],
    ["Pale Aqua", "#C9E7E7", "Baby Peach", "#F6D3C1"],
    ["Pastel Lavender", "#DDD0EF", "Soft Butter", "#F5E8BE"],
    ["Powder Rose", "#F0D1D9", "Baby Blue", "#C4DDF0"],
    ["Mint Sorbet", "#D2EEDB", "Pale Lilac", "#E4D6EF"],
    ["Soft Peach", "#F5D5C2", "Pastel Cyan", "#C9E8EA"],
    ["Baby Pink", "#F5D1DC", "Lemon Cream", "#F5EDC4"],
    ["Crimson Velvet", "#8E3545", "Pale Champagne", "#E8D6B8"],
    ["Royal Sapphire", "#234E83", "Silver Pearl", "#D4DDE8"],
    ["Emerald Velvet", "#176B52", "Ivory Silk", "#F0E7D4"],
    ["Purple Velvet", "#674477", "Champagne Blush", "#E6C6C5"],
    ["Garnet Red", "#82394B", "Antique Gold", "#C7A76A"],
    ["Royal Teal", "#246B70", "Pearl White", "#E8E6DF"],
    ["Cobalt Velvet", "#294F87", "Warm Silver", "#D2D1CC"],
    ["Amethyst", "#76528B", "Champagne Cream", "#E8D9C3"],
    ["Burgundy Velvet", "#713344", "Pale Gold", "#D7BD82"],
    ["Emerald Jewel", "#17644C", "Soft Platinum", "#D8DDD8"],
    ["Ruby Red", "#A12D42", "Antique Ivory", "#F1E4D0"],
    ["Sapphire Blue", "#28568A", "Pale Silver", "#DCE0E4"],
    ["Jade Velvet", "#28735C", "Warm Champagne", "#EBDCC2"],
    ["Plum Velvet", "#71446D", "Soft Pearl", "#E9E2E8"],
    ["Royal Maroon", "#713448", "Antique Cream", "#E8D9C7"],
    ["Deep Turquoise", "#207B7B", "Pale Platinum", "#D7DFDE"],
    ["Imperial Blue", "#293D77", "Champagne Gold", "#D6C18B"],
    ["Ruby Wine", "#81344A", "Rose Silver", "#D9C4C7"],
    ["Forest Emerald", "#205A43", "Pearl Beige", "#E8DFD0"],
    ["Royal Amethyst", "#62447D", "Antique Silver", "#C9C6D0"],
    ["Crimson", "#C0394B", "Powder Blue", "#C8DCEB"],
    ["Cobalt", "#2457A7", "Pale Apricot", "#F2D0B6"],
    ["Emerald", "#15966A", "Soft Rose", "#EBC6CF"],
    ["Violet", "#8E44AD", "Pale Mint", "#D1E8DB"],
    ["Orange Peel", "#E67E22", "Light Aqua", "#C8E9E6"],
    ["Ruby", "#D7264D", "Soft Sage", "#CEDBC4"],
    ["Peacock", "#087F8C", "Pale Peach", "#F4D3BF"],
    ["Golden Yellow", "#E5B72C", "Dusty Indigo", "#697AAB"],
    ["Raspberry", "#C2185B", "Pale Cyan", "#C8E6EA"],
    ["Coral Red", "#E76F65", "Deep Teal", "#23636A"],
    ["Royal Blue", "#3155A4", "Butter Yellow", "#F4E4A9"],
    ["Jade", "#2B9A75", "Soft Lilac", "#DCCBE8"],
    ["Persimmon", "#D85B35", "Pale Blue", "#D2E3F0"],
    ["Magenta", "#B83280", "Soft Mint", "#C8E8D9"],
    ["Turquoise", "#2A9D9A", "Warm Ivory", "#F0E8D7"],
    ["Amber", "#D49A24", "Dusty Plum", "#91748D"],
    ["Vermilion", "#D94C3D", "Pale Sage", "#D1DCC7"],
    ["Cerulean", "#2980B9", "Soft Peach", "#F4D1BB"],
    ["Orchid", "#B65FA7", "Pale Gold", "#EADCA8"],
    ["Forest Green", "#31845B", "Dusty Rose", "#D8B0B4"],
    ["Scarlet", "#CF3F45", "Powder Mint", "#C7E4D6"],
    ["Ultramarine", "#3F51A5", "Soft Coral", "#EFC1B6"],
    ["Lime", "#9ABF35", "Dark Plum", "#51314E"],
    ["Fuchsia", "#D83C8B", "Pale Aqua", "#C9E8E4"],
    ["Tangerine", "#E98A32", "Dusty Blue", "#8DA8B7"],
    ["Teal", "#178A87", "Pale Rose", "#EFCFD4"],
    ["Burgundy", "#873B51", "Soft Lemon", "#F1E8B9"],
    ["Violet Blue", "#6255B5", "Pale Apricot", "#F2D1B7"],
    ["Poppy Red", "#E94B43", "Soft Mint", "#C9E8D9"],
    ["Peacock Green", "#287D73", "Pale Lavender", "#DED4EB"],
    ["Mango", "#E9A23B", "Dusty Violet", "#8A789E"],
    ["Raspberry Pink", "#D34E78", "Pale Pistachio", "#D9E4C3"],
    ["Ocean Blue", "#287A9B", "Soft Butter", "#F0E7B9"],
    ["Orchid Purple", "#9655A3", "Pale Peach", "#F3D2BD"],
    ["Jade Green", "#318A70", "Powder Rose", "#EAC8D1"],
    ["Coral Orange", "#E97C57", "Dusty Navy", "#52677F"],
    ["Amethyst Blue", "#655DA8", "Pale Mint", "#D1E9DA"],
    ["Marigold", "#D9A326", "Soft Lilac", "#DCD1E9"],
    ["Cherry Red", "#C9364B", "Pale Cyan", "#CBE7E8"],
    ["Lagoon", "#318B89", "Soft Apricot", "#F1D4BD"],
    ["Chalk White", "#F3F2ED", "Graphite", "#30343A"],
    ["Warm Porcelain", "#F2EAE0", "Deep Espresso", "#342820"],
    ["Cloud White", "#EEF1F2", "Midnight Navy", "#1D2D44"],
    ["Ivory Paper", "#F5F0E5", "Forest Shadow", "#294638"],
    ["Soft Pearl", "#EAE8E4", "Deep Plum", "#443149"],
    ["Cotton White", "#F7F5F0", "Dark Teal", "#1D4144"],
    ["Pale Stone", "#E2DFD7", "Charcoal Blue", "#303C4A"],
    ["Antique White", "#EFE4D3", "Deep Burgundy", "#512B3A"],
    ["Moon White", "#F0F0EC", "Dark Olive", "#3B422D"],
    ["Linen White", "#F1EBDD", "Midnight Green", "#193B32"],
    ["Frost Gray", "#E5E9EC", "Deep Sapphire", "#233A5B"],
    ["Porcelain Beige", "#EEE4D7", "Dark Mahogany", "#482D25"],
    ["Snow Cream", "#F7F4EA", "Deep Emerald", "#194E3D"],
    ["Pale Limestone", "#DEDCD4", "Deep Indigo", "#2D3152"],
    ["Cloud Cream", "#F3EDE4", "Dark Wine", "#4A2935"],
    ["Soft White", "#F5F5F2", "Dark Copper", "#51382D"],
    ["Mist White", "#E9EEF0", "Deep Pine", "#1D4435"],
    ["Warm Chalk", "#F1E8D8", "Midnight Violet", "#332747"],
    ["Pale Ivory", "#F4EEDC", "Deep Ocean", "#1C4254"],
    ["Porcelain Gray", "#E4E7E8", "Dark Cocoa", "#40312A"],
    ["Soft Linen", "#F0E9DB", "Deep Teal", "#19474B"],
    ["White Sand", "#F3EBDD", "Charcoal Green", "#303C32"],
    ["Pale Fog", "#E8ECEC", "Dark Garnet", "#512936"],
    ["Warm Pearl", "#E9E2D5", "Deep Cobalt", "#263E64"],
    ["Snow Linen", "#F6F2E8", "Dark Walnut", "#3D2B22"],
    ["Cloud Beige", "#E8DFD0", "Deep Spruce", "#1D4439"],
    ["Frost Pearl", "#E9EEF0", "Dark Aubergine", "#3D2942"],
    ["Ivory Mist", "#F2EBDC", "Deep Marine", "#193B50"],
    ["Chalk Beige", "#E9E1D5", "Dark Burgundy", "#4D2937"],
    ["Soft Porcelain", "#F4F0EA", "Deep Moss", "#354532"],
    ["Pale Silver", "#E1E5E8", "Dark Indigo", "#282B4D"],
    ["Antique Linen", "#E9DDC9", "Dark Forest", "#1E4432"],
    ["Snow Pearl", "#F2F3F0", "Deep Mahogany", "#44291F"],
    ["Warm White", "#F4EDE1", "Midnight Teal", "#143D40"],
    ["Pale Cloud", "#E8EAEB", "Dark Plum", "#422D43"],
    ["Cotton Cream", "#F5EBDD", "Deep Slate", "#303E4B"],
    ["Moonstone White", "#E7E9E6", "Dark Olive", "#3A402B"],
    ["Soft Ivory", "#F0E7D9", "Deep Wine", "#4B2835"],
    ["Mist Cream", "#EDE9E0", "Dark Pine", "#1A4133"],
    ["Pale Porcelain", "#E8E4DC", "Midnight Blue", "#1D3150"],
    ["Rose Gold", "#B76E79", "Midnight Navy", "#1A2941"],
    ["Champagne", "#D9BE91", "Deep Plum", "#3C2942"],
    ["Copper", "#B87345", "Dark Emerald", "#173D32"],
    ["Antique Brass", "#A88C52", "Deep Burgundy", "#462633"],
    ["Platinum", "#C8CDD2", "Obsidian", "#1B1D22"],
    ["Bronze", "#A8784E", "Midnight Blue", "#1D304A"],
    ["Pewter", "#9EA5AA", "Dark Teal", "#183E43"],
    ["Copper Rose", "#BD8178", "Deep Indigo", "#292A4B"],
    ["Silver", "#BFC5CC", "Dark Forest", "#1C3B30"],
    ["Antique Gold", "#BEA166", "Deep Sapphire", "#192E4D"],
    ["Rose Bronze", "#A87977", "Dark Walnut", "#392A24"],
    ["Brushed Steel", "#9CA8B2", "Deep Aubergine", "#39273E"],
    ["Burnished Gold", "#A88B4B", "Midnight Green", "#173A32"],
    ["Pale Copper", "#C38B6B", "Dark Slate", "#2A3540"],
    ["Silver Pearl", "#C6CBD0", "Dark Wine", "#472B38"],
    ["Old Brass", "#9D854D", "Deep Teal", "#174448"],
    ["Antique Silver", "#AEB4BA", "Deep Plum", "#3B2A42"],
    ["Rose Champagne", "#D0A59B", "Dark Cobalt", "#23375A"],
    ["Bronze Gold", "#A78350", "Deep Pine", "#1C3F31"],
    ["Platinum Gray", "#BFC4C8", "Dark Mahogany", "#422B24"],
    ["Copper Penny", "#B56F4A", "Midnight Violet", "#30243F"],
    ["Brushed Nickel", "#A8B0B5", "Dark Emerald", "#174435"],
    ["Champagne Gold", "#D3BC8D", "Deep Maroon", "#472535"],
    ["Pewter Silver", "#A5ADB2", "Dark Ocean", "#193A4D"],
    ["Rose Metal", "#B98285", "Deep Forest", "#203F31"],
    ["Antique Bronze", "#9E7955", "Dark Sapphire", "#1C3353"],
    ["Soft Platinum", "#C7CDD0", "Deep Aubergine", "#38253E"],
    ["Warm Brass", "#AD9258", "Dark Teal", "#193F43"],
    ["Copper Gold", "#B88956", "Midnight Charcoal", "#25282D"],
    ["Silver Mist", "#C1C8CD", "Deep Burgundy", "#482735"],
    ["Pale Rose Gold", "#D2A9A0", "Dark Pine", "#1D3B30"],
    ["Old Copper", "#A76C50", "Deep Indigo", "#252C4B"],
    ["Antique Platinum", "#BEC2C5", "Dark Olive", "#333A2A"],
    ["Bronze Rose", "#B27D78", "Midnight Green", "#183B32"],
    ["Brushed Champagne", "#CDBA91", "Deep Plum", "#3B2942"],
    ["Gunmetal Silver", "#929DA5", "Dark Walnut", "#392A24"],
    ["Copper Blush", "#C08B7A", "Deep Teal", "#173F42"],
    ["Antique Pewter", "#9BA4A6", "Dark Wine", "#482D39"],
    ["Muted Gold", "#B9A16D", "Dark Forest", "#1B4031"],
    ["Rose Silver", "#C6B7B9", "Midnight Blue", "#1B2D49"],
    ["Desert Ochre", "#C18B43", "Deep Forest", "#244435"],
    ["Burnt Clay", "#A85F45", "Pale Sage", "#D8DFC9"],
    ["Canyon Brown", "#8B5944", "Soft Turquoise", "#B9DEDA"],
    ["Dune Beige", "#D4B991", "Dark Teal", "#21464B"],
    ["Rust Orange", "#B65C35", "Pale Blue", "#D0E1E9"],
    ["Earthy Olive", "#77774B", "Rose Beige", "#DCC5B6"],
    ["Canyon Rose", "#B97A72", "Dark Moss", "#3F5039"],
    ["Dry Grass", "#A69A68", "Deep Plum", "#493343"],
    ["Desert Stone", "#B49C80", "Midnight Blue", "#273B52"],
    ["Burnt Amber", "#C07832", "Sage Gray", "#A7B19A"],
    ["Terracotta Earth", "#B96F53", "Pale Mint", "#D1E5D8"],
    ["Sand Dune", "#D8C5A5", "Forest Green", "#315640"],
    ["Clay Brown", "#93634C", "Powder Lavender", "#D9D0E3"],
    ["Desert Rose", "#C48C82", "Dark Olive", "#454831"],
    ["Ochre Gold", "#C19543", "Deep Navy", "#283A53"],
    ["Warm Taupe", "#A18C78", "Pine Green", "#315344"],
    ["Burnt Sienna", "#A65D42", "Pale Cream", "#EDE1CA"],
    ["Canyon Sand", "#D0B18C", "Dark Burgundy", "#58313D"],
    ["Earthy Copper", "#AC704E", "Sage Mint", "#C7D8C5"],
    ["Desert Moss", "#85835E", "Warm Blush", "#E5C5BD"],
    ["Golden Clay", "#C2924E", "Deep Slate", "#35434C"],
    ["Rustic Rose", "#B77C7B", "Dark Forest", "#294735"],
    ["Dried Fern", "#89906B", "Burnt Umber", "#754B36"],
    ["Sandstone Pink", "#D1A58E", "Deep Teal", "#275358"],
    ["Canyon Ochre", "#B77C35", "Pale Sage", "#D7DDC5"],
    ["Dusty Earth", "#9D846C", "Deep Indigo", "#343B5A"],
    ["Red Clay", "#A9553D", "Pale Aqua", "#C7E2DE"],
    ["Golden Dune", "#D0AA6F", "Dark Spruce", "#29493D"],
    ["Earth Brown", "#805B43", "Pale Rose", "#E6CCCA"],
    ["Muted Terracotta", "#B87961", "Deep Blue Gray", "#3D5363"],
    ["Dry Sage", "#929A7A", "Dark Mahogany", "#4A3027"],
    ["Desert Copper", "#B97851", "Pale Lavender", "#DDD4E8"],
    ["Sandstone Gray", "#A89A87", "Deep Emerald", "#275343"],
    ["Warm Clay", "#C18B70", "Midnight Blue", "#263951"],
    ["Rustic Olive", "#858052", "Pale Peach", "#EBD0BA"],
    ["Burnt Walnut", "#754D39", "Soft Mint", "#C9E0D2"],
    ["Earthy Coral", "#C17A68", "Deep Pine", "#2C4A3A"],
    ["Dune Gold", "#C6A56B", "Dark Plum", "#493248"],
    ["Canyon Taupe", "#A48B79", "Deep Ocean", "#244A5A"],
    ["Rusted Copper", "#A96546", "Pale Pistachio", "#D7DFC0"],
    ["Moonstone Blue", "#8BA9C2", "Dark Amethyst", "#3D3151"],
    ["Celestial Pink", "#DDA9B9", "Midnight Teal", "#173D42"],
    ["Nebula Purple", "#78649A", "Pale Stardust", "#E5DCEB"],
    ["Cosmic Navy", "#1B2A49", "Solar Peach", "#F2C5A8"],
    ["Aurora Teal", "#3B8884", "Moonlight Gray", "#D9E1E5"],
    ["Stardust Violet", "#A28DB5", "Deep Space", "#20223A"],
    ["Lunar Silver", "#C5CFD7", "Cosmic Burgundy", "#482D43"],
    ["Meteor Brown", "#6D5147", "Aurora Mint", "#C1E3D8"],
    ["Galaxy Blue", "#3B5B8A", "Pale Comet", "#E2E4EC"],
    ["Solar Rose", "#CE8796", "Deep Cosmos", "#24243A"],
    ["Nebula Teal", "#367D83", "Lunar Cream", "#EDE3D1"],
    ["Cosmic Plum", "#61466F", "Stardust Blue", "#B9C9DE"],
    ["Aurora Green", "#4B8A6B", "Space Charcoal", "#292F39"],
    ["Moonlight Lavender", "#C8BFDD", "Deep Sapphire", "#263A62"],
    ["Solar Gold", "#C99E43", "Midnight Violet", "#322747"],
    ["Galaxy Rose", "#B97991", "Deep Forest", "#1D4536"],
    ["Celestial Gray", "#A4B1BF", "Cosmic Teal", "#1E454B"],
    ["Nebula Peach", "#D8A18B", "Midnight Blue", "#1E3152"],
    ["Stardust Mint", "#B8D9CC", "Dark Aubergine", "#3B2A43"],
    ["Lunar Coral", "#D98D7E", "Deep Indigo", "#2D3153"],
    ["Cosmic Sage", "#829B8A", "Space Burgundy", "#4C2B3C"],
    ["Aurora Lavender", "#A89BC6", "Dark Ocean", "#183D50"],
    ["Meteor Silver", "#AEB8C4", "Deep Plum", "#402A44"],
    ["Celestial Gold", "#D0B36E", "Midnight Green", "#173D35"],
    ["Solar Cyan", "#7EC8D0", "Deep Charcoal", "#272E39"],
    ["Galaxy Peach", "#E3B49D", "Cosmic Blue", "#253D5C"],
    ["Nebula Moss", "#77917C", "Starfield Purple", "#3C304F"],
    ["Moonstone Rose", "#D1A3AA", "Deep Teal", "#19464A"],
    ["Cosmic Mint", "#9ECDBF", "Dark Sapphire", "#20375A"],
    ["Lunar Violet", "#9184B4", "Space Brown", "#3E302A"],
    ["Aurora Blue", "#648EAD", "Midnight Rose", "#462D3D"],
    ["Stardust Coral", "#D79A8C", "Deep Forest", "#244737"],
    ["Celestial Teal", "#498B8B", "Pale Moon", "#E8E4D8"],
    ["Nebula Gray", "#8995A6", "Dark Wine", "#482A39"],
    ["Solar Lavender", "#C2A9D3", "Cosmic Brown", "#49352D"],
    ["Galaxy Emerald", "#3D8066", "Lunar Pink", "#E8C8D3"],
    ["Moonstone Gold", "#D3C18D", "Deep Violet", "#3C2C4B"],
    ["Starfield Blue", "#54728E", "Pale Aurora", "#D5E7E1"],
    ["Cosmic Rose", "#B57B8B", "Midnight Pine", "#1C3D34"],
    ["Deep Nebula", "#292743", "Stardust Champagne", "#E7D6BE"],
    ["Ink Black", "#171923", "Arctic White", "#E8F0F5"],
    ["Midnight Navy", "#17263F", "Pale Lemon", "#F2E8B5"],
    ["Dark Emerald", "#153D32", "Powder Pink", "#EFCBD5"],
    ["Deep Plum", "#38223E", "Pale Mint", "#D0E8DC"],
    ["Charcoal", "#292E34", "Soft Peach", "#F2D2BD"],
    ["Deep Teal", "#153F45", "Pale Lavender", "#DED4ED"],
    ["Dark Burgundy", "#4A2332", "Pale Aqua", "#CBE6E4"],
    ["Graphite Blue", "#283A4D", "Pale Apricot", "#F2D5BD"],
    ["Dark Pine", "#1C3D30", "Pale Rose", "#EBD0D4"],
    ["Midnight Violet", "#302442", "Soft Butter", "#F0E5B9"],
    ["Deep Chocolate", "#38271F", "Pale Celadon", "#D4E5D2"],
    ["Dark Sapphire", "#1C3455", "Rose Mist", "#E9CDD3"],
    ["Dark Olive", "#343B27", "Soft Cyan", "#D0E8E8"],
    ["Black Cherry", "#3E1E2B", "Pale Sand", "#E8D6BD"],
    ["Deep Slate", "#293743", "Soft Coral", "#F0C7BA"],
    ["Midnight Green", "#143B32", "Pale Lilac", "#DFD4E9"],
    ["Dark Mahogany", "#442820", "Mint Cream", "#D4E8D9"],
    ["Dark Heather", "#423147", "Pale Apricot", "#F2D7C1"],
    ["Charcoal Teal", "#233A3D", "Pale Rosewater", "#EBD2D3"],
    ["Deep Indigo", "#24294D", "Vanilla Mist", "#F0E6D1"],
    ["Dark Copper", "#593729", "Frost Blue", "#D4E5F1"],
    ["Deep Forest", "#1D4030", "Soft Lavender", "#E1D8EE"],
    ["Midnight Gray", "#292E37", "Pale Peach", "#F0D4C1"],
    ["Dark Maroon", "#4A2433", "Mint Frost", "#D2E9DF"],
    ["Deep Ocean", "#153D52", "Soft Rose", "#ECCFD3"],
    ["Black Plum", "#33233A", "Pale Sage", "#D6E3CE"],
    ["Dark Walnut", "#3D2B23", "Pale Cyan", "#CFE8E9"],
    ["Deep Jade", "#194A3D", "Warm Ivory", "#F0E7D6"],
    ["Dark Cobalt", "#1E345B", "Soft Apricot", "#F0D5BF"],
    ["Midnight Moss", "#2B3B2D", "Pale Lilac", "#E0D7EB"],
    ["Deep Wine", "#4B2738", "Frost Mint", "#D1E9DF"],
    ["Dark Steel", "#313A43", "Pale Butter", "#F0E8BC"],
    ["Dark Redwood", "#4D2D28", "Soft Aqua", "#D0E8E5"],
    ["Deep Spruce", "#183E36", "Rosewater", "#EACDD1"],
    ["Midnight Charcoal", "#22262E", "Pale Gold", "#E8D9A9"],
    ["Dark Amethyst", "#3A2A4A", "Soft Peach", "#F1D3C2"],
    ["Deep Petrol", "#163E48", "Pale Rose", "#EBD0D5"],
    ["Black Olive", "#292E22", "Frost Lavender", "#DED9EF"],
    ["Dark Mulberry", "#48263D", "Pale Mint", "#D3E9DD"],
    ["Deep Graphite", "#292F35", "Warm Cream", "#F0E7D6"],
    ["Coral Reef", "#FF8066", "Deep Ocean", "#153B50"],
    ["Tropical Mint", "#6FD7B5", "Midnight Plum", "#34213D"],
    ["Mango Orange", "#FFA34D", "Deep Teal", "#164B50"],
    ["Flamingo Pink", "#F47C91", "Dark Forest", "#214332"],
    ["Caribbean Aqua", "#50C8C2", "Deep Burgundy", "#51283A"],
    ["Sunburst Yellow", "#F9D342", "Dark Indigo", "#292D55"],
    ["Hibiscus Red", "#D94B62", "Tropical Green", "#277B58"],
    ["Lagoon Blue", "#36A6C8", "Warm Coral", "#F28A76"],
    ["Papaya Pink", "#F7A58B", "Deep Sapphire", "#1D3760"],
    ["Island Green", "#37A77B", "Sunset Rose", "#EBA0A0"],
    ["Tropical Turquoise", "#26B7AE", "Burnt Orange", "#C65C32"],
    ["Mango Cream", "#F6C46A", "Deep Plum", "#482B48"],
    ["Hibiscus", "#E75D80", "Sea Glass", "#A8DCD3"],
    ["Palm Green", "#347B58", "Coral Sand", "#F2B69C"],
    ["Ocean Cyan", "#28A9C5", "Sunset Orange", "#E87945"],
    ["Guava Pink", "#F28C9D", "Deep Teal", "#1C5557"],
    ["Pineapple Gold", "#F5C84C", "Tropical Navy", "#203C58"],
    ["Seafoam Green", "#75CBB3", "Watermelon Red", "#E65B66"],
    ["Sunset Coral", "#F18B72", "Caribbean Blue", "#298DA8"],
    ["Tropical Orchid", "#C46DB2", "Palm Shadow", "#274B3D"],
    ["Island Peach", "#FFB58D", "Deep Ocean Green", "#15504B"],
    ["Lagoon Mint", "#72D5C3", "Hibiscus Purple", "#753C76"],
    ["Papaya Orange", "#F18B43", "Sea Glass", "#B4DED4"],
    ["Coral Pink", "#F58B91", "Deep Lagoon", "#17535B"],
    ["Mango Yellow", "#F5C45D", "Tropical Plum", "#57334F"],
    ["Caribbean Green", "#27A68A", "Warm Sand", "#EBD0A6"],
    ["Sunset Magenta", "#D94F83", "Ocean Slate", "#31566A"],
    ["Island Turquoise", "#46BEB6", "Burnt Sienna", "#A95E43"],
    ["Guava Coral", "#EE8B7B", "Deep Forest", "#20523C"],
    ["Tropical Sky", "#66C2DD", "Sunset Rose", "#D98991"],
    ["Palm Shadow", "#315B48", "Golden Papaya", "#F0B64F"],
    ["Ocean Breeze", "#75C6D1", "Dark Cherry", "#652D42"],
    ["Hibiscus Coral", "#E77C73", "Lagoon Green", "#3B8C7B"],
    ["Island Gold", "#E9B85B", "Midnight Teal", "#17444B"],
    ["Sea Glass", "#A4D9D0", "Deep Raspberry", "#9A3E60"],
    ["Tropical Rose", "#EBA1A8", "Dark Cobalt", "#244C72"],
    ["Coconut Cream", "#F1E1C8", "Palm Green", "#39765B"],
    ["Coral Sunset", "#F28A68", "Ocean Navy", "#1B3956"],
    ["Mango Pink", "#F5A3A0", "Deep Jade", "#1B5A4B"],
    ["Lagoon Teal", "#2D9D9B", "Pale Papaya", "#F4D1A8"],
    ["Monochrome Graphite", "#343A40", "Silver Gray", "#BFC5CC"],
    ["Slate Charcoal", "#303943", "Pale Slate", "#C9D2DA"],
    ["Ink Blue", "#26364D", "Steel Blue", "#91A7BC"],
    ["Deep Navy", "#192D46", "Powder Navy", "#B5C4D5"],
    ["Forest Shadow", "#243A31", "Sage Gray", "#A8B9A7"],
    ["Dark Emerald", "#194738", "Soft Emerald", "#A4C8B5"],
    ["Deep Teal", "#16464A", "Pale Teal", "#A6CECB"],
    ["Midnight Purple", "#352A46", "Lavender Gray", "#BEB4CB"],
    ["Deep Plum", "#482F46", "Dusty Mauve", "#BCA5B9"],
    ["Dark Burgundy", "#542D3B", "Pale Wine", "#D0A7B2"],
    ["Espresso", "#382B24", "Mushroom Beige", "#B8A99A"],
    ["Dark Cocoa", "#49342C", "Cocoa Cream", "#D4BCA9"],
    ["Deep Olive", "#42452D", "Soft Olive", "#B6BA91"],
    ["Dark Moss", "#354A39", "Pale Moss", "#B8C8AD"],
    ["Deep Cobalt", "#233F73", "Powder Cobalt", "#A8BDE0"],
    ["Dark Sapphire", "#1F385D", "Soft Sapphire", "#9EB5D1"],
    ["Deep Violet", "#45335D", "Pale Violet", "#C4B6DA"],
    ["Dark Heather", "#534258", "Heather Gray", "#C2B5C7"],
    ["Deep Copper", "#70452F", "Soft Copper", "#C69B7F"],
    ["Dark Bronze", "#55452F", "Pale Bronze", "#C8B58A"],
    ["Charcoal Gray", "#2D3238", "Cloud Gray", "#BFC7CD"],
    ["Iron Blue", "#344A5B", "Mist Blue", "#B8CBD7"],
    ["Midnight Green", "#193C35", "Pale Green", "#B5D0C2"],
    ["Deep Pine", "#244638", "Sage Mist", "#B5C8B6"],
    ["Dark Teal", "#1B4849", "Seafoam Gray", "#B1CECA"],
    ["Deep Rose", "#6A3A4B", "Pale Rose", "#D5B6BD"],
    ["Dark Raspberry", "#743A55", "Muted Pink", "#D3A9BA"],
    ["Dark Terracotta", "#754734", "Soft Clay", "#D0A58F"],
    ["Deep Walnut", "#47342B", "Pale Walnut", "#C8B6A7"],
    ["Dark Mahogany", "#502F27", "Warm Taupe", "#C5AA99"],
    ["Midnight Indigo", "#242D55", "Misty Indigo", "#AAB3D2"],
    ["Dark Periwinkle", "#414B79", "Pale Periwinkle", "#C0C9E1"],
    ["Deep Amethyst", "#503D68", "Soft Amethyst", "#C4B5D4"],
    ["Dark Orchid", "#67436D", "Pale Orchid", "#D4B8D7"],
    ["Deep Jade", "#1F5847", "Pale Jade", "#B3D5C5"],
    ["Dark Turquoise", "#176B70", "Pale Turquoise", "#ACD8D6"],
    ["Deep Ocean", "#174C68", "Pale Ocean", "#AFCBD8"],
    ["Dark Cerulean", "#28617C", "Soft Cerulean", "#B5D2DE"],
    ["Deep Sienna", "#70432F", "Pale Sienna", "#D1AB92"],
    ["Dark Rust", "#81432E", "Soft Rust", "#D3A18A"],
    ["Deep Ochre", "#80602C", "Pale Ochre", "#D8C18C"],
    ["Dark Mustard", "#79632B", "Soft Mustard", "#D7C48D"],
    ["Deep Sage", "#536347", "Pale Sage", "#C1CEAD"],
    ["Dark Fern", "#3E5B43", "Soft Fern", "#B4C9B1"],
    ["Dark Steel", "#424B54", "Pale Steel", "#C1CBD2"],
    ["Deep Pewter", "#515C62", "Soft Pewter", "#C3CBCE"],
    ["Dark Lilac", "#5A4A71", "Pale Lilac", "#C9BEDB"],
    ["Deep Lavender", "#63577C", "Soft Lavender", "#CEC5DF"],
    ["Dark Rosewood", "#68424C", "Pale Rosewood", "#D1ADB3"],
    ["Deep Coral", "#9A5148", "Pale Coral", "#E2B8AE"],
    ["Dark Sand", "#76614C", "Pale Sand", "#D7C4A9"],
    ["Deep Taupe", "#675B50", "Soft Taupe", "#C9BCAF"],
    ["Dark Blue Gray", "#344454", "Pale Blue Gray", "#B8C7D3"],
    ["Deep Storm", "#3D4D59", "Soft Storm", "#B6C5CF"],
    ["Dark Eucalyptus", "#3C6257", "Pale Eucalyptus", "#B6D0C4"],
    ["Deep Laurel", "#385D4C", "Pale Laurel", "#B5CDBB"],
    ["Dark Berry", "#693C55", "Pale Berry", "#D1B0C2"],
    ["Deep Mulberry", "#653B60", "Pale Mulberry", "#D0B4CF"],
    ["Dark Copper Rose", "#86534D", "Pale Copper Rose", "#D8B6AE"],
    ["Midnight Obsidian", "#17191F", "Moonstone Silver", "#C9CED5"]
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

  function buildRandomThemeVars(pair, isDark) {
    const [, hex1, , hex2] = pair;
    const lum1 = getLuminance(hex1);
    const lum2 = getLuminance(hex2);
    const darkHex = lum1 <= lum2 ? hex1 : hex2;
    const lightHex = lum1 <= lum2 ? hex2 : hex1;

    const [dH, dS, dL] = rgbToHsl(...hexToRgb(darkHex));
    const [lH, lS, lL] = rgbToHsl(...hexToRgb(lightHex));

    // Choose accent hue from the more saturated color (or dark hue shifted slightly if neutral)
    const accentHue = dS >= lS ? dH : lH;
    const isNearNeutral = Math.max(dS, lS) < 10;

    if (!isDark) {
      // LIGHT MODE (60-30-10)
      const paper = hslToHex(lH, clamp(lS, 0, 28), clamp(Math.max(lL, 92), 92, 96));
      const surface = mixHex(paper, '#FFFFFF', 0.58);
      const recess = hslToHex(lH, clamp(lS * 0.9, 0, 32), clamp(Math.min(lL, 86), 80, 88));

      const secBaseL = clamp(Math.min(dL, 32), 18, 34);
      const secBaseS = isNearNeutral ? clamp(dS, 0, 12) : clamp(dS, 24, 72);
      const secondary = hslToHex(dH, secBaseS, secBaseL);
      const secondaryHover = hslToHex(dH, clamp(secBaseS + 6, 0, 78), clamp(secBaseL + 11, 26, 48));
      const secondaryDark = hslToHex(dH, clamp(secBaseS + 4, 0, 78), clamp(secBaseL - 10, 8, 22));

      const accHue = isNearNeutral ? accentHue : ((accentHue + 38) % 360);
      const accSat = isNearNeutral ? 14 : clamp(Math.max(dS, lS) * 0.78, 42, 76);
      const accent = hslToHex(accHue, accSat, 46);
      const accentHover = hslToHex(accHue, clamp(accSat + 6, 0, 82), 55);
      const accentDark = hslToHex(accHue, clamp(accSat + 4, 0, 82), 33);
      let accentText = hslToHex(accHue, clamp(accSat + 4, 0, 82), 31);
      if (getContrastRatio(paper, accentText) < 4.5) {
        accentText = pickReadableText(paper, '#FFFFFF', '#111011');
      }

      const heading = hslToHex(dH, clamp(dS * 0.3, 0, 18), 8);
      const ink = hslToHex(dH, clamp(dS * 0.25, 0, 14), 16);
      const muted = hslToHex(dH, clamp(dS * 0.2, 0, 14), 36);

      const onSecondary = pickReadableText(secondary, surface, '#111011');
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

    // DARK MODE (60-30-10)
    const paper = hslToHex(dH, clamp(dS * 0.45, 0, 26), 8);
    const surface = hslToHex(dH, clamp(dS * 0.42, 0, 28), 14);
    const recess = hslToHex(dH, clamp(dS * 0.45, 0, 28), 4);

    const secBaseS = isNearNeutral ? clamp(dS, 0, 14) : clamp(dS * 0.95, 32, 74);
    const secondary = hslToHex(dH, secBaseS, 42);
    const secondaryHover = hslToHex(dH, clamp(secBaseS + 8, 0, 82), 55);
    const secondaryDark = hslToHex(dH, clamp(secBaseS + 4, 0, 76), 27);

    const accHue = isNearNeutral ? accentHue : ((accentHue + 38) % 360);
    const accSat = isNearNeutral ? 16 : clamp(Math.max(dS, lS) * 0.85, 50, 84);
    const accent = hslToHex(accHue, accSat, 58);
    const accentHover = hslToHex(accHue, clamp(accSat + 6, 0, 90), 70);
    const accentDark = hslToHex(accHue, clamp(accSat + 4, 0, 82), 41);
    let accentText = hslToHex(accHue, clamp(accSat + 6, 0, 86), 66);
    if (getContrastRatio(paper, accentText) < 4.5) {
      accentText = pickReadableText(paper, '#F5F2EC', '#111011');
    }

    const heading = hslToHex(lH, clamp(lS * 0.55, 0, 32), 93);
    const ink = hslToHex(lH, clamp(lS * 0.45, 0, 28), 84);
    const muted = hslToHex(lH, clamp(lS * 0.25, 0, 18), 63);

    const onSecondary = pickReadableText(secondary, heading, '#111011');
    const onAccent = pickReadableText(accent, '#F5F2EC', '#111011');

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
      const [n1, h1, n2, h2] = activeRandomPalette;
      randomBtn.title = `${n1} (${h1}) × ${n2} (${h2})`;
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
