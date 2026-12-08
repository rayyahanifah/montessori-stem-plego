/* =====================================================================
       1. DATA STRUCTURE: PLEGO CURRICULUM v3.2 & APP STATE
       ===================================================================== */
const initialCurriculumItems = [
  // Level 0 Green (Preschool - PLEGO Blocks)
  {
    id: 'c-0-1',
    level: 'level-0',
    semester: 'Gasal',
    week: 1,
    bloom: 'Remembering',
    title_id: 'Misi Nusa Penida: Lampu Nelayan Otomatis',
    title_en: 'Mission Nusa Penida: Automatic Fisher Lamp',
    tools: 'Light Sensor, LED, Baki Kayu',
    elo: 'Peserta dapat menyebutkan bahwa teknologi terdiri dari komponen input dan output, serta mengelompokkan contoh benda sehari-hari.',
    domain: 'science',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_NusaPenida/view?embed',
    materials_id: ['Sensor Cahaya (LDR) Plego', 'Modul Lampu LED', 'Kabel Konektor Magnetik', 'Baki Kayu Kerja Future Skill', 'Kain Penutup Gelap'],
    materials_en: ['Plego Light Sensor (LDR)', 'LED Light Module', 'Magnetic Connecting Cables', 'Future Skill Wooden Tray', 'Dark Cover Cloth'],
    local_tips_id: 'Gunakan tempurung kelapa atau kain perca batik untuk mensimulasikan kondisi malam hari di atas perahu nelayan tradisional.',
    local_tips_en: 'Use coconut halves or local batik scraps to simulate night conditions on fisherman boats.',
    steps_id: [
      { phase: '1. Undangan (Invitation)', text: 'Ajak anak ke rak sains: "Kenzo, nelayan di Nusa Penida melaut saat gelap. Bagaimana jika lampu perahunya bisa menyala sendiri saat malam tiba?"' },
      { phase: '2. Demonstrasi (Demonstration)', text: 'Rangkai sensor cahaya dan LED di atas baki. Tutup sensor dengan telapak tangan secara perlahan, amati bersama anak bagaimana lampu LED menyala seketika.' },
      { phase: '3. Eksplorasi Mandiri (Child Work)', text: 'Beri kebebasan anak memilih benda penutup sensor: daun kering, kain, atau jari tangan tanpa interupsi.' }
    ],
    steps_en: [
      { phase: '1. Invitation', text: 'Invite child: "Fishermen set sail at night. Can our boat light turn on automatically when darkness falls?"' },
      { phase: '2. Demonstration', text: 'Connect light sensor and LED. Cover sensor with palm slowly, observe LED illuminating together.' },
      { phase: '3. Child Work', text: 'Grant full freedom for child to experiment covering sensor with leaves, fabric, or fingers.' }
    ],
    montessori_notes_id: 'Kontrol Kesalahan Visual: Lampu LED hanya menyala saat intensitas cahaya berkurang.',
    montessori_notes_en: 'Visual Control of Error: LED illuminates only when light is occluded.'
  },
  {
    id: 'c-0-2',
    level: 'level-0',
    semester: 'Gasal',
    week: 2,
    bloom: 'Remembering',
    title_id: 'Misi Wakatobi: Jejak Sang Peneliti Laut',
    title_en: 'Mission Wakatobi: Marine Explorer Trail',
    tools: 'Push Button, Tilt Sensor, LED',
    elo: 'Peserta dapat mengenal berbagai jenis input sederhana (tombol, sensor cahaya) dan mencocokkannya dengan output yang sesuai.',
    domain: 'science',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Wakatobi/view?embed',
    materials_id: ['Push Button Block', 'Tilt Sensor Block', 'LED Indicator', 'Baki Kayu'],
    materials_en: ['Push Button Block', 'Tilt Sensor Block', 'LED Indicator', 'Wooden Tray'],
    local_tips_id: 'Gunakan kerang laut dan pasir halus di atas baki untuk mensimulasikan ekosistem terumbu karang Wakatobi.',
    local_tips_en: 'Use sea shells and fine beach sand on the tray to simulate Wakatobi coral reefs.',
    steps_id: [
      { phase: '1. Undangan (Invitation)', text: 'Tunjukkan miniatur biota laut dan ajak anak menyalakan senter penjelajah bawah air.' },
      { phase: '2. Demonstrasi (Demonstration)', text: 'Tekan push button lembut dengan jari telunjuk (pincer grasp), tunjukkan lampu menyala.' },
      { phase: '3. Eksplorasi Mandiri (Child Work)', text: 'Anak mengeksplorasi perbedaan antara menekan tombol sesaat dan memiringkan tilt sensor.' }
    ],
    steps_en: [
      { phase: '1. Invitation', text: 'Display sea creatures and invite child to turn on the underwater explorer torch.' },
      { phase: '2. Demonstration', text: 'Press push button gently with index finger, demonstrating the light.' },
      { phase: '3. Child Work', text: 'Child freely compares momentary button presses with tilting the sensor.' }
    ],
    montessori_notes_id: 'Melatih koordinasi motorik halus pincer-grasp dan persepsi sebab-akibat langsung.',
    montessori_notes_en: 'Refines fine-motor pincer grasp and builds intuitive cause-and-effect perception.'
  },
  {
    id: 'c-0-3',
    level: 'level-0',
    semester: 'Gasal',
    week: 3,
    bloom: 'Remembering-Understanding',
    title_id: 'Misi Sulawesi Tengah: Tanggap Bencana Sinyal Siaga',
    title_en: 'Mission Central Sulawesi: Disaster Signal Simulation',
    tools: 'Tilt Sensor, Buzzer, LED',
    elo: 'Peserta dapat mengenal jenis output sederhana (LED, buzzer) dan menunjukkan cara kerja Tilt Sensor sebagai input.',
    domain: 'engineering',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Sulteng/view?embed'
  },
  {
    id: 'c-0-4',
    level: 'level-0',
    semester: 'Gasal',
    week: 4,
    bloom: 'Understanding',
    title_id: 'Misi Maumere: Terbang Seimbang',
    title_en: 'Mission Maumere: Balanced Flight',
    tools: 'Tilt Sensor, Buzzer, LED',
    elo: 'Peserta bereksplorasi mengganti-ganti jenis sensor pada rangkaian yang sama untuk mengamati output yang dipicu input berbeda.',
    domain: 'engineering',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Maumere/view?embed'
  },
  {
    id: 'c-0-5',
    level: 'level-0',
    semester: 'Gasal',
    week: 5,
    bloom: 'Applying',
    title_id: 'Misi Banjarmasin: Perahu Klotok',
    title_en: 'Mission Banjarmasin: Klotok Boat',
    tools: 'Push Button, Motor DC, Balok Kayu',
    elo: 'Peserta dapat mencoba menggunakan Motor DC sebagai aktuator yang menghasilkan gerak, dipicu oleh input tombol.',
    domain: 'engineering',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Banjarmasin/view?embed'
  },
  {
    id: 'c-0-6',
    level: 'level-0',
    semester: 'Gasal',
    week: 6,
    bloom: 'Applying',
    title_id: 'Misi NTB: Sistem Tambak Garam',
    title_en: 'Mission NTB: Solar Salt Pond System',
    tools: 'Sensor Cahaya, Motor DC',
    elo: 'Peserta dapat mengombinasikan Sensor Cahaya sebagai input dengan Motor DC sebagai output dalam satu rangkaian fungsional.',
    domain: 'science',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_NTB/view?embed'
  },
  {
    id: 'c-0-7',
    level: 'level-0',
    semester: 'Gasal',
    week: 7,
    bloom: 'Applying',
    title_id: 'Misi Kintamani: Delivery Bot',
    title_en: 'Mission Kintamani: Delivery Bot',
    tools: 'Motor DC, Switch Lock',
    elo: 'Peserta dapat merancang rangkaian dengan 2 Motor DC sebagai aktuator ganda yang menghasilkan gerak terkoordinasi.',
    domain: 'technology',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Kintamani/view?embed'
  },
  {
    id: 'c-0-8',
    level: 'level-0',
    semester: 'Gasal',
    week: 8,
    bloom: 'Creating',
    title_id: 'Misi Biak: Inventors Challenge',
    title_en: 'Mission Biak: Inventors Challenge',
    tools: 'Kombinasi Komponen Bebas',
    elo: 'Peserta dapat merancang, menyelesaikan, dan mempresentasikan mini project berbasis PLEGO Blocks untuk memecahkan masalah sederhana.',
    domain: 'technology',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Biak/view?embed'
  },
  {
    id: 'c-0-9',
    level: 'level-0',
    semester: 'Genap',
    week: 1,
    bloom: 'Applying',
    title_id: 'Misi Sumba: Sentuhan Sang Penenun',
    title_en: 'Mission Sumba: Touch of Weaver',
    tools: 'Touch Sensor, LED',
    elo: 'Peserta dapat mencoba menggunakan Touch Sensor sebagai input untuk mengaktifkan output gerak dan cahaya.',
    domain: 'technology',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Sumba/view?embed'
  },
  {
    id: 'c-0-10',
    level: 'level-0',
    semester: 'Genap',
    week: 2,
    bloom: 'Applying',
    title_id: 'Misi Toraja: Pintu Tongkonan Otomatis',
    title_en: 'Mission Toraja: Automatic Tongkonan Door',
    tools: 'Touch Sensor, LED, Buzzer, Splitter',
    elo: 'Peserta dapat merancang rangkaian 1 input - 2 output menggunakan splitter.',
    domain: 'engineering',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Toraja/view?embed'
  },
  {
    id: 'c-0-11',
    level: 'level-0',
    semester: 'Genap',
    week: 3,
    bloom: 'Applying',
    title_id: 'Misi Ternate: Alarm Gudang Rempah',
    title_en: 'Mission Ternate: Spice Warehouse Alarm',
    tools: 'Sensor Cahaya, LED, Buzzer, Splitter',
    elo: 'Peserta dapat menggunakan kombinasi 2 output berbeda (LED + Buzzer) sebagai sistem peringatan ganda.',
    domain: 'science',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Ternate/view?embed'
  },
  {
    id: 'c-0-12',
    level: 'level-0',
    semester: 'Genap',
    week: 4,
    bloom: 'Understanding',
    title_id: 'Misi Ambon: Harmoni Logika Nada',
    title_en: 'Mission Ambon: Logic Harmony',
    tools: 'Push Button x2, Function Block, Buzzer',
    elo: 'Peserta dapat memahami konsep logika dasar AND/OR menggunakan Function Block.',
    domain: 'math',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_Ambon/view?embed'
  },

  // Level 1 Yellow (SD 1–3)
  {
    id: 'c-1-1',
    level: 'level-1',
    semester: 'Gasal',
    week: 1,
    bloom: 'Understanding',
    title_id: 'Misi Nusa Penida: Lampu Nelayan Otomatis',
    title_en: 'Mission Nusa Penida: Fisher Light',
    tools: 'Light Sensor, LED',
    elo: 'Peserta memahami konsep input dan output serta alur sinyal dalam teknologi sederhana.',
    domain: 'science',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_SD1/view?embed'
  },
  {
    id: 'c-1-4',
    level: 'level-1',
    semester: 'Gasal',
    week: 4,
    bloom: 'Applying',
    title_id: 'Misi Bunaken: Alarm Terumbu Karang',
    title_en: 'Mission Bunaken: Coral Reef Alarm',
    tools: 'Touch Sensor, NOT Gate, Buzzer',
    elo: 'Peserta dapat mencoba rangkaian sederhana dengan gerbang logika NOT.',
    domain: 'technology',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_SD4/view?embed'
  },

  // Level 2 Red (SD 4–5 AI)
  {
    id: 'c-2-13',
    level: 'level-2',
    semester: 'Genap',
    week: 1,
    bloom: 'Remembering',
    title_id: 'Misi Sikka: Kenali Suara Alam (Audio AI)',
    title_en: 'Mission Sikka: Nature Sound Classification',
    tools: 'Teachable Machine, Laptop/Mic',
    elo: 'Menyebutkan langkah dasar melatih model AI di Teachable Machine.',
    domain: 'technology',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_AI01/view?embed'
  },

  // Level 3 Blue (SMP)
  {
    id: 'c-3-1',
    level: 'level-3',
    semester: 'Gasal',
    week: 1,
    bloom: 'Remembering',
    title_id: 'ESP32 & Wokwi: Internal LED Blink',
    title_en: 'ESP32 & Wokwi: Internal LED Blink',
    tools: 'ESP32, Wokwi Simulator, C/C++',
    elo: 'Menyebutkan antarmuka dasar Arduino IDE/Wokwi dan menjalankan kode blink.',
    domain: 'technology',
    canva_url: 'https://www.canva.com/design/DAF8_Plego_ESP32/view?embed'
  }
];

const state = {
  lang: 'en',
  currentUser: null, // STRICTLY NULL AT STARTUP -> MUST START AT LOGIN
  currentView: 'dashboard',
  plannerLayout: 'week', // 'day' | 'week' | 'month'
  plannerDate: new Date(),
  plannerFilter: 'all', // 'all' (semua jadwal global) | 'mine' (jadwal saya)
  previewStudentId: null,
  selectedCurriculumLevel: 'level-0',
  selectedCurriculumSemester: 'all',
  curriculumSearch: '',
  curriculumData: [],
  selectedActivity: null,
  selectedStudentForObs: null,
  obsLevel: 'developing',
  students: [],
  allStudents: [],
  classes: [],
  activeClassId: null,
  observationsLog: [],
  observationStudentFilter: 'all',
  scheduleItems: [],
  databaseStatus: {
    curriculum: false,
    students: false,
    classes: false,
    tutors: false,
    schedule: false,
    observations: false,
  },
  databaseObservations: [],
  databaseObservationCount: null,
  databaseRecentObservationCount: null,
  showDocumentationPhotos: false, // Default OFF (mode hemat egress Supabase)
  obsAttendance: 'present', // 'present' | 'sick' | 'excused' | 'absent'
  showAllObsMissions: false, // If false, hide already observed missions for selected student
  reportSelectedSchool: 'azhari',
  reportSelectedStudentId: 'stu-aileen',
  reportSelectedTerm: 'Semester Gasal 2026/2027',
  schools: [],
  schoolAccounts: [],
  allStudentReports: [],
  schoolReports: {},
  schoolReportFilters: {
    schoolKey: 'early_step',
    classId: 'all',
    period: 'all',
    attention: 'all',
  },
};

const ADMIN_IDENTITIES = {
  'rayya@plego.com': 'Rayya',
  'busabil@plego.com': 'Bu Sabil',
  'mbaghina@plego.com': 'Mba Ghina',
};
// Demo credentials are public in this client; replace or disable before production.
const DEMO_ACCOUNTS = {
  admin: { email: 'mbaghina@plego.com', password: 'plego123' },
  tutor: { email: 'syifa@plego.com', password: 'plego123' },
  parent: { email: 'ortu.aileen@plego.com', password: 'plego123' },
};
const SCHEDULABLE_TUTOR_EMAILS = new Set([
  'tata@plego.com',
  'karin@plego.com',
  'rina@plego.com',
  'nadhiyaa@plego.com',
  'aca@plego.com',
  'syifa@plego.com',
  'alyana@plego.com',
  'devina@plego.com',
  'ai@plego.com',
  'oliv@plego.com',
  'rara@plego.com',
  'desti@plego.com',
  'astria@plego.com',
  'rayya@plego.com',
]);

function isAdminEmail(email) {
  const clean = String(email || '').toLowerCase().trim();
  const inIdentities = Object.prototype.hasOwnProperty.call(ADMIN_IDENTITIES, clean);
  const inDb = (state.admins || []).some(a => String(a.email || '').toLowerCase().trim() === clean);
  return inIdentities || inDb;
}

function isAdminUser() {
  return state.currentUser?.role === 'admin';
}

function getSelectableTutors() {
  const tutorsById = new Map();
  (state.tutors || []).forEach(tutor => {
    if (tutor && tutor.id && !tutorsById.has(tutor.id)) {
      tutorsById.set(tutor.id, tutor);
    }
  });
  return [...tutorsById.values()].sort((a, b) => (a.full_name || '').localeCompare(b.full_name || ''));
}

/* =====================================================================
   2. BILINGUAL DICTIONARY
   ===================================================================== */
const i18n = {
  id: {
    'story.sectionAria': 'Tentang Plego STEM Future Skills',
    'story.kicker': 'Belajar sambil bertumbuh',
    'story.titlePrefix': 'Setiap rasa ingin tahu adalah ',
    'story.titleHighlight': 'awal yang hebat.',
    'story.description': 'Ruang belajar STEM Future Skills yang membantu guru, sekolah, dan keluarga merayakan setiap penemuan kecil anak.',
    'story.sceneDiscover': 'Temukan',
    'story.sceneDiscoverSub': 'hal baru',
    'story.sceneGrow': 'Tumbuh',
    'story.sceneGrowSub': 'setiap hari',
    'story.hlMeaningful': 'Belajar bermakna',
    'story.hlMeaningfulSub': 'Berangkat dari rasa ingin tahu anak',
    'story.hlTogether': 'Tumbuh bersama',
    'story.hlTogetherSub': 'Guru dan keluarga dalam satu ruang',
    'login.subtitle': 'Future Skill STEM Platform · Masuk Akun Anda',
    'login.tagline': 'Growing minds that think, build and solve.',
    'login.email': 'Email Akun Terdaftar:',
    'login.password': 'Kata Sandi:',
    'login.reset': 'Lupa Sandi?',
    'login.btn': 'Masuk ke Ruang Kerja',
    'login.quickDemo': 'Akses Demo Cepat 1-Klik (Deteksi Peran Otomatis):',
    'login.demoAdmin': 'Admin',
    'login.demoTutor': 'Tutor',
    'login.demoParent': 'Ortu',
    'login.tabStaff': 'Pendidik / Staf',
    'login.tabParent': 'Portal Orang Tua',
    'login.parentPhone': 'Nomor Handphone (WhatsApp):',
    'login.parentPin': 'Kata Sandi:',
    'login.parentBtn': 'Masuk ke Portal Orang Tua',
    'login.identifier': 'Email atau Nomor Handphone',
    'login.identifierPlaceholder': 'mis. parent@email.com atau 08123456789',
    'login.identifierHelp': 'Gunakan email atau nomor HP yang terdaftar di sekolah anak Anda.',
    'login.forgotPassword': 'Lupa kata sandi?',
    'login.passwordPlaceholder': 'Masukkan kata sandi akun Anda',
    'login.signInBtn': 'Masuk ke Portal Orang Tua',
    'login.staffEmail': 'Email Staf Terdaftar',
    'login.staffSignInBtn': 'Masuk ke Ruang Pendidik',
    'login.demoTesting': 'Akun Pengujian Demo',
    'login.demoParentBtn': 'Orang Tua',
    'login.demoTutorBtn': 'Pendidik',
    'login.demoAdminBtn': 'Admin',
    'login.demoSchoolBtn': 'Sekolah',
    'nav.editProfile': 'Pengaturan Akun & Kata Sandi',
    'parentProfile.title': 'Pengaturan Akun & Kata Sandi Orang Tua',
    'parentProfile.subtitle': 'Perbarui nama profil, kontak, dan kata sandi Anda',
    'parentProfile.childLabel': 'Siswa / Anak Terhubung:',
    'parentProfile.nameLabel': 'Nama Lengkap Orang Tua / Wali:',
    'parentProfile.emailLabel': 'Alamat Email (Disarankan untuk Pemulihan):',
    'parentProfile.emailHelp': 'Menambahkan email memudahkan pemulihan kata sandi dan rangkuman belajar.',
    'parentProfile.phoneLabel': 'Nomor Handphone / WhatsApp:',
    'parentProfile.securityTitle': 'Ganti Kata Sandi (Opsional)',
    'parentProfile.securitySubtitle': 'Kosongkan jika tidak ingin mengubah kata sandi.',
    'parentProfile.currentPassLabel': 'Kata Sandi Saat Ini:',
    'parentProfile.newPassLabel': 'Kata Sandi Baru:',
    'parentProfile.confirmPassLabel': 'Konfirmasi Kata Sandi Baru:',
    'parentProfile.saveBtn': 'Simpan Perubahan',
    'forgot.title': 'Bantuan Pemulihan Akun',
    'forgot.subtitle': 'Atur ulang kata sandi atau dapatkan bantuan dari pihak sekolah',
    'forgot.inputLabel': 'Masukkan Email atau Nomor HP Terdaftar:',
    'forgot.inputPlaceholder': 'mis. parent@email.com atau 08123456789',
    'forgot.submitBtn': 'Periksa Akun',
    'nav.tutors': 'Manajemen Tutor',
    'nav.manageAccounts': 'Kelola Akun',
    'adminMgmt.eyebrow': 'Manajemen Akses & Pengguna Plego',
    'nav.admins': 'Add Admin',
    'nav.tutorsTab': 'Add Tutor',
    'tutors.eyebrow': 'Pendidik & Tutor STEM Plego',
    'tutors.title': 'Manajemen & Pendaftaran Tutor',
    'tutors.subtitle': 'Kelola data tutor pendidik STEM Plego. Tutor yang didaftarkan langsung tersimpan di Supabase dan dapat ditugaskan pada jadwal kelas.',
    'tutors.addBtn': 'Tambah Tutor Baru',
    'tutors.listTitle': 'Daftar Tutor Terdaftar',
    'topbar.currentClass': 'Tampilan Kelas:',
    'nav.dashboard': 'Beranda',
    'nav.curriculum': 'Kurikulum Plego v3.2',
    'nav.activities': 'Koleksi Aktivitas',
    'nav.planner': 'Perencana Pembelajaran',
    'nav.observations': 'Observasi & Ceklis',
    'nav.studentReport': 'Jurnal Belajar',
    'nav.parentPortal': 'Portofolio Anak',
    'nav.parentActivities': 'Eksplorasi di Rumah',
    'nav.parentChat': 'Pesan dengan Guru',
    'nav.logout': 'Keluar (Logout)',
    'dash.cycle': 'Siklus Pembelajaran Future Skill 09:00 - 11:30',
    'dash.greeting': 'Selamat pagi',
    'dash.subtitle': 'Jadwal dan ringkasan observasi dimuat dari database.',
    'dash.quickLog': 'Catat Observasi',
    'dash.openPlanner': 'Buka Planner',
    'dash.viewReport': 'Jurnal Belajar',
    'parent.viewReport': 'Jurnal Belajar',
    'report.pageTitle': 'Preview & Cetak Jurnal Belajar',
    'report.pageSubtitle': 'Dokumen resmi evaluasi perkembangan ekstrakurikuler STEM',
    'report.back': 'Kembali',
    'report.backJournal': 'Kembali ke Jurnal',
    'report.print': 'Cetak / Unduh PDF',
    'report.school': 'Sekolah:',
    'report.student': 'Siswa:',
    'report.semester': 'Semester:',
    'dash.addToday': 'Jadwalkan Hari Ini',
    'metrics.children': 'Semua Anak',
    'metrics.active': 'aktif terdaftar',
    'metrics.lessons': 'Aktivitas Minggu Ini',
    'metrics.delivered': 'terlaksana',
    'metrics.observations': 'Observasi Dicatat',
    'metrics.fromYesterday': '24 jam terakhir',
    'metrics.needsObservation': 'Perlu Observasi',
    'metrics.observationWindow': 'Belum diamati 7 hari',
    'metrics.databaseRecords': 'Di semua kelas',
    'metrics.needsReview': 'Perlu verifikasi guru',
    'dash.todayTitle': 'Jadwal Eksplorasi Hari Ini',
    'dash.todaySubtitle': 'Jadwal aktivitas dari database',
    'dash.viewAllPlan': 'Lihat Semua →',
    'dash.attentionTitle': 'Perlu Observasi',
    'dash.attentionDesc': 'Daftar anak yang belum memiliki observasi dalam 7 hari terakhir.',
    'dash.pedagogyTipTitle': 'Prinsip Future Skill Hari Ini',
    'dash.pedagogyTipDesc': '"Mendorong kemandirian dan rasa ingin tahu anak untuk memecahkan tantangan dengan percaya diri." — Prinsip Pendampingan Future Skill.',
    'curr.title': 'Kurikulum Plego STEM & AI Path',
    'curr.subtitle': 'Pemetaan berjenjang dari Preschool (Level 0) hingga SMA dengan Taxonomy Bloom & PLEGO Blocks',
    'curr.addBtn': '+ Tambah Kurikulum Baru',
    'curr.unitsHeading': 'Jalur Pembelajaran',
    'curr.semesterAll': 'Semua',
    'curr.semesterOdd': 'Gasal',
    'curr.semesterEven': 'Genap',
    'act.title': 'Koleksi Aktivitas & Panduan Eksplorasi',
    'act.subtitle': 'Rencana aktivitas siap saji lengkap dengan alternatif material lokal Nusantara & panduan presentasi',
    'planner.weeklyTag': 'Perencana Pembelajaran',
    'planner.filterAll': 'Semua Jadwal',
    'planner.filterMine': 'Jadwal Saya',
    'planner.title': 'Rencana Belajar',
    'planner.subtitle': 'Atur aktivitas, kelas, dan pendidik dalam satu tampilan.',
    'planner.today': 'Hari Ini',
    'planner.hint': 'Pilih hari untuk melihat atau menambahkan aktivitas',
    'planner.view.day': 'Hari',
    'planner.view.week': 'Minggu',
    'planner.view.month': 'Bulan',
    'planner.view.year': '1 Tahun',
    'planner.print': 'Cetak PDF',
    'planner.todayBadge': 'HARI INI',
    'planner.materialsTitle': 'Material Minggu Ini',
    'planner.autoAggregated': 'Dikumpulkan dari jadwal · tersimpan otomatis',
    'days.mon': 'Senin',
    'days.tue': 'Selasa',
    'days.wed': 'Rabu',
    'days.thu': 'Kamis',
    'days.fri': 'Jumat',
    'obs.title': 'Alat Observasi & Ceklis Capaian STEM',
    'obs.subtitle': 'Format observasi 3-ketukan yang menghormati ritme alami anak saat bereksplorasi',
    'obs.eyebrow': 'Ruang tumbuh anak',
    'obs.feedEyebrow': 'Jejak belajar',
    'obs.filterClass': 'Filter:',
    'obs.selectStudent': 'Pilih Anak untuk Dicatat / Dievaluasi:',
    'obs.recentFeedTitle': 'Catatan Observasi Terkini di Kelas B1',
    'obs.liveSynced': 'Tersinkron dengan database',
    'parent.reportCycle': 'Perjalanan belajar dan catatan perkembangan anak',
    'parent.reportEyebrow': 'Jurnal Perjalanan Eksplorasi Belajar',
    'parent.previewStudent': 'Pratinjau anak',
    'parent.statObservations': 'Catatan observasi',
    'parent.statMastered': 'Misi terselesaikan',
    'parent.statClass': 'Lingkungan belajar',
    'parent.reflectionEyebrow': 'Cerita dari pendidik',
    'parent.databaseBadge': 'Data tersimpan',
    'parent.progressEyebrow': 'Langkah demi langkah',
    'parent.momentsEyebrow': 'Momen berharga',
    'parent.recentObservations': 'Perjalanan belajar terbaru',
    'parent.journeyEyebrow': 'Catatan pilihan',
    'parent.gardenEyebrow': 'Tumbuh bersama',
    'parent.gardenCaption': 'Setiap anak tumbuh dengan ritmenya sendiri.',
    'parent.homeIdeaEyebrow': 'Ide sederhana di rumah',
    'parent.connectionEyebrow': 'Tetap terhubung',
    'parent.downloadPdf': 'Unduh Portofolio (PDF)',
    'parent.summaryTitle': 'Rangkuman Refleksi Pendidik',
    'parent.approvedBadge': 'Disetujui Guru',
    'parent.interestsTag': 'Minat yang Menonjol:',
    'parent.domainProgress': 'Pertumbuhan Dimensi STEM',
    'parent.masteryScale': 'Tahapan: Pengenalan ➔ Kolaborasi',
    'parent.photoStripTitle': 'Dokumentasi Momen Pembelajaran',
    'parent.plantTitle': 'Tanaman Belajar',
    'parent.plantDesc': 'Setiap pencapaian baru menumbuhkan daun pemahaman',
    'parent.tryHomeTitle': 'Eksplorasi Akhir Pekan di Rumah',
    'parent.homeActTitle': 'Ide aktivitas dari kurikulum',
    'parent.homeActDesc': 'Coba jelajahi aktivitas sederhana bersama anak di rumah.',
    'parent.messageTitle': 'Pesan Singkat dengan Admin',
    'parent.messageRecipient': 'Pesan akan langsung dikirim ke admin.',
    'parent.messagePlaceholder': 'Tulis pesan untuk admin...',
    'parent.messageSend': 'Kirim pesan',
    'message.refresh': 'Muat ulang pesan',
    'teacher.messageEyebrow': 'Terhubung dengan keluarga',
    'teacher.messageTitle': 'Pesan Masuk dari Orang Tua',
    'teacher.messageInbox': 'Pesan terbaru dari orang tua',
    'teacher.messageInboxSearch': 'Cari nama orang tua atau anak...',
    'teacher.messageBackToInbox': 'Kembali ke kotak masuk',
    'teacher.messageReplyHint': 'Pesan orang tua bisa dibaca di sini. Balasan ditangani oleh admin.',
    'teacher.messageStudent': 'Pilih anak',
    'teacher.messageContact': 'Orang tua/wali',
    'teacher.messagePlaceholder': 'Tulis pesan untuk orang tua...',
    'teacher.messageSend': 'Kirim pesan',
    'modal.close': 'Tutup',
    'modal.addToPlan': '+ Tambahkan ke Planner',
    'modal.cancel': 'Batal',
    'modal.saveObs': 'Simpan Observasi (Catat)',
    'obsModal.subtitle': 'Formulir Pencatatan Indikator Perkembangan STEM',
    'obsModal.indicator': 'Indikator yang Diamati:',
    'obsModal.levelLabel': 'Tingkat Capaian (Future Skill Mastery Scale):',
    'obsModal.anecdoteLabel': 'Catatan Anekdot & Kutipan Anak:',
    'obsModal.attachPhoto': 'Lampirkan Foto Hasil Karya',
    'obsModal.photoHelp': 'JPG, PNG, WebP, atau HEIC, maksimal 8 MB. Foto disimpan privat.',
    'obsModal.markHighlight': 'Tampilkan di Laporan Orang Tua',
    'addCurr.modalTitle': 'Tambah Unit Kurikulum Plego Baru',
    'addCurr.modalSubtitle': 'Integrasi langsung ke Jalur Pembelajaran & Database Lokal',
    'addCurr.submitBtn': 'Simpan Kurikulum',
    'addCurr.level': 'Level Jenjang:',
    'addCurr.semesterWeek': 'Semester & Pertemuan ke-:',
    'addCurr.bloomDomain': 'Taksonomi Bloom & Domain:',
    'addCurr.titleId': 'Judul Misi / Unit (Bahasa Indonesia):',
    'addCurr.titleEn': 'Judul Misi / Unit (Bahasa Inggris):',
    'addCurr.toolsId': 'Perangkat & Material:',
    'addCurr.canvaId': 'Link Canva Bahasa Indonesia:',
    'addCurr.canvaEn': 'Link Canva Bahasa Inggris:',
    'addCurr.eloId': 'Capaian Pembelajaran (Indonesia):',
    'addCurr.cancel': 'Batal',
    'addCurr.save': 'Simpan Kurikulum',
    'level.none': 'Belum Tercatat',
    'level.emerging': 'Pengenalan & Mencoba',
    'level.developing': 'Eksplorasi & Mengerjakan',
    'level.mastered': 'Kolaborasi & Tuntas'
  },
  en: {
    'story.sectionAria': 'About Plego STEM Future Skills',
    'story.kicker': 'Learning through growing',
    'story.titlePrefix': 'Every curiosity is a ',
    'story.titleHighlight': 'great beginning.',
    'story.description': 'A STEM Future Skills learning space that helps educators, schools, and families celebrate every child\'s discovery.',
    'story.sceneDiscover': 'Discover',
    'story.sceneDiscoverSub': 'new wonders',
    'story.sceneGrow': 'Grow',
    'story.sceneGrowSub': 'every day',
    'story.hlMeaningful': 'Meaningful learning',
    'story.hlMeaningfulSub': 'Rooted in children\'s innate curiosity',
    'story.hlTogether': 'Growing together',
    'story.hlTogetherSub': 'Educators and families in one space',
    'login.subtitle': 'Future Skill STEM Platform · Sign In to Your Account',
    'login.tagline': 'Growing minds that think, build and solve.',
    'login.email': 'Registered Email Address:',
    'login.password': 'Password:',
    'login.reset': 'Forgot password?',
    'login.btn': 'Sign In to Workspace',
    'login.quickDemo': '1-Click Quick Demo Access (Auto Role Detection):',
    'login.demoAdmin': 'Admin',
    'login.demoTutor': 'Tutor',
    'login.demoParent': 'Parent',
    'login.tabStaff': 'Educator / Staff',
    'login.tabParent': 'Parent Portal',
    'login.parentPhone': 'Mobile Phone Number (WhatsApp):',
    'login.parentPin': 'Password:',
    'login.parentBtn': 'Sign In to Parent Portal',
    'login.identifier': 'Email or Mobile Phone Number',
    'login.identifierPlaceholder': 'e.g. parent@email.com or 08123456789',
    'login.identifierHelp': 'Use the email or phone number registered with your child\'s school.',
    'login.forgotPassword': 'Forgot password?',
    'login.passwordPlaceholder': 'Enter your account password',
    'login.signInBtn': 'Sign In to Parent Portal',
    'login.staffEmail': 'Registered Staff Email',
    'login.staffSignInBtn': 'Sign In to Educator Workspace',
    'login.demoTesting': 'Developer Testing Accounts',
    'login.demoParentBtn': 'Parent',
    'login.demoTutorBtn': 'Educator',
    'login.demoAdminBtn': 'Admin',
    'login.demoSchoolBtn': 'School',
    'nav.editProfile': 'Account Settings & Password',
    'parentProfile.title': 'Parent Account & Security Settings',
    'parentProfile.subtitle': 'Update your profile name, contact info, and password',
    'parentProfile.childLabel': 'Linked Student / Child:',
    'parentProfile.nameLabel': 'Parent / Guardian Full Name:',
    'parentProfile.emailLabel': 'Email Address (Recommended for Recovery):',
    'parentProfile.emailHelp': 'Adding an email enables direct password reset and learning summaries.',
    'parentProfile.phoneLabel': 'Mobile Phone / WhatsApp Number:',
    'parentProfile.securityTitle': 'Change Password (Optional)',
    'parentProfile.securitySubtitle': 'Leave these fields blank if you do not want to change your password.',
    'parentProfile.currentPassLabel': 'Current Password:',
    'parentProfile.newPassLabel': 'New Password:',
    'parentProfile.confirmPassLabel': 'Confirm New Password:',
    'parentProfile.saveBtn': 'Save Changes',
    'forgot.title': 'Account Recovery Assistance',
    'forgot.subtitle': 'Reset your password or get assistance from school support',
    'forgot.inputLabel': 'Enter your Registered Email or Phone Number:',
    'forgot.inputPlaceholder': 'e.g. parent@email.com or 08123456789',
    'forgot.submitBtn': 'Check Account',
    'topbar.currentClass': 'Class view:',
    'nav.dashboard': 'Dashboard',
    'nav.manageAccounts': 'Manage Accounts',
    'adminMgmt.eyebrow': 'Plego User Access & Management',
    'nav.admins': 'Add Admin',
    'nav.tutorsTab': 'Add Tutor',
    'tutors.eyebrow': 'Plego STEM Educators & Tutors',
    'tutors.title': 'Tutor Directory & Registration',
    'tutors.subtitle': 'Manage Plego STEM educator tutors. Registered tutors are stored in Supabase and can be assigned to class schedules.',
    'tutors.addBtn': 'Add New Tutor',
    'tutors.listTitle': 'Registered Tutors List',
    'nav.curriculum': 'Plego Curriculum v3.2',
    'nav.activities': 'Activity Library',
    'nav.planner': 'Lesson Planner',
    'nav.observations': 'Observation & Checklist',
    'nav.studentReport': 'Learning Journal',
    'nav.parentPortal': 'Child Portfolio',
    'nav.parentActivities': 'Home Explorations',
    'nav.parentChat': 'Teacher Messages',
    'nav.logout': 'Sign Out (Logout)',
    'dash.cycle': 'Future Skill Work Cycle 09:00 - 11:30',
    'dash.greeting': 'Good morning',
    'dash.subtitle': 'Schedules and observation summaries are loaded from the database.',
    'dash.quickLog': 'Log Observation',
    'dash.openPlanner': 'Open Planner',
    'dash.viewReport': 'Learning Journal',
    'parent.viewReport': 'Learning Journal',
    'report.pageTitle': 'Preview & Print Learning Journal',
    'report.pageSubtitle': 'Official STEM extracurricular development evaluation document',
    'report.back': 'Back',
    'report.backJournal': 'Back to Journal',
    'report.print': 'Print / Download PDF',
    'report.school': 'School:',
    'report.student': 'Student:',
    'report.semester': 'Semester:',
    'dash.addToday': 'Schedule Today',
    'metrics.children': 'All Children',
    'metrics.active': 'active registered',
    'metrics.lessons': 'Weekly Lessons',
    'metrics.delivered': 'delivered',
    'metrics.observations': 'Observations Logged',
    'metrics.fromYesterday': 'in the last 24 hours',
    'metrics.needsObservation': 'Needs Observation',
    'metrics.observationWindow': 'Not observed in 7 days',
    'metrics.databaseRecords': 'Across all classes',
    'metrics.needsReview': 'Awaiting review',
    'dash.todayTitle': 'Today\'s Exploration Schedule',
    'dash.todaySubtitle': 'Activities scheduled in the database',
    'dash.viewAllPlan': 'View Full Week →',
    'dash.attentionTitle': 'Needs Observation',
    'dash.attentionDesc': 'Children with no recorded observation in the last 7 days.',
    'dash.pedagogyTipTitle': 'Future Skill Principle Today',
    'dash.pedagogyTipDesc': '"Fostering independence and curiosity in children to solve challenges with confidence." — Future Skill Mentoring Principle.',
    'curr.title': 'Plego STEM & AI Tooling Path',
    'curr.subtitle': 'Progressive pathway from Preschool (Level 0) to Senior High with Bloom\'s Taxonomy & PLEGO Blocks',
    'curr.addBtn': '+ Add New Curriculum Unit',
    'curr.unitsHeading': 'Learning Pathway',
    'curr.semesterAll': 'All',
    'curr.semesterOdd': 'Odd',
    'curr.semesterEven': 'Even',
    'act.title': 'Activity Library & Exploration Guides',
    'act.subtitle': 'Ready-to-teach activities complete with local Indonesian materials & presentation sequences',
    'planner.weeklyTag': 'Lesson Planner',
    'planner.filterAll': 'All Schedules',
    'planner.filterMine': 'My Schedule',
    'planner.title': 'Learning Plan',
    'planner.subtitle': 'Plan activities, classes, and educators in one place.',
    'planner.today': 'Today',
    'planner.hint': 'Choose a day to view or add activities',
    'planner.view.day': 'Day',
    'planner.view.week': 'Week',
    'planner.view.month': 'Month',
    'planner.view.year': 'Year',
    'planner.print': 'Print PDF',
    'planner.todayBadge': 'TODAY',
    'planner.materialsTitle': 'Materials This Week',
    'planner.autoAggregated': 'From scheduled activities · saved automatically',
    'days.mon': 'Monday',
    'days.tue': 'Tuesday',
    'days.wed': 'Wednesday',
    'days.thu': 'Thursday',
    'days.fri': 'Friday',
    'obs.title': 'Observation Tool & STEM Milestones',
    'obs.subtitle': '3-tap observation workflow that honors the child’s spontaneous exploration rhythm',
    'obs.eyebrow': 'A space to grow',
    'obs.feedEyebrow': 'Learning journey',
    'obs.filterClass': 'Filter:',
    'obs.selectStudent': 'Select Child to Observe / Evaluate:',
    'obs.recentFeedTitle': 'Recent Observation Entries in Class B1',
    'obs.liveSynced': 'Synced with database',
    'parent.reportCycle': 'Your child’s learning journey and progress notes',
    'parent.reportEyebrow': 'Learning Exploration Journey Journal',
    'parent.previewStudent': 'Preview child',
    'parent.statObservations': 'Observation notes',
    'parent.statMastered': 'Completed missions',
    'parent.statClass': 'Learning environment',
    'parent.reflectionEyebrow': 'A note from the educator',
    'parent.databaseBadge': 'Saved records',
    'parent.progressEyebrow': 'Step by step',
    'parent.momentsEyebrow': 'Special moments',
    'parent.recentObservations': 'Recent learning journey',
    'parent.journeyEyebrow': 'Selected notes',
    'parent.gardenEyebrow': 'Growing together',
    'parent.gardenCaption': 'Every child grows at their own pace.',
    'parent.homeIdeaEyebrow': 'A simple idea at home',
    'parent.connectionEyebrow': 'Stay connected',
    'parent.downloadPdf': 'Download Portfolio (PDF)',
    'parent.summaryTitle': 'Educator Reflection Summary',
    'parent.approvedBadge': 'Teacher Approved',
    'parent.interestsTag': 'Prominent Interests:',
    'parent.domainProgress': 'Growth Across STEM Domains',
    'parent.masteryScale': 'Stages: Intro ➔ Collaborating',
    'parent.photoStripTitle': 'Learning Moment Highlights',
    'parent.plantTitle': 'Learning Garden',
    'parent.plantDesc': 'Every completed milestone nurtures a new leaf of understanding',
    'parent.tryHomeTitle': 'Weekend At-Home Extension',
    'parent.homeActTitle': 'An idea from the curriculum',
    'parent.homeActDesc': 'Explore a simple learning activity together at home.',
    'parent.messageTitle': 'Message the Admin Team',
    'parent.messageRecipient': 'Your message will be sent directly to an administrator.',
    'parent.messagePlaceholder': 'Write a message to the admin team...',
    'parent.messageSend': 'Send message',
    'message.refresh': 'Refresh messages',
    'teacher.messageEyebrow': 'Stay connected with families',
    'teacher.messageTitle': 'Messages from Parents',
    'teacher.messageInbox': 'Recent messages from parents',
    'teacher.messageInboxSearch': 'Search parent or child name...',
    'teacher.messageBackToInbox': 'Back to inbox',
    'teacher.messageReplyHint': 'You can read parent messages here. Replies are handled by the admin team.',
    'teacher.messageStudent': 'Choose a child',
    'teacher.messageContact': 'Parent/guardian',
    'teacher.messagePlaceholder': 'Write a message to the parent...',
    'teacher.messageSend': 'Send message',
    'modal.close': 'Close',
    'modal.addToPlan': '+ Add to Weekly Planner',
    'modal.cancel': 'Cancel',
    'modal.saveObs': 'Save Observation Entry',
    'obsModal.subtitle': 'STEM Milestone & Anecdotal Record Form',
    'obsModal.indicator': 'Observed Indicator / Milestone:',
    'obsModal.levelLabel': 'Mastery Level (Future Skill Scale):',
    'obsModal.anecdoteLabel': 'Anecdotal Observation & Child Quote:',
    'obsModal.attachPhoto': 'Attach Child Work Photo',
    'obsModal.photoHelp': 'JPG, PNG, WebP, or HEIC, up to 8 MB. Photos are stored privately.',
    'obsModal.markHighlight': 'Show in Parent Progress Report',
    'addCurr.modalTitle': 'Add New Plego Curriculum Unit',
    'addCurr.modalSubtitle': 'Direct integration into Learning Pathway & Local DB',
    'addCurr.submitBtn': 'Save Curriculum Unit',
    'addCurr.level': 'Level:',
    'addCurr.semesterWeek': 'Semester & Week:',
    'addCurr.bloomDomain': 'Bloom Taxonomy & Domain:',
    'addCurr.titleId': 'Unit Title (Indonesian):',
    'addCurr.titleEn': 'Unit Title (English):',
    'addCurr.toolsId': 'Tools & Materials:',
    'addCurr.canvaId': 'Canva Link (Indonesian):',
    'addCurr.canvaEn': 'Canva Link (English):',
    'addCurr.eloId': 'Learning Outcome (Indonesian):',
    'addCurr.cancel': 'Cancel',
    'addCurr.save': 'Save Curriculum',
    'level.none': 'Not Recorded',
    'level.emerging': 'Intro & Trying',
    'level.developing': 'Exploring & Building',
    'level.mastered': 'Collaborating & Completing'
  }
};

function bText(obj, field) {
  if (!obj) return '';
  const fieldNames = {
    tools: { id: 'tools', en: 'tools' },
    elo: { id: 'elo', en: 'elo' },
    title: { id: 'title_id', en: 'title_en' },
  };
  const key = fieldNames[field]?.[state.lang] || `${field}_${state.lang}`;
  return obj[key] || (state.lang === 'en' ? obj[fieldNames[field]?.id || `${field}_id`] : '') || '';
}

function t(key) {
  return i18n[state.lang][key] || key;
}

/* =====================================================================
   3. AUTHENTICATION & AUTOMATIC ROLE DETECTION
   ===================================================================== */
function switchLoginTab(type) {
  const staffTab = document.getElementById('tab-login-staff');
  const parentTab = document.getElementById('tab-login-parent');
  const staffForm = document.getElementById('form-staff-login');
  const parentForm = document.getElementById('form-parent-login');

  if (!staffTab || !parentTab || !staffForm || !parentForm) return;

  const activeClasses = 'flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 bg-[#17233F] text-white shadow-2xs';
  const inactiveClasses = 'flex-1 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 text-slate-600 hover:text-[#17233F]';

  if (type === 'parent') {
    parentTab.className = activeClasses;
    staffTab.className = inactiveClasses;
    parentTab.setAttribute('aria-selected', 'true');
    staffTab.setAttribute('aria-selected', 'false');
    staffForm.classList.add('hidden');
    parentForm.classList.remove('hidden');
  } else {
    staffTab.className = activeClasses;
    parentTab.className = inactiveClasses;
    staffTab.setAttribute('aria-selected', 'true');
    parentTab.setAttribute('aria-selected', 'false');
    parentForm.classList.add('hidden');
    staffForm.classList.remove('hidden');
  }
}

function normalizePhoneNumber(phone) {
  let cleaned = String(phone || '').replace(/[\s\-\(\)\.]/g, '');
  if (cleaned.startsWith('+62')) cleaned = '0' + cleaned.slice(3);
  else if (cleaned.startsWith('62')) cleaned = '0' + cleaned.slice(2);
  return cleaned;
}

async function handleParentLoginSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const rawIdentifier = document.getElementById('login-parent-phone').value.trim();
  const passwordInput = document.getElementById('login-parent-pin').value.trim();

  if (!rawIdentifier || !passwordInput) {
    showToast(state.lang === 'id'
      ? 'Masukkan email/nomor HP dan kata sandi Anda.'
      : 'Please enter your email or phone number and password.', '⚠️');
    return;
  }

  // Detect whether identifier is email or phone number
  const isEmail = rawIdentifier.includes('@');
  const cleanPhone = isEmail ? '' : normalizePhoneNumber(rawIdentifier);

  const submitBtn = document.getElementById('login-parent-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>${state.lang === 'id' ? 'Memverifikasi...' : 'Verifying...'}</span>`;
  }

  try {
    // Build query: search by email OR phone_number
    const fullParentSelect = `
            id,
            parent_name,
            phone_number,
            email,
            pin,
            student_id,
            has_photo_access,
            photo_access_paid_at,
            photo_grace_started_at,
            drive_archive_url,
            holiday_young_authors_confirmed,
            holiday_young_authors_confirmed_at,
            holiday_coding_bootcamp_confirmed,
            holiday_coding_bootcamp_confirmed_at,
            students (
              id,
              full_name,
              nickname,
              class_id,
              has_photo_access,
              photo_access_paid_at,
              photo_grace_started_at,
              drive_archive_url,
              classes (
                id,
                name,
                school_id,
                schools (
                  id,
                  name
                )
              )
            )
          `;
    const fallbackParentSelect = `
            id,
            parent_name,
            phone_number,
            email,
            pin,
            student_id,
            students (
              id,
              full_name,
              nickname,
              class_id,
              classes (
                id,
                name,
                school_id,
                schools (
                  id,
                  name
                )
              )
            )
          `;

    let query = sb.from('parents').select(fullParentSelect);

    if (isEmail) {
      query = query.ilike('email', rawIdentifier);
    } else {
      query = query.or(`phone_number.eq.${cleanPhone},phone_number.eq.${rawIdentifier}`);
    }

    let { data: parentRows, error } = await query;
    if (error && (error.code === '42703' || /has_photo_access|holiday_young_authors_confirmed|holiday_coding_bootcamp_confirmed/i.test(String(error.message || '')))) {
      let fbQuery = sb.from('parents').select(fallbackParentSelect);
      if (isEmail) fbQuery = fbQuery.ilike('email', rawIdentifier);
      else fbQuery = fbQuery.or(`phone_number.eq.${cleanPhone},phone_number.eq.${rawIdentifier}`);
      const fbRes = await fbQuery;
      parentRows = fbRes.data;
      error = fbRes.error;
    }

    if (error) throw error;

    if (!parentRows || parentRows.length === 0) {
      if (isEmail) {
        showToast(
          state.lang === 'id'
            ? 'Email tidak terdaftar. Coba masuk dengan nomor HP, atau hubungi sekolah.'
            : 'Email not registered. Try your phone number, or contact your school.',
          '⚠️'
        );
      } else {
        showToast(
          state.lang === 'id'
            ? 'Nomor HP tidak terdaftar. Pastikan nomor HP sesuai dengan yang didaftarkan pihak sekolah.'
            : 'Phone number is not registered. Please ensure it matches school records.',
          '⚠️'
        );
      }
      return;
    }

    const validMatches = parentRows.filter(p => String(p.pin || '').trim() === passwordInput);
    if (validMatches.length === 0) {
      showToast(
        state.lang === 'id'
          ? 'Kata sandi salah. Pastikan kata sandi Anda sesuai (default: Untukmasadepan).'
          : 'Incorrect password. Please check your password (default: Untukmasadepan).',
        '⚠️'
      );
      return;
    }

    const parentName = validMatches[0].parent_name || 'Orang Tua Murid';
    const linkedStudents = [];
    const seenStudentIds = new Set();

    // 1. Process joined students from parents query
    validMatches.forEach(row => {
      const s = Array.isArray(row.students) ? row.students[0] : row.students;
      if (s && s.id && !seenStudentIds.has(s.id)) {
        seenStudentIds.add(s.id);
        const cls = Array.isArray(s.classes) ? s.classes[0] : s.classes;
        const sch = cls?.schools ? (Array.isArray(cls.schools) ? cls.schools[0] : cls.schools) : null;
        linkedStudents.push({
          id: s.id,
          name: s.full_name || 'Anak Plego',
          nickname: s.nickname || (s.full_name ? s.full_name.split(' ')[0] : 'Anak'),
          age: '—',
          classId: s.class_id || cls?.id || null,
          className: cls?.name || 'Kelas Future Skill',
          schoolName: sch?.name || 'Sekolah Mitra Plego',
          lastObsDays: 0,
          needsAttention: false,
          _fromDB: true,
          has_photo_access: Boolean(s.has_photo_access || row.has_photo_access),
          photo_access_paid_at: s.photo_access_paid_at || row.photo_access_paid_at || null,
          photo_grace_started_at: s.photo_grace_started_at || row.photo_grace_started_at || null,
          drive_archive_url: s.drive_archive_url || row.drive_archive_url || null,
        });
      }
    });

    // 2. Fallback: if join returned null (e.g. pending RLS policy), query students table directly
    if (linkedStudents.length === 0) {
      const rawStudentIds = [...new Set(validMatches.map(p => p.student_id).filter(Boolean))];
      if (rawStudentIds.length > 0) {
        try {
          const fullDirectSelect = 'id, full_name, nickname, class_id, school_id, has_photo_access, photo_access_paid_at, photo_grace_started_at, drive_archive_url, classes(id, name, school_id, schools(id, name))';
          const fbDirectSelect = 'id, full_name, nickname, class_id, school_id, classes(id, name, school_id, schools(id, name))';
          let { data: directStudents, error: dirErr } = await sb
            .from('students')
            .select(fullDirectSelect)
            .in('id', rawStudentIds);

          if (dirErr && dirErr.message && dirErr.message.includes('has_photo_access')) {
            const dirFb = await sb.from('students').select(fbDirectSelect).in('id', rawStudentIds);
            directStudents = dirFb.data;
          }

          if (directStudents && directStudents.length > 0) {
            directStudents.forEach(s => {
              if (s && s.id && !seenStudentIds.has(s.id)) {
                seenStudentIds.add(s.id);
                const cls = Array.isArray(s.classes) ? s.classes[0] : s.classes;
                const sch = cls?.schools ? (Array.isArray(cls.schools) ? cls.schools[0] : cls.schools) : null;
                linkedStudents.push({
                  id: s.id,
                  name: s.full_name || 'Anak Plego',
                  nickname: s.nickname || (s.full_name ? s.full_name.split(' ')[0] : 'Anak'),
                  age: '—',
                  classId: s.class_id || cls?.id || null,
                  className: cls?.name || 'Kelas Future Skill',
                  schoolName: sch?.name || 'Sekolah Mitra Plego',
                  lastObsDays: 0,
                  needsAttention: false,
                  _fromDB: true,
                  has_photo_access: Boolean(s.has_photo_access),
                  photo_access_paid_at: s.photo_access_paid_at || null,
                  photo_grace_started_at: s.photo_grace_started_at || null,
                  drive_archive_url: s.drive_archive_url || null,
                });
              }
            });
          }
        } catch (studentErr) {
          console.warn('[Supabase] direct student lookup warning:', studentErr);
        }
      }
    }

    // 3. Fallback: derive student profile from parent name so portal displays child profile immediately
    if (linkedStudents.length === 0) {
      validMatches.forEach(row => {
        const studentId = row.student_id || crypto.randomUUID();
        if (!seenStudentIds.has(studentId)) {
          seenStudentIds.add(studentId);
          let cleanName = (row.parent_name || '').replace(/^(mama|papa|ayah|bunda|ibu|bapak|umi|abi|orang\s*tua)\s+/i, '').trim();
          if (!cleanName) cleanName = 'Anak Plego';
          linkedStudents.push({
            id: studentId,
            name: cleanName,
            nickname: cleanName.split(' ')[0],
            age: '—',
            classId: null,
            className: 'Kelas Future Skill',
            schoolName: 'Sekolah Mitra Plego',
            lastObsDays: 0,
            needsAttention: false,
            _fromDB: true,
            has_photo_access: Boolean(row.has_photo_access),
            photo_access_paid_at: row.photo_access_paid_at || null,
            photo_grace_started_at: row.photo_grace_started_at || null,
            drive_archive_url: row.drive_archive_url || null,
          });
        }
      });
    }

    // Store into state immediately with standard application structure
    state.allStudents = linkedStudents;
    state.students = linkedStudents;
    state.previewStudentId = linkedStudents[0]?.id || null;
    state.databaseStatus.students = true;

    const childStudentIds = linkedStudents.map(s => s.id);

    executeLogin({
      id: validMatches[0].id,
      phone: validMatches[0].phone_number,
      pin: validMatches[0].pin || passwordInput,
      email: validMatches[0].email || (isEmail ? rawIdentifier : ''),
      name: parentName,
      role: 'parent',
      childStudentIds: childStudentIds,
      has_photo_access: Boolean(validMatches[0].has_photo_access || linkedStudents[0]?.has_photo_access),
      photo_access_paid_at: validMatches[0].photo_access_paid_at || linkedStudents[0]?.photo_access_paid_at || null,
      photo_grace_started_at: validMatches[0].photo_grace_started_at || linkedStudents[0]?.photo_grace_started_at || null,
      drive_archive_url: validMatches[0].drive_archive_url || linkedStudents[0]?.drive_archive_url || null,
      holiday_young_authors_confirmed: Boolean(validMatches[0].holiday_young_authors_confirmed),
      holiday_young_authors_confirmed_at: validMatches[0].holiday_young_authors_confirmed_at || null,
      holiday_coding_bootcamp_confirmed: Boolean(validMatches[0].holiday_coding_bootcamp_confirmed),
      holiday_coding_bootcamp_confirmed_at: validMatches[0].holiday_coding_bootcamp_confirmed_at || null,
      classInfo: state.lang === 'id' ? 'Orang Tua / Wali' : 'Parent / Guardian',
    });
  } catch (err) {
    console.error('[Supabase] parent login error:', err);
    showToast(`${state.lang === 'id' ? 'Gagal masuk' : 'Login failed'}: ${err.message || err}`, '⚠️');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span>${state.lang === 'id' ? 'Masuk ke Portal Portofolio' : 'Sign in to Parent Portal'}</span> <span>➔</span>`;
    }
  }
}
const SCHOOL_SESSION_STORAGE_KEY = 'plego_school_session';

function normalizeSchoolPaymentStatus(status) {
  const s = String(status || '').trim().toLowerCase();
  if (s === 'paid' || s === 'lunas' || s === 'sudah_bayar') return 'paid';
  if (s === 'pending' || s === 'menunggu') return 'pending';
  return 'unpaid';
}

function buildSchoolUserFromAccount(schoolAcc, authUserId = null) {
  if (!schoolAcc) return null;
  const schObj = Array.isArray(schoolAcc.schools) ? schoolAcc.schools[0] : schoolAcc.schools;
  const resolvedKey = schoolAcc.school_key || schObj?.school_key ||
    (typeof resolveSchoolKeyFromRecord === 'function'
      ? resolveSchoolKeyFromRecord({ name: schObj?.name || '', school_key: schoolAcc.school_key })
      : (typeof getStudentSchoolKey === 'function' ? getStudentSchoolKey({ schoolId: schoolAcc.school_id, className: schObj?.name || '' }) : 'early_step'));
  return {
    id: authUserId || schoolAcc.auth_id || schoolAcc.id,
    schoolAccountId: schoolAcc.id,
    email: String(schoolAcc.email || '').toLowerCase(),
    name: schoolAcc.full_name || schObj?.name || schoolAcc.email,
    role: 'school',
    schoolId: schoolAcc.school_id || schObj?.id || null,
    schoolKey: resolvedKey,
    schoolName: schObj?.name || SCHOOL_REPORT_PRESETS?.[resolvedKey]?.schoolName || 'Sekolah Mitra',
    paymentStatus: normalizeSchoolPaymentStatus(schoolAcc.payment_status),
    paymentUpdatedAt: schoolAcc.payment_updated_at || null,
    paymentNote: schoolAcc.payment_note || '',
    classInfo: schObj?.name || (state.lang === 'id' ? 'Akun Sekolah' : 'School Account'),
  };
}

async function fetchSchoolAccountByEmail(cleanEmail) {
  if (typeof sb === 'undefined' || !sb) return { data: null, error: null };
  const fullSelect = 'id, auth_id, full_name, email, password, school_id, school_key, payment_status, payment_updated_at, payment_note, is_active, schools(id, name, school_key, assessment_mode, attendance_target_pct)';
  let res = await sb.from('school_accounts')
    .select(fullSelect)
    .ilike('email', cleanEmail)
    .eq('is_active', true)
    .maybeSingle();
  if (res.error && (res.error.code === '42703' || /payment_status|payment_updated_at|payment_note/i.test(String(res.error.message || '')))) {
    res = await sb.from('school_accounts')
      .select('id, auth_id, full_name, email, password, school_id, school_key, is_active, schools(id, name, school_key, assessment_mode, attendance_target_pct)')
      .ilike('email', cleanEmail)
      .eq('is_active', true)
      .maybeSingle();
  }
  return res;
}

async function tryTableSchoolLogin(email, password) {
  const cleanEmail = String(email || '').trim().toLowerCase();
  const cleanPass = String(password || '').trim();
  if (!cleanEmail || !cleanPass) return { matched: false, wrongPassword: false };

  let schoolAcc = (state.schoolAccounts || []).find(
    a => String(a.email || '').trim().toLowerCase() === cleanEmail && a.is_active !== false
  ) || null;

  if (!schoolAcc && typeof sb !== 'undefined' && sb) {
    const { data, error } = await fetchSchoolAccountByEmail(cleanEmail);
    if (!error && data) {
      schoolAcc = data;
    }
  }

  if (!schoolAcc) return { matched: false, wrongPassword: false };
  const expectedPass = String(schoolAcc.password ?? 'plego123').trim();
  if (expectedPass !== cleanPass) {
    return { matched: false, wrongPassword: true };
  }

  const user = buildSchoolUserFromAccount(schoolAcc);
  return { matched: true, wrongPassword: false, user };
}

async function restoreSchoolSession() {
  try {
    const raw = localStorage.getItem(SCHOOL_SESSION_STORAGE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || saved.role !== 'school' || !saved.email) return false;

    if (typeof sb !== 'undefined' && sb) {
      const { data, error } = await fetchSchoolAccountByEmail(String(saved.email).trim().toLowerCase());
      if (!error && data) {
        const refreshedUser = buildSchoolUserFromAccount(data);
        executeLogin(refreshedUser);
        return true;
      }
      if (!error && !data) {
        localStorage.removeItem(SCHOOL_SESSION_STORAGE_KEY);
        return false;
      }
    }

    saved.paymentStatus = normalizeSchoolPaymentStatus(saved.paymentStatus);
    executeLogin(saved);
    return true;
  } catch (err) {
    console.warn('[Session] restoreSchoolSession warning:', err);
    return false;
  }
}

async function handleLoginSubmit(e) {
  if (e && e.preventDefault) e.preventDefault();
  const emailEl = document.getElementById('login-email');
  const passwordEl = document.getElementById('login-password');
  const email = (emailEl?.value || '').trim().toLowerCase();
  const password = passwordEl?.value || '';

  if (!email || !password) {
    showToast(
      state.lang === 'id'
        ? 'Masukkan email dan kata sandi terlebih dahulu.'
        : 'Please enter both email and password.',
      '⚠️'
    );
    return;
  }

  try {
    // 1. Cek akun sekolah berbasis tabel public.school_accounts terlebih dahulu
    const tableSchoolRes = await tryTableSchoolLogin(email, password).catch(() => ({ matched: false, wrongPassword: false }));
    if (tableSchoolRes.matched && tableSchoolRes.user) {
      executeLogin(tableSchoolRes.user);
      return;
    }
    if (tableSchoolRes.wrongPassword) {
      showToast(
        state.lang === 'id'
          ? 'Kata sandi akun sekolah salah. Silakan periksa kembali.'
          : 'Incorrect school account password. Please try again.',
        '⚠️'
      );
      return;
    }

    // 2. Autentikasi Supabase Auth untuk Admin, Tutor, dan Orang Tua tertaut
    const { data: authData, error: authError } = await sb.auth.signInWithPassword({ email, password });
    if (authError) throw authError;
    if (!authData?.user) throw new Error('Supabase Auth returned no user.');

    const userEmail = String(authData.user.email || email).toLowerCase();
    if (!state.admins || state.admins.length === 0) {
      await loadAdminsFromSupabase().catch(() => { });
    }
    if (isAdminEmail(userEmail)) {
      const { data: adminTutor, error: adminTutorError } = await sb.from('tutors')
        .select('id')
        .eq('email', userEmail)
        .maybeSingle();
      if (adminTutorError) throw adminTutorError;
      const adminName = ADMIN_IDENTITIES[userEmail] ||
        (state.admins || []).find(a => String(a.email || '').toLowerCase() === userEmail)?.full_name ||
        authData.user.user_metadata?.full_name ||
        'Administrator';
      executeLogin({
        id: authData.user.id,
        email: userEmail,
        name: adminName,
        role: 'admin',
        tutorId: adminTutor?.id || null,
        classInfo: state.lang === 'id' ? 'Administrator' : 'Administrator',
      });
      return;
    }

    const { data: parentRows, error: parentError } = await sb.from('parents')
      .select('student_id, parent_name')
      .eq('auth_id', authData.user.id);
    if (parentError) throw parentError;
    const childStudentIds = [...new Set((parentRows || []).map(parent => parent.student_id).filter(Boolean))];
    if (childStudentIds.length) {
      executeLogin({
        id: authData.user.id,
        email: userEmail,
        name: parentRows[0].parent_name || authData.user.user_metadata?.full_name || userEmail,
        role: 'parent',
        childStudentIds,
        classInfo: state.lang === 'id' ? 'Orang tua / wali' : 'Parent / guardian',
      });
      return;
    }

    const { data: tutor, error: tutorError } = await sb.from('tutors')
      .select('id, full_name, email')
      .eq('email', userEmail)
      .maybeSingle();
    if (tutorError) throw tutorError;
    if (tutor) {
      executeLogin({
        id: authData.user.id,
        email: userEmail,
        name: tutor.full_name,
        role: 'teacher',
        tutorId: tutor.id,
        classInfo: state.lang === 'id' ? 'Tutor Plego' : 'Plego tutor',
      });
      return;
    }

    const { data: schoolAcc, error: schoolAccError } = await fetchSchoolAccountByEmail(userEmail);
    if (!schoolAccError && schoolAcc) {
      executeLogin(buildSchoolUserFromAccount(schoolAcc, authData.user.id));
      return;
    }

    const { error: signOutError } = await sb.auth.signOut();
    if (signOutError) throw signOutError;
    showToast(state.lang === 'id'
      ? 'Akun ini belum terhubung ke profil orang tua, tutor, sekolah, atau administrator.'
      : 'This account is not linked to a parent, tutor, school, or administrator profile.', '⚠️');
  } catch (error) {
    console.warn('[Supabase] account login failed:', error);
    try {
      await sb.auth.signOut();
    } catch (signOutError) {
      console.warn('[Supabase] sign-out after failed login failed:', signOutError);
    }
    const errMsg = String(error?.message || error || '');
    const lowerErr = errMsg.toLowerCase();
    if (lowerErr.includes('email not confirmed')) {
      showToast(
        state.lang === 'id'
          ? 'Login gagal: Email belum dikonfirmasi di Supabase. Silakan konfirmasi akun di Supabase Dashboard (Auth > Users > Confirm email).'
          : 'Login failed: Email not confirmed. Please confirm this user in Supabase Dashboard.',
        '⚠️'
      );
    } else if (lowerErr.includes('invalid login credentials')) {
      showToast(
        state.lang === 'id'
          ? 'Email atau kata sandi salah. Periksa kembali akun staf/sekolah Anda.'
          : 'Invalid email or password. Please check your staff or school credentials.',
        '⚠️'
      );
    } else {
      showToast(
        `${state.lang === 'id' ? 'Login gagal' : 'Login failed'}: ${errMsg}`,
        '⚠️'
      );
    }
  }
}

window.quickLoginDemo = quickLoginDemo;
window.switchLoginTab = switchLoginTab;
window.handleParentLoginSubmit = handleParentLoginSubmit;
window.handleLoginSubmit = handleLoginSubmit;

// Unified router used by both login forms
function handleUnifiedLoginSubmit(event, role) {
  if (event) event.preventDefault();
  if (role === 'parent') return handleParentLoginSubmit(event);
  return handleLoginSubmit(event);
}
window.handleUnifiedLoginSubmit = handleUnifiedLoginSubmit;

async function quickLoginDemo(role) {
  if (role === 'parent') {
    switchLoginTab('parent');
    let demoPhone = '081234567890';
    let demoPassword = 'Untukmasadepan';
    try {
      const { data } = await sb.from('parents').select('phone_number, pin').limit(1);
      if (data && data.length > 0 && data[0].phone_number) {
        demoPhone = data[0].phone_number;
        demoPassword = data[0].pin || 'Untukmasadepan';
      }
    } catch (e) {
      console.warn('[Demo] fallback parent login:', e);
    }
    document.getElementById('login-parent-phone').value = demoPhone;
    document.getElementById('login-parent-pin').value = demoPassword;
    await handleParentLoginSubmit({ preventDefault() { } });
    return;
  }

  switchLoginTab('staff');
  if (role === 'school') {
    let demoEmail = 'sekolah@miftahululum.sch.id';
    let demoPassword = 'Untukmasadepan';
    try {
      const { data, error } = await sb.from('school_accounts')
        .select('email, password, school_key')
        .eq('is_active', true)
        .limit(20);
      if (!error && Array.isArray(data) && data.length > 0) {
        const preferred =
          data.find(r => String(r.email || '').toLowerCase() === 'sekolah@miftahululum.sch.id') ||
          data.find(r => String(r.school_key || '').toLowerCase() === 'miftahul_ulum') ||
          data[0];
        if (preferred?.email) {
          demoEmail = preferred.email;
          demoPassword = preferred.password || 'Untukmasadepan';
        }
      }
    } catch (e) {
      console.warn('[Demo] school_accounts lookup warning:', e);
    }
    if ((!demoEmail || demoEmail === 'sekolah@miftahululum.sch.id') && Array.isArray(state.schoolAccounts) && state.schoolAccounts.length > 0) {
      const localAcc =
        state.schoolAccounts.find(a => String(a.email || '').toLowerCase() === 'sekolah@miftahululum.sch.id' && a.is_active !== false) ||
        state.schoolAccounts.find(a => String(a.school_key || '').toLowerCase() === 'miftahul_ulum' && a.is_active !== false);
      if (localAcc?.email) {
        demoEmail = localAcc.email;
        demoPassword = localAcc.password || 'Untukmasadepan';
      }
    }
    document.getElementById('login-email').value = demoEmail;
    document.getElementById('login-password').value = demoPassword;
    await handleLoginSubmit({ preventDefault() { } });
    return;
  }

  const account = Object.prototype.hasOwnProperty.call(DEMO_ACCOUNTS, role)
    ? DEMO_ACCOUNTS[role]
    : null;
  if (!account) {
    showToast(state.lang === 'id' ? 'Peran demo tidak dikenal.' : 'Unknown demo role.', '⚠️');
    return;
  }
  document.getElementById('login-email').value = account.email;
  document.getElementById('login-password').value = account.password;
  await handleLoginSubmit({ preventDefault() { } });
}

function showResetPasswordHelp() {
  showToast(state.lang === 'id'
    ? 'Hubungi administrator untuk mengatur ulang kata sandi.'
    : 'Contact an administrator to reset your password.', '🔑');
}

/* ===================================================================
   PARENT PROFILE MODAL — open, populate, save
   =================================================================== */
function openParentProfileModal() {
  const user = state.currentUser;
  if (!user || user.role !== 'parent') return;

  const student = (state.allStudents || state.students || [])[0] || null;

  // Fill child info
  const childDisplay = document.getElementById('parent-profile-child-display');
  const schoolDisplay = document.getElementById('parent-profile-school-display');
  if (childDisplay) childDisplay.textContent = student?.name || '—';
  if (schoolDisplay) schoolDisplay.textContent = student?.schoolName || student?.className || '—';

  // Fill profile fields from state
  const nameInput = document.getElementById('parent-profile-name');
  const emailInput = document.getElementById('parent-profile-email');
  const phoneInput = document.getElementById('parent-profile-phone');
  if (nameInput) nameInput.value = user.name || '';
  if (emailInput) emailInput.value = user.email || '';
  if (phoneInput) phoneInput.value = user.phone || '';

  // Clear password fields
  const fields = ['parent-profile-current-pin', 'parent-profile-new-pin', 'parent-profile-confirm-pin'];
  fields.forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });

  openModal('modal-parent-profile');
}
window.openParentProfileModal = openParentProfileModal;

async function handleSaveParentProfile(event) {
  if (event) event.preventDefault();
  const user = state.currentUser;
  if (!user || user.role !== 'parent') return;

  const newName  = (document.getElementById('parent-profile-name')?.value || '').trim();
  const newEmail = (document.getElementById('parent-profile-email')?.value || '').trim().toLowerCase();
  const newPhone = (document.getElementById('parent-profile-phone')?.value || '').trim();
  const currentPin = document.getElementById('parent-profile-current-pin')?.value || '';
  const newPin     = document.getElementById('parent-profile-new-pin')?.value || '';
  const confirmPin = document.getElementById('parent-profile-confirm-pin')?.value || '';

  if (!newName) {
    showToast(state.lang === 'id' ? 'Nama tidak boleh kosong.' : 'Name cannot be empty.', '⚠️');
    return;
  }
  if (!newPhone) {
    showToast(state.lang === 'id' ? 'Nomor HP tidak boleh kosong.' : 'Phone number cannot be empty.', '⚠️');
    return;
  }

  // Email format validation (if provided)
  if (newEmail) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(newEmail)) {
      showToast(
        state.lang === 'id'
          ? 'Format email tidak valid. Masukkan email yang benar (contoh: user@example.com).'
          : 'Invalid email format. Please enter a valid email address (e.g. user@example.com).',
        '⚠️'
      );
      return;
    }
  }

  // Password change validation
  let changingPassword = false;
  if (currentPin || newPin || confirmPin) {
    changingPassword = true;
    if (!currentPin) {
      showToast(state.lang === 'id' ? 'Masukkan kata sandi saat ini.' : 'Enter your current password.', '⚠️');
      return;
    }
    if (newPin.length < 4) {
      showToast(state.lang === 'id' ? 'Kata sandi baru minimal 4 karakter.' : 'New password must be at least 4 characters.', '⚠️');
      return;
    }
    if (newPin !== confirmPin) {
      showToast(state.lang === 'id' ? 'Konfirmasi kata sandi tidak cocok.' : 'Password confirmation does not match.', '⚠️');
      return;
    }
  }

  const submitBtn = document.getElementById('parent-profile-submit-btn');
  if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = state.lang === 'id' ? 'Menyimpan...' : 'Saving...'; }

  try {
    const cleanOldPhone = normalizePhoneNumber(user.phone || '');
    const cleanNewPhone = normalizePhoneNumber(newPhone);

    // 1. Locate current parent records in Supabase
    let query = sb.from('parents').select('id, parent_name, phone_number, pin, email, auth_id, student_id');
    const orFilters = [];
    if (user.id && !String(user.id).startsWith('mock-')) {
      orFilters.push(`id.eq.${user.id}`);
    }
    if (cleanOldPhone) {
      orFilters.push(`phone_number.eq.${cleanOldPhone}`);
      orFilters.push(`phone_number.eq.${user.phone}`);
    }
    if (cleanNewPhone) {
      orFilters.push(`phone_number.eq.${cleanNewPhone}`);
    }
    if (user.email) {
      orFilters.push(`email.ilike.${user.email}`);
    }

    if (orFilters.length > 0) {
      query = query.or(orFilters.join(','));
    }

    const { data: rows, error: fetchErr } = await query.limit(10);
    if (fetchErr) throw fetchErr;

    // Check if running on mock/demo without DB records
    if (!rows || rows.length === 0) {
      if (String(user.id || '').startsWith('mock-')) {
        throw new Error(
          state.lang === 'id'
            ? 'Akun demo ini tidak terhubung ke baris database Supabase. Silakan login menggunakan akun orang tua resmi.'
            : 'This demo account is not linked to a Supabase database record. Please log in with a registered parent account.'
        );
      }
      throw new Error(
        state.lang === 'id'
          ? 'Data akun orang tua tidak ditemukan di database.'
          : 'Parent account record was not found in the database.'
      );
    }

    // 2. If changing password, verify that currentPin matches DB or current state password
    if (changingPassword) {
      const pinMatches = rows.some(r => {
        const storedPin = String(r.pin || '').trim();
        return storedPin === currentPin || (!storedPin && currentPin === 'Untukmasadepan');
      });
      const statePinMatches = user.pin && String(user.pin).trim() === currentPin;
      const defaultPinMatches = (!user.pin || user.pin === 'Untukmasadepan') && currentPin === 'Untukmasadepan';

      if (!pinMatches && !statePinMatches && !defaultPinMatches) {
        showToast(
          state.lang === 'id'
            ? 'Kata sandi saat ini salah. Pastikan kata sandi sesuai (default: Untukmasadepan).'
            : 'Current password is incorrect. Please verify your current password.',
          '⚠️'
        );
        return;
      }
    }

    // 3. Build update payload
    const updatePayload = {
      parent_name: newName,
      phone_number: cleanNewPhone || newPhone,
    };
    if (newEmail) updatePayload.email = newEmail;
    if (changingPassword) updatePayload.pin = newPin;

    // 4. Update all matching parent rows and verify with .select()
    const parentIds = rows.map(r => r.id);
    const { data: updatedRows, error: updateErr } = await sb
      .from('parents')
      .update(updatePayload)
      .in('id', parentIds)
      .select('id, parent_name, phone_number, email, pin');

    if (updateErr) throw updateErr;

    if (!updatedRows || updatedRows.length === 0) {
      throw new Error(
        state.lang === 'id'
          ? 'Gagal memperbarui data di database (0 baris diperbarui). Periksa izin RLS tabel public.parents di Supabase.'
          : 'Database update failed (0 rows affected). Check RLS policies on public.parents in Supabase.'
      );
    }

    // 5. Update application state
    state.currentUser.name = newName;
    if (newEmail) state.currentUser.email = newEmail;
    state.currentUser.phone = cleanNewPhone || newPhone;
    if (changingPassword) state.currentUser.pin = newPin;

    // Refresh UI name fields
    const userDisplayName = document.getElementById('user-display-name');
    const dropdownFullName = document.getElementById('dropdown-full-name');
    const dashGreeting = document.getElementById('dash-greeting-name');
    const avatarInitials = document.getElementById('user-avatar-initials');
    if (userDisplayName) userDisplayName.textContent = newName;
    if (dropdownFullName) dropdownFullName.textContent = newName;
    if (dashGreeting) dashGreeting.textContent = newName.split(' ')[0];
    if (avatarInitials) avatarInitials.textContent = getInitials(newName);

    // Synchronize state.parents cache if present
    if (state.parents && Array.isArray(state.parents)) {
      state.parents.forEach(p => {
        if (parentIds.includes(p.id) || (cleanOldPhone && p.phone_number === cleanOldPhone)) {
          p.parent_name = newName;
          p.phone_number = cleanNewPhone || newPhone;
          if (newEmail) p.email = newEmail;
          if (changingPassword) p.pin = newPin;
        }
      });
    }

    closeModal('modal-parent-profile');
    showToast(
      state.lang === 'id'
        ? 'Profil berhasil diperbarui dan tersimpan di database!'
        : 'Profile updated and saved to database successfully!',
      '✅'
    );
  } catch (err) {
    console.error('[Supabase] handleSaveParentProfile error:', err);
    showToast(
      `${state.lang === 'id' ? 'Gagal menyimpan profil' : 'Failed to save profile'}: ${err.message || err}`,
      '❌'
    );
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<span data-i18n="parentProfile.saveBtn">${state.lang === 'id' ? 'Simpan Perubahan' : 'Save Changes'}</span>`;
    }
  }
}
window.handleSaveParentProfile = handleSaveParentProfile;

/* ===================================================================
   FORGOT PASSWORD MODAL — open & look up
   =================================================================== */
function openForgotPasswordModal() {
  const container = document.getElementById('forgot-result-container');
  if (container) {
    container.classList.add('hidden');
    container.innerHTML = '';
  }
  const input = document.getElementById('forgot-account-identifier');
  if (input) input.value = '';
  const submitBtn = document.getElementById('forgot-submit-btn');
  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.textContent = state.lang === 'id' ? 'Periksa Akun' : 'Check Account';
  }
  openModal('modal-forgot-password');
}
window.openForgotPasswordModal = openForgotPasswordModal;

async function handleForgotPasswordLookup() {
  const identifier = (document.getElementById('forgot-account-identifier')?.value || '').trim();
  const container = document.getElementById('forgot-result-container');
  const submitBtn = document.getElementById('forgot-submit-btn');

  if (!identifier) {
    showToast(state.lang === 'id' ? 'Masukkan email atau nomor HP terdaftar.' : 'Enter your registered email or phone number.', '⚠️');
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = state.lang === 'id' ? 'Memeriksa...' : 'Checking...';
  }

  try {
    const isEmail = identifier.includes('@');
    const cleanPhone = isEmail ? '' : normalizePhoneNumber(identifier);

    let query = sb.from('parents').select('id, parent_name, email, phone_number');
    if (isEmail) {
      query = query.ilike('email', identifier);
    } else {
      query = query.or(`phone_number.eq.${cleanPhone},phone_number.eq.${identifier}`);
    }
    let { data: rows, error } = await query.limit(3);
    if (error) {
      if (error.message && error.message.includes('email') && cleanPhone) {
        const fallback = await sb.from('parents').select('id, parent_name, phone_number')
          .or(`phone_number.eq.${cleanPhone},phone_number.eq.${identifier}`).limit(3);
        if (fallback.data) {
          rows = fallback.data;
          error = null;
        } else {
          throw error;
        }
      } else {
        throw error;
      }
    }

    if (!rows || rows.length === 0) {
      container.className = 'p-4 rounded-2xl text-xs space-y-2 border bg-red-50 border-red-200 text-red-800';
      container.innerHTML = `
        <p class="font-bold">${state.lang === 'id' ? 'Akun Tidak Ditemukan' : 'Account Not Found'}</p>
        <p class="leading-relaxed">${state.lang === 'id'
          ? 'Pastikan Anda memasukkan email atau nomor HP yang terdaftar di sekolah anak Anda.'
          : 'Please make sure you entered the email or phone number registered with your child’s school.'}</p>
        <p class="text-[11px] text-red-700 leading-relaxed">${state.lang === 'id'
          ? 'Bila Anda membutuhkan bantuan, silakan hubungi langsung pihak Plego atau sekolah anak Anda.'
          : 'If you need assistance, please contact Plego support or your child’s school directly.'}</p>
      `;
      container.classList.remove('hidden');
      return;
    }

    const matchedParent = rows.find(r => r.email && r.email.trim() !== '') || rows[0];
    const parentName = matchedParent.parent_name || (state.lang === 'id' ? 'Orang Tua' : 'Parent');
    const rawEmail = (matchedParent.email || '').trim();
    const rawPhone = (matchedParent.phone_number || '').trim();

    let maskedEmail = '';
    if (rawEmail && rawEmail.includes('@')) {
      const [u, d] = rawEmail.split('@');
      maskedEmail = (u && d) ? (u.substring(0, 2) + '***@' + d) : rawEmail;
    }

    let maskedPhone = '';
    if (rawPhone && rawPhone.length > 6) {
      maskedPhone = rawPhone.substring(0, 4) + '****' + rawPhone.substring(rawPhone.length - 3);
    } else if (rawPhone) {
      maskedPhone = rawPhone;
    }

    const contactItems = [];
    if (maskedPhone) {
      contactItems.push(state.lang === 'id' ? `No. HP: <strong>${escapeHTML(maskedPhone)}</strong>` : `Phone: <strong>${escapeHTML(maskedPhone)}</strong>`);
    }
    if (maskedEmail) {
      contactItems.push(state.lang === 'id' ? `Email: <strong>${escapeHTML(maskedEmail)}</strong>` : `Email: <strong>${escapeHTML(maskedEmail)}</strong>`);
    }

    const contactLine = contactItems.length > 0
      ? `<p class="leading-relaxed text-slate-700">${state.lang === 'id' ? 'Kontak terdaftar: ' : 'Registered contact: '}${contactItems.join(' · ')}</p>`
      : '';

    container.className = 'p-4 rounded-2xl text-xs space-y-2.5 border bg-emerald-50 border-emerald-200 text-emerald-950';
    container.innerHTML = `
      <div class="flex items-center gap-1.5 font-bold text-emerald-900 text-sm">
        <span>✓</span>
        <span>${state.lang === 'id' ? `Akun Ditemukan: ${escapeHTML(parentName)}` : `Account Found: ${escapeHTML(parentName)}`}</span>
      </div>
      ${contactLine}
      <p class="leading-relaxed text-slate-800">
        ${state.lang === 'id'
          ? 'Untuk bantuan pemulihan atau pengaturan ulang kata sandi akun ini, silakan hubungi langsung pihak Plego atau sekolah anak Anda.'
          : 'To reset your password or recover access to this account, please contact Plego support or your child’s school directly.'}
      </p>
      <p class="text-[11px] text-emerald-800 pt-1.5 border-t border-emerald-200/60 leading-relaxed">
        ${state.lang === 'id'
          ? 'Tim kami akan dengan senang hati membantu Anda mendapatkan kembali akses ke portal ini.'
          : 'Our team will be glad to assist you in regaining access to this portal.'}
      </p>
    `;
    container.classList.remove('hidden');
  } catch (err) {
    console.error('[ForgotPassword] lookup error:', err);
    if (container) {
      container.className = 'p-4 rounded-2xl text-xs space-y-2 border bg-red-50 border-red-200 text-red-800';
      container.innerHTML = `<p>${state.lang === 'id' ? 'Terjadi kendala saat memeriksa akun. Silakan coba kembali.' : 'An error occurred while checking your account. Please try again.'}</p>`;
      container.classList.remove('hidden');
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = state.lang === 'id' ? 'Periksa Akun' : 'Check Account';
    }
  }
}
window.handleForgotPasswordLookup = handleForgotPasswordLookup;

function toggleParentPasswordVisibility() {
  const input = document.getElementById('login-parent-pin');
  if (!input) return;
  const isVisible = input.type === 'text';
  input.type = isVisible ? 'password' : 'text';
  const eyeOpen   = document.getElementById('eye-icon-parent-open');
  const eyeClosed = document.getElementById('eye-icon-parent-closed');
  if (eyeOpen)   eyeOpen.classList.toggle('hidden', !isVisible);
  if (eyeClosed) eyeClosed.classList.toggle('hidden', isVisible);
}
window.toggleParentPasswordVisibility = toggleParentPasswordVisibility;

function togglePasswordVisibility(inputId = 'login-password', buttonEl = null) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const toggle = buttonEl || input.parentElement?.querySelector('.password-toggle, button');
  const isVisible = input.type === 'text';

  input.type = isVisible ? 'password' : 'text';
  if (toggle) {
    toggle.setAttribute('aria-pressed', String(!isVisible));
    toggle.setAttribute('aria-label', isVisible ? 'Tampilkan kata sandi' : 'Sembunyikan kata sandi');
    const eyeOpen = toggle.querySelector('.password-eye-open');
    const eyeClosed = toggle.querySelector('.password-eye-closed');
    if (eyeOpen) eyeOpen.classList.toggle('hidden', !isVisible);
    if (eyeClosed) eyeClosed.classList.toggle('hidden', isVisible);
  }
}
window.togglePasswordVisibility = togglePasswordVisibility;

function executeLogin(user) {
  state.currentUser = user;
  state.previewStudentId = null;
  document.getElementById('user-avatar').classList.add('hidden');
  document.getElementById('user-avatar-initials').textContent = getInitials(user.name);
  document.getElementById('user-display-name').textContent = user.name;
  document.getElementById('dropdown-full-name').textContent = user.name;
  document.getElementById('dropdown-role-label').textContent = user.classInfo;
  document.getElementById('dash-greeting-name').textContent = user.name.split(' ')[0];

  configureRolePrivacy(user.role);
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('app-wrapper').classList.remove('hidden');
  if (user.role === 'parent') {
    navigateTo('parentHub');
    loadAllFromSupabase().catch(error => {
      console.warn('[Supabase] parent data load failed:', error);
      showToast(`${state.lang === 'id' ? 'Gagal memuat data anak' : 'Could not load child data'}: ${error.message || error}`, '⚠️');
    });
    showToast(state.lang === 'id' ? `Masuk sebagai orang tua: ${user.name}` : `Signed in as parent: ${user.name}`, '👨‍👩‍👦');
  } else if (user.role === 'school') {
    try {
      localStorage.setItem(SCHOOL_SESSION_STORAGE_KEY, JSON.stringify(user));
    } catch (_) { }
    if (user.schoolKey) {
      state.schoolReportFilters.schoolKey = user.schoolKey;
    }
    state.schoolReportFilters.classId = 'all';
    state.schoolReportFilters.period = 'all';
    state.schoolReportFilters.attention = 'all';
    navigateTo('schoolReport');
    loadAllFromSupabase().catch(error => {
      console.warn('[Supabase] school data load failed:', error);
      showToast(`${state.lang === 'id' ? 'Gagal memuat data sekolah' : 'Could not load school data'}: ${error.message || error}`, '⚠️');
    });
    showToast(state.lang === 'id' ? `Masuk sebagai sekolah: ${user.schoolName || user.name}` : `Signed in as school: ${user.schoolName || user.name}`, '🏫');
  } else {
    navigateTo('dashboard');
    loadAllFromSupabase().catch(error => {
      console.warn('[Supabase] loadAllFromSupabase failed:', error);
      showToast(`${state.lang === 'id' ? 'Gagal memuat data' : 'Could not load data'}: ${error.message || error}`, '⚠️');
    });
    showToast(state.lang === 'id'
      ? `${user.role === 'admin' ? 'Masuk sebagai administrator' : 'Masuk sebagai tutor'}: ${user.name}`
      : `Signed in as ${user.role === 'admin' ? 'administrator' : 'tutor'}: ${user.name}`, '👋');
  }
}

function toggleProfileDropdown() {
  const drop = document.getElementById('profile-dropdown');
  drop.classList.toggle('hidden');
}

function handleBrandClick() {
  if (state.currentUser?.role === 'parent') {
    navigateTo('parentHub');
  } else if (state.currentUser?.role === 'school') {
    navigateTo('schoolReport');
  } else {
    navigateTo('dashboard');
  }
}

/* Configure UI & Navbar based on User Role */
function configureRolePrivacy(role) {
  const nav = document.getElementById('app-nav');
  const contextBadge = document.getElementById('topbar-context-badge');
  const badgeAppMode = document.getElementById('badge-app-mode');

  if (role === 'parent') {
    contextBadge.classList.add('hidden');
    document.getElementById('parent-preview-picker-wrap').classList.add('hidden');
    badgeAppMode.textContent = state.lang === 'id' ? 'Portal Orang Tua' : 'Parent Portal';
    badgeAppMode.className = 'text-xs uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-sunshine-light text-sunshine-dark font-bold';
    // Show Account Settings button in dropdown for parents
    const parentSettingsBtn = document.getElementById('dropdown-parent-settings-btn');
    if (parentSettingsBtn) parentSettingsBtn.classList.remove('hidden');
    nav.innerHTML = `
          <button onclick="navigateTo('parentHub')" id="nav-parentHub" class="nav-item active border-b-2 border-sage text-sage px-4 py-3 flex items-center gap-2 whitespace-nowrap">
            <span>${t('nav.parentPortal')}</span>
          </button>
          <button onclick="navigateTo('studentReport')" id="nav-studentReport" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-1.5 whitespace-nowrap">
            <span>${t('nav.studentReport') || 'Jurnal Belajar'}</span>
          </button>`;
  } else if (role === 'school') {
    contextBadge.classList.add('hidden');
    document.getElementById('parent-preview-picker-wrap')?.classList.add('hidden');
    badgeAppMode.textContent = state.lang === 'id' ? 'Rapor Sekolah' : 'School Portal';
    badgeAppMode.className = 'text-xs uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-sage/15 text-sage-700 font-bold';
    const parentSettingsBtn = document.getElementById('dropdown-parent-settings-btn');
    if (parentSettingsBtn) parentSettingsBtn.classList.add('hidden');
    nav.innerHTML = `
          <button onclick="navigateTo('schoolReport')" id="nav-schoolReport" class="nav-item active border-b-2 border-sage text-sage px-4 py-3 flex items-center gap-1.5 whitespace-nowrap">
            <span>${state.lang === 'id' ? 'Rapor Sekolah' : 'School Report'}</span>
          </button>`;
  } else {
    contextBadge.classList.remove('hidden');
    document.getElementById('parent-preview-picker-wrap').classList.remove('hidden');
    document.getElementById('parent-preview-picker-wrap').classList.add('md:flex');
    badgeAppMode.textContent = role === 'admin'
      ? (state.lang === 'id' ? 'Administrator' : 'Administrator')
      : (state.lang === 'id' ? 'Ruang Tutor' : 'Tutor Workspace');
    badgeAppMode.className = `text-xs uppercase tracking-widest px-2 py-0.5 rounded-full ${role === 'admin' ? 'bg-sage/15 text-sage-700' : 'bg-sand-200 text-forest'} font-bold`;

    const adminNavItems = role === 'admin' ? `
          <button onclick="navigateTo('adminManagement')" id="nav-adminManagement" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-1.5 whitespace-nowrap">
            <span data-i18n="nav.manageAccounts">${t('nav.manageAccounts') || 'Kelola Akun'}</span>
          </button>` : '';

    nav.innerHTML = `
          <button onclick="navigateTo('dashboard')" id="nav-dashboard" class="nav-item active border-b-2 border-sage text-sage px-4 py-3 flex items-center gap-2 whitespace-nowrap"><span>${t('nav.dashboard')}</span></button>
          <button onclick="navigateTo('curriculum')" id="nav-curriculum" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap"><span>${t('nav.curriculum')}</span></button>
          <button onclick="navigateTo('planner')" id="nav-planner" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap"><span>${t('nav.planner')}</span></button>
          <button onclick="navigateTo('observations')" id="nav-observations" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap"><span>${t('nav.observations')}</span></button>
          <button onclick="navigateTo('studentReport')" id="nav-studentReport" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-1.5 whitespace-nowrap"><span>${t('nav.studentReport') || 'Jurnal Belajar'}</span></button>
          <button onclick="navigateTo('schoolReport')" id="nav-schoolReport" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-1.5 whitespace-nowrap"><span>${state.lang === 'id' ? 'Rapor Sekolah' : 'School Report'}</span></button>
          ${adminNavItems}`;

    document.querySelector('#view-curriculum [onclick="openAddCurriculumModal()"]')
      ?.classList.toggle('hidden', role !== 'admin');

    const quickManage = document.getElementById('admin-quick-manage-btn');
    if (quickManage) quickManage.classList.toggle('hidden', role !== 'admin');

    // Hide parent settings dropdown for staff roles
    const parentSettingsBtn = document.getElementById('dropdown-parent-settings-btn');
    if (parentSettingsBtn) parentSettingsBtn.classList.add('hidden');
  }

  if (typeof updatePhotoToggleUI === 'function') {
    updatePhotoToggleUI();
  }
}
async function logout() {
  try {
    localStorage.removeItem(SCHOOL_SESSION_STORAGE_KEY);
  } catch (_) { }
  const { error } = await sb.auth.signOut();
  if (error) {
    console.warn('[Supabase] sign out failed:', error);
    showToast(`${state.lang === 'id' ? 'Gagal keluar' : 'Could not sign out'}: ${error.message || error}`, '⚠️');
    return;
  }
  state.currentUser = null;
  state.previewStudentId = null;
  if (typeof signedPhotoCache !== 'undefined' && signedPhotoCache) signedPhotoCache.clear();
  document.getElementById('profile-dropdown').classList.add('hidden');
  document.getElementById('app-wrapper').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
  document.getElementById('login-email').value = '';
  document.getElementById('login-password').value = '';
  document.getElementById('user-avatar').classList.add('hidden');
  document.getElementById('user-avatar-initials').textContent = 'PL';
  // Clear parent login fields too
  const parentPhoneEl = document.getElementById('login-parent-phone');
  const parentPinEl   = document.getElementById('login-parent-pin');
  if (parentPhoneEl) parentPhoneEl.value = '';
  if (parentPinEl)   parentPinEl.value   = '';
  showToast(state.lang === 'id' ? 'Anda telah berhasil keluar.' : 'Signed out successfully.', '🔒');
}

/*
      <button onclick="navigateTo('dashboard')" id="nav-dashboard" class="nav-item active border-b-2 border-sage text-sage px-4 py-3 flex items-center gap-2 whitespace-nowrap">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
        <span data-i18n="nav.dashboard">Beranda Guru</span>
      </button>
      <button onclick="navigateTo('curriculum')" id="nav-curriculum" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
        <span data-i18n="nav.curriculum">Kurikulum Plego v3.2</span>
      </button>
      <button onclick="navigateTo('planner')" id="nav-planner" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
        <span data-i18n="nav.planner">Perencana Pembelajaran</span>
      </button>
      <button onclick="navigateTo('observations')" id="nav-observations" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        <span data-i18n="nav.observations">Observasi & Ceklis</span>
      </button>
      <button onclick="navigateTo('parentHub')" id="nav-parentHub" class="nav-item border-b-2 border-transparent text-forest-light hover:text-forest px-4 py-3 flex items-center gap-2 whitespace-nowrap">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
        <span data-i18n="nav.parentPortal">Portofolio Anak</span>
      </button>
    `;
  }
}

function scrollParentSection(type) {
  if (type === 'try-home') {
    window.scrollTo({ top: 400, behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 800, behavior: 'smooth' });
  }
}
*/

/* =====================================================================
   4. LANGUAGE SWITCHER (EN / ID)
   ===================================================================== */
function setLanguage(lang) {
  state.lang = lang;

  const btnId = document.getElementById('btn-lang-id');
  const btnEn = document.getElementById('btn-lang-en');
  if (btnId && btnEn) {
    if (lang === 'id') {
      btnId.className = 'px-2.5 py-1 rounded-full transition-all duration-200 bg-sage text-white shadow-sm';
      btnEn.className = 'px-2.5 py-1 rounded-full transition-all duration-200 text-forest hover:text-sage';
    } else {
      btnEn.className = 'px-2.5 py-1 rounded-full transition-all duration-200 bg-sage text-white shadow-sm';
      btnId.className = 'px-2.5 py-1 rounded-full transition-all duration-200 text-forest hover:text-sage';
    }
  }

  const btnLoginEn = document.getElementById('btn-login-lang-en');
  const btnLoginId = document.getElementById('btn-login-lang-id');
  if (btnLoginEn && btnLoginId) {
    if (lang === 'id') {
      btnLoginId.className = 'px-3.5 py-1 rounded-full transition-all duration-200 bg-[#17233F] text-white';
      btnLoginEn.className = 'px-3.5 py-1 rounded-full transition-all duration-200 text-slate-600 hover:text-[#17233F]';
    } else {
      btnLoginEn.className = 'px-3.5 py-1 rounded-full transition-all duration-200 bg-[#17233F] text-white';
      btnLoginId.className = 'px-3.5 py-1 rounded-full transition-all duration-200 text-slate-600 hover:text-[#17233F]';
    }
  }

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang][key]) {
      el.textContent = i18n[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[lang][key]) el.setAttribute('placeholder', i18n[lang][key]);
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
    const key = el.dataset.i18nAriaLabel;
    if (i18n[lang][key]) el.setAttribute('aria-label', i18n[lang][key]);
  });

  updateCurriculumFormLanguage();
  if (state.currentUser) {
    configureRolePrivacy(state.currentUser.role);
    const activeNavId = (state.currentView === 'adminManagement')
      ? 'nav-adminManagement'
      : `nav-${state.currentView}`;
    const activeBtn = document.getElementById(activeNavId);
    if (activeBtn) {
      document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('border-sage', 'text-sage');
        btn.classList.add('border-transparent', 'text-forest-light');
      });
      activeBtn.classList.remove('border-transparent', 'text-forest-light');
      activeBtn.classList.add('border-sage', 'text-sage');
    }
    renderView();
  }
  const modalAct = document.getElementById('modal-activity');
  if (state.selectedActivity && modalAct && !modalAct.classList.contains('hidden')) {
    openCurriculumGuide(state.selectedActivity.id);
  }
  const modalObs = document.getElementById('modal-observation');
  if (modalObs && !modalObs.classList.contains('hidden')) {
    const selectedMilestone = document.querySelector('#obs-milestone-select option:checked')?.dataset.unitId;
    renderObservationMilestones(selectedMilestone);
    const obsModalTitle = document.getElementById('obs-modal-student-name');
    if (obsModalTitle) {
      obsModalTitle.textContent = `${lang === 'id' ? 'Observasi' : 'Observation'}: ${state.selectedStudentForObs?.name || ''}`;
    }
  }
  const modalAdd = document.getElementById('modal-add-student');
  if (modalAdd && !modalAdd.classList.contains('hidden')) {
    openAddStudentModal();
  }
  const modalForgot = document.getElementById('modal-forgot-password');
  if (modalForgot && !modalForgot.classList.contains('hidden')) {
    const submitBtn = document.getElementById('forgot-submit-btn');
    if (submitBtn) submitBtn.textContent = lang === 'id' ? 'Periksa Akun' : 'Check Account';
    const container = document.getElementById('forgot-result-container');
    const idInput = document.getElementById('forgot-account-identifier');
    if (container && !container.classList.contains('hidden') && idInput && idInput.value.trim()) {
      handleForgotPasswordLookup();
    }
  }
  showToast(lang === 'id' ? 'Bahasa beralih ke Bahasa Indonesia' : 'Language switched to English', '🌐');
}
window.setLanguage = setLanguage;

function updateCurriculumFormLanguage() {
  const translations = {
    level: {
      'level-0': ['Level 0 - Green (Preschool - PLEGO Blocks)', 'Level 0 - Hijau (PAUD - PLEGO Blocks)'],
      'level-1': ['Level 1 - Yellow (Grades 1–3 Precoding)', 'Level 1 - Kuning (SD 1–3 Precoding)'],
      'level-2': ['Level 2 - Red (Grades 4–5 Micro:bit + AI)', 'Level 2 - Merah (SD 4–5 Micro:bit + AI)'],
      'level-3': ['Level 3 - Blue (Middle School Text Coding/IoT)', 'Level 3 - Biru (SMP Text Coding/IoT)'],
    },
    bloom: {
      Remembering: ['Remembering', 'Mengingat'],
      Understanding: ['Understanding', 'Memahami'],
      Applying: ['Applying', 'Menerapkan'],
      Analyzing: ['Analyzing', 'Menganalisis'],
      Creating: ['Creating', 'Mencipta'],
    },
    domain: {
      science: ['Science', 'Sains'],
      technology: ['Technology / Precoding', 'Teknologi / Precoding'],
      engineering: ['Engineering', 'Rekayasa'],
      math: ['Math', 'Matematika'],
    },
  };
  ['level', 'bloom', 'domain'].forEach(group => {
    const select = document.getElementById(`new-curr-${group}`);
    if (!select) return;
    [...select.options].forEach(option => {
      const label = translations[group][option.value];
      if (label) option.textContent = label[state.lang === 'en' ? 0 : 1];
    });
  });
  const semester = document.getElementById('new-curr-semester');
  if (semester) {
    semester.options[0].textContent = state.lang === 'id' ? 'Gasal' : 'Odd';
    semester.options[1].textContent = state.lang === 'id' ? 'Genap' : 'Even';
  }
}

function isScheduleMatchingStudent(schedule, student) {
  if (!schedule || !student) return false;

  // 1. Direct class ID match (strict when both classIds are present)
  if (schedule.classId && student.classId) {
    return String(schedule.classId) === String(student.classId);
  }

  // 2. Class name exact match (strict when both classNames are present)
  const schedClassName = String(schedule.className || '').trim().toLowerCase();
  const studentClassName = String(student.className || '').trim().toLowerCase();
  if (schedClassName && studentClassName && schedClassName !== '—' && studentClassName !== '—') {
    return schedClassName === studentClassName;
  }

  // 3. Fallback only when classId/className is missing: match through school key
  const studentSchoolKey = getStudentSchoolKey(student);
  if (studentSchoolKey && studentSchoolKey !== 'other') {
    const schedClassObj = (state.classes || []).find(c => c.id === schedule.classId);
    const schedSchoolKey = schedClassObj
      ? getStudentSchoolKey({
        schoolName: schedClassObj.schools?.name,
        className: schedClassObj.name,
        schoolId: schedClassObj.school_id
      })
      : getStudentSchoolKey({ className: schedule.className });

    if (schedSchoolKey && schedSchoolKey === studentSchoolKey) {
      return true;
    }

    // Keyword matching on schedule.className for this school (exclude color words to prevent cross-school collisions)
    const schoolKeywords = {
      azhari: ['azhari', 'rasuna'],
      masa_kecil: ['masa kecil'],
      miftahul_ulum: ['miftahul', 'miftahul ulum'],
      early_step: ['early step'],
      citra_alam: ['citra alam']
    };
    const kws = schoolKeywords[studentSchoolKey] || [studentSchoolKey];
    if (kws.some(kw => schedClassName.includes(kw))) {
      return true;
    }
  }

  // 4. Student schoolName matching in schedule.className
  const studentSchoolName = String(student.schoolName || '').trim().toLowerCase();
  if (studentSchoolName && studentSchoolName !== '—' && schedClassName.includes(studentSchoolName)) {
    return true;
  }

  return false;
}

function getRelevantMissionsForStudent(student) {
  const currentStudent = student || state.selectedStudentForObs;
  if (!currentStudent) return [];

  // Filter schedule assignments strictly from Lesson Planner (Perencana Pembelajaran)
  const matchingSchedules = (state.scheduleItems || []).filter(item =>
    isScheduleMatchingStudent(item, currentStudent)
  );

  // Sort chronologically by scheduled date so missions appear in sequence
  matchingSchedules.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));

  const seenKeys = new Set();
  const seenTitles = new Set();
  const missions = [];

  for (const schedule of matchingSchedules) {
    const unit = (state.curriculumData || []).find(u =>
      (schedule.curriculumUnitId && u.id === schedule.curriculumUnitId) ||
      (schedule.actTitle && bText(u, 'title')?.trim().toLowerCase() === schedule.actTitle.trim().toLowerCase())
    );

    const title = (unit ? bText(unit, 'title') : schedule.actTitle) || '';
    if (!title || title === '—') continue;

    const dedupKey = (schedule.curriculumUnitId || title).trim().toLowerCase();
    const titleKey = title.trim().toLowerCase();
    if (seenKeys.has(dedupKey) || seenTitles.has(titleKey)) continue;

    seenKeys.add(dedupKey);
    seenTitles.add(titleKey);

    const missionObj = unit ? {
      ...unit,
      _isScheduled: true,
      _scheduledDate: schedule.date || '',
      _scheduledClassName: schedule.className || '',
      _scheduleId: schedule.id || null,
      _curriculumUnitId: schedule.curriculumUnitId || unit.id || null,
      _activityId: schedule.activityId || schedule.curriculumUnitId || unit.id || null,
    } : {
      id: schedule.curriculumUnitId || schedule.id,
      title_id: schedule.actTitle,
      title_en: schedule.actTitleEn || schedule.actTitle,
      domain: schedule.domain || 'science',
      elo: schedule.notes || '',
      description_id: schedule.notes || '',
      _isScheduled: true,
      _scheduledDate: schedule.date || '',
      _scheduledClassName: schedule.className || '',
      _scheduleId: schedule.id || null,
      _curriculumUnitId: schedule.curriculumUnitId || null,
      _activityId: schedule.activityId || schedule.curriculumUnitId || null,
      _fromDB: true
    };

    missions.push(missionObj);
  }

  return missions;
}

function cleanObservationTitle(str) {
  return String(str || '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .toLowerCase()
    .replace(/^(misi|mission)\s*(\d+|[a-z0-9_-]+)?\s*[:\-–]\s*/i, '')
    .replace(/[^\w\s]/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractObservationCoreWords(str) {
  const cleaned = cleanObservationTitle(str);
  const stopWords = new Set(['misi', 'mission', 'dan', 'di', 'ke', 'dari', 'yang', 'untuk', 'dengan', 'the', 'of', 'and', 'to', 'in', 'on', 'a', 'an']);
  return cleaned.split(' ').filter(w => w.length > 2 && !stopWords.has(w));
}

function getStudentObservations(student) {
  const currentStudent = student || state.selectedStudentForObs;
  if (!currentStudent) return [];

  const studentIds = new Set();
  const studentNames = new Set();

  function addId(v) {
    if (v === null || v === undefined) return;
    const s = String(v).trim().toLowerCase();
    if (s && s !== '—') studentIds.add(s);
  }
  function addName(v) {
    if (v === null || v === undefined) return;
    const s = String(v).trim().toLowerCase();
    if (s && s !== '—') studentNames.add(s);
  }

  addId(currentStudent.id);
  addId(currentStudent.uuid);
  addId(currentStudent.student_id);
  addId(currentStudent.studentId);
  addName(currentStudent.name);
  addName(currentStudent.full_name);
  addName(currentStudent.nickname);

  const roster = [...(state.allStudents || []), ...(state.students || [])];
  const matchedInRoster = roster.find(s =>
    (s.id && studentIds.has(String(s.id).toLowerCase())) ||
    (s.name && studentNames.has(String(s.name).trim().toLowerCase())) ||
    (s.full_name && studentNames.has(String(s.full_name).trim().toLowerCase()))
  );
  if (matchedInRoster) {
    addId(matchedInRoster.id);
    addId(matchedInRoster.uuid);
    addName(matchedInRoster.name);
    addName(matchedInRoster.full_name);
    addName(matchedInRoster.nickname);
  }

  return (state.databaseObservations || []).filter(obs => {
    const obsStudentId = String(obs.student_id || obs.studentId || '').trim().toLowerCase();
    if (obsStudentId && studentIds.has(obsStudentId)) return true;

    const obsStudentName = String(obs.studentName || obs.student_name || '').trim().toLowerCase();
    if (obsStudentName) {
      if (studentNames.has(obsStudentName)) return true;
      for (const n of studentNames) {
        if (n.length >= 3 && (obsStudentName.includes(n) || n.includes(obsStudentName))) return true;
      }
    }

    if (obsStudentId) {
      const obsStudentObj = roster.find(s => String(s.id).toLowerCase() === obsStudentId);
      if (obsStudentObj) {
        const objName = String(obsStudentObj.name || obsStudentObj.full_name || '').trim().toLowerCase();
        if (objName && studentNames.has(objName)) return true;
        for (const n of studentNames) {
          if (n.length >= 3 && (objName.includes(n) || n.includes(objName))) return true;
        }
      }
    }

    return false;
  });
}

function isMissionObservedForStudent(mission, studentObsList) {
  if (!mission || !studentObsList || !studentObsList.length) {
    return { isObserved: false, observation: null };
  }

  const mUnitIds = new Set([
    mission.id,
    mission.curriculumUnitId,
    mission._curriculumUnitId,
    mission.activity_id,
    mission.activityId,
    mission._activityId
  ].filter(Boolean).map(v => String(v).toLowerCase()));

  const mSchedIds = new Set([
    mission.schedule_id,
    mission.scheduleId,
    mission._scheduleId
  ].filter(Boolean).map(v => String(v).toLowerCase()));

  const mTitles = [
    typeof bText === 'function' ? bText(mission, 'title') : '',
    mission.title,
    mission.title_id,
    mission.title_en,
    mission.actTitle,
    mission.actTitleEn
  ].filter(Boolean);

  const mCleanTitles = mTitles.map(cleanObservationTitle).filter(Boolean);
  const mCoreWords = mTitles.flatMap(extractObservationCoreWords);
  const mDate = String(mission._scheduledDate || mission.scheduledDate || mission.date || '').slice(0, 10);

  const distinctiveKeywords = [
    'wakatobi', 'maumere', 'jayapura', 'ternate', 'banda', 'morotai', 'merauke',
    'rinjani', 'alor', 'sulawesi', 'tengah', 'banjarmasin', 'mandalika', 'bitung',
    'biak', 'bali', 'kintamani', 'kalimantan', 'penida', 'toraja', 'ambon', 'ende',
    'sumbawa', 'buleleng', 'rebo', 'bima', 'dompu', 'sikka', 'tabuk', 'lovin', 'kelimutu'
  ];

  // 1a. Exact schedule/session ID match across all observations first
  if (mSchedIds.size > 0) {
    const exactScheduleObs = studentObsList.find(obs => {
      const obsSchedId = String(obs.schedule_id || obs.scheduleId || '').toLowerCase();
      return obsSchedId && mSchedIds.has(obsSchedId);
    });
    if (exactScheduleObs) {
      return { isObserved: true, observation: exactScheduleObs };
    }
  }

  for (const obs of studentObsList) {
    // Never match an observation that is explicitly linked to a DIFFERENT scheduled session
    const obsSchedId = String(obs.schedule_id || obs.scheduleId || '').toLowerCase();
    if (obsSchedId && mSchedIds.size > 0 && !mSchedIds.has(obsSchedId)) {
      continue;
    }

    // 1b. Curriculum unit ID match (only if obs has no conflicting schedule_id)
    const obsUnitId = String(obs.curriculum_unit_id || obs.unit_id || obs.activity_id || obs.mission_id || '').toLowerCase();
    if (obsUnitId && mUnitIds.has(obsUnitId)) {
      return { isObserved: true, observation: obs };
    }

    // 2. Title matching (strict enough to avoid mixing Misi 1 / Misi 4 / Misi 5)
    const obsTitles = [obs.milestone, obs.title, obs.activity_title].filter(Boolean);
    const obsCleanTitles = obsTitles.map(cleanObservationTitle).filter(Boolean);
    const obsCoreWords = obsTitles.flatMap(extractObservationCoreWords);

    // 2a. Clean title exact match
    for (const mt of mCleanTitles) {
      for (const ot of obsCleanTitles) {
        if (mt === ot) return { isObserved: true, observation: obs };
      }
    }

    // 2b. Unique distinctive island/mission keyword overlap (only if no conflicting mission number)
    const commonWords = mCoreWords.filter(w => obsCoreWords.includes(w));
    if (commonWords.some(w => distinctiveKeywords.includes(w))) {
      return { isObserved: true, observation: obs };
    }

    // 3. Date match if both have valid schedule date + substring/keyword match
    const obsDate = String(obs.created_at || obs.date || '').slice(0, 10);
    if (mDate && obsDate && mDate === obsDate && commonWords.length >= 1) {
      return { isObserved: true, observation: obs };
    }
  }

  return { isObserved: false, observation: null };
}

// Backward-compatible wrappers
function getStudentObservedMilestones(student) {
  const obsList = getStudentObservations(student);
  const observedMap = new Map();
  obsList.forEach(obs => {
    const raw = String(obs.milestone || '').trim();
    if (raw) {
      observedMap.set(raw.toLowerCase(), obs);
      const cleaned = cleanObservationTitle(raw);
      if (cleaned) observedMap.set(cleaned, obs);
    }
  });
  return observedMap;
}

function isMissionCompletedForStudent(mission, studentObsListOrMap) {
  if (Array.isArray(studentObsListOrMap)) {
    return isMissionObservedForStudent(mission, studentObsListOrMap).isObserved;
  }
  const student = state.selectedStudentForObs;
  const list = getStudentObservations(student);
  return isMissionObservedForStudent(mission, list).isObserved;
}

function renderObservationMilestones(selectedUnitId, student, missionsList, totalScheduledCount = 0, completedScheduledCount = 0) {
  const milestoneSelect = document.getElementById('obs-milestone-select');
  const hintEl = document.getElementById('obs-single-milestone-hint');
  if (!milestoneSelect) return;
  const currentStudent = student || state.selectedStudentForObs;
  const allMilestones = getRelevantMissionsForStudent(currentStudent);
  const milestones = missionsList || allMilestones;
  const totalCount = totalScheduledCount || allMilestones.length;
  const completedCount = completedScheduledCount;

  if (!milestones.length) {
    milestoneSelect.disabled = true;
    if (completedCount > 0 && !state.showAllObsMissions) {
      milestoneSelect.innerHTML = `<option value="" disabled selected>${state.lang === 'id' ? '✅ Seluruh misi terjadwal telah selesai diobservasi untuk siswa ini' : '✅ All scheduled missions completed for this student'}</option>`;
      if (hintEl) {
        hintEl.innerHTML = `<div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 font-medium text-xs mt-1 leading-relaxed flex items-center justify-between gap-2">
          <span>✅ <strong>Seluruh ${totalCount} misi terjadwal telah tercatat</strong> untuk ${escapeHTML(currentStudent?.name || 'siswa ini')}.</span>
          <button type="button" onclick="toggleShowAllObsMissions()" class="px-2.5 py-1 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold text-[11px] hover:bg-emerald-100 transition shadow-2xs flex-shrink-0">
            👁️ Tampilkan Semua (${totalCount})
          </button>
        </div>`;
      }
    } else {
      milestoneSelect.innerHTML = `<option value="" disabled selected>${state.lang === 'id' ? '⚠️ Belum ada misi yang dijadwalkan di Perencana Pembelajaran untuk sekolah/kelas ini' : '⚠️ No missions scheduled in Lesson Planner for this school/class'}</option>`;
      if (hintEl) {
        const schKey = getStudentSchoolKey(currentStudent);
        const schPreset = SCHOOL_REPORT_PRESETS[schKey];
        const schName = currentStudent?.className || schPreset?.displayName || 'sekolah/kelas ini';
        hintEl.innerHTML = `<span class="inline-block p-2.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-semibold text-xs mt-1 leading-relaxed">⚠️ Belum ada aktivitas/misi yang dijadwalkan di <strong>Perencana Pembelajaran</strong> untuk ${escapeHTML(schName)}. Silakan buat jadwal kegiatan di menu Perencana Pembelajaran terlebih dahulu.</span>`;
      }
    }
    return;
  }

  milestoneSelect.disabled = false;
  const placeholder = `<option value="" disabled selected>${state.lang === 'id' ? 'Pilih misi / indikator yang diamati...' : 'Choose an observation indicator...'}</option>`;
  milestoneSelect.innerHTML = placeholder + milestones.map((item, idx) => {
    const title = bText(item, 'title') || item.title_id || item.actTitle || 'Misi';
    const dateText = item._scheduledDate ? ` · ${item._scheduledDate}` : '';
    const completedBadge = item._isCompleted ? ' [Sudah Ada Data]' : '';
    return `<option value="${escapeHTML(title)}" data-unit-id="${escapeHTML(item.id)}" data-idx="${idx}">Misi ${idx + 1}: ${escapeHTML(title)}${dateText}${completedBadge}</option>`;
  }).join('');

  if (selectedUnitId) {
    const selectedOption = [...milestoneSelect.options].find(option => option.dataset.unitId === selectedUnitId);
    if (selectedOption) milestoneSelect.value = selectedOption.value;
  }

  if (hintEl && currentStudent) {
    if (!state.showAllObsMissions && completedCount > 0) {
      hintEl.innerHTML = `<span class="text-[11px] text-forest-light">Menampilkan <strong>${milestones.length} misi tersisa</strong> yang belum diisi (${completedCount} dari ${totalCount} misi sudah selesai).</span>`;
    } else {
      hintEl.innerHTML = `<span class="text-[11px] text-forest-light">Menampilkan ${milestones.length} misi sesuai jadwal Perencana Pembelajaran (${escapeHTML(currentStudent.className || 'Kelas Siswa')}).</span>`;
    }
  }
}

/* =====================================================================
   5. VIEW CONTROLLER WITH STRICT PRIVACY CHECKS
   ===================================================================== */
function navigateTo(viewName) {
  // PRIVACY BOUNDARY ENFORCEMENT:
  // If user is parent, allow parentHub and official studentReport.
  if (state.currentUser?.role === 'parent' && viewName !== 'parentHub' && viewName !== 'studentReport') {
    viewName = 'parentHub';
    showToast('Akses dibatasi untuk akun orang tua', '🔒');
  }
  // If user is school, allow only schoolReport.
  if (state.currentUser?.role === 'school' && viewName !== 'schoolReport') {
    viewName = 'schoolReport';
    showToast(state.lang === 'id' ? 'Akses dibatasi untuk akun sekolah' : 'Access restricted to school report', '🔒');
  }

  if (viewName === 'admins' || viewName === 'tutors') {
    switchAdminTab(viewName);
    return;
  }
  if (viewName === 'adminManagement') {
    switchAdminTab(state.adminTab || 'admins');
    return;
  }

  state.currentView = viewName;
  document.getElementById('profile-dropdown')?.classList.add('hidden');

  ['dashboard', 'curriculum', 'planner', 'observations', 'parentHub', 'adminManagement', 'studentReport', 'schoolReport'].forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.add('hidden');
  });

  const activeEl = document.getElementById(`view-${viewName}`);
  if (activeEl) activeEl.classList.remove('hidden');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('border-sage', 'text-sage');
    btn.classList.add('border-transparent', 'text-forest-light');
  });
  const activeBtn = document.getElementById(`nav-${viewName}`);
  if (activeBtn) {
    activeBtn.classList.remove('border-transparent', 'text-forest-light');
    activeBtn.classList.add('border-sage', 'text-sage');
  }

  renderView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderView() {
  if (typeof updatePhotoToggleUI === 'function') updatePhotoToggleUI();
  if (typeof syncObsViewModeUI === 'function') syncObsViewModeUI();
  if (state.obsViewMode === 'per_mission' && typeof renderObsTableView === 'function') {
    renderObsTableView();
  }
  switch (state.currentView) {
    case 'dashboard': renderDashboard(); break;
    case 'curriculum': renderCurriculum(); break;
    case 'planner': renderPlanner(); break;
    case 'observations': renderObservations(); break;
    case 'parentHub': renderParentHub(); break;
    case 'studentReport': renderStudentReport(); break;
    case 'schoolReport': renderSchoolReport(); break;
  }
}

/* =====================================================================
   6. CORE FLOW RENDERERS
   ===================================================================== */

/* FLOW 1: DASHBOARD */
function renderDashboard() {
  const scheduleContainer = document.getElementById('dashboard-schedule-container');
  const attentionList = document.getElementById('attention-list');
  const currentDate = new Date();
  const todayKey = toLocalDateKey(currentDate);
  document.getElementById('dashboard-schedule-subtitle').textContent =
    `${currentDate.toLocaleDateString(state.lang === 'id' ? 'id-ID' : 'en-US', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })} · ${state.activeClassId
      ? state.classes.find(classItem => classItem.id === state.activeClassId)?.name || ''
      : (state.lang === 'id' ? 'Semua kelas' : 'All classes')}`;
  const todayLessons = state.scheduleItems.filter(item => item.date === todayKey);
  todayLessons.sort((left, right) => (left.time || '').localeCompare(right.time || ''));
  const studentsReady = state.databaseStatus.students;
  const scheduleReady = state.databaseStatus.schedule;
  const observationsReady = state.databaseStatus.observations;
  const dashboardStudents = state.students;
  const needingObs = studentsReady && observationsReady
    ? dashboardStudents.filter(student => student.needsAttention)
    : [];

  const weekStart = new Date(currentDate);
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const weeklyLessons = state.scheduleItems.filter(item => {
    const date = new Date(`${item.date}T00:00:00`);
    return date >= weekStart && date < weekEnd;
  });
  const deliveredLessons = weeklyLessons.filter(item => isScheduleCompleted(item, todayKey));
  document.getElementById('dashboard-student-count').textContent =
    studentsReady ? String(dashboardStudents.length) : '—';
  document.querySelector('[data-i18n="metrics.children"]').textContent = state.activeClassId
    ? (state.lang === 'id' ? 'Anak di Kelas' : 'Children in Class')
    : i18n[state.lang]['metrics.children'];
  document.querySelector('[data-i18n="metrics.databaseRecords"]').textContent = state.activeClassId
    ? (state.lang === 'id' ? 'Di kelas terpilih' : 'In selected class')
    : i18n[state.lang]['metrics.databaseRecords'];
  document.getElementById('dashboard-weekly-schedule-count').textContent =
    scheduleReady ? String(weeklyLessons.length) : '—';
  document.getElementById('dashboard-weekly-schedule-done').textContent =
    scheduleReady ? `${deliveredLessons.length}/${weeklyLessons.length}` : '—';
  document.getElementById('dashboard-observation-count').textContent =
    observationsReady ? String(state.databaseObservationCount) : '—';
  document.getElementById('dashboard-observation-recent').textContent =
    observationsReady ? `+${state.databaseRecentObservationCount}` : '—';
  document.getElementById('dashboard-needs-observation-count').textContent =
    studentsReady && observationsReady ? String(needingObs.length) : '—';
  document.getElementById('dashboard-needs-observation-badge').textContent =
    studentsReady && observationsReady
      ? `${needingObs.length} ${state.lang === 'id' ? 'Anak' : 'Children'}`
      : '—';

  const summary = document.getElementById('dashboard-summary');
  if (scheduleReady && studentsReady && observationsReady) {
    summary.textContent = state.lang === 'id'
      ? `Hari ini ada ${todayLessons.length} aktivitas terjadwal. ${needingObs.length} anak belum diobservasi dalam 7 hari.`
      : `${todayLessons.length} activities are scheduled today. ${needingObs.length} children have not been observed in 7 days.`;
  } else {
    summary.textContent = state.lang === 'id'
      ? 'Sebagian data dashboard belum tersedia dari database. Periksa koneksi dan izin Supabase.'
      : 'Some dashboard data is unavailable from the database. Check the Supabase connection and permissions.';
  }

  scheduleContainer.innerHTML = scheduleReady
    ? (todayLessons.length ? todayLessons.slice(0, 6).map(item => {
      const domainColor = getDomainColor(item.domain || 'science');
      return `
          <div class="flex items-center justify-between p-3.5 rounded-2xl bg-sand-50 border border-sand-200 hover:border-sage transition garden-interactive-btn">
            <div class="flex items-center gap-3">
              <span class="text-xs font-bold font-mono px-2 py-1 rounded-lg bg-cream border border-sand-200 text-forest">${escapeHTML(item.time || '—')}</span>
              <div class="w-2.5 h-8 rounded-full ${domainColor.bg}"></div>
              <div>
                <h4 class="font-bold text-sm text-forest">${escapeHTML(
        bText(state.curriculumData.find(activity => activity.id === item.curriculumUnitId), 'title') ||
        (state.lang === 'id' ? 'Aktivitas STEM' : 'Title not provided')
      )}</h4>
                <p class="text-xs text-forest-light">${escapeHTML([item.tutorName, item.assistantTutorName].filter(Boolean).join(' · ') || domainColor.label)}${item.className ? ` · ${escapeHTML(item.className)}` : ''}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              ${item.curriculumUnitId ? `<button data-guide-curriculum="${escapeHTML(item.curriculumUnitId)}" class="text-xs font-semibold px-3 py-1.5 rounded-full bg-cream hover:bg-white text-forest border border-sand-200 transition">${state.lang === 'id' ? 'Panduan' : 'Guide'}</button>` : ''}
              ${state.students.length ? `<button data-observe-student="${escapeHTML(state.students[0].id)}" class="text-xs font-bold px-3 py-1.5 rounded-full bg-sage hover:bg-sage-600 text-white shadow-sm transition">${state.lang === 'id' ? 'Catat' : 'Observe'}</button>` : ''}
            </div>
          </div>
        `;
    }).join('') : `<p class="text-xs text-forest-light py-4 text-center">${state.lang === 'id' ? 'Tidak ada aktivitas terjadwal hari ini.' : 'No activities scheduled today.'}</p>`)
    : `<p class="text-xs text-forest-light py-4 text-center">${state.lang === 'id' ? 'Jadwal belum dapat dimuat dari database.' : 'Could not load the schedule from the database.'}</p>`;
  scheduleContainer.querySelectorAll('[data-guide-curriculum]').forEach(button => {
    button.addEventListener('click', () => openCurriculumGuide(button.dataset.guideCurriculum));
  });
  scheduleContainer.querySelectorAll('[data-observe-student]').forEach(button => {
    button.addEventListener('click', () => openObservationModal(button.dataset.observeStudent));
  });

  attentionList.innerHTML = studentsReady && observationsReady
    ? (needingObs.length ? needingObs.slice(0, 5).map(s => `
        <div class="flex items-center justify-between p-2.5 rounded-2xl bg-sand-50 border border-sand-200">
          <div class="flex items-center gap-2.5">
            <span class="w-9 h-9 rounded-full bg-sage-50 text-sage border border-sand-300 grid place-items-center text-[10px] font-bold">${escapeHTML(getInitials(s.name))}</span>
            <div>
              <p class="font-bold text-xs text-forest">${escapeHTML(s.name)}</p>
              <p class="text-[10px] text-terracotta font-semibold">${s.lastObsDays === null ? (state.lang === 'id' ? 'Belum pernah diamati' : 'Never observed') : `${s.lastObsDays} ${state.lang === 'id' ? 'hari lalu' : 'days ago'}`}</p>
            </div>
          </div>
          <button data-observe-student="${escapeHTML(s.id)}" class="text-xs font-bold px-3 py-1 rounded-full bg-terracotta text-white hover:bg-terracotta-dark transition">
            + ${state.lang === 'id' ? 'Amati' : 'Log'}
          </button>
        </div>
      `).join('') + (needingObs.length > 5
        ? `<button type="button" onclick="navigateTo('observations')" class="w-full rounded-xl border border-sand-200 bg-white/70 py-2 text-xs font-bold text-sage-700 hover:bg-sage-50">${state.lang === 'id' ? `Lihat ${needingObs.length - 5} anak lainnya` : `View ${needingObs.length - 5} more children`}</button>`
        : '') : `<p class="text-xs text-forest-light py-4 text-center">${state.lang === 'id' ? 'Semua anak sudah diobservasi dalam 7 hari terakhir.' : 'All children have been observed in the last 7 days.'}</p>`)
    : `<p class="text-xs text-forest-light py-4 text-center">${state.lang === 'id' ? 'Data observasi belum dapat dimuat dari database.' : 'Could not load observations from the database.'}</p>`;
  attentionList.querySelectorAll('[data-observe-student]').forEach(button => {
    button.addEventListener('click', () => openObservationModal(button.dataset.observeStudent));
  });
  renderTeacherMessageWidget();
}

function toLocalDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function isScheduleCompleted(item, todayKey = toLocalDateKey(new Date())) {
  const status = String(item.status || '').toLowerCase();
  return ['delivered', 'completed', 'done'].includes(status) ||
    Boolean(item.date && item.date < todayKey);
}

function openTodaySchedule() {
  state.plannerDate = new Date();
  navigateTo('planner');
  openScheduleSlotModal(toLocalDateKey(state.plannerDate));
}

function normalizeDateKey(value) {
  const dateValue = String(value || '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) return dateValue;
  const date = new Date(dateValue);
  return Number.isNaN(date.getTime()) ? '' : toLocalDateKey(date);
}

function readScheduleMetadata(notes) {
  const prefix = 'PLEGO_META:';
  if (!String(notes || '').startsWith(prefix)) return {};
  try {
    const metadata = JSON.parse(String(notes).slice(prefix.length));
    return {
      time: typeof metadata.time === 'string' ? metadata.time : '',
      block: typeof metadata.block === 'string' ? metadata.block : '',
    };
  } catch (error) {
    console.warn('[Supabase] Invalid schedule metadata:', error);
    return {};
  }
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(String(value || ''));
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

function getInitials(name) {
  return String(name || '').split(/\s+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
}

/* FLOW 2: CURRICULUM BROWSER */
function renderCurriculum() {
  const container = document.getElementById('curriculum-units-container');
  const tloBanner = document.getElementById('level-tlo-banner');
  const searchInput = document.getElementById('curriculum-search');
  searchInput.placeholder = state.lang === 'id'
    ? 'Cari aktivitas, perangkat, atau capaian...'
    : 'Search activities, tools, or learning outcomes...';
  searchInput.setAttribute('aria-label', state.lang === 'id' ? 'Cari unit kurikulum' : 'Search curriculum units');
  searchInput.value = state.curriculumSearch;

  const tloMap = {
    'level-0': {
      title: state.lang === 'id'
        ? 'Level 0 - Green (Preschool – Precoding, PLEGO Blocks)'
        : 'Level 0 - Green (Preschool – Precoding, PLEGO Blocks)',
      tlo_id: 'Di akhir level, peserta didik mampu memahami konsep sebab-akibat dari hubungan input–output menggunakan sensor dan aktuator PLEGO Blocks, serta membangun prototipe sederhana yang menumbuhkan problem solving dan kolaborasi dasar.',
      tlo_en: 'Learners understand cause-and-effect relationships of input-output using PLEGO Blocks sensors and actuators, constructing prototypes that foster early problem-solving.'
    },
    'level-1': {
      title: state.lang === 'id'
        ? 'Level 1 - Yellow (SD kelas 1–3 – Precoding + Block Coding)'
        : 'Level 1 - Yellow (Elementary Grades 1–3 – Precoding + Block Coding)',
      tlo_id: 'Mampu merancang alur logika sederhana dengan block coding untuk mengendalikan sensor dan aktuator PLEGO Blocks, serta menghasilkan robot mini yang merespons perintah dasar.',
      tlo_en: 'Able to design simple logic flows with block coding to command PLEGO Blocks sensors and actuators, creating mini robot projects that respond to basic instructions.'
    },
    'level-2': {
      title: state.lang === 'id'
        ? 'Level 2 - Red (SD kelas 4–5 – Block Coding + Integrasi AI, Micro:bit)'
        : 'Level 2 - Red (Elementary Grades 4–5 – Block Coding + AI Integration, Micro:bit)',
      tlo_id: 'Mampu memprogram robot berbasis Micro:bit dengan sensor kompleks dan mengintegrasikan model AI sederhana (Teachable Machine) ke dalam sistem.',
      tlo_en: 'Able to program Micro:bit robots with complex sensors and integrate simple AI classification models (Teachable Machine) into the hardware system.'
    },
    'level-3': {
      title: state.lang === 'id'
        ? 'Level 3 - Blue (SMP – Text-based Coding + AI Tooling, ESP32)'
        : 'Level 3 - Blue (Middle School – Text-based Coding + AI Tools, ESP32)',
      tlo_id: 'Mampu memprogram perangkat keras menggunakan Python/C++, menghubungkannya dengan API AI sederhana, serta merancang sistem robot/IoT yang mengambil keputusan berbasis data.',
      tlo_en: 'Able to program hardware using Python/C++, connect to AI APIs, and design IoT systems making data-driven decisions.'
    }
  };

  const currTlo = tloMap[state.selectedCurriculumLevel];
  tloBanner.innerHTML = `
        <div class="curriculum-tlo-icon" aria-hidden="true">✦</div>
        <div class="min-w-0">
          <span class="curriculum-eyebrow">${state.lang === 'id' ? 'TUJUAN PEMBELAJARAN LEVEL' : 'LEVEL LEARNING OUTCOME'}</span>
          <h2 class="font-heading font-bold text-forest text-base md:text-lg mt-1">${escapeHTML(currTlo.title)}</h2>
          <p class="text-forest-light leading-relaxed mt-2">${escapeHTML(state.lang === 'id' ? currTlo.tlo_id : currTlo.tlo_en)}</p>
        </div>
        <span class="curriculum-tlo-spark" aria-hidden="true">🌱</span>
      `;

  const searchTerm = state.curriculumSearch.trim().toLocaleLowerCase();
  document.querySelectorAll('[data-level-count]').forEach(badge => {
    const count = state.curriculumData.filter(item => item.level === badge.dataset.levelCount).length;
    badge.textContent = count;
  });
  const filtered = state.curriculumData.filter(item => {
    const matchLevel = item.level === state.selectedCurriculumLevel;
    const matchSemester = state.selectedCurriculumSemester === 'all' || item.semester === state.selectedCurriculumSemester;
    const searchableText = [
      bText(item, 'title'), bText(item, 'tools'), bText(item, 'elo'), item.domain, item.bloom, item.semester, item.week,
    ].filter(Boolean).join(' ').toLocaleLowerCase();
    return matchLevel && matchSemester && (!searchTerm || searchableText.includes(searchTerm));
  });

  const resultCount = document.getElementById('curriculum-result-count');
  resultCount.textContent = `${filtered.length} ${state.lang === 'id' ? 'unit ditemukan' : 'units found'}`;

  if (filtered.length === 0) {
    container.innerHTML = `
          <div class="curriculum-empty col-span-full">
            <span class="text-3xl" aria-hidden="true">🌿</span>
            <h3 class="font-heading font-bold text-forest mt-3">${state.lang === 'id' ? 'Belum ada unit yang cocok' : 'No matching units yet'}</h3>
            <p class="text-sm text-forest-light mt-1">${state.lang === 'id' ? 'Coba kata kunci atau filter semester yang berbeda.' : 'Try a different search term or semester filter.'}</p>
          </div>
        `;
    return;
  }

  container.innerHTML = filtered.map(item => {
    const dColor = getDomainColor(item.domain || 'engineering');
    const bloomBadge = getBloomBadge(item.bloom);
    const title = bText(item, 'title') || (state.lang === 'id' ? 'Judul belum tersedia' : 'Title not provided');
    const tools = bText(item, 'tools') || (state.lang === 'id' ? 'Belum ada perangkat' : 'No materials listed');
    const elo = bText(item, 'elo') || (state.lang === 'id' ? 'Capaian pembelajaran belum ditambahkan.' : 'No learning outcome listed.');
    const semester = item.semester === 'Gasal'
      ? (state.lang === 'id' ? 'Gasal' : 'Odd semester')
      : item.semester === 'Genap'
        ? (state.lang === 'id' ? 'Genap' : 'Even semester')
        : item.semester;
    const domainIcon = {
      science: '🔬',
      technology: '⚙️',
      engineering: '🧩',
      mathematics: '🔢',
      art: '🎨',
    }[String(item.domain || '').toLowerCase()] || '🌱';
    return `
          <article class="curriculum-unit-card garden-card-hover group">
            <div class="curriculum-card-top">
              <span class="curriculum-domain-icon" aria-hidden="true">${domainIcon}</span>
              <div class="flex flex-wrap items-center justify-end gap-1.5">
                <span class="curriculum-meta-pill">${state.lang === 'id' ? `Minggu ${escapeHTML(item.week ?? '—')}` : `Week ${escapeHTML(item.week ?? '—')}`}</span>
                <span class="curriculum-meta-pill">${escapeHTML(semester || '—')}</span>
              </div>
            </div>

            <div class="flex flex-wrap items-center gap-2 mt-4">
              <span class="curriculum-domain-label ${dColor.textColor}">${escapeHTML(dColor.label)}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${bloomBadge.bg} ${bloomBadge.text}">${escapeHTML(getBloomLabel(item.bloom) || '—')}</span>
            </div>

            <h3 class="font-heading font-bold text-forest text-lg leading-snug mt-3 group-hover:text-sage transition">
              ${escapeHTML(title)}
            </h3>

            <div class="curriculum-tools mt-4">
              <span class="curriculum-eyebrow">${state.lang === 'id' ? 'PERANGKAT EKSPLORASI' : 'EXPLORATION TOOLS'}</span>
              <p class="text-xs font-semibold text-forest mt-1 leading-relaxed">${escapeHTML(tools)}</p>
            </div>

            <div class="mt-4">
              <span class="curriculum-eyebrow">${state.lang === 'id' ? 'CAPAIAN PEMBELAJARAN' : 'LEARNING OUTCOME'}</span>
              <p class="text-xs text-forest-light leading-relaxed mt-1">${escapeHTML(elo)}</p>
            </div>

            <div class="mt-auto pt-5">
              <div class="curriculum-card-actions">
                <button type="button" data-guide-curriculum="${escapeHTML(item.id)}" class="curriculum-guide-btn garden-interactive-btn">
                  <span aria-hidden="true">📖</span> <span>${state.lang === 'id' ? 'Panduan' : 'Guide'}</span>
                </button>
                <button type="button" data-schedule-curriculum="${escapeHTML(item.id)}" class="curriculum-schedule-btn garden-interactive-btn">
                  <span>＋</span> <span>${state.lang === 'id' ? 'Jadwalkan' : 'Schedule'}</span>
                </button>
              </div>
            </div>
          </article>
        `;
  }).join('');
  container.querySelectorAll('[data-guide-curriculum]').forEach(button => {
    button.addEventListener('click', () => openCurriculumGuide(button.dataset.guideCurriculum));
  });
  container.querySelectorAll('[data-schedule-curriculum]').forEach(button => {
    button.addEventListener('click', () => scheduleCurriculumToPlanner(button.dataset.scheduleCurriculum));
  });
}

function setCurriculumLevel(level) {
  state.selectedCurriculumLevel = level;
  const pills = document.querySelectorAll('#curriculum-level-pills button');
  pills.forEach(p => {
    const isActive = p.getAttribute('onclick').includes(level);
    p.classList.toggle('is-active', isActive);
    p.setAttribute('aria-pressed', String(isActive));
  });
  renderCurriculum();
}

function setCurriculumSemester(sem) {
  state.selectedCurriculumSemester = sem;
  ['all', 'gasal', 'genap'].forEach(s => {
    const btn = document.getElementById(`sem-${s}`);
    if (s === sem.toLowerCase()) {
      btn.className = 'px-3.5 py-2 rounded-full bg-forest text-cream transition';
    } else {
      btn.className = 'px-3.5 py-2 rounded-full text-forest-light hover:text-forest transition';
    }
  });
  renderCurriculum();
}

function clearCurriculumSearch() {
  state.curriculumSearch = '';
  renderCurriculum();
  document.getElementById('curriculum-search').focus();
}

function openAddCurriculumModal() {
  if (!isAdminUser()) {
    showToast(state.lang === 'id'
      ? 'Hanya administrator yang dapat mengubah kurikulum inti.'
      : 'Only administrators can change the core curriculum.', '⚠️');
    return;
  }
  openModal('modal-add-curriculum');
}

async function handleCreateCurriculumSubmit(e) {
  e.preventDefault();
  if (!isAdminUser()) {
    showToast(state.lang === 'id'
      ? 'Hanya administrator yang dapat mengubah kurikulum inti.'
      : 'Only administrators can change the core curriculum.', '⚠️');
    return;
  }
  const level = document.getElementById('new-curr-level').value;
  const semester = document.getElementById('new-curr-semester').value;
  const week = parseInt(document.getElementById('new-curr-week').value) || 1;
  const bloom = document.getElementById('new-curr-bloom').value;
  const domain = document.getElementById('new-curr-domain').value;
  const title_id = document.getElementById('new-curr-title-id').value;
  const title_en = document.getElementById('new-curr-title-en').value;
  const tools = document.getElementById('new-curr-tools').value;
  const elo = document.getElementById('new-curr-elo').value;
  const canva_url_id = document.getElementById('new-curr-canva-id').value.trim();
  const canva_url_eng = document.getElementById('new-curr-canva-en').value.trim();

  const newItem = {
    id: 'c-custom-' + Date.now(),
    level, semester, week, bloom, domain, title_id, title_en, tools, elo,
    canva_url: canva_url_id, canva_url_eng,
  };

  if (!state.databaseStatus.curriculum) {
    showToast(state.lang === 'id'
      ? 'Kurikulum belum disimpan: database belum terhubung.'
      : 'Curriculum was not saved: the database is not connected.', '⚠️');
    return;
  }

  const savedItem = await saveCurriculumToSupabase(newItem);
  if (!savedItem) return;
  newItem.id = savedItem.id;
  newItem._fromDB = true;
  state.curriculumData.unshift(newItem);

  closeModal('modal-add-curriculum');
  setCurriculumLevel(level);
  showToast(state.lang === 'id'
    ? 'Unit kurikulum berhasil disimpan ke database.'
    : 'Curriculum unit saved to the database.', '🎉');
}

function scheduleCurriculumToPlanner(currId) {
  const item = state.curriculumData.find(c => c.id === currId);
  if (!item) return;
  navigateTo('planner');
  openScheduleSlotModal(toLocalDateKey(state.plannerDate));
}

/* UNIFIED CURRICULUM GUIDE & CANVA INTEGRATION */
function openCurriculumGuide(currId) {
  const item = state.curriculumData.find(c => c.id === currId);
  if (!item) {
    showToast(state.lang === 'id' ? 'Panduan kurikulum tidak ditemukan di database.' : 'Curriculum guide was not found in the database.', '⚠️');
    return;
  }
  state.selectedActivity = item;

  const dColor = getDomainColor(item.domain || 'engineering');
  const domainBadge = document.getElementById('act-detail-domain');
  domainBadge.className = `text-xs font-bold px-2.5 py-0.5 rounded-full ${dColor.bgLight} ${dColor.textColor}`;
  domainBadge.textContent = dColor.label;

  const ageText = item.level === 'level-0'
    ? (state.lang === 'id' ? 'Preschool / PAUD (3–6 tahun)' : 'Preschool (ages 3–6)')
    : item.level === 'level-1'
      ? (state.lang === 'id' ? 'SD Kelas 1–3 (7–9 tahun)' : 'Elementary, Grades 1–3 (ages 7–9)')
      : item.level === 'level-2'
        ? (state.lang === 'id' ? 'SD Kelas 4–5 AI (10–11 tahun)' : 'Elementary, Grades 4–5 · AI (ages 10–11)')
        : (state.lang === 'id' ? 'SMP (12–15 tahun)' : 'Middle school (ages 12–15)');
  const semesterLabel = item.semester === 'Gasal'
    ? (state.lang === 'id' ? 'Gasal' : 'Odd semester')
    : item.semester === 'Genap'
      ? (state.lang === 'id' ? 'Genap' : 'Even semester')
      : item.semester || '';
  document.getElementById('act-detail-age').textContent =
    `${ageText} · ${state.lang === 'id' ? 'Semester' : 'Semester'} ${semesterLabel} · ${state.lang === 'id' ? 'Minggu' : 'Week'} ${item.week || 1}`;
  document.getElementById('act-detail-title').textContent = bText(item, 'title') ||
    (state.lang === 'id' ? 'Judul belum tersedia' : 'Title not provided');

  const content = document.getElementById('act-detail-content');
  const toolsText = bText(item, 'tools');
  const eloText = bText(item, 'elo') ||
    (state.lang === 'id' ? 'Capaian pembelajaran belum ditambahkan.' : 'No learning outcome listed.');
  const canvaLinks = [
    {
      label: state.lang === 'id' ? 'Buka Canva (Indonesia)' : 'Open Canva (Indonesian)',
      url: item.canva_url,
    },
    {
      label: state.lang === 'id' ? 'Buka Canva (English)' : 'Open Canva (English)',
      url: item.canva_url_eng,
    },
  ].map(link => {
    try {
      const parsedUrl = link.url ? new URL(link.url) : null;
      return {
        ...link,
        url: parsedUrl?.protocol === 'https:' ? parsedUrl.href : null,
      };
    } catch {
      return { ...link, url: null };
    }
  });

  // Determine materials list
  let materials = [];
  if (item.materials_id && state.lang === 'id') materials = item.materials_id;
  else if (item.materials_en && state.lang === 'en') materials = item.materials_en;
  else if (toolsText) {
    materials = toolsText.split(',').map(s => s.trim());
    materials.push(state.lang === 'id' ? 'Baki Kayu Kerja Future Skill' : 'Future Skill work tray');
    materials.push(state.lang === 'id' ? 'Alas Kerja Katun' : 'Cotton work mat');
  } else {
    materials = state.lang === 'id'
      ? ['Perangkat PLEGO Blocks', 'Baki Kayu Kerja Future Skill']
      : ['PLEGO Blocks components', 'Future Skill wooden tray'];
  }

  // Determine steps
  let steps = [];
  if (item.steps_id && state.lang === 'id') steps = item.steps_id;
  else if (item.steps_en && state.lang === 'en') steps = item.steps_en;
  else {
    steps = [
      {
        phase: state.lang === 'id' ? '1. Undangan (Invitation)' : '1. Invitation',
        text: state.lang === 'id'
          ? `Ajak anak dengan tenang ke rak eksplorasi STEM: "Mari kita amati bagaimana ${toolsText || 'komponen ini'} dapat bekerja bersama. Maukah kamu merangkainya di atas baki?"`
          : `Calmly invite the child to the STEM shelf: "Shall we explore how ${toolsText || 'these modules'} work together on our work tray?"`
      },
      {
        phase: state.lang === 'id' ? '2. Demonstrasi (Demonstration)' : '2. Demonstration',
        text: state.lang === 'id'
          ? `Tunjukkan cara menghubungkan modul ${toolsText || 'komponen'} secara perlahan dengan gerakan tangan terisolasi (Three-Period Lesson). Beri jeda agar anak memperhatikan alur input memicu output.`
          : `Demonstrate connecting modules with deliberate, isolated hand movements (Three-Period Lesson). Pause so the child observes input triggering output.`
      },
      {
        phase: state.lang === 'id' ? '3. Eksplorasi Mandiri Anak (Child Work)' : '3. Child Work',
        text: state.lang === 'id'
          ? `Berikan kebebasan penuh bagi anak untuk menguji rangkaian sendiri. Pendidik mundur satu langkah untuk mengamati tanpa interupsi.`
          : `Grant the child complete freedom to test combinations independently. Step back and observe without interrupting spontaneous focus.`
      }
    ];
  }

  const localTips = bText(item, 'local_tips') || (state.lang === 'id'
    ? `Padukan dengan material alam Nusantara (bilah bambu halus, ranting, tempurung kelapa, batu kerikil, atau biji saga) sebagai loose-parts pelengkap rangkaian.`
    : `Combine with local Indonesian natural loose parts (smooth bamboo dowels, coconut shells, river pebbles, or seeds) to enrich sensory texture.`);

  const montessoriNotes = bText(item, 'montessori_notes') || (state.lang === 'id'
    ? `Kontrol Kesalahan (Control of Error): Bersifat mekanikal/elektronikal dari sirkuit. Anak langsung melihat apakah lampu menyala atau motor berputar tanpa perlu koreksi lisan dari pendidik.`
    : `Control of Error: Mechanical/electronic response of the circuit. The child immediately perceives whether the output triggers without verbal adult correction.`);

  content.innerHTML = `
        <!-- CANVA INTEGRATION CARD -->
        <div class="canva-resource-card">
          <div class="canva-resource-info">
            <div class="canva-resource-icon" aria-hidden="true">
              🎨
            </div>
            <div class="canva-resource-copy">
              <div class="canva-resource-title">
                <h4 class="font-heading font-bold text-forest text-sm sm:text-base">${state.lang === 'id' ? 'Materi Ajar & Slide Visual Canva' : 'Teaching Materials & Visual Slides'}</h4>
                <span class="canva-resource-badge">${state.lang === 'id' ? 'Template Siap Pakai' : 'Ready-to-use templates'}</span>
              </div>
              <p class="text-xs text-forest-light leading-relaxed">
                ${state.lang === 'id'
      ? 'Slide presentasi interaktif, lembar observasi anak, dan kartu visual langkah eksplorasi tersedia di Canva.'
      : 'Interactive presentation slides, child observation sheets, and visual exploration-step cards are available on Canva.'}
              </p>
            </div>
          </div>
          <div class="canva-resource-links">
            ${canvaLinks.map(link => link.url ? `
              <a href="${escapeHTML(link.url)}" target="_blank" rel="noopener noreferrer"
                 class="canva-resource-link garden-interactive-btn">
                <span>${escapeHTML(link.label)}</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              </a>
            ` : `
              <span class="canva-resource-link is-unavailable" aria-disabled="true">
                ${escapeHTML(link.label)} · ${state.lang === 'id' ? 'Link belum diisi' : 'Link not added'}
              </span>
            `).join('')}
          </div>
        </div>

        <!-- ELO & Summary -->
        <div class="bg-sand-50 p-4 rounded-2xl border border-sand-200">
          <span class="text-[10px] font-bold text-forest-light uppercase block mb-1">🎯 ${state.lang === 'id' ? 'ELO / Capaian Pembelajaran:' : 'Learning Outcome:'}</span>
          <p class="text-xs text-forest font-semibold leading-relaxed">${escapeHTML(eloText)}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-sand-50 border border-sand-200">
            <h4 class="font-heading font-bold text-forest text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>🧺</span> ${state.lang === 'id' ? 'Material & Komponen' : 'Materials Needed'}
            </h4>
            <ul class="space-y-1.5 text-xs text-forest">
              ${materials.map(m => `<li class="flex items-center gap-1.5"><span class="text-sage font-bold">✔</span> ${escapeHTML(m)}</li>`).join('')}
            </ul>
          </div>

          <div class="p-4 rounded-2xl bg-sunshine-light border border-sunshine/40">
            <h4 class="font-heading font-bold text-sunshine-dark text-xs uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <span>🇮🇩</span> ${state.lang === 'id' ? 'Alternatif Lokal Nusantara' : 'Local Indonesian Alternative'}
            </h4>
            <p class="text-xs text-forest leading-relaxed">
              ${escapeHTML(localTips)}
            </p>
          </div>
        </div>

        <!-- 3-Period Future Skill Presentation -->
        <div>
          <h4 class="font-heading font-bold text-forest text-sm mb-3 flex items-center gap-2">
            <span>🌱</span> ${state.lang === 'id' ? 'Langkah Presentasi Future Skill (The Presentation)' : 'Future Skill Presentation Steps'}
          </h4>
          <div class="space-y-2.5">
            ${steps.map(s => `
              <div class="p-3.5 rounded-2xl bg-cream border border-sand-200">
                <span class="font-bold text-xs text-sage block mb-1">${escapeHTML(s.phase)}</span>
                <p class="text-xs text-forest leading-relaxed">${escapeHTML(s.text)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Pedagogy Notes -->
        <div class="p-4 rounded-2xl bg-sage-50 border border-sage-100">
          <h4 class="font-heading font-bold text-sage-700 text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
            <span>🌿</span> ${state.lang === 'id' ? 'Catatan Pedagogi & Kontrol Kesalahan (Control of Error)' : 'Future Skill Pedagogy Notes'}
          </h4>
          <p class="text-xs text-forest-light leading-relaxed">
            ${escapeHTML(montessoriNotes)}
          </p>
        </div>
      `;

  openModal('modal-activity');
}

function openActivityDetail(actId) {
  openCurriculumGuide(actId);
}

function assignActivityToPlannerPrompt() {
  if (!state.selectedActivity) return;
  closeModal('modal-activity');
  navigateTo('planner');
  openScheduleSlotModal(toLocalDateKey(state.plannerDate));
}

/* FLOW 4: OVERHAULED INTERACTIVE LESSON PLANNER (DAY / WEEK / MONTH / YEAR) */
function setPlannerLayout(layout) {
  state.plannerLayout = layout;
  ['day', 'week', 'month', 'year'].forEach(l => {
    const btn = document.getElementById(`planner-btn-${l}`);
    if (btn) {
      btn.classList.toggle('is-active', l === layout);
      btn.setAttribute('aria-pressed', String(l === layout));
    }
  });
  renderPlanner();
}

function handlePlannerMonthYearChange() {
  const monthSelect = document.getElementById('planner-month-select');
  const yearSelect = document.getElementById('planner-year-select');
  if (!monthSelect || !yearSelect) return;

  const month = parseInt(monthSelect.value, 10);
  const year = parseInt(yearSelect.value, 10);

  const d = new Date(state.plannerDate);
  d.setDate(1);
  d.setFullYear(year);
  d.setMonth(month);
  state.plannerDate = d;

  renderPlanner();
}

function jumpToMonth(monthIdx, year = null) {
  const d = new Date(state.plannerDate);
  if (year !== null) d.setFullYear(year);
  d.setDate(1);
  d.setMonth(monthIdx);
  state.plannerDate = d;
  setPlannerLayout('month');
}

function printPlanner() {
  document.body.classList.add('printing-planner');
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-planner');
  }, { once: true });
  window.print();
}

// =====================================================================
// CALENDAR & PLANNER: VISUAL BADGE PALETTES & FILTERING
// =====================================================================
const TUTOR_CLASS_PALETTES = [
  { bg: 'bg-emerald-50', text: 'text-emerald-800', border: 'border-emerald-200', dot: 'bg-emerald-500', barColor: '#10b981' },
  { bg: 'bg-indigo-50', text: 'text-indigo-800', border: 'border-indigo-200', dot: 'bg-indigo-500', barColor: '#6366f1' },
  { bg: 'bg-amber-50', text: 'text-amber-800', border: 'border-amber-200', dot: 'bg-amber-500', barColor: '#f59e0b' },
  { bg: 'bg-rose-50', text: 'text-rose-800', border: 'border-rose-200', dot: 'bg-rose-500', barColor: '#f43f5e' },
  { bg: 'bg-sky-50', text: 'text-sky-800', border: 'border-sky-200', dot: 'bg-sky-500', barColor: '#0ea5e9' },
  { bg: 'bg-purple-50', text: 'text-purple-800', border: 'border-purple-200', dot: 'bg-purple-500', barColor: '#8b5cf6' },
  { bg: 'bg-teal-50', text: 'text-teal-800', border: 'border-teal-200', dot: 'bg-teal-500', barColor: '#14b8a6' },
  { bg: 'bg-orange-50', text: 'text-orange-800', border: 'border-orange-200', dot: 'bg-orange-500', barColor: '#f97316' },
  { bg: 'bg-fuchsia-50', text: 'text-fuchsia-800', border: 'border-fuchsia-200', dot: 'bg-fuchsia-500', barColor: '#d946ef' },
  { bg: 'bg-blue-50', text: 'text-blue-800', border: 'border-blue-200', dot: 'bg-blue-500', barColor: '#3b82f6' }
];

function getEntityColorTheme(name = '') {
  const str = String(name || '').trim().toLowerCase();
  if (!str || str === '—' || str === '-') {
    return { bg: 'bg-sand-100', text: 'text-forest-light', border: 'border-sand-200', dot: 'bg-sand-400', barColor: '#c5b9a8' };
  }
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % TUTOR_CLASS_PALETTES.length;
  return TUTOR_CLASS_PALETTES[index];
}

function isScheduleItemForCurrentUser(item) {
  if (!state.currentUser) return true;
  if (!item) return false;

  const user = state.currentUser;
  const userEmail = String(user.email || '').toLowerCase().trim();
  const userName = String(user.name || '').toLowerCase().trim();
  const userTutorId = user.tutorId ? String(user.tutorId).toLowerCase() : null;
  const userId = user.id ? String(user.id).toLowerCase() : null;

  // 1. Gather all recognized tutor IDs for this user
  const matchingTutorIds = new Set();
  if (userTutorId) matchingTutorIds.add(userTutorId);
  if (userId) matchingTutorIds.add(userId);

  (state.tutors || []).forEach(t => {
    if (!t) return;
    const tId = String(t.id || '').toLowerCase();
    const tEmail = String(t.email || '').toLowerCase().trim();
    const tName = String(t.full_name || '').toLowerCase().trim();

    if (userTutorId && tId === userTutorId) matchingTutorIds.add(tId);
    if (userId && tId === userId) matchingTutorIds.add(tId);
    if (userEmail && tEmail && tEmail === userEmail) matchingTutorIds.add(tId);
    if (userName && tName && (tName === userName || userName.includes(tName) || tName.includes(userName))) {
      matchingTutorIds.add(tId);
    }
  });

  const itemTutorId = item.tutorId ? String(item.tutorId).toLowerCase() : null;
  const itemAssistantTutorId = item.assistantTutorId ? String(item.assistantTutorId).toLowerCase() : null;

  if (itemTutorId && matchingTutorIds.has(itemTutorId)) return true;
  if (itemAssistantTutorId && matchingTutorIds.has(itemAssistantTutorId)) return true;

  // 2. Multi-token name & email comparison (handles "Athiyyah Syifa", "Athiyyah", "Syifa", honorifics, etc.)
  const userTokens = new Set();
  const ignoredWords = new Set(['kak', 'mba', 'pak', 'ibu', 'ustadz', 'ustadzah', 'miss', 'mister', 'guru', 'tutor', 'pendidik', 'admin', 'administrator']);

  if (userName) {
    userName.split(/[\s,._-]+/).forEach(token => {
      const clean = token.trim();
      if (clean.length >= 3 && !ignoredWords.has(clean)) userTokens.add(clean);
    });
  }
  if (userEmail) {
    const emailPrefix = userEmail.split('@')[0];
    emailPrefix.split(/[._-]+/).forEach(token => {
      const clean = token.trim();
      if (clean.length >= 3 && !ignoredWords.has(clean)) userTokens.add(clean);
    });
  }

  // Also include tokens from any matched tutor in state.tutors
  (state.tutors || []).forEach(t => {
    if (t && matchingTutorIds.has(String(t.id || '').toLowerCase()) && t.full_name) {
      String(t.full_name).toLowerCase().split(/[\s,._-]+/).forEach(token => {
        const clean = token.trim();
        if (clean.length >= 3 && !ignoredWords.has(clean)) userTokens.add(clean);
      });
    }
  });

  const itemTutorName = String(item.tutorName || '').toLowerCase().trim();
  const itemAssistantName = String(item.assistantTutorName || '').toLowerCase().trim();

  for (const token of userTokens) {
    if (itemTutorName && itemTutorName.includes(token)) return true;
    if (itemAssistantName && itemAssistantName.includes(token)) return true;
  }

  const itemTokens = [
    ...itemTutorName.split(/[\s,._-]+/),
    ...itemAssistantName.split(/[\s,._-]+/)
  ].filter(t => t.length >= 3 && !ignoredWords.has(t));

  for (const token of itemTokens) {
    if (userName && userName.includes(token)) return true;
    if (userEmail && userEmail.split('@')[0].includes(token)) return true;
  }

  return false;
}

function updatePlannerFilterUI() {
  const btnAll = document.getElementById('planner-filter-all');
  const btnMine = document.getElementById('planner-filter-mine');
  const isMine = state.plannerFilter === 'mine';

  if (btnAll && btnMine) {
    if (isMine) {
      btnMine.className = 'px-3.5 py-1.5 rounded-full bg-forest text-cream transition font-bold shadow-soft flex items-center gap-1.5 garden-interactive-btn';
      btnMine.setAttribute('aria-pressed', 'true');
      btnAll.className = 'px-3.5 py-1.5 rounded-full text-forest-light hover:text-forest transition font-bold flex items-center gap-1.5 garden-interactive-btn';
      btnAll.setAttribute('aria-pressed', 'false');
    } else {
      btnAll.className = 'px-3.5 py-1.5 rounded-full bg-forest text-cream transition font-bold shadow-soft flex items-center gap-1.5 garden-interactive-btn';
      btnAll.setAttribute('aria-pressed', 'true');
      btnMine.className = 'px-3.5 py-1.5 rounded-full text-forest-light hover:text-forest transition font-bold flex items-center gap-1.5 garden-interactive-btn';
      btnMine.setAttribute('aria-pressed', 'false');
    }
  }

  const indicator = document.getElementById('planner-filter-indicator');
  if (indicator) {
    const currentName = state.currentUser?.name || (state.lang === 'id' ? 'Saya' : 'Me');
    indicator.textContent = isMine
      ? (state.lang === 'id' ? `👤 Menampilkan: Jadwal ${currentName}` : `👤 Showing: Schedule for ${currentName}`)
      : (state.lang === 'id' ? '🌐 Menampilkan Seluruh Jadwal (Global)' : '🌐 Showing All Global Schedules');
  }
}

function setPlannerFilter(filterType = 'all') {
  state.plannerFilter = filterType === 'mine' ? 'mine' : 'all';
  updatePlannerFilterUI();
  renderPlanner();
}

window.isScheduleItemForCurrentUser = isScheduleItemForCurrentUser;
window.setPlannerFilter = setPlannerFilter;

function renderPlanner() {
  updatePlannerFilterUI();
  const container = document.getElementById('planner-view-container');
  const periodLabel = document.getElementById('planner-period-label');
  const activeDate = new Date(state.plannerDate);
  activeDate.setHours(0, 0, 0, 0);
  const weekStart = new Date(activeDate);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const weekdays = Array.from({ length: 5 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    return date;
  });
  const selectedDates = state.plannerLayout === 'day'
    ? [activeDate]
    : state.plannerLayout === 'month'
      ? (() => {
        const first = new Date(activeDate.getFullYear(), activeDate.getMonth(), 1);
        first.setDate(first.getDate() - ((first.getDay() + 6) % 7));
        return Array.from({ length: 42 }, (_, index) => {
          const date = new Date(first);
          date.setDate(first.getDate() + index);
          return date;
        });
      })()
      : weekdays;
  const locale = state.lang === 'id' ? 'id-ID' : 'en-US';
  const dayLabel = date => date.toLocaleDateString(locale, { weekday: 'long' });
  const dateLabel = date => date.toLocaleDateString(locale, { day: 'numeric', month: 'short' });
  const monthName = activeDate.toLocaleDateString(locale, { month: 'long' });
  const yearNum = activeDate.getFullYear();
  const monthLabel = `${monthName} ${yearNum}`;

  const weekStartMonth = weekdays[0].toLocaleDateString(locale, { month: 'long' });
  const weekEndMonth = weekdays[4].toLocaleDateString(locale, { month: 'long' });
  const weekStartYear = weekdays[0].getFullYear();
  const weekEndYear = weekdays[4].getFullYear();

  let formattedPeriod = '';
  if (state.plannerLayout === 'year') {
    formattedPeriod = `${state.lang === 'id' ? 'Tahun' : 'Year'} ${yearNum}`;
  } else if (state.plannerLayout === 'month') {
    formattedPeriod = monthLabel; // e.g. "November 2026"
  } else if (state.plannerLayout === 'day') {
    formattedPeriod = activeDate.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); // e.g. "Senin, 17 November 2026"
  } else {
    // Week view: always include full month and year!
    if (weekStartYear === weekEndYear) {
      if (weekStartMonth === weekEndMonth) {
        formattedPeriod = `${weekdays[0].getDate()} – ${weekdays[4].getDate()} ${weekEndMonth} ${weekEndYear}`;
      } else {
        formattedPeriod = `${weekdays[0].getDate()} ${weekStartMonth} – ${weekdays[4].getDate()} ${weekEndMonth} ${weekEndYear}`;
      }
    } else {
      formattedPeriod = `${weekdays[0].getDate()} ${weekStartMonth} ${weekStartYear} – ${weekdays[4].getDate()} ${weekEndMonth} ${weekEndYear}`;
    }
  }

  periodLabel.textContent = formattedPeriod;
  const calTitle = document.getElementById('planner-calendar-title');
  if (calTitle) {
    calTitle.textContent = formattedPeriod;
  }

  // Sync toolbar Month & Year dropdown selectors
  const monthSelect = document.getElementById('planner-month-select');
  if (monthSelect) {
    monthSelect.value = String(activeDate.getMonth());
  }
  const yearSelect = document.getElementById('planner-year-select');
  if (yearSelect) {
    yearSelect.value = String(activeDate.getFullYear());
  }

  // Filter schedule items by active Class view and quick filter (Global vs My Schedule)
  const activeClassObj = state.activeClassId
    ? (state.classes || []).find(c => String(c.id) === String(state.activeClassId))
    : null;
  const activeClassNameLower = String(activeClassObj?.name || '').trim().toLowerCase();

  const displayedScheduleItems = (state.scheduleItems || []).filter(item => {
    if (state.activeClassId) {
      if (item.classId) {
        if (String(item.classId) !== String(state.activeClassId)) return false;
      } else if (activeClassNameLower) {
        if (String(item.className || '').trim().toLowerCase() !== activeClassNameLower) return false;
      }
    }
    if (state.plannerFilter === 'mine') {
      return isScheduleItemForCurrentUser(item);
    }
    return true;
  });

  const getItemTitle = item => {
    const activity = state.curriculumData.find(entry => entry.id === item.curriculumUnitId);
    const title = activity
      ? bText(activity, 'title')
      : (state.lang === 'id' ? item.actTitle : item.actTitleEn);
    return title && !['—', '-'].includes(String(title).trim())
      ? title
      : state.lang === 'id' ? 'Aktivitas STEM' : 'Title not provided';
  };

  const renderItem = item => {
    const activity = state.curriculumData.find(entry => entry.id === item.curriculumUnitId);
    const color = getDomainColor(item.domain || activity?.domain || 'science');
    const title = getItemTitle(item);
    const isDone = isScheduleCompleted(item);
    const sessionType = {
      work_cycle: state.lang === 'id' ? 'Siklus kerja' : 'Work Cycle',
      circle_time: state.lang === 'id' ? 'Waktu lingkaran' : 'Circle Time',
      outdoor: state.lang === 'id' ? 'Kegiatan luar ruang' : 'Outdoor',
    }[item.block] || item.block;

    const tutorTheme = getEntityColorTheme(item.tutorName || item.assistantTutorName || '');
    const classTheme = getEntityColorTheme(item.className || '');

    return `
          <article class="planner-lesson-card garden-card-hover" style="border-left: 4.5px solid ${tutorTheme.barColor};">
            <div class="planner-lesson-topline">
              <span class="planner-lesson-time font-semibold text-xs text-forest">${escapeHTML(item.time || '—')}</span>
              <div class="flex items-center gap-1.5">
                <span class="planner-domain-dot ${color.bg}" aria-hidden="true"></span>
                <span class="text-[10px] font-bold uppercase tracking-wider text-forest-light/80">${escapeHTML(item.domain || 'STEM')}</span>
              </div>
            </div>
            <h4 class="planner-lesson-title mt-1.5 font-bold text-forest text-sm line-clamp-2">${escapeHTML(title)}</h4>
            
            <!-- Visual Badges: Distinct Tutor & Class Badges -->
            <div class="planner-lesson-badges flex flex-wrap items-center gap-1.5 my-2">
              ${item.tutorName && item.tutorName !== '—' ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${tutorTheme.bg} ${tutorTheme.text} border ${tutorTheme.border} shadow-2xs" title="Tutor Pengampu">
                  <span class="w-1.5 h-1.5 rounded-full ${tutorTheme.dot}" aria-hidden="true"></span>
                  <span>👤 ${escapeHTML(item.tutorName)}</span>
                </span>` : ''}
              ${item.className && item.className !== '—' ? `
                <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${classTheme.bg} ${classTheme.text} border ${classTheme.border} shadow-2xs" title="Kelas">
                  <span class="w-1.5 h-1.5 rounded-full ${classTheme.dot}" aria-hidden="true"></span>
                  <span>🏫 ${escapeHTML(item.className)}</span>
                </span>` : ''}
              ${item.block ? `<span class="planner-meta-chip text-[10px]">${escapeHTML(sessionType)}</span>` : ''}
            </div>

            ${item.assistantTutorName ? `<p class="planner-lesson-tutors text-[11px] text-forest-light mt-1"><span aria-hidden="true">✦</span> Pendamping: ${escapeHTML(item.assistantTutorName)}</p>` : ''}
            <div class="planner-lesson-footer mt-2 pt-2 border-t border-sand-200/60">
              <span class="planner-status ${isDone ? 'is-complete' : ''}">${isDone ? (state.lang === 'id' ? 'Selesai' : 'Done') : (state.lang === 'id' ? 'Terjadwal' : 'Scheduled')}</span>
              <div class="planner-lesson-actions flex items-center gap-2">
                ${activity ? `<button type="button" data-guide-curriculum="${escapeHTML(activity.id)}" class="planner-action-link">${state.lang === 'id' ? 'Panduan' : 'Guide'}</button>` : ''}
                ${state.currentUser?.role !== 'parent' ? `<button type="button" data-delete-schedule="${escapeHTML(item.id)}" class="planner-action-link is-delete">${state.lang === 'id' ? 'Hapus' : 'Delete'}</button>` : ''}
              </div>
            </div>
          </article>`;
  };

  if (!state.databaseStatus.schedule) {
    container.innerHTML = `<p class="planner-empty-state is-error">${state.lang === 'id' ? 'Jadwal belum terhubung ke database.' : 'The schedule could not be loaded from the database.'}</p>`;
  } else if (state.plannerLayout === 'year') {
    const currentYear = activeDate.getFullYear();
    const monthsData = Array.from({ length: 12 }, (_, monthIdx) => {
      const monthDate = new Date(currentYear, monthIdx, 1);
      const monthName = monthDate.toLocaleDateString(locale, { month: 'long' });
      const monthPrefix = `${currentYear}-${String(monthIdx + 1).padStart(2, '0')}`;
      const monthActivities = displayedScheduleItems.filter(item => item.date && item.date.startsWith(monthPrefix));

      const firstDay = new Date(currentYear, monthIdx, 1);
      const lastDay = new Date(currentYear, monthIdx + 1, 0);
      const totalDays = lastDay.getDate();
      const startingDay = (firstDay.getDay() + 6) % 7;

      return {
        monthIdx,
        monthName,
        totalDays,
        startingDay,
        activitiesCount: monthActivities.length,
        monthPrefix
      };
    });

    container.innerHTML = `
      <div class="planner-year-view space-y-4">
        <div class="flex items-center justify-between pb-3 border-b border-sand-200">
          <div>
            <h3 class="text-base font-extrabold text-forest">${state.lang === 'id' ? `Kalender Rencana Belajar Tahun ${currentYear}` : `Lesson Planning Calendar Year ${currentYear}`}</h3>
            <p class="text-xs text-forest-light">
              ${state.lang === 'id' ? 'Pilih salah satu bulan (misal: Agustus) untuk langsung membuka &amp; mengisi jadwal di bulan tersebut:' : 'Click on any month to view and schedule activities:'}
            </p>
          </div>
          <span class="text-xs font-black px-3.5 py-1.5 bg-forest text-cream rounded-full shadow-2xs">${currentYear}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          ${monthsData.map(m => {
      const isCurrentMonth = (new Date().getFullYear() === currentYear && new Date().getMonth() === m.monthIdx);
      const isSelectedMonth = (activeDate.getMonth() === m.monthIdx);
      return `
              <div onclick="jumpToMonth(${m.monthIdx}, ${currentYear})"
                class="bg-white rounded-2xl border-2 p-3.5 hover:shadow-soft hover:border-sage transition cursor-pointer flex flex-col justify-between ${isSelectedMonth ? 'border-forest bg-sand-50/70 ring-2 ring-forest/20' : isCurrentMonth ? 'border-sage bg-sage-50/20' : 'border-sand-200'
        }">
                <div class="flex items-center justify-between mb-2">
                  <h4 class="font-extrabold text-sm text-forest">${escapeHTML(m.monthName)}</h4>
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${m.activitiesCount > 0 ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-sand-100 text-forest-light'
        }">
                    ${m.activitiesCount} ${state.lang === 'id' ? 'aktivitas' : 'acts'}
                  </span>
                </div>

                <!-- Mini Days Header -->
                <div class="grid grid-cols-7 gap-1 text-[9px] text-center text-forest-light font-bold mb-1 select-none">
                  <span>S</span><span>S</span><span>R</span><span>K</span><span>J</span><span>S</span><span>M</span>
                </div>

                <!-- Mini Days Number Grid -->
                <div class="grid grid-cols-7 gap-1 text-[9px] text-center font-medium select-none">
                  ${Array.from({ length: m.startingDay }, () => `<span class="text-transparent">—</span>`).join('')}
                  ${Array.from({ length: m.totalDays }, (_, d) => {
          const dayNum = d + 1;
          const dateStr = `${m.monthPrefix}-${String(dayNum).padStart(2, '0')}`;
          const hasActs = displayedScheduleItems.some(item => item.date === dateStr);
          const isToday = toLocalDateKey(new Date()) === dateStr;
          return `
                      <span class="w-5 h-5 mx-auto flex items-center justify-center rounded-full ${isToday ? 'bg-forest text-cream font-bold' : hasActs ? 'bg-emerald-600 text-white font-bold' : 'text-forest hover:bg-sand-100'
            }">
                        ${dayNum}
                      </span>
                    `;
        }).join('')}
                </div>

                <div class="mt-3 pt-2 border-t border-sand-100 flex items-center justify-between text-[11px] font-bold text-sage hover:text-forest">
                  <span>${state.lang === 'id' ? 'Buka Bulan Ini' : 'Open Month'}</span>
                  <span>➔</span>
                </div>
              </div>
            `;
    }).join('')}
        </div>
      </div>
    `;
  } else if (state.plannerLayout === 'month') {
    const firstMonth = activeDate.getMonth();
    container.innerHTML = `
          <div class="planner-month">
            <div class="planner-weekday-headings">
              ${['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day, index) => `<span>${state.lang === 'id' ? day : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</span>`).join('')}
            </div>
            <div class="planner-month-grid">
              ${selectedDates.map(date => {
      const dateKey = toLocalDateKey(date);
      const items = displayedScheduleItems.filter(item => item.date === dateKey);
      const inMonth = date.getMonth() === firstMonth;
      const isToday = dateKey === toLocalDateKey(new Date());
      return `<button type="button" data-planner-date="${dateKey}" aria-label="${escapeHTML(date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' }))}${items.length ? `, ${items.length} ${state.lang === 'id' ? 'aktivitas' : 'activities'}` : ''}" class="planner-month-day ${isToday ? 'is-today' : ''} ${inMonth ? '' : 'is-outside-month'}">
                  <span class="planner-month-date">${date.getDate()}</span>
                  ${items.length ? `<span class="planner-month-events">${items.slice(0, 3).map(itm => {
        const tTheme = getEntityColorTheme(itm.tutorName || itm.className);
        const shortTutor = itm.tutorName && itm.tutorName !== '—' ? `${itm.tutorName.split(' ')[0]}: ` : '';
        return `<span class="planner-month-event text-[10px] truncate block px-1 py-0.5 rounded font-semibold ${tTheme.bg} ${tTheme.text} border ${tTheme.border}" style="border-left: 3px solid ${tTheme.barColor};" title="${escapeHTML(itm.tutorName)} · ${escapeHTML(itm.className)}: ${escapeHTML(getItemTitle(itm))}">
                      ${escapeHTML(shortTutor)}${escapeHTML(getItemTitle(itm))}
                    </span>`;
      }).join('')}${items.length > 3 ? `<span class="planner-month-more text-[10px] text-sage font-bold">+${items.length - 3} ${state.lang === 'id' ? 'lainnya' : 'more'}</span>` : ''}</span>` : ''}
                </button>`;
    }).join('')}
            </div>
          </div>`;
  } else {
    container.innerHTML = `
          <div class="planner-days-grid ${state.plannerLayout === 'week' ? 'is-week' : 'is-day'}">
            ${selectedDates.map(date => {
      const dateKey = toLocalDateKey(date);
      const items = displayedScheduleItems.filter(item => item.date === dateKey);
      const isToday = dateKey === toLocalDateKey(new Date());
      return `<section class="planner-day-column ${isToday ? 'is-today' : ''}">
                <div class="planner-day-heading">
                  <div>
                    <span class="planner-day-name">${escapeHTML(dayLabel(date))}</span>
                    <span class="planner-day-date">${escapeHTML(dateLabel(date))}</span>
                  </div>
                  <span class="planner-day-count">${items.length}</span>
                </div>
                <div class="planner-day-items">
                  ${items.length ? items.map(renderItem).join('') : `<p class="planner-empty-day">${state.plannerFilter === 'mine' ? (state.lang === 'id' ? 'Belum ada jadwal Anda di hari ini' : 'No schedule for you on this day') : (state.lang === 'id' ? 'Belum ada jadwal' : 'No lessons scheduled')}</p>`}
                </div>
                ${state.currentUser?.role !== 'parent' ? `<button type="button" data-schedule-date="${dateKey}" class="planner-add-slot">${state.lang === 'id' ? '+ Tambah aktivitas' : '+ Add activity'}</button>` : ''}
              </section>`;
    }).join('')}
          </div>`;
  }

  container.querySelectorAll('[data-guide-curriculum]').forEach(button => {
    button.addEventListener('click', () => openCurriculumGuide(button.dataset.guideCurriculum));
  });
  container.querySelectorAll('[data-delete-schedule]').forEach(button => {
    button.addEventListener('click', () => deletePlanItem(button.dataset.deleteSchedule));
  });
  container.querySelectorAll('[data-planner-date]').forEach(button => {
    button.addEventListener('click', () => {
      const date = button.dataset.plannerDate;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
      state.plannerDate = new Date(`${date}T00:00:00`);
      setPlannerLayout('day');
    });
  });
  container.querySelectorAll('[data-schedule-date]').forEach(button => {
    button.addEventListener('click', () => openScheduleSlotModal(button.dataset.scheduleDate));
  });

  const materialsContainer = document.getElementById('planner-materials-list');
  const materials = [...new Set(displayedScheduleItems
    .filter(item => item.date >= toLocalDateKey(weekdays[0]) && item.date <= toLocalDateKey(weekdays[4]))
    .map(item => bText(state.curriculumData.find(activity => activity.id === item.curriculumUnitId), 'tools'))
    .filter(Boolean)
    .flatMap(value => value.split(',').map(material => material.trim())))];
  materialsContainer.innerHTML = materials.length ? materials.map(material => `
        <label class="planner-material-item">
          <input type="checkbox" data-weekly-material value="${escapeHTML(material)}">
          <span>${escapeHTML(material)}</span>
        </label>
      `).join('') : `<p class="planner-material-empty">${state.lang === 'id' ? 'Material akan muncul dari aktivitas terjadwal minggu ini.' : 'Materials will appear from this week’s scheduled activities.'}</p>`;
  const weekStartKey = toLocalDateKey(weekdays[0]);
  const scopeKey = state.activeClassId || 'all';
  void loadWeeklyMaterialChecks(materialsContainer, materials, weekStartKey, scopeKey);
}

let weeklyMaterialLoadSequence = 0;

async function loadWeeklyMaterialChecks(container, materials, weekStart, scopeKey) {
  if (!materials.length) return;
  const requestNumber = ++weeklyMaterialLoadSequence;
  container.dataset.weekStart = weekStart;
  container.dataset.scopeKey = scopeKey;
  const checkboxes = [...container.querySelectorAll('[data-weekly-material]')];
  const canEdit = state.currentUser?.role !== 'parent' && Boolean(state.currentUser?.id);
  checkboxes.forEach(input => {
    input.disabled = true;
    input.addEventListener('change', () => {
      void saveWeeklyMaterialCheck(input, weekStart, scopeKey);
    });
  });

  if (!canEdit) return;
  try {
    const { data, error } = await sb.from('weekly_material_checks')
      .select('material, is_checked')
      .eq('user_id', state.currentUser.id)
      .eq('scope_key', scopeKey)
      .eq('week_start', weekStart)
      .in('material', materials);
    if (error) throw error;
    if (requestNumber !== weeklyMaterialLoadSequence ||
      container.dataset.weekStart !== weekStart ||
      container.dataset.scopeKey !== scopeKey) return;

    const checkedMaterials = new Map((data || []).map(item => [item.material, item.is_checked]));
    checkboxes.forEach(input => {
      input.checked = checkedMaterials.get(input.value) || false;
      input.disabled = false;
    });
  } catch (error) {
    if (requestNumber !== weeklyMaterialLoadSequence) return;
    console.warn('[Supabase] weekly materials load failed:', error);
    showToast(`${state.lang === 'id'
      ? 'Status material minggu ini gagal dimuat'
      : 'Weekly material status could not be loaded'}: ${error.message || error}`, '⚠️');
  }
}

async function saveWeeklyMaterialCheck(input, weekStart, scopeKey) {
  const isChecked = input.checked;
  input.disabled = true;
  try {
    const { error } = await sb.from('weekly_material_checks').upsert({
      user_id: state.currentUser.id,
      scope_key: scopeKey,
      week_start: weekStart,
      material: input.value,
      is_checked: isChecked,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,scope_key,week_start,material' });
    if (error) throw error;
  } catch (error) {
    console.warn('[Supabase] weekly material update failed:', error);
    input.checked = !isChecked;
    showToast(`${state.lang === 'id'
      ? 'Status material gagal disimpan'
      : 'Material status could not be saved'}: ${error.message || error}`, '⚠️');
  } finally {
    input.disabled = false;
  }
}

const searchableSelectControls = new WeakMap();

function enhanceSearchableSelect(select) {
  let control = searchableSelectControls.get(select);
  if (!control) {
    const wrapper = document.createElement('div');
    wrapper.className = 'searchable-select';
    const isRequired = select.required || select.id === 'modal-schedule-act';
    const input = document.createElement('input');
    input.type = 'search';
    input.id = `${select.id}-search`;
    input.className = select.className;
    input.placeholder = state.lang === 'id' ? 'Ketik untuk mencari...' : 'Type to search...';
    input.autocomplete = 'off';
    input.setAttribute('role', 'combobox');
    input.setAttribute('aria-autocomplete', 'list');
    input.setAttribute('aria-expanded', 'false');
    input.setAttribute('aria-controls', `${select.id}-options`);
    input.required = isRequired;

    const list = document.createElement('div');
    list.id = `${select.id}-options`;
    list.className = 'searchable-select-options hidden';
    list.setAttribute('role', 'listbox');

    select.parentNode.insertBefore(wrapper, select);
    wrapper.append(input, list, select);
    select.classList.add('searchable-select-native');
    select.required = false;
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');
    const label = select.parentElement.parentElement.querySelector(`label[for="${select.id}"]`) ||
      select.parentElement.parentElement.querySelector('label');
    if (label) label.htmlFor = input.id;

    const closeList = () => {
      list.classList.add('hidden');
      input.setAttribute('aria-expanded', 'false');
    };
    const chooseOption = option => {
      select.value = option.value;
      input.value = option.textContent.trim();
      select.dispatchEvent(new Event('change', { bubbles: true }));
      closeList();
    };
    const renderOptions = () => {
      const query = input.value.trim().toLocaleLowerCase();
      const options = [...select.options].filter(option =>
        option.textContent.trim().toLocaleLowerCase().includes(query)
      );
      list.replaceChildren();
      if (!options.length) {
        const empty = document.createElement('p');
        empty.className = 'searchable-select-empty';
        empty.textContent = state.lang === 'id' ? 'Tidak ada pilihan yang cocok.' : 'No matching options.';
        list.append(empty);
      } else {
        options.forEach(option => {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'searchable-select-option';
          button.setAttribute('role', 'option');
          button.setAttribute('aria-selected', String(option.value === select.value));
          button.textContent = option.textContent.trim();
          button.addEventListener('pointerdown', event => event.preventDefault());
          button.addEventListener('click', () => chooseOption(option));
          list.append(button);
        });
      }
      const wrapperBounds = wrapper.getBoundingClientRect();
      const roomBelow = window.innerHeight - wrapperBounds.bottom;
      list.classList.toggle('opens-up', roomBelow < 210 && wrapperBounds.top > roomBelow);
      list.classList.remove('hidden');
      input.setAttribute('aria-expanded', 'true');
    };

    input.addEventListener('focus', renderOptions);
    input.addEventListener('input', () => {
      const query = input.value.trim().toLocaleLowerCase();
      const exactOption = [...select.options].find(option =>
        option.textContent.trim().toLocaleLowerCase() === query
      );
      select.value = exactOption?.value || '';
      select.dispatchEvent(new Event('change', { bubbles: true }));
      renderOptions();
    });
    input.addEventListener('keydown', event => {
      const options = [...list.querySelectorAll('[role="option"]')];
      if (event.key === 'Escape') {
        closeList();
      } else if (event.key === 'ArrowDown' && options.length) {
        event.preventDefault();
        options[0].focus();
      } else if (event.key === 'Enter' && options.length === 1) {
        event.preventDefault();
        options[0].click();
      }
    });
    list.addEventListener('keydown', event => {
      const options = [...list.querySelectorAll('[role="option"]')];
      const activeIndex = options.findIndex(option => option === document.activeElement);
      if (event.key === 'ArrowDown' && options.length) {
        event.preventDefault();
        options[Math.min(activeIndex + 1, options.length - 1)].focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (activeIndex <= 0) input.focus();
        else options[activeIndex - 1].focus();
      } else if (event.key === 'Escape') {
        input.focus();
        closeList();
      }
    });
    wrapper.addEventListener('focusout', event => {
      if (!wrapper.contains(event.relatedTarget)) closeList();
    });

    control = { input, list, required: isRequired };
    searchableSelectControls.set(select, control);
  }

  const selectedOption = select.selectedOptions[0];
  control.input.value = selectedOption?.value ? selectedOption.textContent.trim() : '';
  control.list.classList.add('hidden');
  control.input.setAttribute('aria-expanded', 'false');
  control.input.required = control.required;
  control.input.disabled = select.disabled;
}

function openScheduleSlotModal(date = toLocalDateKey(state.plannerDate)) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses menjadwalkan aktivitas ditolak.' : 'You cannot schedule activities.', '⚠️');
    return;
  }
  if (!state.databaseStatus.schedule || !state.databaseStatus.curriculum || !state.databaseStatus.tutors) {
    showToast(state.lang === 'id'
      ? 'Database jadwal, kurikulum, atau pendidik belum siap.'
      : 'The schedule, curriculum, or tutor database is not ready.', '⚠️');
    return;
  }
  if (!state.classes.length) {
    showToast(state.lang === 'id' ? 'Belum ada kelas yang tersedia untuk dijadwalkan.' : 'No classes are available for scheduling.', '⚠️');
    return;
  }
  if (!state.curriculumData.some(item => item._fromDB)) {
    showToast(state.lang === 'id' ? 'Belum ada aktivitas kurikulum dari database.' : 'No database curriculum units are available.', '⚠️');
    return;
  }
  const selectAct = document.getElementById('modal-schedule-act');
  selectAct.innerHTML = `<option value="">${state.lang === 'id' ? 'Pilih aktivitas...' : 'Choose an activity...'}</option>` +
    state.curriculumData.filter(item => item._fromDB).map(a => `
        <option value="${escapeHTML(a.id)}">${escapeHTML(bText(a, 'title'))}</option>
      `).join('');
  const availableTutors = getSelectableTutors();
  const tutorSelect = document.getElementById('modal-schedule-tutor');
  tutorSelect.innerHTML = `<option value="">${state.lang === 'id' ? 'Pilih pendidik...' : 'Choose an educator...'}</option>` +
    availableTutors.map(tutor => `
        <option value="${escapeHTML(tutor.id)}">${escapeHTML(tutor.full_name)}</option>
      `).join('');
  const assistantSelect = document.getElementById('modal-schedule-assistant');
  assistantSelect.innerHTML = `<option value="">${state.lang === 'id' ? 'Pilih tutor pendamping (opsional)...' : 'Choose a co-tutor (optional)...'}</option>` +
    availableTutors.map(tutor => `
          <option value="${escapeHTML(tutor.id)}">${escapeHTML(tutor.full_name)}</option>
        `).join('');
  const classSelect = document.getElementById('modal-schedule-class');
  classSelect.innerHTML = `<option value="">${state.lang === 'id' ? 'Pilih kelas...' : 'Choose a class...'}</option>` +
    state.classes.map(classItem => `
        <option value="${escapeHTML(classItem.id)}">${escapeHTML(classItem.name)}</option>
      `).join('');
  document.getElementById('modal-schedule-day').value = date;
  document.getElementById('modal-schedule-time').value = '';
  const blockEl = document.getElementById('modal-schedule-block');
  if (blockEl) blockEl.value = '';
  document.querySelectorAll('#modal-schedule-lesson select').forEach(enhanceSearchableSelect);
  openModal('modal-schedule-lesson');
}

async function handleSaveScheduledLesson(e) {
  e.preventDefault();
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses menjadwalkan aktivitas ditolak.' : 'You cannot schedule activities.', '⚠️');
    return;
  }
  const date = document.getElementById('modal-schedule-day').value;
  const actId = document.getElementById('modal-schedule-act').value;
  const time = document.getElementById('modal-schedule-time').value;
  const block = document.getElementById('modal-schedule-block')?.value || 'work_cycle';
  const tutorId = document.getElementById('modal-schedule-tutor').value;
  const assistantTutorId = document.getElementById('modal-schedule-assistant').value || null;
  const classId = document.getElementById('modal-schedule-class').value;
  if (!date || !actId || !tutorId || !classId) {
    showToast(state.lang === 'id' ? 'Lengkapi tanggal, aktivitas, kelas, dan pendidik.' : 'Choose a date, activity, class, and tutor.', '⚠️');
    return;
  }
  if (assistantTutorId === tutorId) {
    showToast(state.lang === 'id' ? 'Pilih tutor pendamping yang berbeda.' : 'Choose a different co-tutor.', '⚠️');
    return;
  }
  if (state.currentUser?.role === 'teacher' &&
    ![tutorId, assistantTutorId].includes(state.currentUser.tutorId)) {
    showToast(state.lang === 'id'
      ? 'Pendidik yang sedang login harus menjadi pendidik utama atau pendamping.'
      : 'You must be the educator or co-educator for this schedule.', '⚠️');
    return;
  }

  const { error } = await sb.from('schedule_assignments').insert([{
    class_id: classId,
    activity_id: actId,
    tutor_id: tutorId,
    assistant_tutor_id: assistantTutorId,
    scheduled_date: date,
    status: 'scheduled',
    notes: `PLEGO_META:${JSON.stringify({ time, block })}`,
  }]);
  if (error) {
    console.warn('[Supabase] schedule INSERT error:', error);
    showToast(`${state.lang === 'id' ? 'Gagal menyimpan jadwal' : 'Could not save schedule'}: ${error.message}`, '⚠️');
    return;
  }
  await loadScheduleFromSupabase(true);
  closeModal('modal-schedule-lesson');
  if (state.activeClassId && state.activeClassId !== classId) {
    await setActiveClass(classId);
  }
  renderPlanner();
  if (state.currentView === 'dashboard' && typeof renderDashboard === 'function') renderDashboard();
  showToast(state.lang === 'id' ? 'Slot pembelajaran berhasil ditambahkan!' : 'Lesson slot added!', '📅');
}

async function deletePlanItem(id) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses menghapus jadwal ditolak.' : 'You cannot delete this schedule.', '⚠️');
    return;
  }
  const { data, error } = await sb.from('schedule_assignments')
    .delete()
    .eq('id', id)
    .select('id')
    .maybeSingle();
  if (error || !data) {
    console.warn('[Supabase] schedule DELETE error:', error || 'No row deleted');
    showToast(state.lang === 'id'
      ? `Jadwal tidak terhapus di database${error?.message ? `: ${error.message}` : '.'}`
      : `The schedule was not deleted from the database${error?.message ? `: ${error.message}` : '.'}`, '⚠️');
    return;
  }
  state.scheduleItems = state.scheduleItems.filter(item => item.id !== id);
  renderPlanner();
  await loadScheduleFromSupabase(true);
  renderPlanner();
  if (state.currentView === 'dashboard' && typeof renderDashboard === 'function') renderDashboard();
  showToast(state.lang === 'id' ? 'Jadwal dihapus dari database.' : 'Schedule deleted from the database.', '🗑️');
}

function changePlannerWeek(delta) {
  const nextDate = new Date(state.plannerDate);
  if (state.plannerLayout === 'year') {
    nextDate.setFullYear(nextDate.getFullYear() + delta);
  } else if (state.plannerLayout === 'month') {
    const dayOfMonth = nextDate.getDate();
    nextDate.setDate(1);
    nextDate.setMonth(nextDate.getMonth() + delta);
    const lastDayOfMonth = new Date(
      nextDate.getFullYear(),
      nextDate.getMonth() + 1,
      0
    ).getDate();
    nextDate.setDate(Math.min(dayOfMonth, lastDayOfMonth));
  } else {
    const amount = state.plannerLayout === 'day' ? 1 : 7;
    nextDate.setDate(nextDate.getDate() + delta * amount);
  }
  state.plannerDate = nextDate;
  renderPlanner();
}

function resetPlannerWeek() {
  state.plannerDate = new Date();
  renderPlanner();
}

/* FLOW 5: OBSERVATION CHECKLIST */
function renderObservations() {
  const grid = document.getElementById('students-grid');
  const feed = document.getElementById('observation-feed');

  const roster = state.students;
  const feedObservations = state.observationsLog.filter(observation => {
    const student = state.allStudents.find(item => item.id === observation.studentId);
    return !state.activeClassId || student?.classId === state.activeClassId;
  });
  const rosterCount = document.getElementById('observation-student-count');
  rosterCount.textContent = state.databaseStatus.students
    ? `${roster.length} ${state.lang === 'id' ? 'anak' : 'children'}`
    : (state.lang === 'id' ? 'Data siswa belum tersedia' : 'Student data unavailable');
  document.getElementById('obs-summary-total-label').textContent =
    state.lang === 'id' ? 'Anak terdaftar' : 'Children listed';
  document.getElementById('obs-summary-needs-label').textContent =
    state.lang === 'id' ? 'Perlu diamati' : 'Need observation';
  document.getElementById('obs-summary-recent-label').textContent =
    state.lang === 'id' ? 'Observasi tercatat' : 'Notes logged';
  document.getElementById('obs-summary-total').textContent =
    state.databaseStatus.students ? String(roster.length) : '—';
  document.getElementById('obs-summary-needs').textContent =
    state.databaseStatus.students ? String(roster.filter(student => student.needsAttention).length) : '—';
  document.getElementById('obs-summary-recent').textContent =
    state.databaseStatus.observations ? String(feedObservations.length) : '—';
  if (typeof renderObservationsAttendanceRing === 'function') {
    renderObservationsAttendanceRing(feedObservations);
  }
  if (typeof updatePhotoToggleUI === 'function') updatePhotoToggleUI();
  if (typeof syncObsViewModeUI === 'function') syncObsViewModeUI();
  if (state.obsViewMode === 'per_mission' && typeof renderObsTableView === 'function') {
    renderObsTableView();
  }
  document.getElementById('obs-roster-hint').textContent = state.lang === 'id'
    ? 'Pilih anak untuk menambahkan catatan perkembangan.'
    : 'Choose a child to add a developmental observation.';
  document.getElementById('add-observation-student-label').textContent =
    state.lang === 'id' ? 'Tambah Anak' : 'Add Child';
  document.getElementById('add-observation-student-button').classList.toggle(
    'hidden',
    !isAdminUser()
  );
  const searchInput = document.getElementById('observation-student-search');
  searchInput.placeholder = state.lang === 'id' ? 'Cari nama anak...' : 'Search children...';
  searchInput.setAttribute('aria-label', searchInput.placeholder);
  document.querySelector('[data-i18n="obs.recentFeedTitle"]').textContent =
    `${state.lang === 'id' ? 'Catatan Observasi Terkini' : 'Recent Observations'}${state.activeClassId ? ` · ${state.classes.find(item => item.id === state.activeClassId)?.name || ''}` : ''}`;
  const needsObservationCount = roster.filter(student => student.needsAttention).length;
  const observationFilterOptions = [
    { id: 'all', icon: '🌈', label: state.lang === 'id' ? 'Semua anak' : 'All children', count: roster.length },
    { id: 'needs', icon: '🌱', label: state.lang === 'id' ? 'Perlu diamati' : 'Need a check-in', count: needsObservationCount },
    { id: 'observed', icon: '✨', label: state.lang === 'id' ? 'Terpantau' : 'On track', count: roster.length - needsObservationCount },
  ];
  const filterGroup = document.getElementById('observation-student-filters');
  filterGroup.setAttribute('aria-label', state.lang === 'id' ? 'Filter status anak' : 'Filter children by status');
  filterGroup.innerHTML = observationFilterOptions.map(option => `
        <button type="button" class="observation-filter-chip ${state.observationStudentFilter === option.id ? 'is-active' : ''}"
          data-observation-filter="${option.id}" aria-pressed="${state.observationStudentFilter === option.id}">
          <span aria-hidden="true">${option.icon}</span>${option.label}<span class="observation-filter-count">${option.count}</span>
        </button>
      `).join('');
  filterGroup.querySelectorAll('[data-observation-filter]').forEach(button => {
    button.addEventListener('click', () => {
      state.observationStudentFilter = button.dataset.observationFilter;
      filterGroup.querySelectorAll('[data-observation-filter]').forEach(filterButton => {
        const isActive = filterButton === button;
        filterButton.classList.toggle('is-active', isActive);
        filterButton.setAttribute('aria-pressed', String(isActive));
      });
      filterObservationStudents(searchInput.value);
    });
  });
  const cardDoodles = ['🌼', '🦋', '☀️', '🍀', '🌷', '✨'];
  grid.innerHTML = state.databaseStatus.students ? (roster.length ? roster.map((s, index) => {
    const noteCount = state.observationsLog.filter(observation => observation.studentId === s.id).length;
    const needsAttention = s.needsAttention;
    return `
        <article data-observe-student="${escapeHTML(s.id)}" data-student-name="${escapeHTML(s.name.toLocaleLowerCase())}"
          data-student-status="${needsAttention ? 'needs' : 'observed'}"
          class="observation-student-card ${needsAttention ? 'needs-attention' : 'has-observation'}"
          tabindex="0" aria-label="${escapeHTML(`${state.lang === 'id' ? 'Catat observasi untuk' : 'Record observation for'} ${s.name}`)}">
          <div class="observation-student-card-top">
            <span class="observation-student-avatar ${needsAttention ? 'is-attention' : ''}">
              ${escapeHTML(getInitials(s.name))}
              <span class="observation-student-doodle" aria-hidden="true">${cardDoodles[index % cardDoodles.length]}</span>
            </span>
            <span class="observation-student-status ${needsAttention ? 'is-attention' : 'is-observed'}">
              <span aria-hidden="true">${needsAttention ? '•' : '✓'}</span>
              ${needsAttention ? (state.lang === 'id' ? 'Perlu diamati' : 'Needs attention') : (state.lang === 'id' ? 'Terpantau' : 'On track')}
            </span>
          </div>
          <h3 class="observation-student-name">${escapeHTML(s.name)}</h3>
          <p class="observation-student-meta">${escapeHTML(s.className || '')}${s.age && s.age !== '—' ? ` · ${escapeHTML(s.age)}` : ''}</p>
          <span class="observation-student-note-count">🌿 ${noteCount} ${state.lang === 'id' ? 'catatan' : 'notes'}</span>
          <div class="observation-student-actions">
            <button type="button" data-record-student="${escapeHTML(s.id)}" class="observation-record-action">
              ${state.lang === 'id' ? 'Yuk, amati' : 'Let’s observe'} <span aria-hidden="true">✦</span>
            </button>
            ${state.currentUser?.role === 'parent' ? '' : `<button type="button" data-preview-student="${escapeHTML(s.id)}" class="observation-preview-action">${state.lang === 'id' ? 'Pratinjau' : 'Preview'}</button>`}
            ${isAdminUser() ? `<button type="button" data-delete-student="${escapeHTML(s.id)}" class="observation-delete-action">${state.lang === 'id' ? 'Hapus anak' : 'Delete child'}</button>` : ''}
          </div>
        </article>
      `;
  }).join('') : `<p class="observation-grid-empty">${state.lang === 'id' ? 'Belum ada data siswa di database.' : 'No students found in the database.'}</p>`)
    : `<p class="observation-grid-empty">${state.lang === 'id' ? 'Data siswa belum dapat dimuat dari database.' : 'Could not load students from the database.'}</p>`;
  grid.querySelectorAll('[data-observe-student]').forEach(card => {
    const openCard = () => openObservationModal(card.dataset.observeStudent);
    card.addEventListener('click', openCard);
    card.addEventListener('keydown', event => {
      if (event.target !== card) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openCard();
      }
    });
  });
  grid.querySelectorAll('[data-preview-student]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      openStudentParentPreview(button.dataset.previewStudent);
    });
  });
  grid.querySelectorAll('[data-record-student]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      openObservationModal(button.dataset.recordStudent);
    });
  });
  grid.querySelectorAll('[data-delete-student]').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      void deleteStudentFromSupabase(button.dataset.deleteStudent);
    });
  });
  filterObservationStudents(searchInput.value);

  // Sync Observation Feed filter/sort toolbar
  const feedSearchEl = document.getElementById('obs-feed-search');
  const feedClassEl = document.getElementById('obs-feed-class-filter');
  const feedDriveEl = document.getElementById('obs-feed-drive-filter');
  const feedSortEl = document.getElementById('obs-feed-sort');

  if (feedSearchEl) {
    feedSearchEl.placeholder = state.lang === 'id' ? 'Cari siswa, misi, atau kelas...' : 'Search student, mission, or class...';
  }
  if (feedClassEl) {
    const prevClass = state.obsFeedClassFilter ?? '';
    const classes = state.classes || [];
    feedClassEl.innerHTML = `<option value="">${state.lang === 'id' ? 'Semua Kelas' : 'All Classes'}</option>` +
      classes.map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name || c.id)}</option>`).join('');
    feedClassEl.value = prevClass;
  }
  if (feedDriveEl && feedDriveEl.options.length >= 3) {
    feedDriveEl.options[0].textContent = state.lang === 'id' ? 'Semua Status Drive' : 'All Drive Status';
    feedDriveEl.options[1].textContent = state.lang === 'id' ? 'Belum Ada Link Drive' : 'Missing Drive Link';
    feedDriveEl.options[2].textContent = state.lang === 'id' ? 'Sudah Ada Link Drive' : 'Has Drive Link';
    feedDriveEl.value = state.obsFeedDriveFilter || 'all';
  }
  if (feedSortEl && feedSortEl.options.length >= 3) {
    feedSortEl.options[0].textContent = state.lang === 'id' ? 'Urutkan: Terbaru' : 'Sort: Newest';
    feedSortEl.options[1].textContent = state.lang === 'id' ? 'Urutkan: Nama Siswa (A-Z)' : 'Sort: Student (A-Z)';
    feedSortEl.options[2].textContent = state.lang === 'id' ? 'Urutkan: Belum Ada Drive Dulu' : 'Sort: Missing Drive First';
    feedSortEl.value = state.obsFeedSort || 'newest';
  }

  const qFeed = String(state.obsFeedSearchQuery || '').trim().toLowerCase();
  const classFilterId = String(state.obsFeedClassFilter || '').trim();
  const driveFilter = state.obsFeedDriveFilter || 'all';
  const sortMode = state.obsFeedSort || 'newest';

  const getObsDriveLink = (o) => (typeof getMissionDriveUrl === 'function' ? getMissionDriveUrl(o) : (o.drive_photo_url || o.drive_view_url || ''));

  const displayedFeedObservations = feedObservations
    .filter(o => {
      if (classFilterId && String(o.classId || '') !== classFilterId) return false;
      const hasDrive = Boolean(getObsDriveLink(o));
      if (driveFilter === 'missing' && hasDrive) return false;
      if (driveFilter === 'linked' && !hasDrive) return false;
      if (qFeed) {
        const hay = `${o.studentName || ''} ${o.milestone || ''} ${o.className || ''}`.toLowerCase();
        if (!hay.includes(qFeed)) return false;
      }
      return true;
    })
    .slice()
    .sort((a, b) => {
      if (sortMode === 'student_asc') {
        return String(a.studentName || '').localeCompare(String(b.studentName || ''));
      }
      if (sortMode === 'missing_first') {
        const aHas = getObsDriveLink(a) ? 1 : 0;
        const bHas = getObsDriveLink(b) ? 1 : 0;
        if (aHas !== bHas) return aHas - bHas;
      }
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });

  const OBS_FEED_COLLAPSED_LIMIT = 5;
  const hasMoreFeed = displayedFeedObservations.length > OBS_FEED_COLLAPSED_LIMIT;
  const visibleFeedObservations = (hasMoreFeed && !state.obsFeedExpanded)
    ? displayedFeedObservations.slice(0, OBS_FEED_COLLAPSED_LIMIT)
    : displayedFeedObservations;

  feed.innerHTML = state.databaseStatus.observations ? (visibleFeedObservations.length ? visibleFeedObservations.map(obs => {
    const dColor = getDomainColor(obs.domain);
    const canEdit = ['admin', 'teacher'].includes(state.currentUser?.role);
    const driveLink = getObsDriveLink(obs);
    const isEditingDrive = state.editingObsDriveId === obs.id;
    return `
          <article class="observation-feed-item" data-obs-id="${escapeHTML(obs.id)}">
            <div class="observation-feed-avatar">${escapeHTML(getInitials(obs.studentName))}</div>
            <div class="observation-feed-content">
              <div class="observation-feed-meta">
                <span class="observation-feed-student">${escapeHTML(obs.studentName)}</span>
                ${obs.className ? `<span class="px-2 py-0.5 rounded-full bg-sand-100 text-forest-light border border-sand-200 text-[10px] font-semibold">${escapeHTML(obs.className)}</span>` : ''}
                <span class="observation-domain-pill ${dColor.bgLight} ${dColor.textColor}">${dColor.label}</span>
                <span class="observation-feed-time">${escapeHTML(obs.time)}</span>
                ${driveLink
                  ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 text-[10px] font-bold">${state.lang === 'id' ? 'Drive Terisi' : 'Drive Linked'}</span>`
                  : `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 text-[10px] font-bold">${state.lang === 'id' ? 'Belum Ada Link Drive' : 'No Drive Link'}</span>`}
                ${canEdit ? `
                  <div class="ml-auto flex items-center gap-1.5">
                    <button type="button" onclick="openEditObservationModal('${escapeHTML(obs.id)}')"
                      class="px-2.5 py-0.5 rounded-lg text-sky-700 bg-sky-50 hover:bg-sky-100 border border-sky-200 transition text-[11px] font-bold shadow-2xs">
                      ${state.lang === 'id' ? 'Edit / Link Drive' : 'Edit / Drive Link'}
                    </button>
                    <button type="button" onclick="confirmDeleteObservation('${escapeHTML(obs.id)}')"
                      title="${state.lang === 'id' ? 'Hapus observasi ini dari database' : 'Delete this observation'}"
                      class="px-2 py-0.5 rounded-lg text-red-600 hover:bg-red-50 hover:text-red-700 border border-red-200/60 transition text-[11px] font-bold flex items-center gap-1 shadow-2xs">
                      <span>🗑️</span> <span class="hidden sm:inline">${state.lang === 'id' ? 'Hapus' : 'Delete'}</span>
                    </button>
                  </div>
                ` : ''}
              </div>
              <p class="observation-feed-milestone font-bold text-forest">${escapeHTML(obs.milestone)}</p>
              <p class="observation-feed-note">${escapeHTML(obs.anecdote)}</p>
              ${driveLink ? `
                <div class="mt-2.5">
                  <a href="${escapeHTML(driveLink)}" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 transition text-xs font-bold shadow-2xs">
                    <svg class="w-3.5 h-3.5 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
                    <span>${state.lang === 'id' ? 'Buka Dokumentasi Google Drive' : 'Open Google Drive Link'}</span>
                  </a>
                </div>
              ` : ''}
              ${isEditingDrive ? `
                <div class="mt-2.5 p-2.5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-2">
                  <label for="obs-inline-drive-input-${escapeHTML(obs.id)}" class="block text-[11px] font-bold text-forest">
                    ${state.lang === 'id' ? 'Edit Link Google Drive (File atau Folder):' : 'Edit Google Drive Link (File or Folder):'}
                  </label>
                  <div class="flex flex-col sm:flex-row gap-2">
                    <input type="url" id="obs-inline-drive-input-${escapeHTML(obs.id)}"
                      value="${escapeHTML(driveLink)}"
                      placeholder="https://drive.google.com/drive/folders/... atau https://drive.google.com/file/d/..."
                      class="flex-1 text-xs px-3 py-2 rounded-xl bg-white border border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-forest">
                    <div class="flex items-center gap-1.5 flex-shrink-0">
                      <button type="button" onclick="saveInlineObsDriveLink('${escapeHTML(obs.id)}')"
                        class="px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition shadow-2xs">
                        ${state.lang === 'id' ? 'Simpan Link' : 'Save Link'}
                      </button>
                      <button type="button" onclick="cancelInlineObsDriveEdit()"
                        class="px-3 py-2 rounded-xl bg-white hover:bg-sand-100 text-forest-light border border-sand-300 text-xs font-bold transition">
                        ${state.lang === 'id' ? 'Batal' : 'Cancel'}
                      </button>
                    </div>
                  </div>
                </div>
              ` : ''}
            </div>
            <span class="observation-mastery-pill">${getMasteryLabel(obs.level)}</span>
          </article>
        `;
  }).join('') : `<p class="observation-feed-empty">${state.lang === 'id' ? 'Belum ada catatan observasi yang sesuai filter.' : 'No matching observations found.'}</p>`)
    : `<p class="observation-feed-empty is-error">${state.lang === 'id' ? 'Data observasi belum dapat dimuat dari database.' : 'Could not load observations from the database.'}</p>`;

  const showMoreWrap = document.getElementById('obs-feed-show-more-wrap');
  if (showMoreWrap) {
    if (state.databaseStatus.observations && hasMoreFeed) {
      const remaining = displayedFeedObservations.length - OBS_FEED_COLLAPSED_LIMIT;
      showMoreWrap.innerHTML = `
        <button type="button" onclick="toggleObsFeedShowMore()"
          class="px-4 py-2 rounded-full border border-sand-300 bg-sand-50 hover:bg-sand-100 text-forest font-bold text-xs transition shadow-2xs inline-flex items-center gap-1.5">
          <span>${state.obsFeedExpanded
            ? (state.lang === 'id' ? 'Show Less (Lipat Daftar)' : 'Show Less')
            : (state.lang === 'id' ? `Show More (${remaining} lainnya)` : `Show More (${remaining} more)`)}</span>
        </button>
      `;
    } else {
      showMoreWrap.innerHTML = '';
    }
  }
}

function toggleObsFeedShowMore() {
  state.obsFeedExpanded = !state.obsFeedExpanded;
  renderObservations();
}
window.toggleObsFeedShowMore = toggleObsFeedShowMore;

function handleObsFeedFilterChange() {
  state.obsFeedSearchQuery = document.getElementById('obs-feed-search')?.value || '';
  state.obsFeedClassFilter = document.getElementById('obs-feed-class-filter')?.value || '';
  state.obsFeedDriveFilter = document.getElementById('obs-feed-drive-filter')?.value || 'all';
  state.obsFeedSort = document.getElementById('obs-feed-sort')?.value || 'newest';
  renderObservations();
}
window.handleObsFeedFilterChange = handleObsFeedFilterChange;

function openInlineObsDriveEdit(obsId) {
  state.editingObsDriveId = obsId;
  renderObservations();
  setTimeout(() => {
    const input = document.getElementById(`obs-inline-drive-input-${obsId}`);
    if (input) {
      input.focus();
      input.select();
    }
  }, 30);
}
window.openInlineObsDriveEdit = openInlineObsDriveEdit;

function cancelInlineObsDriveEdit() {
  state.editingObsDriveId = null;
  renderObservations();
}
window.cancelInlineObsDriveEdit = cancelInlineObsDriveEdit;

async function saveInlineObsDriveLink(obsId) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses edit ditolak.' : 'Permission denied.', '⚠️');
    return;
  }
  const input = document.getElementById(`obs-inline-drive-input-${obsId}`);
  const rawUrl = (input?.value || '').trim();
  if (rawUrl && !isValidHttpUrl(rawUrl)) {
    showToast(state.lang === 'id'
      ? 'Masukkan link Google Drive / URL yang valid (diawali https://).'
      : 'Please enter a valid Google Drive URL (starting with https://).', '⚠️');
    return;
  }

  const cleanUrl = rawUrl || null;
  setLocalObsDriveLink(obsId, cleanUrl);
  const dbObs = (state.databaseObservations || []).find(o => o.id === obsId);
  if (dbObs) {
    dbObs.drive_photo_url = cleanUrl || '';
    dbObs.drive_view_url = cleanUrl || '';
  }
  state.editingObsDriveId = null;
  applyDatabaseObservations();
  renderObservations();
  if (state.currentView === 'parentHub') renderParentHub();
  showToast(state.lang === 'id' ? 'Link Google Drive berhasil disimpan di aplikasi.' : 'Google Drive link saved locally.', '✓');
}
window.saveInlineObsDriveLink = saveInlineObsDriveLink;

// =====================================================================
// MODE PER MISI / PER PERTEMUAN (TABEL OBSERVASI)
// =====================================================================
window.__obsTableRows = [];
window.__obsTableMissions = [];

function getStudentFirstName(student) {
  const full = String(student?.name || student?.full_name || '').trim();
  if (!full) return state.lang === 'id' ? 'Siswa' : 'Student';
  return full.split(/\s+/)[0] || full;
}

function formatObsTableNoteFromTemplate(student, templateText) {
  const firstName = getStudentFirstName(student);
  const body = String(templateText || '').trim();
  if (!body) return '';
  if (body.toLowerCase().startsWith(`${firstName.toLowerCase()} `)) {
    return body;
  }
  return `${firstName} ${body}`;
}

function syncObsViewModeUI() {
  const isPerMission = state.obsViewMode === 'per_mission';
  const btnStudent = document.getElementById('btn-obs-mode-per-student');
  const btnMission = document.getElementById('btn-obs-mode-per-mission');
  const panelStudent = document.getElementById('obs-per-student-panel');
  const panelMission = document.getElementById('obs-per-mission-panel');
  const hintEl = document.getElementById('obs-view-mode-hint');

  if (btnStudent) {
    btnStudent.textContent = state.lang === 'id' ? 'Mode Per Anak' : 'Per Child Mode';
    btnStudent.className = !isPerMission
      ? 'px-3.5 py-2 rounded-lg text-xs font-bold transition bg-sage text-white shadow-2xs'
      : 'px-3.5 py-2 rounded-lg text-xs font-bold transition text-forest-light hover:text-forest';
  }
  if (btnMission) {
    btnMission.textContent = state.lang === 'id' ? 'Mode Per Misi / Per Pertemuan (Tabel)' : 'Per Mission / Session (Table)';
    btnMission.className = isPerMission
      ? 'px-3.5 py-2 rounded-lg text-xs font-bold transition bg-sage text-white shadow-2xs'
      : 'px-3.5 py-2 rounded-lg text-xs font-bold transition text-forest-light hover:text-forest';
  }
  if (hintEl) {
    hintEl.textContent = state.lang === 'id'
      ? 'Pilih siswa satu per satu atau isi serentak per misi dalam tampilan tabel.'
      : 'Select children individually or record an entire mission in table view.';
  }
  if (panelStudent) panelStudent.classList.toggle('hidden', isPerMission);
  if (panelMission) panelMission.classList.toggle('hidden', !isPerMission);
}

function switchObservationViewMode(mode) {
  state.obsViewMode = mode === 'per_mission' ? 'per_mission' : 'per_student';
  syncObsViewModeUI();
  if (state.obsViewMode === 'per_mission') {
    if (!state.obsTableFilter) {
      state.obsTableFilter = { classId: '', scheduleId: '', material: '', missionKey: '', templateText: '' };
    }
    if (!state.obsTableFilter.classId) {
      state.obsTableFilter.classId = state.activeClassId || state.classes?.[0]?.id || '';
    }
    renderObsTableView();
  }
}
window.switchObservationViewMode = switchObservationViewMode;

function getObsTableMissionsForFilters(classId, scheduleId, materialFilter) {
  const classObj = classId ? (state.classes || []).find(c => String(c.id) === String(classId)) : null;
  const classNameLower = String(classObj?.name || '').trim().toLowerCase();

  const schedulesForClass = (state.scheduleItems || [])
    .filter(item => {
      if (!classId) return true;
      if (item.classId) return String(item.classId) === String(classId);
      if (classNameLower) return String(item.className || '').trim().toLowerCase() === classNameLower;
      return false;
    })
    .slice()
    .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')));

  const candidateSchedules = scheduleId
    ? schedulesForClass.filter(item => String(item.id) === String(scheduleId))
    : schedulesForClass;

  const seen = new Set();
  const missions = [];

  for (const sched of candidateSchedules) {
    const unit = (state.curriculumData || []).find(u =>
      (sched.curriculumUnitId && u.id === sched.curriculumUnitId) ||
      (sched.actTitle && bText(u, 'title')?.trim().toLowerCase() === sched.actTitle.trim().toLowerCase())
    );
    const title = (unit ? bText(unit, 'title') : sched.actTitle) || '';
    if (!title || title === '—') continue;

    const domain = String(unit?.domain || sched.domain || 'science').toLowerCase();
    if (materialFilter && domain !== materialFilter) continue;

    const key = String(sched.id || sched.curriculumUnitId || title).trim();
    if (seen.has(key)) continue;
    seen.add(key);

    missions.push({
      key,
      title,
      title_id: unit?.title_id || sched.actTitle || title,
      title_en: unit?.title_en || sched.actTitleEn || title,
      domain,
      date: sched.date || '',
      scheduleId: sched.id || null,
      curriculumUnitId: sched.curriculumUnitId || unit?.id || null,
      id: unit?.id || sched.curriculumUnitId || sched.id,
      _scheduleId: sched.id || null,
      _curriculumUnitId: sched.curriculumUnitId || unit?.id || null,
      _scheduledDate: sched.date || '',
    });
  }

  // Fallback to curriculum units if no schedule exists yet for this class
  if (!missions.length && !scheduleId) {
    const classObj = (state.classes || []).find(c => String(c.id) === String(classId));
    const schKey = classObj ? getStudentSchoolKey({ className: classObj.name, schoolId: classObj.school_id }) : 'other';
    const isSD = classObj ? isPrimarySchool(schKey, { className: classObj.name }) : false;
    const targetLevel = isSD ? 'level-1' : 'level-0';

    (state.curriculumData || []).forEach(u => {
      const domain = String(u.domain || 'science').toLowerCase();
      if (materialFilter && domain !== materialFilter) return;
      if (classObj && u.level && u.level !== targetLevel) return;
      const title = bText(u, 'title') || u.title_id || '';
      if (!title) return;
      const key = String(u.id || title);
      if (seen.has(key)) return;
      seen.add(key);
      missions.push({
        key,
        title,
        title_id: u.title_id || title,
        title_en: u.title_en || title,
        domain,
        date: '',
        scheduleId: null,
        curriculumUnitId: u.id || null,
        id: u.id,
        _scheduleId: null,
        _curriculumUnitId: u.id || null,
        _scheduledDate: '',
      });
    });
  }

  return missions;
}

function renderObsTableView() {
  if (!state.obsTableFilter) {
    state.obsTableFilter = { classId: state.activeClassId || '', scheduleId: '', material: '', missionKey: '', templateText: '' };
  }
  const f = state.obsTableFilter;
  const isId = state.lang !== 'en';

  const classSelect = document.getElementById('obs-table-class-select');
  const missionSelect = document.getElementById('obs-table-mission-select');
  const templateInput = document.getElementById('obs-table-template-input');

  if (!classSelect || !missionSelect) return;

  // 1. Classes dropdown
  const classes = state.classes || [];
  if (!f.classId && classes.length > 0) {
    f.classId = state.activeClassId || classes[0].id;
  }
  classSelect.innerHTML = `<option value="">${isId ? 'Pilih Sekolah / Kelas...' : 'Select School / Class...'}</option>` +
    classes.map(c => `<option value="${escapeHTML(c.id)}">${escapeHTML(c.name || c.id)}</option>`).join('');
  classSelect.value = f.classId || '';

  // 2. Unified Pertemuan & Misi dropdown (date displayed directly beside mission name)
  const missions = getObsTableMissionsForFilters(f.classId, '', '');
  window.__obsTableMissions = missions;
  missionSelect.innerHTML = `<option value="">${isId ? 'Pilih Misi...' : 'Select Mission...'}</option>` +
    missions.map((m, i) => {
      let dateBadge = '';
      if (m.date) {
        const d = new Date(m.date);
        const formatted = !Number.isNaN(d.getTime())
          ? d.toLocaleDateString(isId ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })
          : m.date;
        dateBadge = ` · ${formatted}`;
      }
      return `<option value="${escapeHTML(m.key)}">Misi ${i + 1}: ${escapeHTML(m.title)}${escapeHTML(dateBadge)}</option>`;
    }).join('');

  if (f.missionKey && !missions.some(m => m.key === f.missionKey)) {
    f.missionKey = '';
  }
  if (!f.missionKey && missions.length > 0) {
    f.missionKey = missions[0].key;
  }
  missionSelect.value = f.missionKey || '';

  if (templateInput && templateInput.value !== (f.templateText || '')) {
    templateInput.value = f.templateText || '';
  }

  buildObsTableRows();
  renderObsTableRows();
}
window.renderObsTableView = renderObsTableView;

function handleObsTableFilterChange(changedField) {
  if (!state.obsTableFilter) state.obsTableFilter = {};
  if (changedField === 'class') {
    state.obsTableFilter.classId = document.getElementById('obs-table-class-select')?.value || '';
    state.obsTableFilter.scheduleId = '';
    state.obsTableFilter.material = '';
    state.obsTableFilter.missionKey = '';
  } else if (changedField === 'mission') {
    state.obsTableFilter.missionKey = document.getElementById('obs-table-mission-select')?.value || '';
  }
  renderObsTableView();
}
window.handleObsTableFilterChange = handleObsTableFilterChange;

function buildObsTableRows() {
  const f = state.obsTableFilter || {};
  const selectedMission = (window.__obsTableMissions || []).find(m => m.key === f.missionKey) || null;
  if (!f.classId || !selectedMission) {
    window.__obsTableRows = [];
    return;
  }

  const classStudents = (state.allStudents || [])
    .filter(s => String(s.classId || '') === String(f.classId))
    .slice()
    .sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));

  window.__obsTableRows = classStudents.map((student, idx) => {
    const studentObsList = getStudentObservations(student);
    const check = isMissionObservedForStudent(selectedMission, studentObsList);
    const existingObs = check.observation || null;

    let attendance = 'present';
    if (existingObs?.mastery_level === 'not_observed' || existingObs?.anecdote) {
      const anec = String(existingObs?.anecdote || '');
      if (anec.includes('[Sakit]')) attendance = 'sick';
      else if (anec.includes('[Izin]')) attendance = 'excused';
      else if (anec.includes('[Alpa]') || anec.includes('[Tidak Hadir]')) attendance = 'absent';
    }

    const hasExistingAnecdote = Boolean(existingObs && String(existingObs.anecdote || '').trim());
    const anecdote = hasExistingAnecdote
      ? existingObs.anecdote
      : formatObsTableNoteFromTemplate(student, f.templateText || '');

    return {
      idx,
      student,
      existingObsId: existingObs?.id || null,
      attendance,
      anecdote,
      manualNoteEdited: hasExistingAnecdote,
      driveUrl: existingObs ? (getMissionDriveUrl(existingObs) || '') : '',
    };
  });
}

function renderObsTableRows() {
  const container = document.getElementById('obs-table-container');
  const badgeEl = document.getElementById('obs-table-student-badge');
  if (!container) return;

  const isId = state.lang !== 'en';
  const rows = window.__obsTableRows || [];
  const f = state.obsTableFilter || {};
  const selectedMission = (window.__obsTableMissions || []).find(m => m.key === f.missionKey) || null;

  if (badgeEl) {
    badgeEl.textContent = `${rows.length} ${isId ? 'Siswa' : 'Students'}`;
  }

  if (!f.classId || !selectedMission) {
    container.innerHTML = `
      <div class="p-8 text-center text-xs text-forest-light">
        ${isId ? 'Pilih Sekolah/Kelas dan Misi di atas untuk menampilkan daftar siswa.' : 'Select a School/Class and Mission above to display students.'}
      </div>
    `;
    return;
  }

  if (!rows.length) {
    container.innerHTML = `
      <div class="p-8 text-center text-xs text-forest-light">
        ${isId ? 'Belum ada siswa terdaftar pada kelas yang dipilih.' : 'No students registered in the selected class.'}
      </div>
    `;
    return;
  }

  container.innerHTML = `
    <table class="w-full text-left border-collapse text-xs">
      <thead>
        <tr class="bg-sand-100/90 border-b border-sand-200 text-forest font-bold">
          <th class="py-2.5 px-3 w-10">#</th>
          <th class="py-2.5 px-3 min-w-[170px]">${isId ? 'Nama Siswa' : 'Student Name'}</th>
          <th class="py-2.5 px-3 w-32">${isId ? 'Kehadiran' : 'Attendance'}</th>
          <th class="py-2.5 px-3 min-w-[260px]">${isId ? 'Catatan Observasi' : 'Observation Note'}</th>
          <th class="py-2.5 px-3 min-w-[220px]">${isId ? 'Link Google Drive (Opsional)' : 'Google Drive Link (Optional)'}</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-sand-200 bg-white">
        ${rows.map((row, idx) => {
          const isAbsent = row.attendance !== 'present';
          const firstName = getStudentFirstName(row.student);
          return `
            <tr class="${isAbsent ? 'bg-amber-50/40' : 'hover:bg-sand-50/60'} transition">
              <td class="py-2.5 px-3 text-forest-light font-semibold align-top">${idx + 1}</td>
              <td class="py-2.5 px-3 align-top">
                <div class="font-bold text-forest">${escapeHTML(row.student.name)}</div>
                <div class="flex items-center gap-1.5 mt-1 flex-wrap">
                  <span class="text-[10px] px-2 py-0.5 rounded-full bg-sand-100 text-forest-light border border-sand-200 font-semibold">
                    ${escapeHTML(firstName)}
                  </span>
                  ${row.existingObsId
                    ? `<span class="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 font-bold">${isId ? 'Tersimpan' : 'Saved'}</span>`
                    : `<span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200 font-semibold">${isId ? 'Baru' : 'New'}</span>`
                  }
                </div>
              </td>
              <td class="py-2.5 px-3 align-top">
                <select onchange="handleObsTableRowAttendance(${idx}, this.value)"
                  class="w-full text-xs px-2 py-1.5 rounded-lg border border-sand-300 bg-sand-50 font-semibold text-forest focus:outline-none focus:ring-2 focus:ring-sage">
                  <option value="present" ${row.attendance === 'present' ? 'selected' : ''}>${isId ? 'Hadir' : 'Present'}</option>
                  <option value="excused" ${row.attendance === 'excused' ? 'selected' : ''}>${isId ? 'Izin' : 'Excused'}</option>
                  <option value="sick" ${row.attendance === 'sick' ? 'selected' : ''}>${isId ? 'Sakit' : 'Sick'}</option>
                  <option value="absent" ${row.attendance === 'absent' ? 'selected' : ''}>${isId ? 'Alpa' : 'Absent'}</option>
                </select>
              </td>
              <td class="py-2.5 px-3 align-top">
                <textarea id="obs-table-note-${idx}" rows="2"
                  oninput="handleObsTableRowNote(${idx}, this.value)"
                  ${isAbsent ? 'disabled' : ''}
                  placeholder="${escapeHTML(firstName)} ${isId ? 'sudah mampu...' : 'is able to...'}"
                  class="w-full text-xs p-2 rounded-xl border border-sand-200 ${isAbsent ? 'bg-sand-100/80 opacity-60 cursor-not-allowed' : 'bg-sand-50/70 focus:bg-white'} focus:outline-none focus:ring-2 focus:ring-sage text-forest">${escapeHTML(row.anecdote || '')}</textarea>
              </td>
              <td class="py-2.5 px-3 align-top">
                <input type="url" id="obs-table-drive-${idx}"
                  value="${escapeHTML(row.driveUrl || '')}"
                  oninput="handleObsTableRowDrive(${idx}, this.value)"
                  ${isAbsent ? 'disabled' : ''}
                  placeholder="https://drive.google.com/..."
                  class="w-full text-xs px-2.5 py-2 rounded-xl border border-sand-200 bg-sand-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage text-forest ${isAbsent ? 'opacity-50 cursor-not-allowed' : ''}">
              </td>
            </tr>
          `;
        }).join('')}
      </tbody>
    </table>
  `;
}

function handleObsTableTemplateInput(value) {
  if (!state.obsTableFilter) state.obsTableFilter = {};
  state.obsTableFilter.templateText = value;
  applyObsTableTemplate(false, value);
}
window.handleObsTableTemplateInput = handleObsTableTemplateInput;

function applyObsTableTemplate(forceAll = false, explicitTpl = undefined) {
  const inputVal = document.getElementById('obs-table-template-input')?.value;
  const tpl = explicitTpl !== undefined
    ? explicitTpl
    : (inputVal !== undefined && inputVal !== '' ? inputVal : (state.obsTableFilter?.templateText ?? ''));
  if (!state.obsTableFilter) state.obsTableFilter = {};
  state.obsTableFilter.templateText = tpl;

  (window.__obsTableRows || []).forEach((row, idx) => {
    if (row.attendance !== 'present') return;
    if (forceAll || !row.manualNoteEdited) {
      row.anecdote = formatObsTableNoteFromTemplate(row.student, tpl);
      if (forceAll) row.manualNoteEdited = false;
      const noteEl = document.getElementById(`obs-table-note-${idx}`);
      if (noteEl) noteEl.value = row.anecdote;
    }
  });
}
window.applyObsTableTemplate = applyObsTableTemplate;

function getObsTableAbsenceNote(student, status) {
  const fullName = String(student?.name || student?.full_name || 'Siswa').trim();
  if (status === 'sick') {
    return `[Sakit] ${fullName} tidak dapat mengikuti sesi misi ini karena sakit.`;
  }
  if (status === 'excused') {
    return `[Izin] ${fullName} tidak dapat mengikuti sesi misi ini karena izin.`;
  }
  if (status === 'absent') {
    return `[Alpa] ${fullName} tidak dapat mengikuti sesi misi ini karena alpa.`;
  }
  return '';
}

function isAutoAbsenceNote(text) {
  const t = String(text || '').trim();
  return t.startsWith('[Sakit]') || t.startsWith('[Izin]') || t.startsWith('[Alpa]') || t.startsWith('[Tidak Hadir]');
}

function handleObsTableRowAttendance(idx, value) {
  const row = window.__obsTableRows?.[idx];
  if (!row) return;
  const newStatus = value || 'present';
  row.attendance = newStatus;

  if (newStatus !== 'present') {
    if (!row.anecdote || !row.manualNoteEdited || isAutoAbsenceNote(row.anecdote)) {
      row.anecdote = getObsTableAbsenceNote(row.student, newStatus);
      row.manualNoteEdited = false;
    }
  } else if (isAutoAbsenceNote(row.anecdote)) {
    row.anecdote = formatObsTableNoteFromTemplate(row.student, state.obsTableFilter?.templateText || '');
    row.manualNoteEdited = false;
  }

  const isAbsent = row.attendance !== 'present';
  const noteEl = document.getElementById(`obs-table-note-${idx}`);
  if (noteEl) {
    noteEl.value = row.anecdote || '';
    noteEl.disabled = isAbsent;
    noteEl.classList.toggle('opacity-60', isAbsent);
    noteEl.classList.toggle('cursor-not-allowed', isAbsent);
    noteEl.classList.toggle('bg-sand-100/80', isAbsent);
  }

  const driveEl = document.getElementById(`obs-table-drive-${idx}`);
  if (driveEl) {
    driveEl.disabled = isAbsent;
    driveEl.classList.toggle('opacity-50', isAbsent);
    driveEl.classList.toggle('cursor-not-allowed', isAbsent);
  }
}
window.handleObsTableRowAttendance = handleObsTableRowAttendance;

function handleObsTableRowNote(idx, value) {
  const row = window.__obsTableRows?.[idx];
  if (!row) return;
  row.anecdote = value;
  row.manualNoteEdited = true;
}
window.handleObsTableRowNote = handleObsTableRowNote;

function handleObsTableRowDrive(idx, value) {
  const row = window.__obsTableRows?.[idx];
  if (!row) return;
  row.driveUrl = String(value || '').trim();
}
window.handleObsTableRowDrive = handleObsTableRowDrive;

async function saveMissionTableObservations() {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses mencatat observasi ditolak.' : 'Permission denied.', '⚠️');
    return;
  }
  const f = state.obsTableFilter || {};
  const selectedMission = (window.__obsTableMissions || []).find(m => m.key === f.missionKey) || null;
  const rows = window.__obsTableRows || [];
  if (!f.classId || !selectedMission || !rows.length) {
    showToast(state.lang === 'id' ? 'Pilih sekolah/kelas dan misi dengan daftar siswa terlebih dahulu.' : 'Select a class and mission with students first.', '⚠️');
    return;
  }

  const invalidRow = rows.find(r => r.attendance === 'present' && r.driveUrl && !isValidHttpUrl(r.driveUrl));
  if (invalidRow) {
    showToast(state.lang === 'id'
      ? `Link Google Drive tidak valid untuk siswa "${invalidRow.student.name}".`
      : `Invalid Google Drive URL for student "${invalidRow.student.name}".`, '⚠️');
    return;
  }

  const saveBtn = document.getElementById('btn-save-obs-table');
  const spinner = document.getElementById('obs-table-save-spinner');
  const btnText = document.getElementById('obs-table-save-text');
  if (saveBtn) saveBtn.disabled = true;
  if (spinner) spinner.classList.remove('hidden');

  let savedCount = 0;
  let updatedCount = 0;
  let errorCount = 0;
  const errorMessages = [];

  try {
    const resolvedScheduleId = (f.scheduleId && String(f.scheduleId).trim())
      ? String(f.scheduleId).trim()
      : (selectedMission._scheduleId ? String(selectedMission._scheduleId).trim() : null);
    const resolvedTutorId = await resolveTutorIdFromSchedule(resolvedScheduleId);

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (btnText) {
        btnText.textContent = state.lang === 'id'
          ? `Menyimpan ${i + 1}/${rows.length}...`
          : `Saving ${i + 1}/${rows.length}...`;
      }

      if (!row.student._fromDB) continue;

      const isAbsent = row.attendance && row.attendance !== 'present';
      const cleanDriveUrl = isAbsent ? null : (String(row.driveUrl || '').trim() || null);
      const firstName = getStudentFirstName(row.student);
      const defaultAnecdote = state.lang === 'id'
        ? `${firstName} mengikuti aktivitas ${selectedMission.title} dengan fokus tenang.`
        : `${firstName} followed activity ${selectedMission.title} with focused curiosity.`;
      let anecdote = (row.anecdote && row.anecdote.trim()) || defaultAnecdote;

      if (isAbsent) {
        const prefix = row.attendance === 'sick' ? '[Sakit]' : row.attendance === 'excused' ? '[Izin]' : '[Alpa]';
        const hasAbsentPrefix = anecdote.startsWith('[Sakit]') || anecdote.startsWith('[Izin]') || anecdote.startsWith('[Alpa]') || anecdote.startsWith('[Tidak Hadir]');
        if (!hasAbsentPrefix) {
          anecdote = `${prefix} ${anecdote}`.trim();
        }
      }

      if (row.existingObsId) {
        const updatePayload = {
          anecdote,
          schedule_id: resolvedScheduleId,
          tutor_id: resolvedTutorId,
          drive_photo_url: cleanDriveUrl,
          drive_view_url: cleanDriveUrl,
        };
        let { data: updatedData, error: updateError } = await sb
          .from('observations')
          .update(updatePayload)
          .eq('id', row.existingObsId)
          .select()
          .single();

        if (updateError && (updateError.code === '42703' || /drive_view_url/i.test(String(updateError.message || '')))) {
          const fb = await sb
            .from('observations')
            .update({ anecdote, drive_photo_url: cleanDriveUrl })
            .eq('id', row.existingObsId)
            .select()
            .single();
          updatedData = fb.data;
          updateError = fb.error;
        }

        if (updateError) {
          errorCount++;
          errorMessages.push(`${row.student.name}: ${updateError.message || updateError.code}`);
        } else {
          updatedCount++;
          if (cleanDriveUrl && typeof setLocalObsDriveLink === 'function') {
            setLocalObsDriveLink(row.existingObsId, cleanDriveUrl);
          }
          const idxInDb = (state.databaseObservations || []).findIndex(o => o.id === row.existingObsId);
          if (idxInDb !== -1) {
            state.databaseObservations[idxInDb] = { ...state.databaseObservations[idxInDb], ...updatedData };
          }
        }
      } else {
        window.__lastObsSaveError = null;
        const saved = await saveObservationToSupabase({
          studentId: row.student.id,
          studentName: row.student.name,
          domain: selectedMission.domain || 'science',
          milestone: selectedMission.title,
          scheduleId: resolvedScheduleId,
          time: state.lang === 'id' ? 'Baru saja' : 'Just now',
          anecdote,
          drivePhotoUrl: cleanDriveUrl,
        });

        if (saved) {
          savedCount++;
          if (cleanDriveUrl && typeof setLocalObsDriveLink === 'function') {
            setLocalObsDriveLink(saved.id, cleanDriveUrl);
          }
          state.databaseObservations.unshift(saved);
          if (state.databaseObservationCount !== null) state.databaseObservationCount += 1;
          if (state.databaseRecentObservationCount !== null &&
            saved.created_at && Date.now() - new Date(saved.created_at).getTime() < 24 * 60 * 60 * 1000) {
            state.databaseRecentObservationCount += 1;
          }
        } else {
          errorCount++;
          errorMessages.push(`${row.student.name}: ${window.__lastObsSaveError || 'Insert failed'}`);
        }
      }
    }

    applyDatabaseObservations();
    renderObsTableView();
    renderObservations();

    if (errorCount > 0 && savedCount === 0 && updatedCount === 0) {
      showToast(`${state.lang === 'id' ? 'Gagal menyimpan observasi' : 'Failed to save observations'}: ${errorMessages[0]}`, '❌');
    } else if (errorCount > 0) {
      showToast(
        state.lang === 'id'
          ? `${savedCount} baru & ${updatedCount} diperbarui, namun ${errorCount} gagal (${errorMessages[0]}).`
          : `${savedCount} saved & ${updatedCount} updated, ${errorCount} failed (${errorMessages[0]}).`,
        '⚠️'
      );
    } else {
      showToast(
        state.lang === 'id'
          ? `Berhasil menyimpan ${savedCount} baru & memperbarui ${updatedCount} observasi ke Supabase.`
          : `Saved ${savedCount} new & updated ${updatedCount} observations in Supabase.`,
        '✅'
      );
    }
  } catch (err) {
    console.error('[ObsTable] save error:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menyimpan' : 'Save failed'}: ${err.message || err}`, '❌');
  } finally {
    if (saveBtn) saveBtn.disabled = false;
    if (spinner) spinner.classList.add('hidden');
    if (btnText) btnText.textContent = state.lang === 'id' ? 'Simpan Semua Observasi Tabel' : 'Save All Table Observations';
  }
}
window.saveMissionTableObservations = saveMissionTableObservations;

function filterObservationStudents(query = '') {
  const grid = document.getElementById('students-grid');
  const cards = [...grid.querySelectorAll('[data-observe-student]')];
  const normalizedQuery = query.trim().toLocaleLowerCase();
  let visibleCount = 0;
  cards.forEach(card => {
    const matches = card.dataset.studentName.includes(normalizedQuery) &&
      (state.observationStudentFilter === 'all' || card.dataset.studentStatus === state.observationStudentFilter);
    card.classList.toggle('is-filtered', !matches);
    if (matches) visibleCount += 1;
  });
  const result = document.getElementById('observation-search-result');
  const isFiltering = normalizedQuery || state.observationStudentFilter !== 'all';
  result.textContent = isFiltering
    ? `${visibleCount} ${state.lang === 'id' ? 'dari' : 'of'} ${cards.length} ${state.lang === 'id' ? 'anak' : 'children'}`
    : '';
  const noResults = document.getElementById('observation-no-results');
  noResults.textContent = state.lang === 'id'
    ? (state.observationStudentFilter !== 'all' && !normalizedQuery
      ? 'Belum ada anak pada status ini. Coba filter lainnya.'
      : 'Tidak ada anak yang cocok dengan pencarian atau filter.')
    : (state.observationStudentFilter !== 'all' && !normalizedQuery
      ? 'No children in this status yet. Try another filter.'
      : 'No children match this search or filter.');
  noResults.classList.toggle('hidden', !cards.length || visibleCount > 0);
}

async function deleteStudentFromSupabase(studentId) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id'
      ? 'Hanya administrator yang dapat menghapus anak.'
      : 'Only administrators can delete children.', '⚠️');
    return;
  }
  const student = state.allStudents.find(item => item.id === studentId);
  if (!student?._fromDB) return;

  const confirmed = window.confirm(state.lang === 'id'
    ? `Hapus permanen ${student.name}? Semua catatan observasi, pesan, dan profil orang tua terkait juga akan dihapus. Tindakan ini tidak dapat dibatalkan.`
    : `Permanently delete ${student.name}? All related observations, messages, and parent profiles will also be deleted. This cannot be undone.`);
  if (!confirmed) return;

  try {
    const deletedObservations = state.databaseObservations.filter(item => item.student_id === student.id);
    const { error } = await sb.rpc('admin_delete_student', { p_student_id: student.id });
    if (error) throw error;

    const storage = sb.storage.from('student-observation-photos');
    let removedPhotoCount = 0;
    let photoCleanupError = null;
    const findPhotoPaths = async prefix => {
      const paths = [];
      let offset = 0;
      while (true) {
        const { data: files, error: listError } = await storage.list(prefix, { limit: 100, offset });
        if (listError) throw listError;
        for (const file of files || []) {
          const path = `${prefix}/${file.name}`;
          if (file.id) paths.push(path);
          else paths.push(...await findPhotoPaths(path));
        }
        if (!files || files.length < 100) break;
        offset += files.length;
      }
      return paths;
    };
    try {
      const photoPaths = await findPhotoPaths(student.id);
      for (let index = 0; index < photoPaths.length; index += 100) {
        const batch = photoPaths.slice(index, index + 100);
        const { error: removeError } = await storage.remove(batch);
        if (removeError) throw removeError;
        removedPhotoCount += batch.length;
      }
    } catch (error) {
      photoCleanupError = error;
    }

    state.allStudents = state.allStudents.filter(item => item.id !== student.id);
    state.students = state.students.filter(item => item.id !== student.id);
    state.databaseObservations = state.databaseObservations.filter(item => item.student_id !== student.id);
    state.observationsLog = state.observationsLog.filter(item => item.studentId !== student.id);
    if (state.databaseObservationCount !== null) {
      state.databaseObservationCount = Math.max(0, state.databaseObservationCount - deletedObservations.length);
    }
    if (state.databaseRecentObservationCount !== null) {
      const recentCount = deletedObservations.filter(item =>
        item.created_at && Date.now() - new Date(item.created_at).getTime() < 24 * 60 * 60 * 1000
      ).length;
      state.databaseRecentObservationCount = Math.max(0, state.databaseRecentObservationCount - recentCount);
    }
    if (state.previewStudentId === student.id) state.previewStudentId = '';
    renderView();
    showToast(photoCleanupError
      ? `${state.lang === 'id'
        ? `${student.name} berhasil dihapus, tetapi sebagian foto mungkin masih tersimpan`
        : `${student.name} was deleted, but some photos may remain in storage`}: ${photoCleanupError.message || photoCleanupError}`
      : (state.lang === 'id'
        ? `${student.name} dan ${removedPhotoCount} foto terkait berhasil dihapus permanen.`
        : `${student.name} and ${removedPhotoCount} related photos were permanently deleted.`), photoCleanupError ? '⚠️' : '🗑️');
  } catch (error) {
    console.warn('[Supabase] permanent student deletion failed:', error);
    showToast(`${state.lang === 'id'
      ? 'Penghapusan anak gagal atau foto terkait belum seluruhnya terhapus'
      : 'Student deletion failed or some related photos could not be removed'}: ${error.message || error}`, '⚠️');
  }
}

function openAddStudentModal() {
  if (!isAdminUser()) {
    showToast(state.lang === 'id'
      ? 'Hanya administrator yang dapat menambahkan anak.'
      : 'Only administrators can add children.', '⚠️');
    return;
  }
  if (!state.databaseStatus.students || !state.databaseStatus.classes) {
    showToast(state.lang === 'id'
      ? 'Data kelas atau siswa belum tersedia. Muat ulang halaman dan coba lagi.'
      : 'Student or class data is unavailable. Reload the page and try again.', '⚠️');
    return;
  }
  if (!state.classes.length) {
    showToast(state.lang === 'id' ? 'Belum ada kelas untuk dipilih.' : 'There are no classes to choose from.', '⚠️');
    return;
  }

  const labels = state.lang === 'id'
    ? {
      eyebrow: 'Ruang tumbuh anak',
      title: 'Tambah Anak',
      subtitle: 'Daftarkan anak ke kelas agar dapat dicatat perkembangannya.',
      name: 'Nama lengkap anak',
      nickname: 'Nama panggilan anak',
      class: 'Kelas',
      parentSection: 'Data Akun Orang Tua / Wali',
      parentName: 'Nama Orang Tua / Wali',
      parentPhone: 'No. WhatsApp / HP Ortu',
      parentEmail: 'Email Ortu',
      parentPin: 'Kata Sandi / PIN Masuk Ortu',
      parentContactHint: 'Isi minimal salah satu kontak (Nomor HP atau Email) untuk akses login orang tua.',
      parentPhonePlaceholder: 'Contoh: 081234567890',
      parentEmailPlaceholder: 'Contoh: ortu@email.com',
      note: 'Anak baru akan langsung muncul di daftar observasi & orang tua dapat langsung login ke Portal Orang Tua.',
      cancel: 'Batal',
      submit: 'Simpan Anak',
      chooseClass: 'Pilih kelas',
      siblingMatched: (name) => `Kontak terdaftar atas nama ${escapeHTML(name)}. Anak baru akan otomatis ditautkan ke akun orang tua yang sama!`,
    }
    : {
      eyebrow: 'A space to grow',
      title: 'Add Child',
      subtitle: 'Add a child to a class so their learning progress can be recorded.',
      name: 'Child’s full name',
      nickname: 'Child’s nickname',
      class: 'Class',
      parentSection: 'Parent / Guardian Account',
      parentName: 'Parent / Guardian Name',
      parentPhone: 'Parent Phone / WhatsApp',
      parentEmail: 'Parent Email',
      parentPin: 'Parent Access Password / PIN',
      parentContactHint: 'Provide at least one contact method (Mobile Phone or Email) for parent login.',
      parentPhonePlaceholder: 'e.g. 081234567890',
      parentEmailPlaceholder: 'e.g. parent@example.com',
      note: 'The new child will appear in the observation list & parents can immediately log in.',
      cancel: 'Cancel',
      submit: 'Save Child',
      chooseClass: 'Choose a class',
      siblingMatched: (name) => `Contact registered under ${escapeHTML(name)}. The new child will automatically be linked to this parent account!`,
    };
  document.getElementById('add-student-eyebrow').textContent = labels.eyebrow;
  document.getElementById('add-student-title').textContent = labels.title;
  document.getElementById('add-student-subtitle').textContent = labels.subtitle;
  document.getElementById('new-student-name-label').textContent = labels.name;
  const nicknameLabel = document.getElementById('new-student-nickname-label');
  if (nicknameLabel) nicknameLabel.textContent = labels.nickname;
  document.getElementById('new-student-class-label').textContent = labels.class;
  const parentSectionEl = document.getElementById('add-student-parent-section-title');
  if (parentSectionEl) parentSectionEl.textContent = labels.parentSection;
  const parentNameLabel = document.getElementById('new-student-parent-name-label');
  if (parentNameLabel) parentNameLabel.textContent = labels.parentName;
  const parentPhoneLabel = document.getElementById('new-student-parent-phone-label');
  if (parentPhoneLabel) parentPhoneLabel.textContent = labels.parentPhone;
  const parentEmailLabel = document.getElementById('new-student-parent-email-label');
  if (parentEmailLabel) parentEmailLabel.textContent = labels.parentEmail;
  const parentPinLabel = document.getElementById('new-student-parent-pin-label');
  if (parentPinLabel) parentPinLabel.innerHTML = `${labels.parentPin} <span class="text-terracotta">*</span>`;
  const parentContactHint = document.getElementById('new-student-parent-contact-hint');
  if (parentContactHint) parentContactHint.textContent = labels.parentContactHint;
  document.getElementById('add-student-note').textContent = labels.note;
  document.getElementById('add-student-cancel').textContent = labels.cancel;
  document.getElementById('add-student-submit').textContent = labels.submit;

  const phoneInput = document.getElementById('new-student-parent-phone');
  if (phoneInput) phoneInput.placeholder = labels.parentPhonePlaceholder;
  const emailInput = document.getElementById('new-student-parent-email');
  if (emailInput) emailInput.placeholder = labels.parentEmailPlaceholder;

  const classSelect = document.getElementById('new-student-class');
  classSelect.innerHTML = `<option value="">${labels.chooseClass}</option>` + state.classes.map(classItem =>
    `<option value="${escapeHTML(classItem.id)}">${escapeHTML(classItem.name)}</option>`
  ).join('');
  document.getElementById('add-student-form').reset();
  const parentPinInput = document.getElementById('new-student-parent-pin');
  if (parentPinInput) parentPinInput.value = 'Untukmasadepan';
  const siblingHint = document.getElementById('parent-phone-sibling-hint');
  if (siblingHint) {
    siblingHint.classList.add('hidden');
    siblingHint.innerHTML = '';
  }

  // Sibling lookup debounced helper
  async function checkSiblingContact() {
    const rawP = phoneInput ? phoneInput.value.trim() : '';
    const cleanP = rawP ? normalizePhoneNumber(rawP) : '';
    const rawE = emailInput ? emailInput.value.trim().toLowerCase() : '';
    const hint = document.getElementById('parent-phone-sibling-hint');
    const nameInput = document.getElementById('new-student-parent-name');
    const pinInput = document.getElementById('new-student-parent-pin');

    const hasPhoneQuery = cleanP && cleanP.length >= 9;
    const hasEmailQuery = rawE && rawE.includes('@') && rawE.length >= 5;

    if (!hasPhoneQuery && !hasEmailQuery) {
      if (hint) hint.classList.add('hidden');
      return;
    }

    if (typeof sb !== 'undefined' && sb) {
      try {
        let query = sb.from('parents').select('parent_name, pin, phone_number, email');
        if (hasPhoneQuery && hasEmailQuery) {
          query = query.or(`phone_number.eq.${cleanP},phone_number.eq.${rawP},email.eq.${rawE}`);
        } else if (hasPhoneQuery) {
          query = query.or(`phone_number.eq.${cleanP},phone_number.eq.${rawP}`);
        } else {
          query = query.eq('email', rawE);
        }
        const { data } = await query.limit(1);
        if (data && data.length > 0) {
          if (hint) {
            hint.classList.remove('hidden');
            hint.innerHTML = `<span>${labels.siblingMatched(data[0].parent_name)}</span>`;
          }
          if (nameInput && !nameInput.value.trim() && data[0].parent_name) {
            nameInput.value = data[0].parent_name;
          }
          if (pinInput && data[0].pin) {
            pinInput.value = data[0].pin;
          }
          if (phoneInput && !phoneInput.value.trim() && data[0].phone_number) {
            phoneInput.value = data[0].phone_number;
          }
          if (emailInput && !emailInput.value.trim() && data[0].email) {
            emailInput.value = data[0].email;
          }
          return;
        }
      } catch (e) {
        console.warn('[parentLookup]', e);
      }
    }
    if (hint) hint.classList.add('hidden');
  }

  if (phoneInput && !phoneInput.dataset.siblingBound) {
    phoneInput.dataset.siblingBound = 'true';
    let timer;
    phoneInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(checkSiblingContact, 350);
    });
  }

  if (emailInput && !emailInput.dataset.siblingBound) {
    emailInput.dataset.siblingBound = 'true';
    let timer;
    emailInput.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(checkSiblingContact, 350);
    });
  }

  if (state.activeClassId && state.classes.some(classItem => classItem.id === state.activeClassId)) {
    classSelect.value = state.activeClassId;
  }
  enhanceSearchableSelect(classSelect);
  openModal('modal-add-student');
  document.getElementById('new-student-name').focus();
}

async function saveNewStudent(event) {
  event.preventDefault();
  if (!isAdminUser()) {
    showToast(state.lang === 'id'
      ? 'Hanya administrator yang dapat menambahkan anak.'
      : 'Only administrators can add children.', '⚠️');
    return;
  }
  const nameInput = document.getElementById('new-student-name');
  const nicknameInput = document.getElementById('new-student-nickname');
  const classSelect = document.getElementById('new-student-class');
  const parentNameInput = document.getElementById('new-student-parent-name');
  const parentPhoneInput = document.getElementById('new-student-parent-phone');
  const parentEmailInput = document.getElementById('new-student-parent-email');
  const parentPinInput = document.getElementById('new-student-parent-pin');

  const fullName = nameInput ? nameInput.value.trim() : '';
  const rawNickname = nicknameInput ? nicknameInput.value.trim() : '';
  const finalNickname = rawNickname || fullName.split(' ')[0];
  const classId = classSelect ? classSelect.value : '';
  const rawPhone = parentPhoneInput ? parentPhoneInput.value.trim() : '';
  const rawEmail = parentEmailInput ? parentEmailInput.value.trim() : '';
  const cleanEmail = rawEmail.toLowerCase();
  const pin = parentPinInput ? parentPinInput.value.trim() : '';
  const parentName = parentNameInput && parentNameInput.value.trim()
    ? parentNameInput.value.trim()
    : `Orang Tua ${fullName}`;

  if (!fullName || !classId) {
    showToast(state.lang === 'id' ? 'Isi nama anak dan pilih kelas terlebih dahulu.' : 'Enter the child’s name and choose a class.', '⚠️');
    return;
  }

  // Validasi kontak: minimal salah satu dari Nomor HP atau Email wajib diisi
  if (!rawPhone && !rawEmail) {
    showToast(state.lang === 'id'
      ? 'Mohon isi salah satu kontak orang tua: Nomor HP/WhatsApp atau Email.'
      : 'Please provide at least one parent contact method: Mobile Phone or Email.', '⚠️');
    return;
  }

  // Jika Email diisi, wajib memenuhi format email yang benar
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (rawEmail && !emailRegex.test(rawEmail)) {
    showToast(state.lang === 'id'
      ? 'Format email orang tua tidak valid (contoh: user@example.com).'
      : 'Invalid parent email format (e.g. user@example.com).', '⚠️');
    return;
  }

  if (!pin) {
    showToast(state.lang === 'id' ? 'Kata sandi akses Orang Tua wajib diisi.' : 'Parent access password is required.', '⚠️');
    return;
  }

  const cleanPhone = rawPhone ? normalizePhoneNumber(rawPhone) : '';

  const selectedClass = state.classes.find(classItem => classItem.id === classId);
  if (!selectedClass?.school_id) {
    showToast(state.lang === 'id'
      ? 'Sekolah untuk kelas ini tidak ditemukan. Periksa data kelas di database.'
      : 'The school for this class could not be found. Check the class record in the database.', '⚠️');
    return;
  }

  const submitButton = document.getElementById('add-student-submit');
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = state.lang === 'id' ? 'Menyimpan...' : 'Saving...';
  }
  try {
    // 1. Insert new student into 'students' table with nickname and photo grace period
    const studentPayload = {
      full_name: fullName,
      nickname: finalNickname,
      class_id: classId,
      school_id: selectedClass.school_id,
      has_photo_access: false,
      photo_grace_started_at: new Date().toISOString(),
    };
    let { data: newStudent, error: studentError } = await sb.from('students').insert([studentPayload]).select().single();
    if (studentError && studentError.message && studentError.message.includes('has_photo_access')) {
      delete studentPayload.has_photo_access;
      delete studentPayload.photo_grace_started_at;
      const fb = await sb.from('students').insert([studentPayload]).select().single();
      newStudent = fb.data;
      studentError = fb.error;
    }
    if (studentError) throw studentError;

    // 2. Automatically link or register in 'parents' table (Supports siblings / multiple children per parent phone or email)
    let existingParents = null;
    try {
      let query = sb.from('parents').select('id, student_id, parent_name, phone_number, pin, email');
      if (cleanPhone && cleanEmail) {
        query = query.or(`phone_number.eq.${cleanPhone},phone_number.eq.${rawPhone},email.eq.${cleanEmail}`);
      } else if (cleanPhone) {
        query = query.or(`phone_number.eq.${cleanPhone},phone_number.eq.${rawPhone}`);
      } else if (cleanEmail) {
        query = query.eq('email', cleanEmail);
      }
      const { data, error } = await query;
      if (!error) {
        existingParents = data;
      } else {
        console.warn('[Supabase] parent check warning:', error);
        if (error.message && error.message.includes('email') && cleanPhone) {
          const fallback = await sb.from('parents').select('id, student_id, parent_name, phone_number, pin')
            .or(`phone_number.eq.${cleanPhone},phone_number.eq.${rawPhone}`);
          existingParents = fallback.data;
        }
      }
    } catch (parentCheckError) {
      console.warn('[Supabase] parent check exception:', parentCheckError);
    }

    const effectivePin = pin || (existingParents && existingParents[0]?.pin) || 'Untukmasadepan';
    const effectiveName = parentName || (existingParents && existingParents[0]?.parent_name) || `Orang Tua ${fullName}`;
    const effectivePhone = cleanPhone || (existingParents && existingParents[0]?.phone_number) || null;
    const effectiveEmail = cleanEmail || (existingParents && existingParents[0]?.email) || null;

    if (existingParents && existingParents.length > 0) {
      const unlinked = existingParents.find(p => !p.student_id);
      const updatePayload = {
        student_id: newStudent.id,
        parent_name: effectiveName,
        pin: effectivePin,
      };
      if (effectivePhone) updatePayload.phone_number = effectivePhone;
      if (effectiveEmail) updatePayload.email = effectiveEmail;

      if (unlinked) {
        try {
          await sb.from('parents').update(updatePayload).eq('id', unlinked.id);
        } catch (updErr) {
          if (updErr?.message?.includes('email')) {
            delete updatePayload.email;
            await sb.from('parents').update(updatePayload).eq('id', unlinked.id);
          } else {
            throw updErr;
          }
        }
      } else {
        const insertPayload = {
          student_id: newStudent.id,
          parent_name: effectiveName,
          pin: effectivePin,
        };
        if (effectivePhone) insertPayload.phone_number = effectivePhone;
        if (effectiveEmail) insertPayload.email = effectiveEmail;
        try {
          await sb.from('parents').insert([insertPayload]);
        } catch (insErr) {
          if (insErr?.message?.includes('email')) {
            delete insertPayload.email;
            await sb.from('parents').insert([insertPayload]);
          } else {
            throw insErr;
          }
        }
      }

      // Synchronize PIN across all sibling entries
      if (pin) {
        if (effectivePhone) {
          await sb.from('parents').update({ pin: pin }).eq('phone_number', effectivePhone);
        }
        if (effectiveEmail) {
          try {
            await sb.from('parents').update({ pin: pin }).eq('email', effectiveEmail);
          } catch (_) { }
        }
      }
    } else {
      const insertPayload = {
        student_id: newStudent.id,
        parent_name: effectiveName,
        pin: effectivePin,
      };
      if (effectivePhone) insertPayload.phone_number = effectivePhone;
      if (effectiveEmail) insertPayload.email = effectiveEmail;
      try {
        await sb.from('parents').insert([insertPayload]);
      } catch (insErr) {
        if (insErr?.message?.includes('email')) {
          delete insertPayload.email;
          await sb.from('parents').insert([insertPayload]);
        } else {
          throw insErr;
        }
      }
    }

    closeModal('modal-add-student');
    document.getElementById('add-student-form').reset();
    const studentsLoaded = await loadStudentsFromSupabase();
    if (!studentsLoaded) {
      renderView();
      showToast(state.lang === 'id'
        ? 'Anak tersimpan, tetapi daftar gagal diperbarui. Muat ulang halaman.'
        : 'Child saved, but the list could not refresh. Reload the page.', '⚠️');
      return;
    }
    await loadObservationsFromSupabase();
    await loadParentsFromSupabase();
    renderView();
    const contactDisplay = cleanPhone || cleanEmail;
    showToast(state.lang === 'id' ? `${fullName} & Akun Orang Tua (${contactDisplay}) berhasil ditambahkan!` : `${fullName} & parent account registered!`, '🌱');
  } catch (error) {
    console.warn('[Supabase] student insert failed:', error);
    const reason = error?.message || String(error);
    showToast(state.lang === 'id'
      ? `Anak gagal ditambahkan: ${reason}`
      : `Could not add child: ${reason}`, '⚠️');
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = state.lang === 'id' ? 'Simpan Anak' : 'Save Child';
    }
  }
}

function toggleShowAllObsMissions() {
  state.showAllObsMissions = !state.showAllObsMissions;
  if (state.selectedStudentForObs) {
    openObservationModal(state.selectedStudentForObs.id);
  }
}
window.toggleShowAllObsMissions = toggleShowAllObsMissions;

function openEditObservationModal(obsId) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses edit observasi ditolak.' : 'Permission denied.', '⚠️');
    return;
  }
  const obs = (state.databaseObservations || []).find(o => o.id === obsId)
    || (state.observationsLog || []).find(o => o.id === obsId);
  if (!obs) {
    showToast(state.lang === 'id' ? 'Data observasi tidak ditemukan.' : 'Observation not found.', '⚠️');
    return;
  }
  const studentId = obs.student_id || obs.studentId;
  openObservationModal(studentId, { editObs: obs });
}
window.openEditObservationModal = openEditObservationModal;

function openObservationModal(studentId = state.students[0]?.id, options = {}) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id'
      ? 'Akses mencatat observasi ditolak.'
      : 'You cannot record observations.', '⚠️');
    return;
  }

  const editObs = options?.editObs || null;
  window.__editingObsId = editObs ? editObs.id : null;

  const roster = state.currentUser?.role === 'parent' ? state.students : state.allStudents;
  const student = roster.find(s => s.id === studentId) || roster[0];
  if (!student) {
    showToast(state.lang === 'id' ? 'Data siswa belum tersedia.' : 'No student data is available.', '⚠️');
    return;
  }
  state.selectedStudentForObs = student;

  const schKey = getStudentSchoolKey(student);
  const schLabel = schKey === 'azhari' ? 'Azhari Islamic School'
    : schKey === 'masa_kecil' ? 'Masa Kecil School'
      : schKey === 'miftahul_ulum' ? 'MI Miftahul Ulum'
        : schKey === 'early_step' ? 'Early Step Preschool'
          : schKey === 'citra_alam' ? 'Citra Alam School'
            : (student.school_name || 'Sekolah Terpilih');
  const isSD = isPrimarySchool(schKey, student);

  const allRelevantMissions = getRelevantMissionsForStudent(student);
  const studentObsList = getStudentObservations(student);

  allRelevantMissions.forEach(m => {
    const check = isMissionObservedForStudent(m, studentObsList);
    m._isCompleted = check.isObserved;
    m._matchedObs = check.observation;
  });

  const pendingMissions = allRelevantMissions.filter(m => !m._isCompleted);
  const completedMissions = allRelevantMissions.filter(m => m._isCompleted);
  const activeMissions = (editObs || state.showAllObsMissions) ? allRelevantMissions : pendingMissions;

  const schoolBadgeEl = document.getElementById('obs-school-badge');
  if (schoolBadgeEl) {
    schoolBadgeEl.innerHTML = `🏫 <strong>${escapeHTML(schLabel)}</strong> · <span class="text-sage-700 font-semibold">${isSD ? 'Jenjang SD (Level 1)' : 'Jenjang PAUD (Level 0)'}</span>`;
  }
  const countBadgeEl = document.getElementById('obs-count-badge');
  if (countBadgeEl) {
    if (completedMissions.length > 0) {
      countBadgeEl.textContent = `${pendingMissions.length} Misi Belum Diisi (${completedMissions.length} Selesai)`;
      countBadgeEl.className = pendingMissions.length === 0
        ? 'text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold border border-emerald-300'
        : 'text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold border border-amber-300';
    } else {
      countBadgeEl.textContent = `${allRelevantMissions.length} Misi Terjadwal`;
      countBadgeEl.className = 'text-[10px] px-2 py-0.5 rounded-full bg-sand-200 text-forest font-bold';
    }
  }

  const toggleBtnEl = document.getElementById('btn-toggle-obs-all-missions');
  if (toggleBtnEl) {
    if (completedMissions.length > 0) {
      toggleBtnEl.classList.remove('hidden');
      toggleBtnEl.textContent = state.showAllObsMissions
        ? (state.lang === 'id' ? '👁️ Sembunyikan yang Selesai' : '👁️ Hide Completed')
        : (state.lang === 'id' ? `📋 Tampilkan Semua (${allRelevantMissions.length} Misi)` : `📋 Show All (${allRelevantMissions.length})`);
    } else {
      toggleBtnEl.classList.add('hidden');
    }
  }

  document.getElementById('obs-modal-student-name').textContent = editObs
    ? `${state.lang === 'id' ? 'Edit Observasi' : 'Edit Observation'}: ${student.name}`
    : `${state.lang === 'id' ? 'Observasi' : 'Observation'}: ${student.name}`;
  document.getElementById('obs-modal-avatar-initials').textContent = getInitials(student.name);
  document.getElementById('obs-anecdote-input').value = '';
  removeObsPhoto();

  renderObservationMilestones(undefined, student, activeMissions, allRelevantMissions.length, completedMissions.length);
  selectObsLevel('developing');
  setObsAttendanceStatus('present');

  prepareBulkObservationItems(student, activeMissions, studentObsList);
  renderBulkObservationList();

  const btnTextEl = document.getElementById('save-obs-btn-text');
  if (editObs) {
    switchObsInputMode('single');
    const milestoneSelect = document.getElementById('obs-milestone-select');
    if (milestoneSelect && editObs.milestone) {
      const hasOption = Array.from(milestoneSelect.options).some(opt => opt.value === editObs.milestone);
      if (!hasOption) {
        const opt = document.createElement('option');
        opt.value = editObs.milestone;
        opt.textContent = editObs.milestone;
        milestoneSelect.appendChild(opt);
      }
      milestoneSelect.value = editObs.milestone;
    }

    const anec = String(editObs.anecdote || '');
    const attStatus = anec.includes('[Sakit]') ? 'sick'
      : anec.includes('[Izin]') ? 'excused'
        : anec.includes('[Tidak Hadir]') ? 'absent'
          : 'present';
    setObsAttendanceStatus(attStatus);
    const anecdoteEl = document.getElementById('obs-anecdote-input');
    if (anecdoteEl) anecdoteEl.value = anec;

    const driveInputEl = document.getElementById('obs-drive-url-input');
    if (driveInputEl) {
      driveInputEl.value = (typeof getMissionDriveUrl === 'function' ? getMissionDriveUrl(editObs) : (editObs.drive_photo_url || editObs.drive_view_url || '')) || '';
    }
    if (btnTextEl) {
      btnTextEl.textContent = state.lang === 'id' ? 'Perbarui Observasi & Link Drive' : 'Update Observation & Drive Link';
    }
  } else {
    switchObsInputMode(currentObsInputMode || 'single');
    if (btnTextEl) {
      btnTextEl.textContent = state.lang === 'id' ? 'Simpan Observasi (Catat)' : 'Save Observation';
    }
  }

  if (!editObs && allRelevantMissions.length === 0) {
    showToast(state.lang === 'id'
      ? 'Belum ada misi yang dijadwalkan di Perencana Pembelajaran untuk sekolah/kelas ini.'
      : 'No missions scheduled in Lesson Planner for this school/class.', '⚠️');
  }

  openModal('modal-observation');
  if (editObs) {
    setTimeout(() => {
      const driveInputEl = document.getElementById('obs-drive-url-input');
      if (driveInputEl) {
        driveInputEl.focus();
        driveInputEl.select();
      }
    }, 60);
  }
}

function setObsAttendanceStatus(status = 'present') {
  state.obsAttendance = status;
  const badge = document.getElementById('obs-att-badge');
  const anecdoteInput = document.getElementById('obs-anecdote-input');
  const dropzone = document.getElementById('obs-photo-dropzone');
  const studentName = state.selectedStudentForObs?.name || 'Siswa';

  const labels = {
    present: { text: '👤 Hadir (Normal)', class: 'bg-emerald-100 text-emerald-800 border-emerald-300' },
    sick: { text: '🏥 Sakit', class: 'bg-amber-100 text-amber-800 border-amber-300' },
    excused: { text: '✉️ Izin', class: 'bg-sky-100 text-sky-800 border-sky-300' },
    absent: { text: '⚠️ Tidak Hadir (Alpa)', class: 'bg-rose-100 text-rose-800 border-rose-300' }
  };

  if (badge && labels[status]) {
    badge.textContent = labels[status].text;
    badge.className = `text-[10px] font-bold px-2 py-0.5 rounded-full border ${labels[status].class}`;
  }

  const buttons = {
    present: document.getElementById('obs-att-btn-present'),
    sick: document.getElementById('obs-att-btn-sick'),
    excused: document.getElementById('obs-att-btn-excused'),
    absent: document.getElementById('obs-att-btn-absent')
  };

  ['present', 'sick', 'excused', 'absent'].forEach(st => {
    const btn = buttons[st];
    if (!btn) return;
    if (st === status) {
      if (st === 'present') btn.className = 'obs-att-btn p-2 rounded-xl border-2 border-emerald-500 bg-emerald-50 text-emerald-950 font-bold text-center transition shadow-2xs';
      else if (st === 'sick') btn.className = 'obs-att-btn p-2 rounded-xl border-2 border-amber-500 bg-amber-50 text-amber-950 font-bold text-center transition shadow-2xs';
      else if (st === 'excused') btn.className = 'obs-att-btn p-2 rounded-xl border-2 border-sky-500 bg-sky-50 text-sky-950 font-bold text-center transition shadow-2xs';
      else if (st === 'absent') btn.className = 'obs-att-btn p-2 rounded-xl border-2 border-rose-500 bg-rose-50 text-rose-950 font-bold text-center transition shadow-2xs';
    } else {
      btn.className = 'obs-att-btn p-2 rounded-xl border border-sand-300 bg-white hover:border-sand-400 text-forest font-semibold text-center transition shadow-2xs opacity-75';
    }
  });

  if (status !== 'present') {
    selectObsLevel('not_observed');
    if (dropzone) dropzone.classList.add('hidden');
    if (anecdoteInput && (!anecdoteInput.value || anecdoteInput.value.startsWith('[Sakit]') || anecdoteInput.value.startsWith('[Izin]') || anecdoteInput.value.startsWith('[Tidak Hadir]'))) {
      if (status === 'sick') {
        anecdoteInput.value = `[Sakit] ${studentName} tidak dapat mengikuti sesi misi ini karena sakit.`;
      } else if (status === 'excused') {
        anecdoteInput.value = `[Izin] ${studentName} berhalangan hadir pada sesi misi ini (izin).`;
      } else if (status === 'absent') {
        anecdoteInput.value = `[Tidak Hadir] ${studentName} tidak hadir saat sesi misi terjadwal.`;
      }
    }
  } else {
    if (dropzone) dropzone.classList.remove('hidden');
    if (anecdoteInput && (anecdoteInput.value.startsWith('[Sakit]') || anecdoteInput.value.startsWith('[Izin]') || anecdoteInput.value.startsWith('[Tidak Hadir]'))) {
      anecdoteInput.value = '';
    }
    if (state.obsLevel === 'not_observed') {
      selectObsLevel('developing');
    }
  }
}
window.setObsAttendanceStatus = setObsAttendanceStatus;

function selectObsLevel(level) {
  state.obsLevel = level;
  document.querySelectorAll('.obs-level-btn').forEach(btn => {
    if (btn.dataset.level === level) {
      btn.classList.add('ring-2', 'ring-forest');
    } else {
      btn.classList.remove('ring-2', 'ring-forest');
    }
  });
}

// -------------------------------------------------------------
// HEIC / HEIF & PHOTO DRAG-AND-DROP HELPERS
// -------------------------------------------------------------
function isValidHttpUrl(raw) {
  const val = String(raw || '').trim();
  if (!val) return true;
  try {
    const parsed = new URL(val);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function removeObsPhoto(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const driveInput = document.getElementById('obs-drive-url-input');
  if (driveInput) driveInput.value = '';
  window.__currentObsPhotoFile = null;
}

function handleObsPhotoSelect(file) {
  if (!file) return;
  window.__currentObsPhotoFile = file;

  const emptyState = document.getElementById('obs-photo-empty-state');
  const previewState = document.getElementById('obs-photo-preview-state');
  const fileNameEl = document.getElementById('obs-photo-file-name');
  const fileSizeEl = document.getElementById('obs-photo-file-size');
  const previewImg = document.getElementById('obs-photo-preview-img');
  const previewIcon = document.getElementById('obs-photo-preview-icon');

  if (emptyState) emptyState.classList.add('hidden');
  if (previewState) previewState.classList.remove('hidden');
  if (fileNameEl) fileNameEl.textContent = file.name;
  if (fileSizeEl) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
    fileSizeEl.textContent = `${sizeMb} MB`;
  }

  const isHeic = file.type === 'image/heic' || file.type === 'image/heif' || file.name.toLowerCase().endsWith('.heic') || file.name.toLowerCase().endsWith('.heif');
  if (!isHeic && file.type.startsWith('image/')) {
    try {
      const objUrl = URL.createObjectURL(file);
      if (previewImg) {
        previewImg.src = objUrl;
        previewImg.classList.remove('hidden');
      }
      if (previewIcon) previewIcon.classList.add('hidden');
    } catch (e) {
      if (previewImg) previewImg.classList.add('hidden');
      if (previewIcon) previewIcon.classList.remove('hidden');
    }
  } else {
    if (previewImg) previewImg.classList.add('hidden');
    if (previewIcon) {
      previewIcon.classList.remove('hidden');
      previewIcon.textContent = '📸';
    }
  }
}

function initObsPhotoDropzone() {
  const dropzone = document.getElementById('obs-photo-dropzone');
  const fileInput = document.getElementById('obs-photo-file');
  if (!dropzone || !fileInput) return;

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) handleObsPhotoSelect(file);
  });

  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.add('border-forest', 'bg-sage-50/70', 'ring-2', 'ring-forest/30');
    }, false);
  });

  ['dragleave', 'dragend'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropzone.classList.remove('border-forest', 'bg-sage-50/70', 'ring-2', 'ring-forest/30');
    }, false);
  });

  dropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dropzone.classList.remove('border-forest', 'bg-sage-50/70', 'ring-2', 'ring-forest/30');

    const dt = e.dataTransfer;
    const file = dt?.files?.[0];
    if (file) {
      try {
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        fileInput.files = dataTransfer.files;
      } catch (err) {
        // Fallback store in window.__currentObsPhotoFile
      }
      handleObsPhotoSelect(file);
    }
  }, false);
}

async function ensureJpegCompatiblePhoto(file) {
  if (!file) return null;
  const fileName = (file.name || '').toLowerCase();
  const isHeic = file.type === 'image/heic' || file.type === 'image/heif' || fileName.endsWith('.heic') || fileName.endsWith('.heif');

  if (!isHeic) {
    return file;
  }

  // 1. Try conversion using heic2any
  try {
    if (typeof heic2any === 'function') {
      const converted = await heic2any({
        blob: file,
        toType: 'image/jpeg',
        quality: 0.85
      });
      const jpegBlob = Array.isArray(converted) ? converted[0] : converted;
      const newName = file.name.replace(/\.(heic|heif)$/i, '.jpg');
      return new File([jpegBlob], newName, { type: 'image/jpeg' });
    }
  } catch (convErr) {
    console.warn('[HEIC] Conversion with heic2any failed:', convErr);
  }

  // 2. Try native canvas decode (Safari/macOS/iOS)
  try {
    if (typeof createImageBitmap === 'function') {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(bitmap, 0, 0);
      const jpegBlob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.85));
      if (jpegBlob) {
        const newName = file.name.replace(/\.(heic|heif)$/i, '.jpg');
        return new File([jpegBlob], newName, { type: 'image/jpeg' });
      }
    }
  } catch (canvasErr) {
    console.warn('[HEIC] Canvas decode failed:', canvasErr);
  }

  // 3. Fallback: wrap with image/jpeg so Supabase storage accepts it without 415 error
  const newName = file.name.replace(/\.(heic|heif)$/i, '.jpg');
  return new File([file], newName, { type: 'image/jpeg' });
}

async function saveObservation() {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses mencatat observasi ditolak.' : 'You cannot record observations.', '⚠️');
    return;
  }
  const student = state.selectedStudentForObs;
  if (!student) {
    showToast(state.lang === 'id' ? 'Pilih siswa sebelum mencatat observasi.' : 'Select a student before recording an observation.', '⚠️');
    return;
  }

  const anecdote = document.getElementById('obs-anecdote-input').value.trim() ||
    (state.lang === 'id' ? 'Anak menyelesaikan eksplorasi mandiri dengan fokus tenang.' : 'Child completed exploration independently with focused poise.');
  const milestone = document.getElementById('obs-milestone-select').value;
  if (!milestone) {
    showToast(state.lang === 'id'
      ? 'Pilih indikator yang diamati terlebih dahulu.'
      : 'Choose an observation indicator first.', '⚠️');
    return;
  }

  const driveUrlRaw = (document.getElementById('obs-drive-url-input')?.value || '').trim();
  if (driveUrlRaw && !isValidHttpUrl(driveUrlRaw)) {
    showToast(state.lang === 'id'
      ? 'Masukkan link Google Drive / URL yang valid (diawali https://).'
      : 'Please enter a valid Google Drive URL (starting with https://).', '⚠️');
    return;
  }

  // Visual loading state on Save button
  const saveBtn = document.getElementById('btn-save-obs');
  const spinner = document.getElementById('save-obs-spinner');
  const btnText = document.getElementById('save-obs-btn-text');
  if (saveBtn) saveBtn.disabled = true;
  if (spinner) spinner.classList.remove('hidden');
  if (btnText) btnText.textContent = state.lang === 'id' ? 'Menyimpan...' : 'Saving...';

  try {
    const isAbsent = state.obsAttendance && state.obsAttendance !== 'present';
    const finalDriveUrl = isAbsent ? null : (driveUrlRaw || null);

    let finalAnecdote = anecdote;
    if (isAbsent) {
      const prefix = state.obsAttendance === 'sick' ? '[Sakit]' : state.obsAttendance === 'excused' ? '[Izin]' : '[Tidak Hadir]';
      if (!finalAnecdote.startsWith(prefix)) {
        finalAnecdote = `${prefix} ${finalAnecdote}`.trim();
      }
    }

    const matchedMission = getRelevantMissionsForStudent(student).find(m =>
      ((typeof bText === 'function' ? bText(m, 'title') : '') || m.title_id || m.actTitle) === milestone
    );

    const observation = {
      studentId: student.id,
      studentName: student.name,
      domain: 'science',
      milestone,
      scheduleId: matchedMission?._scheduleId || null,
      time: state.lang === 'id' ? 'Baru saja' : 'Just now',
      anecdote: finalAnecdote,
      drivePhotoUrl: finalDriveUrl,
    };

    const editingId = window.__editingObsId || null;
    if (editingId) {
      setLocalObsDriveLink(editingId, finalDriveUrl);
      const idxInDb = (state.databaseObservations || []).findIndex(o => o.id === editingId);
      if (idxInDb !== -1) {
        state.databaseObservations[idxInDb] = {
          ...state.databaseObservations[idxInDb],
          drive_photo_url: finalDriveUrl || '',
          drive_view_url: finalDriveUrl || '',
        };
      }
      window.__editingObsId = null;
      applyDatabaseObservations();
      showToast(
        state.lang === 'id'
          ? 'Link Google Drive berhasil disimpan di aplikasi.'
          : 'Google Drive link saved locally in the app.',
        '✅'
      );
    } else if (student._fromDB) {
      const saved = await saveObservationToSupabase(observation);

      if (!saved) {
        showToast(state.lang === 'id' ? 'Gagal menyimpan observasi ke database.' : 'Failed to save observation.', '❌');
        return;
      }

      state.databaseObservations.unshift(saved);
      if (state.databaseObservationCount !== null) state.databaseObservationCount += 1;
      if (state.databaseRecentObservationCount !== null &&
        saved.created_at && Date.now() - new Date(saved.created_at).getTime() < 24 * 60 * 60 * 1000) {
        state.databaseRecentObservationCount += 1;
      }
      applyDatabaseObservations();
      showToast(
        state.lang === 'id' ? 'Observasi berhasil disimpan ke database.' : 'Observation saved to the database.',
        '✅'
      );
    } else {
      showToast(state.lang === 'id'
        ? 'Observasi tidak disimpan: siswa belum terhubung ke database.'
        : 'Observation was not saved: the student is not connected to the database.', '⚠️');
      return;
    }

    removeObsPhoto();
    closeModal('modal-observation');
    renderView();

  } catch (err) {
    console.error('[saveObservation] Error:', err);
    showToast(state.lang === 'id' ? `Gagal menyimpan: ${err.message || err}` : `Save failed: ${err.message || err}`, '❌');
  } finally {
    if (saveBtn) saveBtn.disabled = false;
    if (spinner) spinner.classList.add('hidden');
    if (btnText) btnText.textContent = state.lang === 'id' ? 'Simpan Observasi (Catat)' : 'Save Observation';
  }
}

// -------------------------------------------------------------
// BULK OBSERVATION & DELETION HELPERS (Admin & Tutor)
// -------------------------------------------------------------
let currentObsInputMode = 'single'; // 'single' or 'bulk'
window.__bulkObsItems = [];

function switchObsInputMode(mode) {
  currentObsInputMode = mode;
  const tabSingle = document.getElementById('tab-obs-mode-single');
  const tabBulk = document.getElementById('tab-obs-mode-bulk');
  const singleContainer = document.getElementById('obs-single-container');
  const bulkContainer = document.getElementById('obs-bulk-container');
  const saveBtn = document.getElementById('btn-save-obs');
  const saveBtnText = document.getElementById('save-obs-btn-text');

  const count = (window.__bulkObsItems || []).length;
  const student = state.selectedStudentForObs;
  const studentObsList = student ? getStudentObservations(student) : [];
  const allMissions = student ? getRelevantMissionsForStudent(student) : [];
  const completedCount = allMissions.filter(m => isMissionObservedForStudent(m, studentObsList).isObserved).length;
  const isAllDone = allMissions.length > 0 && completedCount >= allMissions.length && !state.showAllObsMissions;

  if (mode === 'bulk') {
    tabSingle?.classList.remove('bg-white', 'text-forest', 'shadow-2xs');
    tabSingle?.classList.add('text-forest-light');
    tabBulk?.classList.add('bg-white', 'text-forest', 'shadow-2xs');
    tabBulk?.classList.remove('text-forest-light');

    singleContainer?.classList.add('hidden');
    bulkContainer?.classList.remove('hidden');

    if (count === 0) {
      if (saveBtn) saveBtn.disabled = true;
      if (saveBtnText) {
        saveBtnText.textContent = isAllDone
          ? (state.lang === 'id' ? 'Semua Misi Selesai' : 'All Missions Completed')
          : (state.lang === 'id' ? 'Belum Ada Misi Terjadwal' : 'No Missions Scheduled');
      }
    } else {
      if (saveBtn) saveBtn.disabled = false;
      if (saveBtnText) {
        saveBtnText.textContent = state.lang === 'id'
          ? `Simpan Seluruh Misi (${count} Misi)`
          : `Save All Missions (${count})`;
      }
    }
  } else {
    tabSingle?.classList.add('bg-white', 'text-forest', 'shadow-2xs');
    tabSingle?.classList.remove('text-forest-light');
    tabBulk?.classList.remove('bg-white', 'text-forest', 'shadow-2xs');
    tabBulk?.classList.add('text-forest-light');

    singleContainer?.classList.remove('hidden');
    bulkContainer?.classList.add('hidden');

    const milestoneSelect = document.getElementById('obs-milestone-select');
    const hasSelectable = milestoneSelect && !milestoneSelect.disabled && milestoneSelect.options.length > 1;

    if (!hasSelectable && (count === 0 || isAllDone)) {
      if (saveBtn) saveBtn.disabled = true;
      if (saveBtnText) {
        saveBtnText.textContent = isAllDone
          ? (state.lang === 'id' ? 'Semua Misi Selesai' : 'All Missions Completed')
          : (state.lang === 'id' ? 'Belum Ada Misi Terjadwal' : 'No Missions Scheduled');
      }
    } else {
      if (saveBtn) saveBtn.disabled = false;
      if (saveBtnText) {
        saveBtnText.textContent = state.lang === 'id'
          ? 'Simpan Observasi (Catat)'
          : 'Save Observation';
      }
    }
  }
}

function prepareBulkObservationItems(student, relevantMissions, studentObsList) {
  const currentObsList = Array.isArray(studentObsList) ? studentObsList : getStudentObservations(student);
  window.__bulkObsItems = (relevantMissions || []).map((m, idx) => {
    const title = (typeof bText === 'function' ? bText(m, 'title') : '') || m.title_id || m.actTitle || 'Misi';
    const check = isMissionObservedForStudent(m, currentObsList);
    const existingObs = check.observation || m._matchedObs || null;

    let defaultAttendance = 'present';
    if (existingObs?.mastery_level === 'not_observed') {
      const anec = String(existingObs?.anecdote || '');
      if (anec.includes('[Sakit]')) defaultAttendance = 'sick';
      else if (anec.includes('[Izin]')) defaultAttendance = 'excused';
      else if (anec.includes('[Tidak Hadir]')) defaultAttendance = 'absent';
    }

    return {
      idx,
      unitId: m.id,
      scheduleId: m._scheduleId || existingObs?.schedule_id || null,
      title: title,
      desc: (typeof bText === 'function' ? (bText(m, 'elo') || bText(m, 'description')) : '') || m.elo || m.description_id || '',
      attendance: defaultAttendance,
      anecdote: existingObs?.anecdote || '',
      driveUrl: existingObs?.drive_photo_url || existingObs?.drive_view_url || '',
      existingId: existingObs?.id || null,
      isScheduled: Boolean(m._isScheduled),
      scheduledDate: m._scheduledDate || '',
      isCompleted: check.isObserved || Boolean(existingObs)
    };
  });
}

function handleBulkDriveUrlChange(idx, value) {
  if (window.__bulkObsItems?.[idx]) {
    window.__bulkObsItems[idx].driveUrl = String(value || '').trim();
  }
}

function handleBulkAnecdoteChange(idx, value) {
  if (window.__bulkObsItems?.[idx]) {
    window.__bulkObsItems[idx].anecdote = value;
  }
}

function initBulkPhotoDropzones() {
  // No-op: photo file dropzones replaced by direct Google Drive URL inputs.
}

function setBulkItemLevel(idx, level) {
  if (!window.__bulkObsItems?.[idx]) return;
  window.__bulkObsItems[idx].level = level;
  const container = document.getElementById(`obs-bulk-levels-${idx}`);
  if (container) {
    container.innerHTML = ['not_observed', 'emerging', 'developing', 'mastered'].map(lvl => {
      const isSelected = level === lvl;
      const colorClasses = lvl === 'not_observed' ? 'bg-sand-100 text-forest border-sand-300'
        : lvl === 'emerging' ? 'bg-amber-100 text-amber-900 border-amber-300'
          : lvl === 'developing' ? 'bg-sky-100 text-sky-900 border-sky-300'
            : 'bg-emerald-100 text-emerald-900 border-emerald-300';
      const ring = isSelected ? 'ring-2 ring-forest font-bold shadow-2xs' : 'opacity-85';
      const label = lvl === 'not_observed' ? (state.lang === 'id' ? 'Belum Muncul' : 'None')
        : lvl === 'emerging' ? (state.lang === 'id' ? 'Mulai Muncul' : 'Emerging')
          : lvl === 'developing' ? (state.lang === 'id' ? 'Berkembang' : 'Developing')
            : (state.lang === 'id' ? 'Menguasai' : 'Mastered');
      return `
        <button type="button" onclick="setBulkItemLevel(${idx}, '${lvl}')"
          class="p-1.5 rounded-lg border text-center transition text-xs ${colorClasses} ${ring}">
          ${label}
        </button>
      `;
    }).join('');
  }
}

function setAllBulkLevels(level) {
  (window.__bulkObsItems || []).forEach((item, idx) => {
    item.level = level;
  });
  renderBulkObservationList();
}

function setBulkItemAttendance(idx, status) {
  if (!window.__bulkObsItems?.[idx]) return;
  const item = window.__bulkObsItems[idx];
  item.attendance = status || 'present';
  const studentName = state.selectedStudentForObs?.name || 'Siswa';

  if (item.attendance !== 'present') {
    item.level = 'not_observed';
    if (!item.anecdote || item.anecdote.startsWith('[Sakit]') || item.anecdote.startsWith('[Izin]') || item.anecdote.startsWith('[Tidak Hadir]')) {
      if (item.attendance === 'sick') {
        item.anecdote = `[Sakit] ${studentName} tidak dapat mengikuti aktivitas ${item.title} karena sakit.`;
      } else if (item.attendance === 'excused') {
        item.anecdote = `[Izin] ${studentName} berhalangan hadir pada misi ${item.title} (izin).`;
      } else if (item.attendance === 'absent') {
        item.anecdote = `[Tidak Hadir] ${studentName} tidak hadir saat sesi misi ${item.title}.`;
      }
    }
  } else {
    if (item.anecdote && (item.anecdote.startsWith('[Sakit]') || item.anecdote.startsWith('[Izin]') || item.anecdote.startsWith('[Tidak Hadir]'))) {
      item.anecdote = '';
    }
    if (item.level === 'not_observed') {
      item.level = 'developing';
    }
  }
  renderBulkObservationList();
}
window.setBulkItemAttendance = setBulkItemAttendance;

function setAllBulkAttendance(status) {
  const studentName = state.selectedStudentForObs?.name || 'Siswa';
  (window.__bulkObsItems || []).forEach(item => {
    item.attendance = status || 'present';
    if (item.attendance !== 'present') {
      item.level = 'not_observed';
      if (!item.anecdote || item.anecdote.startsWith('[Sakit]') || item.anecdote.startsWith('[Izin]') || item.anecdote.startsWith('[Tidak Hadir]')) {
        if (item.attendance === 'sick') {
          item.anecdote = `[Sakit] ${studentName} tidak dapat mengikuti aktivitas ${item.title} karena sakit.`;
        } else if (item.attendance === 'excused') {
          item.anecdote = `[Izin] ${studentName} berhalangan hadir pada misi ${item.title} (izin).`;
        } else if (item.attendance === 'absent') {
          item.anecdote = `[Tidak Hadir] ${studentName} tidak hadir saat sesi misi ${item.title}.`;
        }
      }
    } else {
      if (item.anecdote && (item.anecdote.startsWith('[Sakit]') || item.anecdote.startsWith('[Izin]') || item.anecdote.startsWith('[Tidak Hadir]'))) {
        item.anecdote = '';
      }
      if (item.level === 'not_observed') {
        item.level = 'developing';
      }
    }
  });
  renderBulkObservationList();
}
window.setAllBulkAttendance = setAllBulkAttendance;

function renderBulkObservationList() {
  const listEl = document.getElementById('obs-bulk-list');
  const batchActions = document.getElementById('obs-bulk-batch-actions');
  if (!listEl) return;
  const items = window.__bulkObsItems || [];

  if (!items.length) {
    if (batchActions) batchActions.classList.add('hidden');
    const student = state.selectedStudentForObs;
    const schKey = getStudentSchoolKey(student);
    const schLabel = schKey === 'azhari' ? 'Azhari Islamic School'
      : schKey === 'masa_kecil' ? 'Masa Kecil School'
        : schKey === 'miftahul_ulum' ? 'MI Miftahul Ulum'
          : schKey === 'early_step' ? 'Early Step Preschool'
            : schKey === 'citra_alam' ? 'Citra Alam School'
              : (student?.school_name || 'Sekolah Terpilih');
    const className = student?.className || 'Kelas Siswa';

    const studentObsList = getStudentObservations(student);
    const allMissions = getRelevantMissionsForStudent(student);
    const completedCount = allMissions.filter(m => isMissionObservedForStudent(m, studentObsList).isObserved).length;

    if (completedCount > 0 && !state.showAllObsMissions) {
      listEl.innerHTML = `
        <div class="py-8 px-6 text-center rounded-3xl bg-emerald-50 border-2 border-emerald-300 space-y-3">
          <span class="text-4xl block">🎉</span>
          <h4 class="font-bold text-emerald-950 text-base">
            ${state.lang === 'id' ? 'Seluruh Misi Terjadwal Telah Selesai Diobservasi!' : 'All Scheduled Missions Completed!'}
          </h4>
          <p class="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
            ${state.lang === 'id'
              ? `Seluruh <strong>${completedCount} misi</strong> yang dijadwalkan di Perencana Pembelajaran telah memiliki catatan observasi tersimpan untuk <strong>${escapeHTML(student?.name || 'siswa ini')}</strong>. Tidak ada misi yang tertinggal atau mangkrak.`
              : `All missions have been observed and recorded safely.`}
          </p>
          <div class="pt-2 flex items-center justify-center gap-2">
            <button type="button" onclick="toggleShowAllObsMissions()"
              class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white border border-emerald-400 text-emerald-950 font-bold text-xs hover:bg-emerald-100 transition shadow-2xs">
              <span>👁️</span> <span>${state.lang === 'id' ? 'Tampilkan Seluruh Misi yang Sudah Tersimpan' : 'View All Stored Missions'}</span>
            </button>
          </div>
        </div>
      `;
      return;
    }

    listEl.innerHTML = `
      <div class="py-10 px-6 text-center rounded-3xl bg-amber-50/90 border-2 border-dashed border-amber-300 space-y-3">
        <span class="text-4xl block">🗓️</span>
        <h4 class="font-bold text-amber-950 text-base">
          ${state.lang === 'id' ? 'Misi Belum Terjadwal di Perencana Pembelajaran' : 'No Missions Scheduled in Lesson Planner'}
        </h4>
        <p class="text-xs text-amber-800 max-w-md mx-auto leading-relaxed">
          ${state.lang === 'id'
        ? `Belum ada misi atau aktivitas pembelajaran yang dijadwalkan untuk <strong>${escapeHTML(schLabel)}</strong> (${escapeHTML(className)}). Silakan buat jadwal kegiatan di menu <strong>Perencana Pembelajaran</strong> terlebih dahulu agar daftar misi dan slot unggah foto observasi otomatis terhubung.`
        : `No missions have been scheduled in the Lesson Planner for this child's school or class yet. Please add lessons in the Lesson Planner first.`}
        </p>
        <div class="pt-2">
          <button type="button" onclick="closeModal('modal-observation'); navigateTo('planner');"
            class="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition shadow-sm">
            <span>📅</span> <span>${state.lang === 'id' ? 'Buka Menu Perencana Pembelajaran' : 'Open Lesson Planner'}</span>
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (batchActions) batchActions.classList.remove('hidden');

  listEl.innerHTML = items.map((item, idx) => {
    const isAbsent = item.attendance && item.attendance !== 'present';
    const attBadgeText = item.attendance === 'sick' ? '🏥 Sakit'
      : item.attendance === 'excused' ? '✉️ Izin'
        : item.attendance === 'absent' ? '⚠️ Alpa'
          : '👤 Hadir';
    const attBadgeClass = item.attendance === 'sick' ? 'bg-amber-100 text-amber-900 border-amber-300'
      : item.attendance === 'excused' ? 'bg-sky-100 text-sky-900 border-sky-300'
        : item.attendance === 'absent' ? 'bg-rose-100 text-rose-900 border-rose-300'
          : 'bg-emerald-100 text-emerald-900 border-emerald-300';

    return `
    <div class="rounded-2xl border ${isAbsent ? 'border-amber-300 bg-amber-50/40' : 'border-sand-300 bg-sand-50/70'} p-4 space-y-3" id="obs-bulk-card-${idx}">
      <div class="flex items-start justify-between gap-2">
        <div>
          <div class="flex items-center gap-2 mb-1 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full bg-forest text-white text-[10px] font-bold">Misi ${idx + 1}</span>
            ${item.scheduledDate ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold border border-amber-200">🗓️ ${escapeHTML(item.scheduledDate)}</span>` : ''}
            ${item.isCompleted ? `<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">✓ ${state.lang === 'id' ? 'Sudah Ada Data' : 'Existing'}</span>` : ''}
          </div>
          <h4 class="font-bold text-forest text-sm">${escapeHTML(item.title)}</h4>
          ${item.desc ? `<p class="text-[11px] text-forest-light mt-0.5 line-clamp-2">${escapeHTML(item.desc)}</p>` : ''}
        </div>
      </div>

      <!-- Status Kehadiran Siswa pada Misi Ini -->
      <div class="p-2.5 bg-white rounded-xl border border-sand-200">
        <div class="flex items-center justify-between mb-1.5">
          <label class="block font-bold text-forest text-[11px]">Status Kehadiran Siswa:</label>
          <span class="text-[10px] font-bold px-2 py-0.5 rounded-full border ${attBadgeClass}">${attBadgeText}</span>
        </div>
        <div class="grid grid-cols-4 gap-1.5">
          <button type="button" onclick="setBulkItemAttendance(${idx}, 'present')"
            class="p-1.5 rounded-lg border text-center transition text-xs font-semibold ${item.attendance === 'present' ? 'border-2 border-emerald-500 bg-emerald-50 text-emerald-950 font-bold shadow-2xs' : 'border-sand-300 bg-white text-forest opacity-80'}">
            👤 Hadir
          </button>
          <button type="button" onclick="setBulkItemAttendance(${idx}, 'sick')"
            class="p-1.5 rounded-lg border text-center transition text-xs font-semibold ${item.attendance === 'sick' ? 'border-2 border-amber-500 bg-amber-100 text-amber-950 font-bold shadow-2xs' : 'border-sand-300 bg-white text-forest opacity-80'}">
            🏥 Sakit
          </button>
          <button type="button" onclick="setBulkItemAttendance(${idx}, 'excused')"
            class="p-1.5 rounded-lg border text-center transition text-xs font-semibold ${item.attendance === 'excused' ? 'border-2 border-sky-500 bg-sky-100 text-sky-950 font-bold shadow-2xs' : 'border-sand-300 bg-white text-forest opacity-80'}">
            ✉️ Izin
          </button>
          <button type="button" onclick="setBulkItemAttendance(${idx}, 'absent')"
            class="p-1.5 rounded-lg border text-center transition text-xs font-semibold ${item.attendance === 'absent' ? 'border-2 border-rose-500 bg-rose-100 text-rose-950 font-bold shadow-2xs' : 'border-sand-300 bg-white text-forest opacity-80'}">
            ⚠️ Alpa
          </button>
        </div>
      </div>

      <!-- Link Google Drive Dokumentasi untuk Misi Ini -->
      <div class="${isAbsent ? 'opacity-50 pointer-events-none' : ''}">
        <label for="obs-bulk-drive-url-${idx}" class="block font-bold text-forest text-[11px] mb-1">Link Google Drive Misi ${idx + 1} (Opsional):</label>
        <input type="url" id="obs-bulk-drive-url-${idx}"
          value="${escapeHTML(item.driveUrl || '')}"
          oninput="handleBulkDriveUrlChange(${idx}, this.value)"
          ${isAbsent ? 'disabled' : ''}
          placeholder="https://drive.google.com/drive/folders/... atau https://drive.google.com/file/d/..."
          class="w-full text-xs p-2.5 rounded-xl bg-white border border-sand-200 focus:outline-none focus:ring-2 focus:ring-sage text-forest">
      </div>

      <!-- Catatan Anekdot untuk Misi Ini -->
      <div>
        <label class="block font-bold text-forest text-[11px] mb-1">Catatan Anekdot:</label>
        <textarea rows="2" oninput="handleBulkAnecdoteChange(${idx}, this.value)"
          placeholder="${state.lang === 'id' ? 'Catatan perkembangan anak pada misi ini...' : 'Anecdotal note on this mission...'}"
          class="w-full text-xs p-2 rounded-xl bg-white border border-sand-200 text-forest">${escapeHTML(item.anecdote || '')}</textarea>
      </div>
    </div>
  `;
  }).join('');

  initBulkPhotoDropzones();
}

async function handleObsSubmit() {
  if (currentObsInputMode === 'bulk') {
    await saveBulkObservations();
  } else {
    await saveObservation();
  }
}

async function saveBulkObservations() {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses mencatat observasi ditolak.' : 'Permission denied.', '⚠️');
    return;
  }
  const student = state.selectedStudentForObs;
  if (!student) {
    showToast(state.lang === 'id' ? 'Pilih siswa sebelum mencatat observasi.' : 'Select a student first.', '⚠️');
    return;
  }
  const items = window.__bulkObsItems || [];
  if (!items.length) {
    showToast(state.lang === 'id' ? 'Belum ada misi yang dijadwalkan di Perencana Pembelajaran untuk disimpan.' : 'No scheduled missions to save.', '⚠️');
    return;
  }

  if (!student._fromDB) {
    showToast(state.lang === 'id' ? 'Data siswa belum tersinkron dengan database Supabase.' : 'Student record is not synced with Supabase.', '⚠️');
    return;
  }

  const invalidItem = items.find(it => !(it.attendance && it.attendance !== 'present') && it.driveUrl && !isValidHttpUrl(it.driveUrl));
  if (invalidItem) {
    showToast(state.lang === 'id'
      ? `Link Google Drive tidak valid pada misi "${invalidItem.title}".`
      : `Invalid Google Drive URL on mission "${invalidItem.title}".`, '⚠️');
    return;
  }

  const saveBtn = document.getElementById('btn-save-obs');
  const spinner = document.getElementById('save-obs-spinner');
  const btnText = document.getElementById('save-obs-btn-text');
  if (saveBtn) saveBtn.disabled = true;
  if (spinner) spinner.classList.remove('hidden');

  let savedCount = 0;
  let updatedCount = 0;
  let errorCount = 0;
  const errorMessages = [];

  try {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (btnText) {
        btnText.textContent = state.lang === 'id'
          ? `Menyimpan Misi ${i + 1}/${items.length}...`
          : `Saving Mission ${i + 1}/${items.length}...`;
      }

      const isAbsent = item.attendance && item.attendance !== 'present';
      const cleanDriveUrl = isAbsent ? null : (String(item.driveUrl || '').trim() || null);

      const defaultAnecdote = state.lang === 'id'
        ? `Anak mengikuti aktivitas ${item.title} dengan fokus tenang.`
        : `Child followed activity ${item.title} with focused curiosity.`;
      let anecdote = (item.anecdote && item.anecdote.trim()) || defaultAnecdote;

      if (isAbsent) {
        const prefix = item.attendance === 'sick' ? '[Sakit]' : item.attendance === 'excused' ? '[Izin]' : '[Tidak Hadir]';
        if (!anecdote.startsWith(prefix)) {
          anecdote = `${prefix} ${anecdote}`.trim();
        }
      }

      // If already exists in Supabase
      if (item.existingId) {
        const resolvedScheduleId = (item.scheduleId && String(item.scheduleId).trim()) ? String(item.scheduleId).trim() : null;
        const resolvedTutorId = await resolveTutorIdFromSchedule(resolvedScheduleId);

        const updatePayload = {
          anecdote: anecdote,
          schedule_id: resolvedScheduleId,
          tutor_id: resolvedTutorId,
          drive_photo_url: cleanDriveUrl,
          drive_view_url: cleanDriveUrl,
        };

        let { data: updatedData, error: updateError } = await sb
          .from('observations')
          .update(updatePayload)
          .eq('id', item.existingId)
          .select()
          .single();

        if (updateError && (updateError.code === '42703' || /drive_file_id|drive_view_url|drive_uploaded_at|drive_expires_at|original_photo_path|has_original_photo/i.test(String(updateError.message || '')))) {
          const coreUpdate = {
            anecdote: anecdote,
            drive_photo_url: cleanDriveUrl,
          };
          const fbUpd = await sb.from('observations').update(coreUpdate).eq('id', item.existingId).select().single();
          updatedData = fbUpd.data;
          updateError = fbUpd.error;
        }

        if (updateError) {
          console.warn('[Bulk] Update failed:', updateError);
          errorCount++;
          errorMessages.push(`${item.title}: ${updateError.message || updateError.code || 'Update failed'}`);
        } else {
          updatedCount++;
          const idxInState = state.databaseObservations.findIndex(o => o.id === item.existingId);
          if (idxInState !== -1) {
            state.databaseObservations[idxInState] = { ...state.databaseObservations[idxInState], ...updatedData };
          }
        }
      } else {
        // Create new observation
        window.__lastObsSaveError = null;
        const obsPayload = {
          studentId: student.id,
          studentName: student.name,
          domain: 'science',
          milestone: item.title,
          scheduleId: item.scheduleId || null,
          time: state.lang === 'id' ? 'Baru saja' : 'Just now',
          anecdote: anecdote,
          drivePhotoUrl: cleanDriveUrl
        };
        const saved = await saveObservationToSupabase(obsPayload);
        if (saved && saved.id) {
          savedCount++;
          item.existingId = saved.id;
          try {
            await signObservationPhotos([saved]);
          } catch (e) { }
          state.databaseObservations.unshift(saved);
          if (state.databaseObservationCount !== null) state.databaseObservationCount += 1;
        } else {
          errorCount++;
          errorMessages.push(`${item.title}: ${window.__lastObsSaveError || 'Insert failed'}`);
        }
      }
    }

    const totalSuccess = savedCount + updatedCount;
    if (totalSuccess > 0) {
      await loadObservationsFromSupabase(true);
      applyDatabaseObservations();
    }

    if (errorCount === 0 && totalSuccess > 0) {
      closeModal('modal-observation');
      renderView();
      showToast(state.lang === 'id'
        ? `Berhasil menyimpan ${totalSuccess} misi (${savedCount} baru, ${updatedCount} diperbarui) ke Supabase.`
        : `Successfully saved ${totalSuccess} missions (${savedCount} new, ${updatedCount} updated) to Supabase.`, '✅');
    } else if (totalSuccess > 0 && errorCount > 0) {
      renderView();
      if (typeof renderBulkMissionList === 'function') renderBulkMissionList();
      showToast(state.lang === 'id'
        ? `${totalSuccess} misi tersimpan, ${errorCount} gagal: ${errorMessages[0]}`
        : `${totalSuccess} missions saved, ${errorCount} failed: ${errorMessages[0]}`, '⚠️');
    } else if (errorCount > 0) {
      showToast(state.lang === 'id'
        ? `Gagal menyimpan misi ke Supabase: ${errorMessages[0]}`
        : `Failed to save missions to Supabase: ${errorMessages[0]}`, '❌');
    }
  } catch (err) {
    console.error('[saveBulkObservations] Error:', err);
    showToast(state.lang === 'id' ? `Error: ${err.message || err}` : `Error: ${err.message || err}`, '❌');
  } finally {
    if (saveBtn) saveBtn.disabled = false;
    if (spinner) spinner.classList.add('hidden');
    if (btnText) btnText.textContent = state.lang === 'id' ? `Save All Missions (${items.length})` : `Save All Missions (${items.length})`;
  }
}

// -------------------------------------------------------------
// FITUR HAPUS OBSERVASI (Admin & Tutor)
// -------------------------------------------------------------
let pendingObsIdToDelete = null;

function confirmDeleteObservation(obsId) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses menghapus observasi ditolak.' : 'Permission denied.', '⚠️');
    return;
  }
  const obs = (state.databaseObservations || []).find(o => o.id === obsId);
  if (!obs) {
    showToast(state.lang === 'id' ? 'Data observasi tidak ditemukan.' : 'Observation not found.', '⚠️');
    return;
  }
  pendingObsIdToDelete = obsId;
  const student = state.allStudents.find(s => s.id === obs.student_id);
  const studentName = student?.name || obs.studentName || 'Siswa';
  const studentEl = document.getElementById('delete-obs-student');
  const milestoneEl = document.getElementById('delete-obs-milestone');
  if (studentEl) studentEl.textContent = studentName;
  if (milestoneEl) milestoneEl.textContent = obs.milestone || 'Observasi';
  const labelEl = document.getElementById('delete-obs-student-name');
  if (labelEl) labelEl.textContent = `${studentName} — ${obs.milestone || 'Observasi'}`;
  openModal('modal-delete-observation');
}

async function executeDeleteObservation() {
  if (!pendingObsIdToDelete) return;
  const obsId = pendingObsIdToDelete;
  const deleteBtn = document.getElementById('btn-confirm-delete-obs');
  if (deleteBtn) {
    deleteBtn.disabled = true;
    deleteBtn.innerHTML = `<span>🌀</span> <span>${state.lang === 'id' ? 'Menghapus...' : 'Deleting...'}</span>`;
  }
  try {
    const obs = (state.databaseObservations || []).find(o => o.id === obsId);
    if (obs && obs.photo_path) {
      if (typeof signedPhotoCache !== 'undefined') signedPhotoCache.delete(obs.photo_path);
      try {
        await sb.storage.from('student-observation-photos').remove([obs.photo_path]);
      } catch (e) {
        console.warn('[Supabase] Failed to remove photo from storage:', e);
      }
    }
    const { error } = await sb.from('observations').delete().eq('id', obsId);
    if (error) throw error;

    state.databaseObservations = (state.databaseObservations || []).filter(o => o.id !== obsId);
    if (state.databaseObservationCount !== null && state.databaseObservationCount > 0) {
      state.databaseObservationCount -= 1;
    }
    applyDatabaseObservations();
    closeModal('modal-delete-observation');
    renderObservations();
    showToast(state.lang === 'id' ? 'Catatan observasi berhasil dihapus.' : 'Observation deleted successfully.', '✅');
  } catch (err) {
    console.error('[executeDeleteObservation] Error:', err);
    showToast(state.lang === 'id' ? `Gagal menghapus: ${err.message || err}` : `Delete failed: ${err.message || err}`, '❌');
  } finally {
    pendingObsIdToDelete = null;
    if (deleteBtn) {
      deleteBtn.disabled = false;
      deleteBtn.innerHTML = `<span>🗑️</span> <span>${state.lang === 'id' ? 'Ya, Hapus Permanen' : 'Delete'}</span>`;
    }
  }
}

const messageLoadSequence = { parent: 0, teacher: 0, inbox: 0, sharedThread: 0 };
let activeAdminMessageConversation = null;
let activeTeacherMessageConversation = null;

function renderTeacherMessageWidget() {
  const isAdmin = isAdminUser();
  const panel = document.getElementById('dashboard-message-panel');
  panel?.classList.toggle('hidden', !isAdmin);
  const inboxSection = document.getElementById('teacher-message-inbox-section');
  const controls = document.getElementById('teacher-message-controls');
  controls?.classList.add('hidden');
  const conversationPanel = document.getElementById('teacher-message-conversation-panel');

  if (!isAdmin) {
    activeTeacherMessageConversation = null;
    inboxSection?.classList.add('hidden');
    conversationPanel?.classList.add('hidden');
    return;
  }

  const activeConversation = activeAdminMessageConversation;
  conversationPanel?.classList.toggle('hidden', !activeConversation);
  inboxSection?.classList.toggle('hidden', Boolean(activeConversation));
  document.getElementById('teacher-message-compose')?.classList.remove('hidden');
  const hint = document.getElementById('teacher-message-conversation-hint');
  if (hint) {
    hint.textContent = state.lang === 'id' ? 'Balas pesan orang tua sebagai admin.' : 'Reply to the parent as an administrator.';
  }
  const backButton = document.getElementById('teacher-message-back-button');
  if (backButton) {
    backButton.onclick = () => {
      activeAdminMessageConversation = null;
      activeTeacherMessageConversation = null;
      conversationPanel?.classList.add('hidden');
      inboxSection?.classList.remove('hidden');
    };
  }
  const studentSelect = document.getElementById('teacher-message-student');
  if (!studentSelect) return;
  const selectedStudentId = studentSelect.value;
  const students = state.allStudents;
  studentSelect.innerHTML = `<option value="">${state.lang === 'id' ? 'Pilih anak...' : 'Choose a child...'}</option>` +
    students.map(student =>
      `<option value="${escapeHTML(student.id)}">${escapeHTML(student.name)}</option>`
    ).join('');
  studentSelect.value = students.some(student => student.id === selectedStudentId)
    ? selectedStudentId
    : students[0]?.id || '';
  studentSelect.disabled = students.length === 0;
  enhanceSearchableSelect(studentSelect);
  void loadAdminMessageInbox();
}

function refreshTeacherMessages() {
  if (!isAdminUser()) return;
  void loadAdminMessageInbox();
  if (activeAdminMessageConversation) void loadParentAdminMessageThread(activeAdminMessageConversation);
}

function messageSurfaceElements(surface) {
  return surface === 'parent'
    ? {
      contact: document.getElementById('parent-message-contact'),
      thread: document.getElementById('chat-messages-container'),
      input: document.getElementById('parent-reply-input'),
      button: document.getElementById('parent-message-send-button'),
      studentId: state.previewStudentId || state.students[0]?.id || '',
    }
    : {
      contact: document.getElementById('teacher-message-contact'),
      thread: document.getElementById('teacher-message-thread'),
      input: document.getElementById('teacher-reply-input'),
      button: document.getElementById('teacher-message-send-button'),
      studentId: document.getElementById('teacher-message-student')?.value || '',
    };
}

async function loadMessageConversation(surface) {
  if (surface === 'teacher' && !isAdminUser()) return;
  const elements = messageSurfaceElements(surface);
  if (!elements.contact || !elements.thread || !elements.input || !elements.button) return;
  const requestNumber = ++messageLoadSequence[surface];
  const selectedContactId = elements.contact.value;
  elements.input.disabled = true;
  elements.button.disabled = true;
  elements.thread.textContent = state.lang === 'id' ? 'Memuat percakapan...' : 'Loading conversation...';
  if (!elements.studentId) {
    if (surface === 'parent') elements.contact.value = '';
    else elements.contact.replaceChildren(new Option(
      state.lang === 'id' ? 'Pilih anak terlebih dahulu' : 'Choose a child first',
      ''
    ));
    elements.contact.disabled = true;
    elements.thread.textContent = state.lang === 'id'
      ? (surface === 'teacher' && state.currentUser?.role === 'teacher'
        ? 'Belum ada anak pada kelas yang ditugaskan kepada Anda.'
        : 'Pilih anak untuk melihat pesan.')
      : (surface === 'teacher' && state.currentUser?.role === 'teacher'
        ? 'No children are in your assigned classes yet.'
        : 'Choose a child to view messages.');
    return;
  }

  try {
    let availableContacts = [];
    try {
      const { data: contacts, error: contactError } = await sb.rpc('get_message_contacts', {
        p_student_id: elements.studentId,
      });
      if (contactError) throw contactError;
      availableContacts = contacts || [];
    } catch (rpcError) {
      console.warn('[Supabase] get_message_contacts RPC fallback:', rpcError);
      if (surface === 'parent') {
        try {
          const { data: adminRows } = await sb.from('admins').select('id, full_name');
          if (adminRows && adminRows.length) {
            availableContacts = adminRows.map(a => ({
              contact_id: a.id,
              contact_name: 'Admin Plego',
              contact_role: 'admin'
            }));
          }
        } catch (adminErr) {
          console.warn('[Supabase] admins table fallback error:', adminErr);
        }
        if (!availableContacts.length) {
          availableContacts = [
            { contact_id: '11111111-1111-1111-1111-111111111111', contact_name: 'Admin Plego', contact_role: 'admin' },
            { contact_id: '22222222-2222-2222-2222-222222222222', contact_name: 'Admin Plego', contact_role: 'admin' }
          ];
        }
      } else {
        throw rpcError;
      }
    }
    if (requestNumber !== messageLoadSequence[surface]) return;

    if (surface === 'parent') {
      elements.contact.value = availableContacts.some(contact => contact.contact_id === selectedContactId)
        ? selectedContactId
        : availableContacts[0]?.contact_id || '';
    } else {
      elements.contact.replaceChildren(new Option(
        availableContacts.length
          ? (state.lang === 'id' ? 'Pilih kontak...' : 'Choose a contact...')
          : (state.lang === 'id' ? 'Belum ada kontak untuk kelas ini' : 'No contacts available for this class'),
        ''
      ));
      availableContacts.forEach(contact => {
        elements.contact.add(new Option(contact.contact_name, contact.contact_id));
      });
      elements.contact.value = availableContacts.some(contact => contact.contact_id === selectedContactId)
        ? selectedContactId
        : availableContacts[0]?.contact_id || '';
      enhanceSearchableSelect(elements.contact);
    }
    elements.contact.disabled = !availableContacts.length;
    if (surface === 'teacher') enhanceSearchableSelect(elements.contact);

    if (!elements.contact.value) {
      elements.thread.textContent = surface === 'parent'
        ? (state.lang === 'id'
          ? 'Belum ada akun admin yang tersedia untuk menerima pesan.'
          : 'No administrator account is available to receive messages.')
        : (state.lang === 'id'
          ? 'Belum ada akun orang tua/wali yang terhubung ke anak ini.'
          : 'No parent/guardian account is linked to this child yet.');
      return;
    }

    const activeContact = availableContacts.find(contact =>
      contact.contact_id === elements.contact.value
    ) || availableContacts[0];
    const currentUserId = state.currentUser?.auth_id || state.currentUser?.id;
    const altUserIds = [...new Set([state.currentUser?.id, state.currentUser?.auth_id].filter(Boolean))];
    let messages = [];
    try {
      const orClauses = surface === 'parent'
        ? altUserIds.flatMap(uid => [`sender_id.eq.${uid}`, `recipient_id.eq.${uid}`])
        : altUserIds.flatMap(uid => [
            `and(sender_id.eq.${uid},recipient_id.eq.${activeContact.contact_id})`,
            `and(sender_id.eq.${activeContact.contact_id},recipient_id.eq.${uid})`,
          ]);
      const { data, error: messageError } = await sb.from('messages')
        .select('id, sender_id, recipient_id, student_id, message, created_at')
        .eq('student_id', elements.studentId)
        .or(orClauses.join(','))
        .order('created_at', { ascending: false })
        .limit(100);
      if (!messageError && data) messages = data;
    } catch (msgErr) {
      console.warn('[Supabase] messages select caught:', msgErr);
    }
    if (requestNumber !== messageLoadSequence[surface]) return;

    const conversation = (messages || []).filter(item =>
      surface === 'parent'
        ? (altUserIds.includes(item.sender_id) || altUserIds.includes(item.recipient_id))
        : ((altUserIds.includes(item.sender_id) && item.recipient_id === activeContact.contact_id) ||
          (item.sender_id === activeContact.contact_id && altUserIds.includes(item.recipient_id)))
    ).reverse();
    renderMessageThread(elements.thread, conversation, activeContact);
    elements.input.disabled = false;
    elements.button.disabled = false;
  } catch (error) {
    if (requestNumber !== messageLoadSequence[surface]) return;
    console.warn('[Supabase] message conversation load failed:', error);
    elements.contact.disabled = true;
    elements.thread.textContent = `${state.lang === 'id'
      ? 'Percakapan belum dapat dimuat'
      : 'Could not load conversation'}: ${error.message || error}`;
  }
}

async function loadMessageInbox(rpcName) {
  const section = document.getElementById('teacher-message-inbox-section');
  const container = document.getElementById('teacher-message-inbox');
  const count = document.getElementById('teacher-message-inbox-count');
  const search = document.getElementById('teacher-message-inbox-search');
  if (!section || !container || !count) return;
  const requestNumber = ++messageLoadSequence.inbox;
  const activeConversation = isAdminUser()
    ? activeAdminMessageConversation
    : activeTeacherMessageConversation;
  section.classList.toggle('hidden', Boolean(activeConversation));
  container.textContent = state.lang === 'id' ? 'Memuat pesan...' : 'Loading messages...';
  try {
    const { data, error } = await sb.rpc(rpcName);
    if (error) throw error;
    if (requestNumber !== messageLoadSequence.inbox) return;
    const conversations = data || [];
    count.textContent = String(conversations.length);
    container.replaceChildren();
    if (!conversations.length) {
      container.textContent = state.lang === 'id'
        ? 'Belum ada pesan masuk dari orang tua.'
        : 'No messages from parents yet.';
      return;
    }
    conversations.forEach(conversation => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'admin-message-inbox-item';
      button.dataset.studentId = conversation.student_id;
      button.dataset.parentId = conversation.parent_id;
      button.dataset.search = `${conversation.parent_name} ${conversation.student_name} ${conversation.last_message}`
        .toLocaleLowerCase();
      const heading = document.createElement('strong');
      heading.textContent = `${conversation.parent_name} · ${conversation.student_name}`;
      const preview = document.createElement('span');
      preview.textContent = conversation.last_message;
      const timestamp = document.createElement('time');
      timestamp.dateTime = conversation.last_message_at;
      timestamp.textContent = new Date(conversation.last_message_at).toLocaleString(
        state.lang === 'id' ? 'id-ID' : 'en-US',
        { dateStyle: 'short', timeStyle: 'short' }
      );
      button.append(heading, preview, timestamp);
      button.addEventListener('click', async () => {
        const isAdmin = isAdminUser();
        activeAdminMessageConversation = isAdmin ? conversation : null;
        activeTeacherMessageConversation = isAdmin ? null : conversation;
        section.classList.add('hidden');
        const conversationPanel = document.getElementById('teacher-message-conversation-panel');
        conversationPanel.classList.remove('hidden');
        document.getElementById('teacher-message-active-title').textContent =
          `${conversation.parent_name} · ${conversation.student_name}`;
        document.getElementById('teacher-message-compose')?.classList.toggle('hidden', !isAdmin);
        if (isAdmin) {
          const studentSelect = document.getElementById('teacher-message-student');
          const contactSelect = document.getElementById('teacher-message-contact');
          studentSelect.value = conversation.student_id;
          enhanceSearchableSelect(studentSelect);
          await loadMessageConversation('teacher');
          if (![...contactSelect.options].some(option => option.value === conversation.parent_id)) {
            contactSelect.add(new Option(conversation.parent_name, conversation.parent_id));
          }
          contactSelect.value = conversation.parent_id;
          enhanceSearchableSelect(contactSelect);
          await loadParentAdminMessageThread(conversation);
        } else {
          await loadTeacherMessageThread(conversation);
        }
        document.getElementById('teacher-message-thread').scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      });
      container.append(button);
    });
    search.oninput = () => {
      const query = search.value.trim().toLocaleLowerCase();
      container.querySelectorAll('.admin-message-inbox-item').forEach(button => {
        button.hidden = !button.dataset.search.includes(query);
      });
    };
    search.dispatchEvent(new Event('input'));
  } catch (error) {
    if (requestNumber !== messageLoadSequence.inbox) return;
    console.warn('[Supabase] message inbox load failed:', error);
    count.textContent = '!';
    container.textContent = `${state.lang === 'id'
      ? 'Kotak masuk gagal dimuat'
      : 'Inbox could not be loaded'}: ${error.message || error}`;
  }
}

function loadAdminMessageInbox() {
  if (isAdminUser()) return loadMessageInbox('get_admin_message_inbox');
}

function loadTeacherMessageInbox() {
  // Messages from Parents panel is restricted to Administrator only.
  return;
}

async function loadTeacherMessageThread() {
  // Messages from Parents panel is restricted to Administrator only.
  return;
}

async function loadParentAdminMessageThread(conversation) {
  const container = document.getElementById('teacher-message-thread');
  if (!container || !conversation) return;
  const requestNumber = ++messageLoadSequence.sharedThread;
  container.textContent = state.lang === 'id' ? 'Memuat percakapan...' : 'Loading conversation...';
  try {
    const { data: messages, error } = await sb.rpc('get_parent_admin_message_thread', {
      p_student_id: conversation.student_id,
      p_parent_id: conversation.parent_id,
    });
    if (error) throw error;
    if (requestNumber !== messageLoadSequence.sharedThread) return;
    renderMessageThread(container, messages || [], {
      contact_id: conversation.parent_id,
      contact_name: conversation.parent_name,
    }, !isAdminUser(), true);
  } catch (error) {
    if (requestNumber !== messageLoadSequence.sharedThread) return;
    console.warn('[Supabase] parent-admin message thread load failed:', error);
    container.textContent = `${state.lang === 'id'
      ? 'Percakapan gagal dimuat'
      : 'Could not load conversation'}: ${error.message || error}`;
  }
}

function renderMessageThread(
  container,
  messages,
  activeContact,
  readOnlyParentThread = false,
  sharedAdminThread = false
) {
  container.replaceChildren();
  if (!messages.length) {
    container.textContent = state.lang === 'id'
      ? (readOnlyParentThread ? 'Belum ada pesan dalam percakapan ini.' : 'Belum ada pesan. Mulai percakapan di sini.')
      : (readOnlyParentThread ? 'No messages in this conversation yet.' : 'No messages yet. Start the conversation here.');
    return;
  }

  messages.forEach(item => {
    const isAdminMessage = sharedAdminThread
      ? (item.sender_id !== activeContact.contact_id && !((state.parents || []).some(p => p.id === item.sender_id || p.auth_id === item.sender_id)))
      : false;
    const isMine = sharedAdminThread
      ? isAdminMessage
      : readOnlyParentThread
        ? item.sender_id !== activeContact.contact_id
        : (item.sender_id === state.currentUser?.id || (state.currentUser?.auth_id && item.sender_id === state.currentUser.auth_id));
    const bubble = document.createElement('article');
    bubble.className = `message-bubble${isMine ? ' is-mine' : ''}`;
    const sender = document.createElement('strong');
    sender.textContent = sharedAdminThread
      ? item.sender_id === activeContact.contact_id
        ? activeContact.contact_name
        : item.sender_id === state.currentUser?.id
          ? (state.lang === 'id' ? 'Admin · Anda' : 'Admin · You')
          : 'Admin'
      : readOnlyParentThread
        ? (item.sender_id === activeContact.contact_id
          ? activeContact.contact_name
          : (state.lang === 'id' ? 'Admin' : 'Admin'))
        : isMine
          ? (state.lang === 'id' ? 'Anda' : 'You')
          : (state.currentUser?.role === 'parent' ? 'Admin Plego' : activeContact.contact_name);
    const body = document.createElement('p');
    body.textContent = item.message;
    const sentAt = document.createElement('time');
    sentAt.dateTime = item.created_at;
    sentAt.textContent = new Date(item.created_at).toLocaleString(
      state.lang === 'id' ? 'id-ID' : 'en-US',
      { dateStyle: 'short', timeStyle: 'short' }
    );
    bubble.append(sender, body, sentAt);
    container.append(bubble);
  });
  container.scrollTop = container.scrollHeight;
}

async function sendConversationMessage(surface, event) {
  event?.preventDefault();
  if (surface === 'teacher' && !isAdminUser()) {
    return;
  }
  const elements = messageSurfaceElements(surface);
  const message = elements.input.value.trim();
  const recipientId = elements.contact.value;
  const senderId = state.currentUser?.role === 'parent'
    ? (state.currentUser?.auth_id || state.currentUser?.id)
    : state.currentUser?.id;
  if (!senderId || !elements.studentId || !recipientId || !message) return;
  if (message.length > 2000) {
    showToast(state.lang === 'id' ? 'Pesan maksimal 2000 karakter.' : 'Messages must be 2000 characters or fewer.', '⚠️');
    return;
  }

  elements.input.disabled = true;
  elements.button.disabled = true;
  try {
    const { error } = await sb.from('messages').insert({
      sender_id: senderId,
      recipient_id: recipientId,
      student_id: elements.studentId,
      message,
    });
    if (error) throw error;
  } catch (error) {
    console.warn('[Supabase] message send failed:', error);
    elements.input.disabled = false;
    elements.button.disabled = false;
    const rawMsg = String(error?.message || error || '');
    const friendlyMsg = /messages_sender_id_fkey|messages_recipient_id_fkey/i.test(rawMsg)
      ? (state.lang === 'id'
        ? 'Relasi sender/recipient pada tabel messages perlu diperbarui (jalankan supabase/messages_parent_fk_fix.sql di Supabase SQL Editor).'
        : 'Messages sender/recipient foreign key needs migration (run supabase/messages_parent_fk_fix.sql in Supabase SQL Editor).')
      : rawMsg;
    showToast(`${state.lang === 'id' ? 'Pesan gagal dikirim' : 'Message could not be sent'}: ${friendlyMsg}`, '⚠️');
    return;
  }

  elements.input.value = '';
  if (surface === 'teacher' && isAdminUser() && activeAdminMessageConversation) {
    await loadParentAdminMessageThread(activeAdminMessageConversation);
  } else {
    await loadMessageConversation(surface);
  }
}

function sendParentReply(event) {
  return sendConversationMessage('parent', event);
}

function sendTeacherMessage(event) {
  if (!isAdminUser()) {
    event?.preventDefault();
    return;
  }
  return sendConversationMessage('teacher', event);
}


// Helper: Isolated Supabase client for registering users without overriding currently active admin session
function getIsolatedAuthClient() {
  if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
    return window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false
      }
    });
  }
  return sb;
}

/* =====================================================================
   FLOW 7: ADMIN & TUTOR MANAGEMENT (ADMIN EXCLUSIVE)
   ===================================================================== */
function switchAdminTab(tabName = 'admins') {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Akses dibatasi untuk administrator.' : 'Restricted to administrators.', '🔒');
    return;
  }

  state.adminTab = tabName;
  state.currentView = 'adminManagement';

  document.getElementById('profile-dropdown')?.classList.add('hidden');
  ['dashboard', 'curriculum', 'planner', 'observations', 'parentHub', 'studentReport'].forEach(v => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.add('hidden');
  });
  const mgmtEl = document.getElementById('view-adminManagement');
  if (mgmtEl) mgmtEl.classList.remove('hidden');

  const tabBtnAdmin = document.getElementById('subtab-manage-admins');
  const tabBtnTutor = document.getElementById('subtab-manage-tutors');
  const tabBtnParent = document.getElementById('subtab-manage-parents');
  const tabBtnSchool = document.getElementById('subtab-manage-schools');
  const panelAdmins = document.getElementById('panel-manage-admins');
  const panelTutors = document.getElementById('panel-manage-tutors');
  const panelParents = document.getElementById('panel-manage-parents');
  const panelSchools = document.getElementById('panel-manage-schools');

  const activeBtnClass = 'px-4 py-2 rounded-xl text-xs font-bold transition bg-white text-forest shadow-soft flex items-center gap-1.5';
  const inactiveBtnClass = 'px-4 py-2 rounded-xl text-xs font-bold transition text-forest-light hover:text-forest flex items-center gap-1.5';

  if (tabBtnAdmin) tabBtnAdmin.className = tabName === 'admins' ? activeBtnClass : inactiveBtnClass;
  if (tabBtnTutor) tabBtnTutor.className = tabName === 'tutors' ? activeBtnClass : inactiveBtnClass;
  if (tabBtnParent) tabBtnParent.className = tabName === 'parents' ? activeBtnClass : inactiveBtnClass;
  if (tabBtnSchool) tabBtnSchool.className = tabName === 'schools' ? activeBtnClass : inactiveBtnClass;

  if (panelAdmins) panelAdmins.classList.toggle('hidden', tabName !== 'admins');
  if (panelTutors) panelTutors.classList.toggle('hidden', tabName !== 'tutors');
  if (panelParents) panelParents.classList.toggle('hidden', tabName !== 'parents');
  if (panelSchools) panelSchools.classList.toggle('hidden', tabName !== 'schools');

  if (tabName === 'admins') {
    renderAdmins();
  } else if (tabName === 'tutors') {
    renderTutors();
  } else if (tabName === 'parents') {
    loadParentsFromSupabase().then(() => renderParents());
  } else if (tabName === 'schools') {
    Promise.all([
      typeof loadSchoolsFromSupabase === 'function' ? loadSchoolsFromSupabase() : Promise.resolve(),
      loadSchoolAccountsFromSupabase(true),
    ]).then(() => renderSchoolAccounts());
  }

  // Update top navbar active indicators
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('border-sage', 'text-sage');
    btn.classList.add('border-transparent', 'text-forest-light');
  });
  const activeNavBtn = document.getElementById('nav-adminManagement');
  if (activeNavBtn) {
    activeNavBtn.classList.remove('border-transparent', 'text-forest-light');
    activeNavBtn.classList.add('border-sage', 'text-sage');
  }
}

// --- ADMIN MANAGEMENT FUNCTIONS ---
function filterAdminsList(query) {
  state.adminSearchQuery = String(query || '').trim().toLowerCase();
  renderAdmins();
}

function openAddAdminModal() {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat menambah data.' : 'Only admins can add administrators.', '⚠️');
    return;
  }
  document.getElementById('new-admin-name').value = '';
  document.getElementById('new-admin-email').value = '';
  const pw = document.getElementById('new-admin-password');
  if (pw) pw.value = '';
  openModal('modal-add-admin');
  document.getElementById('new-admin-name').focus();
}

async function loadAdminsFromSupabase(force = false) {
  if (!force && state.admins && state.admins.length > 0) {
    state.databaseStatus.admins = true;
    return true;
  }
  try {
    const { data, error } = await sb.from('admins')
      .select('id, full_name, email, created_at')
      .order('full_name');
    if (error) throw error;
    state.admins = data || [];
    state.databaseStatus.admins = true;
    console.log(`[Supabase] Loaded ${state.admins.length} admins from DB`);
    return true;
  } catch (err) {
    console.warn('[Supabase] admins table note (using default identities if not yet seeded):', err);
    // Fallback gracefully from ADMIN_IDENTITIES if table not yet created
    if (!state.admins || state.admins.length === 0) {
      state.admins = Object.entries(ADMIN_IDENTITIES).map(([email, name], idx) => ({
        id: `admin-${idx + 1}`,
        full_name: name,
        email: email,
        created_at: new Date().toISOString(),
        _fallback: true
      }));
    }
    state.databaseStatus.admins = false;
    return false;
  }
}

async function saveNewAdmin(event) {
  event.preventDefault();
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mendaftarkan admin baru.' : 'Only admins can register administrators.', '⚠️');
    return;
  }

  const nameInput = document.getElementById('new-admin-name');
  const emailInput = document.getElementById('new-admin-email');
  const passwordInput = document.getElementById('new-admin-password');
  const fullName = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput ? passwordInput.value : '';

  if (!fullName || !email) {
    showToast(state.lang === 'id' ? 'Lengkapi nama dan email admin.' : 'Please enter admin name and email.', '⚠️');
    return;
  }

  if (!password || password.length < 6) {
    showToast(state.lang === 'id' ? 'Kata sandi minimal 6 karakter.' : 'Password must be at least 6 characters.', '⚠️');
    return;
  }

  const existing = (state.admins || []).find(a => String(a.email || '').toLowerCase() === email);
  if (existing) {
    showToast(state.lang === 'id' ? 'Email admin sudah terdaftar.' : 'Admin email is already registered.', '⚠️');
    return;
  }

  const submitBtn = document.getElementById('add-admin-submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = state.lang === 'id' ? 'Menyimpan...' : 'Saving...';

  try {
    let authUserId = null;
    // 1. Buat akun login di Supabase Auth menggunakan isolated client (agar sesi admin yang sedang login tidak terputus)
    try {
      const authClient = getIsolatedAuthClient();
      const { data: authData, error: authErr } = await authClient.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            full_name: fullName,
            role: 'admin'
          }
        }
      });
      if (authErr) {
        console.warn('[Supabase Auth] Note during admin signup:', authErr.message || authErr);
      } else if (authData?.user?.id) {
        authUserId = authData.user.id;
      }
    } catch (authException) {
      console.warn('[Supabase Auth] Signup exception:', authException);
    }

    // 2. Simpan profil ke tabel admins di Supabase
    const payload = {
      id: authUserId || crypto.randomUUID(),
      full_name: fullName,
      email: email,
    };

    const { error } = await sb.from('admins').insert([payload]);
    if (error) {
      console.warn('[Supabase] insert admin table error, saving to session:', error);
    }

    ADMIN_IDENTITIES[email] = fullName;
    if (!state.admins.some(a => String(a.email || '').toLowerCase() === email)) {
      state.admins.push(payload);
    }

    closeModal('modal-add-admin');
    document.getElementById('add-admin-form').reset();
    await loadAdminsFromSupabase();
    renderAdmins();
    showToast(
      state.lang === 'id'
        ? `Administrator ${fullName} berhasil didaftarkan! Akun siap digunakan untuk login.`
        : `Admin ${fullName} registered! Account is ready to log in.`,
      '🛡️'
    );
  } catch (err) {
    console.error('[Supabase] add admin failed:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menyimpan admin' : 'Failed to register admin'}: ${err.message || err}`, '⚠️');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = state.lang === 'id' ? 'Daftarkan Admin' : 'Register Admin';
  }
}

async function deleteAdminFromSupabase(adminId) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat menghapus data.' : 'Only admins can delete data.', '⚠️');
    return;
  }
  const admin = (state.admins || []).find(a => a.id === adminId);
  if (!admin) return;

  if (String(admin.email).toLowerCase() === String(state.currentUser?.email).toLowerCase()) {
    showToast(state.lang === 'id' ? 'Anda tidak dapat menghapus akun admin yang sedang login!' : 'Cannot delete currently active admin account!', '⚠️');
    return;
  }

  const confirmMsg = state.lang === 'id'
    ? `Apakah Anda yakin ingin menghapus administrator "${admin.full_name}" (${admin.email})?`
    : `Are you sure you want to remove administrator "${admin.full_name}"?`;
  if (!window.confirm(confirmMsg)) return;

  try {
    if (!admin._fallback) {
      const { error } = await sb.from('admins').delete().eq('id', adminId);
      if (error) throw error;
    } else {
      state.admins = state.admins.filter(a => a.id !== adminId);
      delete ADMIN_IDENTITIES[String(admin.email).toLowerCase()];
    }

    showToast(state.lang === 'id' ? `Admin "${admin.full_name}" berhasil dihapus.` : `Admin "${admin.full_name}" removed.`, '🗑️');
    await loadAdminsFromSupabase();
    renderAdmins();
  } catch (err) {
    console.error('[Supabase] delete admin failed:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menghapus admin' : 'Failed to delete admin'}: ${err.message || err}`, '⚠️');
  }
}

function renderAdmins() {
  const grid = document.getElementById('admins-grid');
  const countLabel = document.getElementById('admins-count-label');
  if (!grid) return;

  const allAdmins = state.admins || [];
  const query = state.adminSearchQuery || '';
  const filtered = allAdmins.filter(admin => {
    if (!query) return true;
    const name = String(admin.full_name || '').toLowerCase();
    const email = String(admin.email || '').toLowerCase();
    return name.includes(query) || email.includes(query);
  });

  if (countLabel) {
    countLabel.textContent = state.lang === 'id'
      ? `Total: ${allAdmins.length} admin terdaftar (${filtered.length} ditampilkan)`
      : `Total: ${allAdmins.length} administrators (${filtered.length} shown)`;
  }

  if (!filtered.length) {
    grid.innerHTML = `
          <div class="col-span-full p-8 text-center bg-sand-50 rounded-2xl border border-sand-200">
            <span class="text-3xl block mb-2">🛡️</span>
            <p class="text-forest font-bold text-sm">${state.lang === 'id' ? 'Tidak ada data admin yang sesuai' : 'No administrators found'}</p>
            <p class="text-forest-light text-xs mt-1">${state.lang === 'id' ? 'Klik tombol "Tambah Admin" untuk mendaftarkan akun administrator baru.' : 'Click "Add Admin" to register a new administrator.'}</p>
          </div>`;
    return;
  }

  grid.innerHTML = filtered.map(admin => {
    const isCurrent = String(admin.email).toLowerCase() === String(state.currentUser?.email).toLowerCase();
    const createdDate = admin.created_at ? new Date(admin.created_at).toLocaleDateString(state.lang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
    return `
        <article class="p-4 rounded-2xl bg-sand-50 border border-sand-200 hover:border-sage transition shadow-xs flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-11 h-11 flex-shrink-0 rounded-2xl bg-white border border-sand-200 flex items-center justify-center font-bold text-sage-700 shadow-soft text-sm">
              ${escapeHTML(getInitials(admin.full_name))}
            </div>
            <div class="min-w-0">
              <div class="flex items-center gap-2">
                <h3 class="font-heading font-bold text-forest text-sm truncate" title="${escapeHTML(admin.full_name)}">${escapeHTML(admin.full_name)}</h3>
                ${isCurrent ? '<span class="text-[10px] px-1.5 py-0.5 rounded-md bg-sage-100 text-sage-800 font-bold">Anda</span>' : ''}
              </div>
              <p class="text-xs text-forest-light truncate" title="${escapeHTML(admin.email || '—')}">${escapeHTML(admin.email || '—')}</p>
              <p class="text-[10px] text-forest-light/70 mt-0.5">Terdaftar: ${createdDate}</p>
            </div>
          </div>
          <div class="flex-shrink-0">
            ${isCurrent ? '' : `
              <button type="button" onclick="deleteAdminFromSupabase('${escapeHTML(admin.id)}')"
                title="Hapus Admin" aria-label="Hapus Admin"
                class="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition text-xs font-bold">
                🗑️
              </button>
            `}
          </div>
        </article>`;
  }).join('');
}

// --- TUTOR MANAGEMENT FUNCTIONS ---
function filterTutorsList(query) {
  state.tutorSearchQuery = String(query || '').trim().toLowerCase();
  renderTutors();
}

function openAddTutorModal() {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat menambah tutor.' : 'Only admins can add tutors.', '⚠️');
    return;
  }
  document.getElementById('new-tutor-name').value = '';
  document.getElementById('new-tutor-email').value = '';
  const pw = document.getElementById('new-tutor-password');
  if (pw) pw.value = '';
  openModal('modal-add-tutor');
  document.getElementById('new-tutor-name').focus();
}

async function saveNewTutor(event) {
  event.preventDefault();
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mendaftarkan tutor.' : 'Only admins can register tutors.', '⚠️');
    return;
  }

  const nameInput = document.getElementById('new-tutor-name');
  const emailInput = document.getElementById('new-tutor-email');
  const passwordInput = document.getElementById('new-tutor-password');
  const fullName = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput ? passwordInput.value : '';

  if (!fullName || !email) {
    showToast(state.lang === 'id' ? 'Lengkapi nama dan email tutor.' : 'Please enter tutor name and email.', '⚠️');
    return;
  }

  if (!password || password.length < 6) {
    showToast(state.lang === 'id' ? 'Kata sandi minimal 6 karakter.' : 'Password must be at least 6 characters.', '⚠️');
    return;
  }

  const existing = (state.tutors || []).find(t => String(t.email || '').toLowerCase() === email);
  if (existing) {
    showToast(state.lang === 'id' ? 'Email tutor sudah terdaftar di sistem.' : 'Tutor email is already registered.', '⚠️');
    return;
  }

  const submitBtn = document.getElementById('add-tutor-submit-btn');
  submitBtn.disabled = true;
  submitBtn.textContent = state.lang === 'id' ? 'Menyimpan...' : 'Saving...';

  try {
    let authUserId = null;
    // 1. Buat akun login di Supabase Auth menggunakan isolated client (agar sesi admin yang sedang login tidak terputus)
    try {
      const authClient = getIsolatedAuthClient();
      const { data: authData, error: authErr } = await authClient.auth.signUp({
        email: email,
        password: password,
        options: {
          data: {
            full_name: fullName,
            role: 'teacher'
          }
        }
      });
      if (authErr) {
        console.warn('[Supabase Auth] Note during tutor signup:', authErr.message || authErr);
      } else if (authData?.user?.id) {
        authUserId = authData.user.id;
      }
    } catch (authException) {
      console.warn('[Supabase Auth] Signup exception:', authException);
    }

    // 2. Simpan profil ke tabel tutors di Supabase
    const payload = {
      id: authUserId || crypto.randomUUID(),
      full_name: fullName,
      email: email,
    };

    const { error } = await sb.from('tutors').insert([payload]);
    if (error) {
      console.warn('[Supabase] insert tutor error, saving to session:', error);
    }

    if (!state.tutors.some(t => String(t.email || '').toLowerCase() === email)) {
      state.tutors.push(payload);
    }

    closeModal('modal-add-tutor');
    document.getElementById('add-tutor-form').reset();
    await loadTutorsFromSupabase();
    renderTutors();
    showToast(
      state.lang === 'id'
        ? `Tutor ${fullName} berhasil didaftarkan! Akun siap digunakan untuk login.`
        : `Tutor ${fullName} registered! Account is ready to log in.`,
      '👩‍🏫'
    );
  } catch (err) {
    console.error('[Supabase] add tutor failed:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menyimpan tutor' : 'Failed to register tutor'}: ${err.message || err}`, '⚠️');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = state.lang === 'id' ? 'Daftarkan Tutor' : 'Register Tutor';
  }
}

async function deleteTutorFromSupabase(tutorId) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat menghapus data tutor.' : 'Only admins can delete tutors.', '⚠️');
    return;
  }
  const tutor = (state.tutors || []).find(t => t.id === tutorId);
  if (!tutor) return;

  const confirmMsg = state.lang === 'id'
    ? `Apakah Anda yakin ingin menghapus tutor "${tutor.full_name}"? Data tutor akan dihapus dari sistem.`
    : `Are you sure you want to remove tutor "${tutor.full_name}"?`;
  if (!window.confirm(confirmMsg)) return;

  try {
    const { error } = await sb.from('tutors').delete().eq('id', tutorId);
    if (error) throw error;

    showToast(state.lang === 'id' ? `Tutor "${tutor.full_name}" berhasil dihapus.` : `Tutor "${tutor.full_name}" removed.`, '🗑️');
    await loadTutorsFromSupabase();
    renderTutors();
  } catch (err) {
    console.error('[Supabase] delete tutor failed:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menghapus tutor' : 'Failed to delete tutor'}: ${err.message || err}`, '⚠️');
  }
}

function computeTutorTeachingSummary(tutor) {
  if (!tutor) return {
    tutorId: '',
    tutorName: '—',
    tutorEmail: '—',
    totalSessions: 0,
    totalTarget: 0,
    totalObserved: 0,
    totalRemaining: 0,
    overallPercent: 0,
    schools: [],
    sessions: []
  };

  const tutorId = tutor.id;
  const tutorNameLower = String(tutor.full_name || '').toLowerCase().trim();

  // Find all schedule items belonging to this tutor
  const scheduleItems = (state.scheduleItems || []).filter(s => {
    if (tutorId && (s.tutorId === tutorId || s.assistantTutorId === tutorId)) return true;
    if (tutorNameLower) {
      const mainName = String(s.tutorName || '').toLowerCase().trim();
      const asstName = String(s.assistantTutorName || '').toLowerCase().trim();
      if (mainName && (mainName === tutorNameLower || tutorNameLower.includes(mainName) || mainName.includes(tutorNameLower))) return true;
      if (asstName && (asstName === tutorNameLower || tutorNameLower.includes(asstName) || asstName.includes(tutorNameLower))) return true;
    }
    return false;
  }).sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  let totalTarget = 0;
  let totalObserved = 0;
  const schoolsSet = new Set();

  const sessions = scheduleItems.map(s => {
    // Find class info
    const classObj = (state.classes || []).find(c => c.id === s.classId || c.name === s.className);
    const schoolName = classObj?.schoolName || classObj?.schools?.name || (s.className && s.className.toLowerCase().includes('azhari') ? 'Azhari Islamic School' : s.className && s.className.toLowerCase().includes('kecil') ? 'Sekolah Masa Kecil' : 'Sekolah Partner');
    schoolsSet.add(schoolName);

    // Target students: all students in that class
    const classStudents = (state.allStudents || []).filter(st => {
      if (s.classId && st.classId === s.classId) return true;
      if (s.className && st.className === s.className) return true;
      return false;
    });

    const actId = s.curriculumUnitId || s.activity_id;
    const actTitle = s.actTitle || '';

    // Count observed students (or handled absences like Sakit/Izin/Alpa)
    let observedCount = 0;
    classStudents.forEach(st => {
      const stObs = (state.databaseObservations || []).filter(o => o.student_id === st.id);
      const isObs = stObs.some(o => {
        if (actId && (o.unit_id === actId || o.curriculum_unit_id === actId || o.activity_id === actId)) return true;
        if (s.id && (o.schedule_id === s.id || o.schedule_assignment_id === s.id)) return true;
        if (actTitle && o.milestone && o.milestone.toLowerCase().trim() === actTitle.toLowerCase().trim()) return true;
        return false;
      });
      if (isObs) observedCount++;
    });

    const sessionTarget = classStudents.length;
    const sessionRemaining = Math.max(0, sessionTarget - observedCount);
    const sessionPercent = sessionTarget > 0 ? Math.round((observedCount / sessionTarget) * 100) : 0;

    totalTarget += sessionTarget;
    totalObserved += observedCount;

    return {
      id: s.id,
      date: s.date || '—',
      time: s.time || '',
      className: s.className || classObj?.name || 'Kelas',
      schoolName,
      actTitle: actTitle || 'Materi STEM',
      targetStudents: sessionTarget,
      observedStudents: observedCount,
      remainingStudents: sessionRemaining,
      percent: sessionPercent,
      isComplete: sessionTarget > 0 && observedCount >= sessionTarget
    };
  });

  const totalRemaining = Math.max(0, totalTarget - totalObserved);
  const overallPercent = totalTarget > 0 ? Math.round((totalObserved / totalTarget) * 100) : 0;

  return {
    tutorId,
    tutorName: tutor.full_name || 'Tutor',
    tutorEmail: tutor.email || '—',
    totalSessions: sessions.length,
    totalTarget,
    totalObserved,
    totalRemaining,
    overallPercent,
    schools: Array.from(schoolsSet),
    sessions
  };
}
window.computeTutorTeachingSummary = computeTutorTeachingSummary;

function openTutorDetailModal(tutorId) {
  const tutor = (state.tutors || []).find(t => t.id === tutorId);
  if (!tutor) {
    showToast(state.lang === 'id' ? 'Data tutor tidak ditemukan.' : 'Tutor data not found.', '⚠️');
    return;
  }

  const summary = computeTutorTeachingSummary(tutor);

  // 1. Populate header
  const avatarEl = document.getElementById('tutor-detail-avatar');
  if (avatarEl) avatarEl.textContent = getInitials(summary.tutorName);

  const nameEl = document.getElementById('tutor-detail-name');
  if (nameEl) nameEl.textContent = summary.tutorName;

  const emailEl = document.getElementById('tutor-detail-email');
  if (emailEl) emailEl.textContent = summary.tutorEmail;

  // 2. Populate stat cards
  const sessionsEl = document.getElementById('tutor-detail-total-sessions');
  if (sessionsEl) sessionsEl.textContent = summary.totalSessions;

  const targetEl = document.getElementById('tutor-detail-total-target');
  if (targetEl) targetEl.textContent = summary.totalTarget;

  const observedEl = document.getElementById('tutor-detail-total-observed');
  if (observedEl) observedEl.textContent = summary.totalObserved;

  const remainingEl = document.getElementById('tutor-detail-total-remaining');
  if (remainingEl) remainingEl.textContent = summary.totalRemaining;

  // 3. Progress bar & percent
  const percentEl = document.getElementById('tutor-detail-overall-percent');
  if (percentEl) percentEl.textContent = `${summary.overallPercent}% Selesai (${summary.totalObserved}/${summary.totalTarget} Observasi)`;

  const progressBar = document.getElementById('tutor-detail-progress-bar');
  if (progressBar) progressBar.style.width = `${summary.overallPercent}%`;

  // 4. Schools container
  const schoolsContainer = document.getElementById('tutor-detail-schools-container');
  if (schoolsContainer) {
    schoolsContainer.innerHTML = summary.schools.length
      ? summary.schools.map(sch => `
          <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sand-100 border border-sand-300 text-forest font-semibold text-[11px]">
            <span>🏫</span>
            <span>${escapeHTML(sch)}</span>
          </span>
        `).join('')
      : `<span class="italic text-forest-light">${state.lang === 'id' ? 'Belum terhubung ke jadwal sekolah manapun' : 'Not linked to any school schedules'}</span>`;
  }

  // 5. Sessions list
  const countLabel = document.getElementById('tutor-detail-sessions-count');
  if (countLabel) countLabel.textContent = `${summary.sessions.length} pertemuan`;

  const listContainer = document.getElementById('tutor-detail-sessions-list');
  if (listContainer) {
    listContainer.innerHTML = summary.sessions.length
      ? summary.sessions.map((s, idx) => `
          <div class="p-3.5 bg-sand-50 rounded-2xl border border-sand-200 hover:border-sand-300 transition flex flex-col gap-2">
            <div class="flex items-center justify-between gap-2 text-xs">
              <span class="font-bold text-forest flex items-center gap-1.5">
                <span class="w-5 h-5 rounded-full bg-sand-200 text-forest text-[10px] font-mono flex items-center justify-center font-bold">${idx + 1}</span>
                <span>🗓️ ${escapeHTML(s.date)}${s.time ? ` · ${escapeHTML(s.time)}` : ''}</span>
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${s.isComplete ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-amber-100 text-amber-900 border border-amber-300'}">
                ${s.isComplete ? '✅ 100% Selesai' : `⏳ ${s.remainingStudents} Belum Terobservasi`}
              </span>
            </div>
            <div class="flex items-center justify-between gap-2 text-xs">
              <div class="min-w-0">
                <p class="font-bold text-forest text-xs truncate">🔬 ${escapeHTML(s.actTitle)}</p>
                <p class="text-[11px] text-forest-light truncate mt-0.5">🏫 ${escapeHTML(s.schoolName)} · <span class="font-semibold">${escapeHTML(s.className)}</span></p>
              </div>
              <div class="text-right flex-shrink-0">
                <span class="font-bold text-xs text-forest">${s.observedStudents}/${s.targetStudents} Anak</span>
                <span class="block text-[10px] text-forest-light">(${s.percent}%)</span>
              </div>
            </div>
            <div class="w-full bg-sand-200 rounded-full h-1.5 overflow-hidden">
              <div class="h-1.5 rounded-full ${s.isComplete ? 'bg-emerald-500' : 'bg-amber-500'}" style="width: ${s.percent}%"></div>
            </div>
          </div>
        `).join('')
      : `<p class="p-4 text-center text-xs text-forest-light italic bg-sand-50 rounded-xl border border-sand-200">${state.lang === 'id' ? 'Belum ada riwayat sesi mengajar yang dijadwalkan untuk tutor ini.' : 'No scheduled teaching sessions found for this tutor.'}</p>`;
  }

  openModal('modal-tutor-detail');
}
window.openTutorDetailModal = openTutorDetailModal;

function renderTutors() {
  const grid = document.getElementById('tutors-grid');
  const countLabel = document.getElementById('tutors-count-label');
  if (!grid) return;

  const allTutors = state.tutors || [];
  const query = state.tutorSearchQuery || '';
  const filtered = allTutors.filter(tutor => {
    if (!query) return true;
    const name = String(tutor.full_name || '').toLowerCase();
    const email = String(tutor.email || '').toLowerCase();
    return name.includes(query) || email.includes(query);
  });

  if (countLabel) {
    countLabel.textContent = state.lang === 'id'
      ? `Total: ${allTutors.length} tutor terdaftar (${filtered.length} ditampilkan)`
      : `Total: ${allTutors.length} tutors (${filtered.length} shown)`;
  }

  if (!filtered.length) {
    grid.innerHTML = `
          <div class="col-span-full p-8 text-center bg-sand-50 rounded-2xl border border-sand-200">
            <span class="text-3xl block mb-2">👩‍🏫</span>
            <p class="text-forest font-bold text-sm">${state.lang === 'id' ? 'Tidak ada data tutor yang sesuai' : 'No tutors found'}</p>
            <p class="text-forest-light text-xs mt-1">${state.lang === 'id' ? 'Klik tombol "Tambah Tutor" untuk mendaftarkan pendidik baru.' : 'Click "Add Tutor" to register an educator.'}</p>
          </div>`;
    return;
  }

  grid.innerHTML = filtered.map(tutor => {
    const summary = computeTutorTeachingSummary(tutor);
    return `
      <article onclick="openTutorDetailModal('${escapeHTML(tutor.id)}')"
        class="p-4 rounded-2xl bg-sand-50 border border-sand-200 hover:border-sage hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3 group">
        <div class="flex items-center justify-between gap-3 min-w-0">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-11 h-11 flex-shrink-0 rounded-2xl bg-white group-hover:bg-sand-100 flex items-center justify-center font-bold text-sage-700 shadow-soft text-sm transition">
              ${escapeHTML(getInitials(tutor.full_name))}
            </div>
            <div class="min-w-0">
              <h3 class="font-heading font-bold text-forest text-sm truncate group-hover:text-forest-dark" title="${escapeHTML(tutor.full_name)}">${escapeHTML(tutor.full_name)}</h3>
              <p class="text-xs text-forest-light truncate" title="${escapeHTML(tutor.email || '—')}">${escapeHTML(tutor.email || '—')}</p>
            </div>
          </div>
          ${isAdminUser() ? `
            <button type="button" onclick="event.stopPropagation(); deleteTutorFromSupabase('${escapeHTML(tutor.id)}')"
              title="Hapus Tutor" aria-label="Hapus Tutor"
              class="flex-shrink-0 p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition text-xs font-bold">
              🗑️
            </button>
          ` : ''}
        </div>

        <!-- Ringkasan Presensi & Progres Observasi -->
        <div class="pt-2 border-t border-sand-200/70 flex flex-col gap-1.5 text-xs">
          <div class="flex items-center justify-between text-[11px] font-semibold text-forest">
            <span class="inline-flex items-center gap-1">
              <span>🗓️</span>
              <span>${summary.totalSessions} Sesi Mengajar</span>
            </span>
            <span class="inline-flex items-center gap-1 ${summary.totalRemaining === 0 && summary.totalTarget > 0 ? 'text-emerald-700 font-bold' : 'text-amber-800'}">
              <span>📝</span>
              <span>${summary.totalObserved}/${summary.totalTarget} Observasi</span>
            </span>
          </div>
          <!-- Mini Progress Bar -->
          <div class="w-full bg-sand-200 rounded-full h-1.5 overflow-hidden">
            <div class="h-1.5 rounded-full ${summary.overallPercent === 100 ? 'bg-emerald-500' : 'bg-sage-600'}" style="width: ${summary.overallPercent}%"></div>
          </div>
          <div class="flex items-center justify-between text-[10px] text-forest-light">
            <span class="truncate max-w-[180px]">${summary.schools.length ? summary.schools.join(', ') : (state.lang === 'id' ? 'Belum ada jadwal' : 'No schedules')}</span>
            <span class="font-bold underline text-sage-700 group-hover:text-forest flex-shrink-0">${state.lang === 'id' ? 'Detail Rekap ↗' : 'View Recap ↗'}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// --- PARENT MANAGEMENT FUNCTIONS (Admin Exclusive) ---
async function loadParentsFromSupabase(force = false) {
  if (!force && state.parents && state.parents.length > 0) {
    state.databaseStatus.parents = true;
    return state.parents;
  }
  try {
    let { data, error } = await sb
      .from('parents')
      .select(`
        id,
        parent_name,
        phone_number,
        pin,
        email,
        student_id,
        has_photo_access,
        photo_access_paid_at,
        photo_grace_started_at,
        drive_archive_url,
        holiday_young_authors_confirmed,
        holiday_young_authors_confirmed_at,
        holiday_coding_bootcamp_confirmed,
        holiday_coding_bootcamp_confirmed_at,
        students (
          id,
          full_name,
          nickname,
          class_id,
          has_photo_access,
          photo_access_paid_at,
          photo_grace_started_at,
          drive_archive_url,
          classes (
            id,
            name,
            schools (
              id,
              name
            )
          )
        )
      `)
      .order('parent_name');

    if (error && (error.code === '42703' || /has_photo_access|email|holiday_young_authors_confirmed|holiday_coding_bootcamp_confirmed/i.test(String(error.message || '')))) {
      const fallback = await sb
        .from('parents')
        .select(`
          id,
          parent_name,
          phone_number,
          pin,
          student_id,
          students (
            id,
            full_name,
            nickname,
            class_id,
            classes (
              id,
              name,
              schools (
                id,
                name
              )
            )
          )
        `)
        .order('parent_name');
      data = fallback.data;
      error = fallback.error;
    }

    if (error) throw error;
    state.parents = data || [];
    state.databaseStatus.parents = true;
    return state.parents;
  } catch (err) {
    console.warn('[Supabase] load parents warning:', err);
    if (!state.parents || state.parents.length === 0) {
      state.parents = (state.allStudents || []).map((s, idx) => ({
        id: `mock-parent-${idx + 1}`,
        parent_name: `Orang Tua ${s.name}`,
        phone_number: '081234567890',
        pin: 'Untukmasadepan',
        student_id: s.id,
        has_photo_access: Boolean(s.has_photo_access),
        drive_archive_url: s.drive_archive_url || null,
        students: {
          id: s.id,
          full_name: s.name,
          nickname: s.nickname,
          className: s.className,
          schoolName: s.schoolName,
          has_photo_access: Boolean(s.has_photo_access),
          drive_archive_url: s.drive_archive_url || null
        }
      }));
    }
    return state.parents;
  }
}

function filterParentsList(query) {
  state.parentSearchQuery = String(query || '').trim().toLowerCase();
  renderParents();
}

async function toggleParentChildPhotoAccess(parentId, studentId, targetStatus) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mengubah status paket foto.' : 'Only admins can toggle photo access.', '⚠️');
    return;
  }
  const status = Boolean(targetStatus);
  const nowIso = status ? new Date().toISOString() : null;

  if (state.parents) {
    state.parents.forEach(p => {
      if (p.id === parentId || (studentId && p.student_id === studentId)) {
        p.has_photo_access = status;
        p.photo_access_paid_at = nowIso;
        if (p.students) {
          p.students.has_photo_access = status;
          p.students.photo_access_paid_at = nowIso;
        }
      }
    });
  }
  const targetStudent = (state.allStudents || []).find(s => s.id === studentId);
  if (targetStudent) {
    targetStudent.has_photo_access = status;
    targetStudent.photo_access_paid_at = nowIso;
  }

  if (typeof sb !== 'undefined' && sb) {
    try {
      if (parentId && !parentId.startsWith('mock-')) {
        await sb.from('parents').update({
          has_photo_access: status,
          photo_access_paid_at: nowIso,
        }).eq('id', parentId);
      }
      if (studentId && !studentId.startsWith('mock-')) {
        await sb.from('students').update({
          has_photo_access: status,
          photo_access_paid_at: nowIso,
        }).eq('id', studentId);
      }
    } catch (e) {
      console.warn('[Supabase] toggle photo access warning:', e);
    }
  }

  showToast(
    state.lang === 'id'
      ? `Akses foto permanen ${status ? 'diaktifkan (Aktif)' : 'dinonaktifkan (Belum Bayar)'}.`
      : `Permanent photo access ${status ? 'activated (Active)' : 'disabled (Unpaid)'}.`,
    '✅'
  );

  renderParents();
  if (state.currentView === 'parentHub') {
    renderParentHub();
  }
}
window.toggleParentChildPhotoAccess = toggleParentChildPhotoAccess;

const HOLIDAY_PROGRAMS = [
  {
    key: 'young_authors',
    dbCol: 'holiday_young_authors_confirmed',
    dbAtCol: 'holiday_young_authors_confirmed_at',
    title_id: 'Plego Young Authors (WhatsApp Bootcamp)',
    title_en: 'Plego Young Authors (WhatsApp Bootcamp)',
    price_id: 'Rp99.900',
    price_en: 'Rp99,900',
    short_id: 'Anak menulis dan menerbitkan satu buku sendiri dari idenya sendiri melalui pendampingan santai via WhatsApp.',
    short_en: 'Your child writes and publishes their own book from their own ideas through gentle WhatsApp mentoring.',
    benefits_id: [
      'Mengubah imajinasi dan ide anak menjadi cerita terstruktur.',
      'Pendampingan langkah demi langkah melalui grup WhatsApp.',
      'Anak menerbitkan satu buku karya sendiri sebagai kenang-kenangan belajar.'
    ],
    benefits_en: [
      'Turns your child’s imagination and ideas into a structured story.',
      'Step-by-step mentoring through a friendly WhatsApp bootcamp.',
      'Your child publishes their own book as a meaningful keepsake.'
    ],
    lynkUrl: ''
  },
  {
    key: 'coding_bootcamp',
    dbCol: 'holiday_coding_bootcamp_confirmed',
    dbAtCol: 'holiday_coding_bootcamp_confirmed_at',
    title_id: 'Plego Bootcamp Coding',
    title_en: 'Plego Bootcamp Coding',
    price_id: 'Rp99.900 / pertemuan',
    price_en: 'Rp99,900 / session',
    short_id: 'Bootcamp coding untuk anak selama liburan untuk melatih logika, kreativitas, dan pemecahan masalah.',
    short_en: 'A holiday coding bootcamp for kids to build logic, creativity, and problem-solving skills.',
    benefits_id: [
      'Belajar konsep pemrograman dan logika secara interaktif dan menyenangkan.',
      'Jadwal fleksibel per pertemuan selama masa liburan.',
      'Membangun proyek mini yang mendorong rasa percaya diri anak.'
    ],
    benefits_en: [
      'Interactive and engaging coding & logic fundamentals for kids.',
      'Flexible per-session schedule during the school holiday.',
      'Builds mini projects that encourage curiosity and confidence.'
    ],
    lynkUrl: ''
  }
];

function getParentHolidayProgramStatus(parentOrUser) {
  const targetId = parentOrUser?.id || state.currentUser?.id || '';
  let local = {};
  if (targetId) {
    try {
      const raw = localStorage.getItem(`plego_holiday_programs_${targetId}`);
      if (raw) local = JSON.parse(raw) || {};
    } catch { }
  }
  const fromList = targetId ? (state.parents || []).find(p => p.id === targetId) : null;
  const src = fromList || parentOrUser || {};
  return {
    young_authors: Boolean(src.holiday_young_authors_confirmed ?? local.young_authors),
    coding_bootcamp: Boolean(src.holiday_coding_bootcamp_confirmed ?? local.coding_bootcamp),
  };
}

function openHolidayProgramModal(programKey) {
  const prog = HOLIDAY_PROGRAMS.find(p => p.key === programKey);
  if (!prog) return;
  const isId = state.lang !== 'en';
  const parentObj = state.currentUser?.role === 'parent'
    ? state.currentUser
    : (state.parents || []).find(p => p.student_id === state.previewStudentId || p.students?.id === state.previewStudentId);
  const statusMap = getParentHolidayProgramStatus(parentObj);
  const isConfirmed = Boolean(statusMap[prog.key]);

  const badgeEl = document.getElementById('holiday-modal-badge');
  const titleEl = document.getElementById('holiday-modal-title');
  const priceEl = document.getElementById('holiday-modal-price');
  const confirmedBanner = document.getElementById('holiday-modal-confirmed-banner');
  const descEl = document.getElementById('holiday-modal-desc');
  const benefitsTitleEl = document.getElementById('holiday-modal-benefits-title');
  const benefitsEl = document.getElementById('holiday-modal-benefits');
  const lynkTitleEl = document.getElementById('holiday-modal-lynk-title');
  const lynkDescEl = document.getElementById('holiday-modal-lynk-desc');
  const closeBtn = document.getElementById('holiday-modal-close-btn');
  const ctaLink = document.getElementById('holiday-modal-cta-link');
  const ctaPending = document.getElementById('holiday-modal-cta-pending');

  if (badgeEl) badgeEl.textContent = isId ? 'Program Liburan Plego' : 'Plego Holiday Program';
  if (titleEl) titleEl.textContent = isId ? prog.title_id : prog.title_en;
  if (priceEl) priceEl.textContent = isId ? prog.price_id : prog.price_en;
  if (descEl) descEl.textContent = isId ? prog.short_id : prog.short_en;
  if (benefitsTitleEl) benefitsTitleEl.textContent = isId ? 'Manfaat Program' : 'Program Benefits';
  if (benefitsEl) {
    const items = isId ? prog.benefits_id : prog.benefits_en;
    benefitsEl.innerHTML = items.map(txt =>
      `<li class="flex items-start gap-2"><span class="text-sage font-bold mt-0.5">•</span><span>${escapeHTML(txt)}</span></li>`
    ).join('');
  }
  if (confirmedBanner) {
    if (isConfirmed) {
      confirmedBanner.classList.remove('hidden');
      confirmedBanner.innerHTML = isId
        ? '<strong>Terdaftar &amp; Sudah Dikonfirmasi:</strong> Akun Anda sudah aktif pada program ini. Tim Plego akan menghubungi Anda untuk jadwal dan panduan pelaksanaan.'
        : '<strong>Registered &amp; Confirmed:</strong> Your account is active for this program. The Plego team will share the schedule and onboarding details.';
    } else {
      confirmedBanner.classList.add('hidden');
    }
  }
  if (lynkTitleEl) lynkTitleEl.textContent = isId ? 'Alur Pendaftaran via Lynk' : 'Registration via Lynk';
  if (lynkDescEl) {
    lynkDescEl.textContent = prog.lynkUrl
      ? (isId ? 'Silakan lanjutkan pendaftaran melalui tautan Lynk berikut. Setelah pembayaran diverifikasi admin, status program di portal akan aktif otomatis.' : 'Please continue registration via the Lynk page below. Once verified by admin, your program status in the portal will become active.')
      : (isId ? 'Pendaftaran dilakukan melalui halaman resmi Lynk Plego. Tautan pendaftaran Lynk sedang disiapkan dan akan menyusul dibagikan.' : 'Registration is handled through Plego’s official Lynk page. The Lynk registration link is being finalized and will follow shortly.');
  }
  if (closeBtn) closeBtn.textContent = isId ? 'Tutup' : 'Close';
  if (ctaLink && ctaPending) {
    if (prog.lynkUrl) {
      ctaLink.href = prog.lynkUrl;
      ctaLink.textContent = isId ? 'Lanjutkan Daftar via Lynk' : 'Continue to Lynk';
      ctaLink.classList.remove('hidden');
      ctaPending.classList.add('hidden');
    } else {
      ctaLink.classList.add('hidden');
      ctaPending.classList.remove('hidden');
      ctaPending.textContent = isConfirmed
        ? (isId ? 'Tutup Rincian' : 'Close Details')
        : (isId ? 'Mengerti, Lanjutkan' : 'Got It, Continue');
    }
  }
  openModal('modal-holiday-program');
}
window.openHolidayProgramModal = openHolidayProgramModal;

function renderHolidayProgramsSectionHtml() {
  const isId = state.lang !== 'en';
  const parentObj = state.currentUser?.role === 'parent'
    ? state.currentUser
    : (state.parents || []).find(p => p.student_id === state.previewStudentId || p.students?.id === state.previewStudentId);
  const statusMap = getParentHolidayProgramStatus(parentObj);

  return `
    <div class="rounded-3xl border-2 border-emerald-200/75 bg-gradient-to-br from-[#FFFBF5] via-[#F7FBF8] to-[#F2F7FF] p-5 sm:p-6 text-forest shadow-sm">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4 pb-3.5 border-b border-emerald-200/60">
        <div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-amber-100 via-emerald-100 to-sky-100 text-forest border border-emerald-300/70 shadow-2xs mb-2">
            <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>${isId ? 'Program Liburan Pilihan' : 'Holiday Learning Options'}</span>
          </span>
          <h2 class="font-heading font-extrabold text-forest text-base sm:text-lg tracking-tight">
            ${isId ? 'Plego Holiday Programs' : 'Plego Holiday Programs'}
          </h2>
          <p class="text-xs sm:text-[13px] text-forest-light mt-1 leading-relaxed max-w-2xl">
            ${isId
              ? 'Aktivitas santai dan terarah selama liburan untuk terus menumbuhkan rasa ingin tahu, imajinasi, dan keterampilan anak. Klik kartu untuk melihat rincian program.'
              : 'Calm, guided holiday programs to keep nurturing your child’s curiosity, imagination, and future skills. Click a card to view full details.'}
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${HOLIDAY_PROGRAMS.map(prog => {
          const isConfirmed = Boolean(statusMap[prog.key]);
          const isYoungAuthors = prog.key === 'young_authors';
          const title = isId ? prog.title_id : prog.title_en;
          const price = isId ? prog.price_id : prog.price_en;
          const desc = isId ? prog.short_id : prog.short_en;
          const categoryLabel = isYoungAuthors
            ? (isId ? 'Menulis Kreatif · WhatsApp' : 'Creative Writing · WhatsApp')
            : (isId ? 'Logika & Coding · Liburan' : 'Logic & Coding · Holiday');

          const topAccentClass = isConfirmed
            ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-400'
            : (isYoungAuthors
              ? 'bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400'
              : 'bg-gradient-to-r from-sky-500 via-teal-400 to-indigo-500');

          const cardThemeClass = isConfirmed
            ? 'border-2 border-emerald-400 bg-gradient-to-br from-emerald-50/95 via-teal-50/35 to-white hover:border-emerald-500 shadow-sm'
            : (isYoungAuthors
              ? 'border border-amber-300/80 bg-gradient-to-br from-[#FFF8F1] via-white to-[#FFF3EB] hover:border-amber-400 shadow-xs'
              : 'border border-sky-300/80 bg-gradient-to-br from-[#F0F9FF] via-white to-[#EEF2FF] hover:border-sky-400 shadow-xs');

          const categoryBadgeClass = isConfirmed
            ? 'bg-emerald-100 text-emerald-950 border border-emerald-300/80'
            : (isYoungAuthors
              ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-950 border border-amber-300/80'
              : 'bg-gradient-to-r from-sky-100 to-indigo-100 text-sky-950 border border-sky-300/80');

          const pricePillClass = isConfirmed
            ? 'bg-emerald-500/15 text-emerald-950 border border-emerald-300'
            : (isYoungAuthors
              ? 'bg-amber-500/15 text-amber-950 border border-amber-300'
              : 'bg-sky-500/15 text-sky-950 border border-sky-300');

          const titleHoverClass = isConfirmed
            ? 'group-hover:text-emerald-800'
            : (isYoungAuthors ? 'group-hover:text-amber-900' : 'group-hover:text-sky-900');

          const footerTextClass = isConfirmed
            ? 'text-emerald-900'
            : (isYoungAuthors ? 'text-amber-900 group-hover:text-orange-800' : 'text-sky-900 group-hover:text-indigo-800');

          const arrowBadgeClass = isConfirmed
            ? 'bg-emerald-200/80 text-emerald-950 group-hover:bg-emerald-600 group-hover:text-white'
            : (isYoungAuthors
              ? 'bg-amber-100 text-amber-900 group-hover:bg-amber-500 group-hover:text-white'
              : 'bg-sky-100 text-sky-900 group-hover:bg-sky-600 group-hover:text-white');

          return `
            <button type="button" onclick="openHolidayProgramModal('${prog.key}')"
              class="group relative overflow-hidden text-left p-4 sm:p-5 rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between gap-4 ${cardThemeClass}">
              <span class="absolute inset-x-0 top-0 h-1.5 ${topAccentClass}" aria-hidden="true"></span>
              <div class="pt-1">
                <div class="flex items-center justify-between gap-2 mb-3">
                  <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide ${categoryBadgeClass}">
                    ${escapeHTML(categoryLabel)}
                  </span>
                  ${isConfirmed
                    ? `<span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-600 text-white shadow-2xs flex-shrink-0">
                        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                        <span>${isId ? 'Terdaftar / Aktif' : 'Registered / Active'}</span>
                      </span>`
                    : `<span class="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/90 text-forest-light border border-sand-300 flex-shrink-0">
                        ${isId ? 'Opsional' : 'Optional'}
                      </span>`
                  }
                </div>

                <h3 class="font-heading font-extrabold text-forest text-sm sm:text-base leading-snug transition-colors ${titleHoverClass}">
                  ${escapeHTML(title)}
                </h3>

                <div class="mt-2.5 inline-flex items-center px-3 py-1 rounded-lg text-xs font-extrabold ${pricePillClass}">
                  ${escapeHTML(price)}
                </div>

                <p class="text-xs text-forest-light mt-2.5 leading-relaxed">
                  ${escapeHTML(desc)}
                </p>
              </div>

              <div class="pt-3 border-t ${isConfirmed ? 'border-emerald-200/80' : (isYoungAuthors ? 'border-amber-200/70' : 'border-sky-200/70')} flex items-center justify-between gap-2 text-xs font-bold ${footerTextClass} transition-colors">
                <span>${isConfirmed
                  ? (isId ? 'Sudah Dikonfirmasi Admin · Lihat Detail' : 'Confirmed by Admin · View Details')
                  : (isId ? 'Lihat Detail & Info Pendaftaran' : 'View Details & Registration Info')}</span>
                <span class="inline-flex items-center justify-center w-7 h-7 rounded-full ${arrowBadgeClass} transition-all duration-200 flex-shrink-0" aria-hidden="true">
                  <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.3" d="M9 5l7 7-7 7"/></svg>
                </span>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

async function toggleParentHolidayProgram(parentId, programKey, targetStatus) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mengonfirmasi status program.' : 'Only admins can confirm program status.', '⚠️');
    return;
  }
  const prog = HOLIDAY_PROGRAMS.find(p => p.key === programKey);
  if (!prog) return;
  const newStatus = Boolean(targetStatus);
  const nowIso = newStatus ? new Date().toISOString() : null;

  const p = (state.parents || []).find(item => item.id === parentId);
  if (p) {
    p[prog.dbCol] = newStatus;
    p[prog.dbAtCol] = nowIso;
  }
  if (state.currentUser?.role === 'parent' && state.currentUser.id === parentId) {
    state.currentUser[prog.dbCol] = newStatus;
    state.currentUser[prog.dbAtCol] = nowIso;
  }

  try {
    const raw = localStorage.getItem(`plego_holiday_programs_${parentId}`);
    const existing = raw ? JSON.parse(raw) : {};
    existing[prog.key] = newStatus;
    localStorage.setItem(`plego_holiday_programs_${parentId}`, JSON.stringify(existing));
  } catch { }

  if (typeof sb !== 'undefined' && sb && parentId && !String(parentId).startsWith('mock-')) {
    try {
      const { error } = await sb
        .from('parents')
        .update({ [prog.dbCol]: newStatus, [prog.dbAtCol]: nowIso })
        .eq('id', parentId);
      if (error) {
        console.warn('[Supabase] holiday program update warning (run supabase/holiday_programs_migration.sql if columns missing):', error.message);
      }
    } catch (e) {
      console.warn('[Supabase] holiday program update exception:', e);
    }
  }

  const progTitle = state.lang === 'id' ? prog.title_id : prog.title_en;
  showToast(
    state.lang === 'id'
      ? `${progTitle}: ${newStatus ? 'Dikonfirmasi aktif' : 'Status direset'}.`
      : `${progTitle}: ${newStatus ? 'Confirmed active' : 'Status reset'}.`,
    '✓'
  );
  renderParents();
  if (state.currentView === 'parentHub') renderParentHub();
}
window.toggleParentHolidayProgram = toggleParentHolidayProgram;

function renderParents() {
  const grid = document.getElementById('parents-grid');
  const countLabel = document.getElementById('parents-count-label');
  if (!grid) return;

  const allParents = state.parents || [];
  const query = (state.parentSearchQuery || '').trim().toLowerCase();
  const activeClassId = state.activeClassId || null;

  const filtered = allParents.filter(p => {
    const student = p.students || (state.allStudents || []).find(s => s.id === p.student_id);
    const studentClassId = student?.class_id || student?.classId || student?.classes?.id || null;
    if (activeClassId && studentClassId !== activeClassId) {
      return false;
    }
    if (!query) return true;
    const parentName = String(p.parent_name || '').toLowerCase();
    const phone = String(p.phone_number || '').toLowerCase();
    const pin = String(p.pin || '').toLowerCase();
    const childName = String(student?.full_name || student?.name || '').toLowerCase();
    return parentName.includes(query) || phone.includes(query) || pin.includes(query) || childName.includes(query);
  });

  if (countLabel) {
    countLabel.textContent = state.lang === 'id'
      ? `Total: ${allParents.length} akun orang tua terdaftar (${filtered.length} ditampilkan)`
      : `Total: ${allParents.length} parent accounts (${filtered.length} shown)`;
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="col-span-full p-8 text-center bg-sand-50 rounded-2xl border border-sand-200">
        <p class="text-forest font-bold text-sm">${state.lang === 'id' ? 'Tidak ada data orang tua yang sesuai' : 'No parent accounts found'}</p>
        <p class="text-forest-light text-xs mt-1">${state.lang === 'id' ? 'Coba ubah filter kelas atau kata kunci pencarian lain.' : 'Try changing the class filter or search query.'}</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const student = p.students || (state.allStudents || []).find(s => s.id === p.student_id);
    const childName = student?.full_name || student?.name || 'Siswa belum ditautkan';
    const className = student?.classes?.name || student?.className || '';
    const schoolName = student?.classes?.schools?.name || student?.schoolName || '';
    const classSchoolBadge = [className, schoolName].filter(Boolean).join(' · ') || 'Plego STEM';
    const holidayStatus = getParentHolidayProgramStatus(p);
    const isYoungAuthors = holidayStatus.young_authors;
    const isCodingBootcamp = holidayStatus.coding_bootcamp;

    return `
      <article class="p-4 rounded-2xl bg-sand-50 border border-sand-200 hover:border-sage transition shadow-xs flex flex-col justify-between gap-3">
        <div>
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-10 h-10 flex-shrink-0 rounded-2xl bg-white border border-sand-200 flex items-center justify-center font-bold text-forest shadow-2xs text-sm">
                ${escapeHTML(getInitials(p.parent_name || 'Ortu'))}
              </div>
              <div class="min-w-0">
                <h3 class="font-heading font-bold text-forest text-sm truncate" title="${escapeHTML(p.parent_name || 'Orang Tua')}">
                  ${escapeHTML(p.parent_name || 'Orang Tua')}
                </h3>
                <p class="text-xs text-forest-light truncate">
                  ${state.lang === 'id' ? 'Anak:' : 'Child:'} <span class="font-bold text-forest">${escapeHTML(childName)}</span>
                </p>
              </div>
            </div>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sand-200/80 text-forest flex-shrink-0">
              ${escapeHTML(classSchoolBadge)}
            </span>
          </div>

          <div class="mt-3.5 pt-2.5 border-t border-sand-200/70 space-y-1.5 text-xs">
            <div class="flex items-center justify-between">
              <span class="text-forest-light">${state.lang === 'id' ? 'No. WhatsApp / HP:' : 'Phone Number:'}</span>
              <span class="font-mono font-bold text-slate-800">${escapeHTML(p.phone_number || '—')}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-forest-light">${state.lang === 'id' ? 'PIN Masuk:' : 'Login PIN:'}</span>
              <span class="font-mono font-bold text-slate-800 bg-sand-200/70 px-2 py-0.5 rounded-md tracking-wider">
                ${escapeHTML(p.pin || '—')}
              </span>
            </div>
          </div>

          <!-- Holiday Program Confirmation Management (Admin Exclusive) -->
          <div class="mt-3 pt-2.5 border-t border-sand-200/70 space-y-2 text-[11px]">
            <div class="font-bold text-forest">${state.lang === 'id' ? 'Konfirmasi Holiday Program:' : 'Holiday Program Confirmation:'}</div>
            <div class="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-sand-200">
              <div class="min-w-0">
                <div class="font-bold text-forest truncate">Young Authors (Rp99.900)</div>
                <span class="inline-block text-[10px] font-bold ${isYoungAuthors ? 'text-emerald-700' : 'text-forest-light'}">
                  ${isYoungAuthors ? (state.lang === 'id' ? 'Terdaftar / Aktif' : 'Confirmed') : (state.lang === 'id' ? 'Belum Dikonfirmasi' : 'Not Confirmed')}
                </span>
              </div>
              <button type="button" onclick="toggleParentHolidayProgram('${escapeHTML(p.id)}', 'young_authors', ${!isYoungAuthors})"
                class="px-2 py-1 rounded-lg border text-[10px] font-bold transition flex-shrink-0 ${isYoungAuthors ? 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900' : 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900'}">
                ${isYoungAuthors ? (state.lang === 'id' ? 'Batalkan' : 'Unconfirm') : (state.lang === 'id' ? 'Konfirmasi' : 'Confirm')}
              </button>
            </div>
            <div class="flex items-center justify-between gap-2 bg-white px-2.5 py-1.5 rounded-xl border border-sand-200">
              <div class="min-w-0">
                <div class="font-bold text-forest truncate">Bootcamp Coding (Rp99.900/sesi)</div>
                <span class="inline-block text-[10px] font-bold ${isCodingBootcamp ? 'text-emerald-700' : 'text-forest-light'}">
                  ${isCodingBootcamp ? (state.lang === 'id' ? 'Terdaftar / Aktif' : 'Confirmed') : (state.lang === 'id' ? 'Belum Dikonfirmasi' : 'Not Confirmed')}
                </span>
              </div>
              <button type="button" onclick="toggleParentHolidayProgram('${escapeHTML(p.id)}', 'coding_bootcamp', ${!isCodingBootcamp})"
                class="px-2 py-1 rounded-lg border text-[10px] font-bold transition flex-shrink-0 ${isCodingBootcamp ? 'border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900' : 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900'}">
                ${isCodingBootcamp ? (state.lang === 'id' ? 'Batalkan' : 'Unconfirm') : (state.lang === 'id' ? 'Konfirmasi' : 'Confirm')}
              </button>
            </div>
          </div>
        </div>

        <div class="pt-2 flex items-center justify-end gap-2 border-t border-sand-200/60">
          <button type="button" onclick="openEditParentModal('${escapeHTML(p.id)}', '${escapeHTML(p.student_id || '')}')"
            class="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-2xs transition flex items-center gap-1.5 garden-interactive-btn">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
            <span>${state.lang === 'id' ? 'Edit Ortu' : 'Edit Parent'}</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function openEditParentModal(parentId, studentId) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mengedit data orang tua.' : 'Only admins can edit parent accounts.', '⚠️');
    return;
  }

  const parent = (state.parents || []).find(p => p.id === parentId || (studentId && p.student_id === studentId));
  const student = parent?.students || (state.allStudents || []).find(s => s.id === (studentId || parent?.student_id));

  const childName = student?.full_name || student?.name || (parent ? `Siswa (${parent.parent_name})` : 'Siswa');
  const className = student?.classes?.name || student?.className || '';
  const schoolName = student?.classes?.schools?.name || student?.schoolName || '';
  const classSchoolInfo = [className, schoolName].filter(Boolean).join(' · ');

  document.getElementById('edit-parent-id').value = parent?.id || '';
  document.getElementById('edit-parent-student-id').value = student?.id || parent?.student_id || studentId || '';
  document.getElementById('edit-parent-student-display').textContent = childName;
  document.getElementById('edit-parent-school-display').textContent = classSchoolInfo ? `Kelas: ${classSchoolInfo}` : 'Sekolah Mitra Plego';
  document.getElementById('edit-parent-name').value = parent?.parent_name || (childName ? `Orang Tua ${childName}` : '');
  document.getElementById('edit-parent-phone').value = parent?.phone_number || '';
  document.getElementById('edit-parent-pin').value = parent?.pin || '';

  const photoAccessCheckbox = document.getElementById('edit-parent-photo-access');
  if (photoAccessCheckbox) {
    photoAccessCheckbox.checked = Boolean(parent?.has_photo_access || student?.has_photo_access);
  }
  const driveUrlInput = document.getElementById('edit-parent-drive-url');
  if (driveUrlInput) {
    driveUrlInput.value = parent?.drive_archive_url || student?.drive_archive_url || '';
  }

  openModal('modal-edit-parent');
  setTimeout(() => {
    const nameInput = document.getElementById('edit-parent-name');
    if (nameInput) {
      nameInput.focus();
      nameInput.select();
    }
  }, 60);
}

async function handleSaveEditParent(event) {
  event.preventDefault();
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mengedit data.' : 'Only admins can edit data.', '⚠️');
    return;
  }

  const parentId = document.getElementById('edit-parent-id').value;
  const studentId = document.getElementById('edit-parent-student-id').value;
  const parentName = document.getElementById('edit-parent-name').value.trim();
  const rawPhone = document.getElementById('edit-parent-phone').value.trim();
  const pin = document.getElementById('edit-parent-pin').value.trim();
  const photoAccessEl = document.getElementById('edit-parent-photo-access');
  const hasPhotoAccess = photoAccessEl
    ? Boolean(photoAccessEl.checked)
    : Boolean((state.parents || []).find(p => p.id === parentId || (studentId && p.student_id === studentId))?.has_photo_access);
  const driveUrl = document.getElementById('edit-parent-drive-url')?.value.trim() || null;
  const submitBtn = document.getElementById('edit-parent-submit-btn');

  if (!parentName) {
    showToast(state.lang === 'id' ? 'Nama orang tua tidak boleh kosong.' : 'Parent name cannot be empty.', '⚠️');
    return;
  }

  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');
  if (!cleanPhone || cleanPhone.length < 8) {
    showToast(state.lang === 'id' ? 'Masukkan nomor WhatsApp / HP yang valid (minimal 8 angka).' : 'Please enter a valid phone number (min 8 digits).', '⚠️');
    return;
  }
  if (!pin) {
    showToast(state.lang === 'id' ? 'Sandi / PIN login tidak boleh kosong.' : 'PIN cannot be empty.', '⚠️');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>⏳</span> <span>Menyimpan...</span>';

  try {
    const currentParent = (state.parents || []).find(p => p.id === parentId || (studentId && p.student_id === studentId));
    const oldPhone = currentParent?.phone_number ? currentParent.phone_number.replace(/[^0-9]/g, '') : null;
    const photoPaidAt = hasPhotoAccess ? (currentParent?.photo_access_paid_at || new Date().toISOString()) : null;

    let saved = false;
    if (typeof sb !== 'undefined' && sb) {
      if (parentId && !parentId.startsWith('mock-')) {
        // Update by parent ID in public.parents (Nama Ortu, No HP, Sandi/PIN, photo access)
        const updatePayload = {
          parent_name: parentName,
          phone_number: cleanPhone,
          pin: pin,
          has_photo_access: hasPhotoAccess,
          photo_access_paid_at: photoPaidAt,
          drive_archive_url: driveUrl,
        };
        const { error } = await sb.from('parents').update(updatePayload).eq('id', parentId);
        if (error) {
          if (error.code === '42703' || String(error.message || '').includes('has_photo_access')) {
            await sb.from('parents').update({
              parent_name: parentName,
              phone_number: cleanPhone,
              pin: pin,
            }).eq('id', parentId);
          } else {
            throw error;
          }
        }

        // If parent has sibling accounts linked by old phone number, keep them synchronized
        if (oldPhone) {
          try {
            await sb.from('parents').update({
              parent_name: parentName,
              phone_number: cleanPhone,
              pin: pin,
              has_photo_access: hasPhotoAccess,
              photo_access_paid_at: photoPaidAt,
              drive_archive_url: driveUrl,
            }).eq('phone_number', oldPhone);
          } catch (syncErr) {
            console.warn('[Supabase] sync sibling parent warning:', syncErr);
          }
        }

        // Also update public.students table if studentId is linked
        if (studentId && !studentId.startsWith('mock-')) {
          try {
            await sb.from('students').update({
              has_photo_access: hasPhotoAccess,
              photo_access_paid_at: photoPaidAt,
              drive_archive_url: driveUrl,
            }).eq('id', studentId);
          } catch (stErr) {
            console.warn('[Supabase] student photo access sync warning:', stErr);
          }
        }

        saved = true;
      } else if (studentId) {
        // Check if row already exists for this student_id
        const { data: existing } = await sb.from('parents').select('id').eq('student_id', studentId).maybeSingle();
        if (existing && existing.id) {
          const { error } = await sb.from('parents').update({
            parent_name: parentName,
            phone_number: cleanPhone,
            pin: pin,
            has_photo_access: hasPhotoAccess,
            photo_access_paid_at: photoPaidAt,
            drive_archive_url: driveUrl,
          }).eq('id', existing.id);
          if (error) throw error;
        } else {
          const { error } = await sb.from('parents').insert([{
            student_id: studentId,
            parent_name: parentName,
            phone_number: cleanPhone,
            pin: pin,
            has_photo_access: hasPhotoAccess,
            photo_access_paid_at: photoPaidAt,
            drive_archive_url: driveUrl,
          }]);
          if (error) throw error;
        }

        if (!studentId.startsWith('mock-')) {
          try {
            await sb.from('students').update({
              has_photo_access: hasPhotoAccess,
              photo_access_paid_at: photoPaidAt,
              drive_archive_url: driveUrl,
            }).eq('id', studentId);
          } catch (stErr) {
            console.warn('[Supabase] student photo access update warning:', stErr);
          }
        }

        saved = true;
      }
    }

    // Synchronize local memory cache immediately
    if (state.parents) {
      state.parents.forEach(p => {
        if (p.id === parentId || (studentId && p.student_id === studentId) || (oldPhone && p.phone_number && p.phone_number.replace(/[^0-9]/g, '') === oldPhone)) {
          p.parent_name = parentName;
          p.phone_number = cleanPhone;
          p.pin = pin;
          p.has_photo_access = hasPhotoAccess;
          p.photo_access_paid_at = photoPaidAt;
          p.drive_archive_url = driveUrl;
          if (p.students) {
            p.students.has_photo_access = hasPhotoAccess;
            p.students.photo_access_paid_at = photoPaidAt;
            p.students.drive_archive_url = driveUrl;
          }
        }
      });
    }

    const targetSt = (state.allStudents || []).find(s => s.id === studentId);
    if (targetSt) {
      targetSt.has_photo_access = hasPhotoAccess;
      targetSt.photo_access_paid_at = photoPaidAt;
      targetSt.drive_archive_url = driveUrl;
    }

    // If active session is this parent, update profile display
    if (state.currentUser && state.currentUser.role === 'parent' && (state.currentUser.id === parentId || (oldPhone && state.currentUser.phone === oldPhone))) {
      state.currentUser.name = parentName;
      state.currentUser.phone = cleanPhone;
      state.currentUser.has_photo_access = hasPhotoAccess;
      state.currentUser.photo_access_paid_at = photoPaidAt;
      state.currentUser.drive_archive_url = driveUrl;
      const userBadge = document.getElementById('user-profile-btn');
      if (userBadge) {
        const nameSpan = userBadge.querySelector('span:nth-child(2)');
        if (nameSpan) nameSpan.textContent = parentName;
      }
    }

    closeModal('modal-edit-parent');
    showToast(state.lang === 'id'
      ? `Data akun "${parentName}" (Nama, No HP & Paket Foto) berhasil disimpan!`
      : `Account "${parentName}" (Name, Phone & Photo Package) successfully saved!`, '✅');

    await loadParentsFromSupabase(true);
    renderParents();
  } catch (err) {
    console.error('[Supabase] update parent failed:', err);
    showToast(`${state.lang === 'id' ? 'Gagal memperbarui akun orang tua' : 'Failed to update parent'}: ${err.message || err}`, '⚠️');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>💾</span> <span>Simpan Perubahan</span>';
  }
}

/* FLOW 6: PARENT HUB */
function openStudentParentPreview(studentId) {
  if (state.currentUser?.role === 'parent') {
    const linkedStudent = state.students.find(item => item.id === studentId);
    if (linkedStudent) state.previewStudentId = linkedStudent.id;
    if (state.currentView !== 'parentHub') navigateTo('parentHub');
    else renderParentHub();
    return;
  }

  const student = state.allStudents.find(item => item.id === studentId);
  if (!student) {
    showToast(state.lang === 'id' ? 'Siswa tidak termasuk dalam kelas yang ditugaskan kepada Anda.' : 'Student is not in your assigned classes.', '⚠️');
    return;
  }
  state.previewStudentId = student.id;
  if (state.currentView !== 'parentHub') navigateTo('parentHub');
  else renderParentHub();
}

/**
 * Classify a public.observations row into 'hadir' | 'izin' | 'sakit' | 'absent'
 * using optional attendance columns or anecdote/milestone text patterns.
 */
function classifyObservationAttendance(obs) {
  if (!obs) return 'hadir';
  const explicit = String(obs.attendance || obs.attendance_status || obs.status || '').trim().toLowerCase();
  if (explicit === 'sick' || explicit === 'sakit') return 'sakit';
  if (explicit === 'excused' || explicit === 'izin') return 'izin';
  if (explicit === 'absent' || explicit === 'tidak_hadir' || explicit === 'tidak hadir') return 'absent';

  const text = String(obs.anecdote || '').trim().toLowerCase();
  const title = String(obs.milestone || '').trim().toLowerCase();

  // Check Sakit
  if (
    text.startsWith('[sakit]') || text.includes('[sakit]') || text.includes('(sakit)') ||
    text.includes('karena sakit') || text.includes('sedang sakit') ||
    title.startsWith('[sakit]') || title.includes('[sakit]') || title.includes('(sakit)')
  ) {
    return 'sakit';
  }

  // Check Izin
  if (
    text.startsWith('[izin]') || text.includes('[izin]') || text.includes('(izin)') ||
    text.includes('[excused]') || text.includes('berhalangan hadir') ||
    text.startsWith('izin ') || text === 'izin' || /\bizin\b/.test(text) && (text.includes('hadir') || text.length <= 60) ||
    title.startsWith('[izin]') || title.includes('[izin]') || title.includes('(izin)')
  ) {
    return 'izin';
  }

  // Check Tidak Hadir / Absent
  if (
    text.startsWith('[tidak hadir]') || text.includes('[tidak hadir]') ||
    text.includes('tidak hadir saat sesi') || title.startsWith('[tidak hadir]')
  ) {
    return 'absent';
  }

  return 'hadir';
}
window.classifyObservationAttendance = classifyObservationAttendance;

function isObservationExcused(obs) {
  return classifyObservationAttendance(obs) !== 'hadir';
}

function computeAttendanceSummary(obsList) {
  const summary = { hadir: 0, izin: 0, sakit: 0, total: 0 };
  (obsList || []).forEach(obs => {
    const status = classifyObservationAttendance(obs);
    if (status === 'sakit') {
      summary.sakit += 1;
      summary.total += 1;
    } else if (status === 'izin' || status === 'absent') {
      summary.izin += 1;
      summary.total += 1;
    } else {
      summary.hadir += 1;
      summary.total += 1;
    }
  });
  return summary;
}

function renderAttendanceRingSvg(summary, size = 76, strokeWidth = 9) {
  const { hadir, izin, sakit, total } = summary;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const cx = size / 2;
  const cy = size / 2;

  if (total === 0) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="transform -rotate-90" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#E5E0D5" stroke-width="${strokeWidth}"></circle>
      </svg>
    `;
  }

  const segments = [
    { count: hadir, color: '#3E7B58' },
    { count: izin, color: '#D97706' },
    { count: sakit, color: '#E11D48' }
  ].filter(seg => seg.count > 0);

  let offset = 0;
  const circles = segments.map(seg => {
    const dash = (seg.count / total) * circumference;
    const circle = `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${seg.color}" stroke-width="${strokeWidth}" stroke-dasharray="${dash.toFixed(2)} ${circumference.toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" stroke-linecap="butt"></circle>`;
    offset += dash;
    return circle;
  }).join('');

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="transform -rotate-90" aria-hidden="true">
      <circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="#EFECE6" stroke-width="${strokeWidth}"></circle>
      ${circles}
    </svg>
  `;
}

function renderObservationsAttendanceRing(feedObservations) {
  const wrap = document.getElementById('obs-attendance-ring-wrap');
  const labelEl = document.getElementById('obs-summary-attendance-label');
  const hadirLbl = document.getElementById('obs-att-hadir-label');
  const izinLbl = document.getElementById('obs-att-izin-label');
  const sakitLbl = document.getElementById('obs-att-sakit-label');
  const hadirEl = document.getElementById('obs-att-hadir');
  const izinEl = document.getElementById('obs-att-izin');
  const sakitEl = document.getElementById('obs-att-sakit');
  if (!wrap) return;

  const isId = state.lang !== 'en';
  if (labelEl) labelEl.textContent = isId ? 'Kehadiran' : 'Attendance';
  if (hadirLbl) hadirLbl.textContent = isId ? 'Hadir' : 'Present';
  if (izinLbl) izinLbl.textContent = isId ? 'Izin' : 'Excused';
  if (sakitLbl) sakitLbl.textContent = isId ? 'Sakit' : 'Sick';

  // Normalize observation objects (observationsLog may use note/anecdote)
  const normalized = (feedObservations || []).map(o => ({
    ...o,
    anecdote: o.anecdote || o.note || '',
  }));
  const summary = computeAttendanceSummary(normalized);
  if (hadirEl) hadirEl.textContent = String(summary.hadir);
  if (izinEl) izinEl.textContent = String(summary.izin);
  if (sakitEl) sakitEl.textContent = String(summary.sakit);
  wrap.innerHTML = renderAttendanceRingSvg(summary, 52);
}
window.renderObservationsAttendanceRing = renderObservationsAttendanceRing;

function renderParentAttendanceRing(allStudentObservations) {
  const container = document.getElementById('parent-attendance-ring-content');
  const eyebrow = document.getElementById('parent-att-eyebrow');
  const title = document.getElementById('parent-att-title');
  if (!container) return;

  const isId = state.lang !== 'en';
  if (eyebrow) eyebrow.textContent = isId ? 'Rekap Kehadiran Sesi' : 'Session Attendance Summary';
  if (title) title.textContent = isId ? 'Kehadiran' : 'Attendance';

  const summary = computeAttendanceSummary(allStudentObservations);
  const hadirPct = summary.total > 0 ? Math.round((summary.hadir / summary.total) * 100) : 0;

  container.innerHTML = `
    <div class="flex flex-col items-center gap-4">
      <div class="relative flex-shrink-0 w-[136px] h-[136px] flex items-center justify-center my-1">
        ${renderAttendanceRingSvg(summary, 136, 14)}
        <div class="absolute inset-0 flex items-center justify-center text-center pointer-events-none">
          <span class="text-2xl font-extrabold text-forest leading-none">${summary.total > 0 ? `${hadirPct}%` : '0%'}</span>
        </div>
      </div>
      <div class="w-full space-y-2 text-xs">
        <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200/80">
          <span class="flex items-center gap-2 font-semibold text-emerald-900">
            <span class="w-3 h-3 rounded-full bg-emerald-700 inline-block"></span>
            <span>${isId ? 'Hadir' : 'Present'}</span>
          </span>
          <strong class="text-emerald-950 font-extrabold text-sm">${summary.hadir}</strong>
        </div>
        <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-amber-50 border border-amber-200/80">
          <span class="flex items-center gap-2 font-semibold text-amber-900">
            <span class="w-3 h-3 rounded-full bg-amber-600 inline-block"></span>
            <span>${isId ? 'Izin' : 'Excused'}</span>
          </span>
          <strong class="text-amber-950 font-extrabold text-sm">${summary.izin}</strong>
        </div>
        <div class="flex items-center justify-between px-3 py-2 rounded-xl bg-rose-50 border border-rose-200/80">
          <span class="flex items-center gap-2 font-semibold text-rose-900">
            <span class="w-3 h-3 rounded-full bg-rose-600 inline-block"></span>
            <span>${isId ? 'Sakit' : 'Sick'}</span>
          </span>
          <strong class="text-rose-950 font-extrabold text-sm">${summary.sakit}</strong>
        </div>
      </div>
    </div>
  `;
}

function renderParentSkillLadder(validObservations) {
  const container = document.getElementById('parent-skill-ladder-content');
  const eyebrow = document.getElementById('parent-ladder-eyebrow');
  const title = document.getElementById('parent-ladder-title');
  if (!container) return;

  const isId = state.lang !== 'en';
  if (eyebrow) eyebrow.textContent = isId ? 'Perkembangan Langkah Belajar' : 'Learning Progression Steps';
  if (title) title.textContent = isId ? 'Tangga Skill' : 'Skill Ladder';

  const stage1Count = validObservations.filter(o => o.mastery_level === 'emerging' || o.mastery_level === 'not_observed' || !o.mastery_level).length;
  const stage2Count = validObservations.filter(o => o.mastery_level === 'developing').length;
  const stage3Count = validObservations.filter(o => o.mastery_level === 'mastered').length;

  const stages = [
    {
      step: 3,
      count: stage3Count,
      title: isId ? 'Kolaborasi & Menyelesaikan Tugas' : 'Collaborating & Completing Tasks',
      desc: isId ? 'Menyelesaikan misi hingga tuntas dan berkolaborasi bersama teman.' : 'Completing missions thoroughly and collaborating with peers.',
      accent: 'border-emerald-300 bg-emerald-50/95 text-emerald-950',
      badge: 'bg-emerald-200 text-emerald-950',
      bar: 'bg-emerald-600',
      indentClass: 'sm:ml-10',
    },
    {
      step: 2,
      count: stage2Count,
      title: isId ? 'Eksplorasi & Mengerjakan' : 'Exploring & Building',
      desc: isId ? 'Aktif merangkai komponen dan mengerjakan tantangan misi.' : 'Actively assembling components and working on mission challenges.',
      accent: 'border-sky-300 bg-sky-50/95 text-sky-950',
      badge: 'bg-sky-200 text-sky-950',
      bar: 'bg-sky-600',
      indentClass: 'sm:ml-5',
    },
    {
      step: 1,
      count: stage1Count,
      title: isId ? 'Pengenalan & Mencoba' : 'Introduction & Trying',
      desc: isId ? 'Mengenal alat dasar dan mulai mencoba langkah awal misi.' : 'Getting familiar with tools and trying initial mission steps.',
      accent: 'border-amber-300 bg-amber-50/95 text-amber-950',
      badge: 'bg-amber-200 text-amber-950',
      bar: 'bg-amber-500',
      indentClass: 'sm:ml-0',
    }
  ];

  const totalValid = validObservations.length;
  container.innerHTML = totalValid === 0
    ? `<p class="text-xs text-forest-light py-3">${isId ? 'Tangga skill akan tampil setelah ada catatan observasi sesi hadir.' : 'Skill ladder will appear once attended session observations are recorded.'}</p>`
    : `<div class="relative pl-3 border-l-2 border-sand-300 space-y-2.5">
        ${stages.map(st => {
          const pct = Math.round((st.count / totalValid) * 100);
          return `
            <div class="relative ${st.indentClass} transition-all">
              <span class="hidden sm:block absolute -left-3 top-1/2 w-3 h-0.5 bg-sand-300" aria-hidden="true"></span>
              <div class="rounded-xl border p-2.5 shadow-2xs ${st.accent}">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <span class="w-5 h-5 rounded-md ${st.badge} text-[10px] font-extrabold flex items-center justify-center flex-shrink-0">${st.step}</span>
                    <span class="text-xs font-bold truncate">${escapeHTML(st.title)}</span>
                  </div>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${st.badge} flex-shrink-0">
                    ${st.count} ${isId ? 'Misi' : 'Missions'}
                  </span>
                </div>
                <p class="text-[11px] opacity-85 mt-1 leading-snug">${escapeHTML(st.desc)}</p>
                <div class="w-full h-1.5 bg-white/80 rounded-full overflow-hidden mt-1.5">
                  <div class="${st.bar} h-full rounded-full transition-all duration-500" style="width:${pct}%"></div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>`;
}

// ============================================================
// GEMINI AI OBSERVATION SUMMARY (CACHED IN DB & LOCALSTORAGE)
// ============================================================
function getGeminiApiKey() {
  if (typeof window !== 'undefined') {
    if (window.PLEGO_GEMINI_API_KEY) return String(window.PLEGO_GEMINI_API_KEY).trim();
    if (window.PLEGO_CONFIG && window.PLEGO_CONFIG.GEMINI_API_KEY) return String(window.PLEGO_CONFIG.GEMINI_API_KEY).trim();
  }
  return '';
}

function getAiSummaryEndpoint() {
  if (typeof window !== 'undefined' && window.PLEGO_CONFIG && window.PLEGO_CONFIG.AI_SUMMARY_ENDPOINT) {
    return String(window.PLEGO_CONFIG.AI_SUMMARY_ENDPOINT).trim();
  }
  if (
    typeof window !== 'undefined' &&
    window.location &&
    /^https?:$/i.test(window.location.protocol) &&
    !/^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname) &&
    !getGeminiApiKey()
  ) {
    return '/api/ai-summary';
  }
  return '';
}

function isCompleteAiSummary(text) {
  const cleaned = String(text || '').trim();
  return cleaned.length >= 30 && /[.!?]["'”’)]?$/.test(cleaned);
}

function getCachedStudentAiSummary(student, lang) {
  if (!student) return null;
  const dbText = lang === 'en' ? student.ai_summary_en : student.ai_summary_id;
  if (dbText && isCompleteAiSummary(dbText)) {
    return {
      text: String(dbText).trim(),
      updatedAt: student.ai_summary_updated_at || null,
      obsCount: typeof student.ai_summary_obs_count === 'number' ? student.ai_summary_obs_count : 0,
      source: 'db'
    };
  }
  try {
    localStorage.removeItem(`plego_ai_summary_${student.id}_${lang}`);
    const raw = localStorage.getItem(`plego_ai_summary_v2_${student.id}_${lang}`);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && isCompleteAiSummary(parsed.text)) {
        return { ...parsed, source: 'local' };
      }
    }
  } catch { }
  return null;
}

async function saveStudentAiSummary(student, lang, text, obsCount) {
  if (!student || !text) return;
  const nowIso = new Date().toISOString();
  if (lang === 'en') student.ai_summary_en = text;
  else student.ai_summary_id = text;
  student.ai_summary_updated_at = nowIso;
  student.ai_summary_obs_count = obsCount;

  try {
    localStorage.setItem(`plego_ai_summary_v2_${student.id}_${lang}`, JSON.stringify({
      text,
      updatedAt: nowIso,
      obsCount
    }));
  } catch { }

  if (typeof sb !== 'undefined' && sb && student.id && !String(student.id).startsWith('mock-')) {
    try {
      const payload = {
        ai_summary_updated_at: nowIso,
        ai_summary_obs_count: obsCount,
        ...(lang === 'en' ? { ai_summary_en: text } : { ai_summary_id: text })
      };
      await sb.from('students').update(payload).eq('id', student.id);
    } catch (err) {
      console.warn('[Supabase] AI summary save warning (run supabase/ai_summary_migration.sql if columns missing):', err);
    }
  }
}

const __aiSummaryInFlightKeys = new Set();
async function fetchWithTimeout(url, options = {}, timeoutMs = 12000) {
  if (typeof AbortController === 'undefined') {
    return fetch(url, options);
  }
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw new Error('Request timed out');
    }
    throw err;
  } finally {
    clearTimeout(timerId);
  }
}

function buildDeterministicObservationSummary(student, validObservations, lang = state.lang) {
  const isId = lang !== 'en';
  const childName = String(student?.name || (isId ? 'Ananda' : 'The student')).trim();
  const attended = (validObservations || []).filter(obs =>
    typeof classifyObservationAttendance === 'function' ? classifyObservationAttendance(obs) === 'hadir' : true
  );
  if (!attended.length) {
    return isId
      ? 'Belum ada catatan sesi hadir yang tersimpan untuk anak ini.'
      : 'No attended session observations recorded for this student yet.';
  }

  const missionTitles = [...new Set(attended.map(o => String(o.milestone || '').trim()).filter(Boolean))].slice(0, 3);
  const missionListText = missionTitles.join(', ');
  const latestNote = String(attended[0]?.anecdote || '').trim();
  const noteSnippet = latestNote && latestNote.length <= 160 ? latestNote : '';

  if (isId) {
    const s1 = missionListText
      ? `${childName} telah mengikuti ${attended.length} sesi pembelajaran hadir, termasuk aktivitas ${missionListText}.`
      : `${childName} telah mengikuti ${attended.length} sesi pembelajaran hadir bersama fasilitator.`;
    const s2 = noteSnippet
      ? `Catatan terbaru menunjukkan: ${noteSnippet.endsWith('.') ? noteSnippet : `${noteSnippet}.`}`
      : `${childName} aktif mengeksplorasi, mencoba langkah percobaan, dan menyelesaikan rangkaian kegiatan dengan tenang.`;
    return `${s1} ${s2}`;
  }

  const s1 = missionListText
    ? `${childName} has participated in ${attended.length} attended learning sessions, including ${missionListText}.`
    : `${childName} has participated in ${attended.length} attended learning sessions.`;
  const s2 = noteSnippet
    ? `Recent observation highlights: ${noteSnippet.endsWith('.') ? noteSnippet : `${noteSnippet}.`}`
    : `${childName} has been exploring hands-on concepts, trying out steps steadily, and completing guided activities.`;
  return `${s1} ${s2}`;
}

async function generateStudentAiSummary(student, validObservations) {
  const lang = state.lang === 'en' ? 'en' : 'id';
  const isId = lang === 'id';
  const apiKey = getGeminiApiKey();

  if (!validObservations || validObservations.length === 0) {
    return {
      text: isId
        ? 'Belum ada catatan sesi hadir yang dapat dirangkum untuk anak ini.'
        : 'There are no attended session observations to summarize for this child yet.',
      isPlaceholder: true
    };
  }

  const cached = getCachedStudentAiSummary(student, lang);
  if (cached && isCompleteAiSummary(cached.text) && cached.obsCount === validObservations.length) {
    return { text: cached.text, updatedAt: cached.updatedAt, cached: true };
  }

  if (!apiKey && !getAiSummaryEndpoint()) {
    return {
      text: isId
        ? 'Rangkuman AI belum diaktifkan pada konfigurasi environment. Tersedia ' + validObservations.length + ' catatan sesi hadir yang valid (entri izin & sakit dikecualikan).'
        : 'AI summary is not yet enabled in the environment configuration. ' + validObservations.length + ' valid attended session notes are available (excused & sick entries excluded).',
      needsConfig: true
    };
  }

  const stageLabel = (lvl) => {
    if (lvl === 'mastered') return isId ? 'Kolaborasi & Menyelesaikan Tugas' : 'Collaborating & Completing Tasks';
    if (lvl === 'developing') return isId ? 'Eksplorasi & Mengerjakan' : 'Exploring & Building';
    return isId ? 'Pengenalan & Mencoba' : 'Introduction & Trying';
  };

  // Strictly send ONLY valid/hadir sessions (izin & sakit excluded)
  const recordsText = validObservations
    .filter(obs => classifyObservationAttendance(obs) === 'hadir')
    .slice(0, 20)
    .map((obs, idx) => {
      const dateStr = obs.created_at ? new Date(obs.created_at).toLocaleDateString(isId ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : (obs.time || '');
      return `${idx + 1}. [${dateStr}] Misi: ${obs.milestone || '-'} | Tahap: ${stageLabel(obs.mastery_level)} | Catatan: ${obs.anecdote || '-'}`;
    })
    .join('\n');

  const promptText = isId
    ? `Anda adalah asisten pendidik plego STEM Future Skills. Buat rangkuman perkembangan belajar dan aktivitas misi siswa bernama "${student.name}" untuk orang tua berdasarkan catatan observasi sesi hadir berikut:\n\n${recordsText}\n\nAturan wajib:\n1. Tulis 2 hingga 3 kalimat lengkap yang natural, hangat, jelas, dan tuntas hingga tanda titik akhir (jangan berhenti di tengah kalimat).\n2. Sebutkan aktivitas/misi STEM nyata yang diikuti anak.\n3. JANGAN gunakan kata "menguasai" atau "mahir". Gunakan deskripsi proses belajar seperti mengenal, mencoba, mengeksplorasi, mengerjakan, berkolaborasi, atau menyelesaikan tugas.\n4. JANGAN gunakan emoji, bullet point, atau format markdown.`
    : `You are an educator assistant at plego STEM Future Skills. Write a natural, warm, clear, and objective learning progress summary for the parents of "${student.name}" based strictly on these attended session observations:\n\n${recordsText}\n\nMandatory rules:\n1. Write 2 to 3 complete sentences in English, ending with a proper period (never stop mid-sentence).\n2. Mention concrete STEM missions/activities the child participated in.\n3. DO NOT use ambiguous labels like "mastered", "expert", or "proficient". Describe observable steps such as trying, exploring, building, collaborating, and completing tasks.\n4. DO NOT use emojis, bullet points, or markdown formatting.`;

  const endpointUrl = getAiSummaryEndpoint();
  let cleaned = '';
  if (endpointUrl) {
    const res = await fetchWithTimeout(endpointUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        studentId: student.id,
        studentName: student.name,
        lang,
        prompt: promptText
      })
    }, 12000);
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData?.error?.message || `AI Endpoint HTTP ${res.status}`);
    }
    const data = await res.json();
    const rawText = data?.summary || data?.text || data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    cleaned = rawText.replace(/[*_`#]/g, '').trim();
  } else {
    const models = ['gemini-3.6-flash', 'gemini-3.5-flash', 'gemini-flash-lite-latest', 'gemini-3.8-flash'];
    const errors = [];
    for (const model of models) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptText }] }],
          generationConfig: { temperature: 0.4, maxOutputTokens: 2048 }
        })
      }, 12000);

      if (res.ok) {
        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts || [];
        const rawText = parts.map(p => p.text || '').join(' ').trim();
        cleaned = rawText.replace(/[*_`#]/g, '').trim();
        if (cleaned) break;
        errors.push(`${model}: empty response`);
      } else {
        const errData = await res.json().catch(() => ({}));
        const msg = errData?.error?.message || `HTTP ${res.status}`;
        errors.push(`${model} (${res.status}): ${msg}`);
        if (res.status !== 404 && res.status !== 503 && res.status !== 429) {
          throw new Error(`${model} (${res.status}): ${msg}`);
        }
      }
    }
    if (!cleaned && errors.length) {
      throw new Error(errors[0]);
    }
  }
  if (!cleaned) throw new Error('Empty response from AI summary service');

  await saveStudentAiSummary(student, lang, cleaned, validObservations.length);
  return { text: cleaned, updatedAt: new Date().toISOString(), cached: false };
}

function isGenericDriveHomeUrl(url) {
  const clean = String(url || '').trim();
  if (!clean) return true;
  return /^https?:\/\/drive\.google\.com\/?(?:drive\/(?:u\/\d+\/)?home\/?)?(?:\?.*)?$/i.test(clean);
}

function getLocalObsDriveLinksMap() {
  try {
    const raw = localStorage.getItem('plego_obs_drive_links');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function setLocalObsDriveLink(obsId, url) {
  if (!obsId) return;
  try {
    const map = getLocalObsDriveLinksMap();
    const clean = String(url || '').trim();
    if (clean) {
      map[obsId] = clean;
    } else {
      delete map[obsId];
    }
    localStorage.setItem('plego_obs_drive_links', JSON.stringify(map));
  } catch { }
}

function getMissionDriveUrl(obs) {
  if (!obs) return '';
  const localMap = getLocalObsDriveLinksMap();
  const localOverride = obs.id ? localMap[obs.id] : '';
  const candidates = [
    localOverride,
    obs.drive_view_url,
    obs.drive_photo_url,
    obs.drive_url,
    obs.drive_file_id ? `https://drive.google.com/file/d/${String(obs.drive_file_id).trim()}/view` : '',
  ];
  for (const raw of candidates) {
    const trimmed = String(raw || '').trim();
    if (trimmed.length > 5 && !isGenericDriveHomeUrl(trimmed)) {
      return trimmed;
    }
  }
  if (obs.milestone && state.curriculumData && state.curriculumData.length > 0) {
    const matched = state.curriculumData.find(u =>
      (obs.curriculum_unit_id && u.id === obs.curriculum_unit_id) ||
      (u.title_id && String(u.title_id).toLowerCase() === String(obs.milestone).toLowerCase()) ||
      (u.title_en && String(u.title_en).toLowerCase() === String(obs.milestone).toLowerCase())
    );
    const unitDrive = String(matched?.drive_photo_url || '').trim();
    if (unitDrive.length > 5 && !isGenericDriveHomeUrl(unitDrive)) {
      return unitDrive;
    }
  }
  return '';
}

function getMissionDriveStatus(obs, student) {
  const rawUrl = getMissionDriveUrl(obs, student);
  return {
    isExpired: false,
    hasDriveLink: Boolean(rawUrl),
    driveUrl: rawUrl,
    expiresAt: null,
    remainingDays: null,
  };
}

function renderMissionDriveActionHtml(driveStatus, lang = state.lang, compact = false) {
  const isId = lang !== 'en';
  const url = driveStatus?.driveUrl || '';
  if (!url) {
    if (compact) {
      return `
        <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sand-100 text-forest-light text-[10px] font-semibold border border-sand-200">
          <span>${isId ? 'Drive Belum Tersedia' : 'Drive Unavailable'}</span>
        </span>
      `;
    }
    return `
      <button type="button" disabled
        class="w-full py-2 px-3 rounded-xl bg-sand-100 text-forest-light font-semibold text-xs border border-sand-200 flex items-center justify-center gap-1.5 cursor-not-allowed opacity-80">
        <svg class="w-3.5 h-3.5 text-forest-light" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636a9 9 0 010 12.728M5.636 18.364a9 9 0 010-12.728M12 9v4m0 4h.01"/></svg>
        <span>${isId ? 'Link Google Drive Belum Tersedia' : 'Google Drive Link Unavailable'}</span>
      </button>
    `;
  }

  if (compact) {
    return `
      <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer"
        onclick="event.stopPropagation()"
        class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-800 text-[10px] font-bold border border-sky-200 transition">
        <svg class="w-3 h-3 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
        <span>Drive</span>
      </a>
    `;
  }
  return `
    <a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer"
      class="w-full py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-2xs transition flex items-center justify-center gap-1.5">
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
      <span>${isId ? 'Buka Dokumentasi Google Drive' : 'Open Google Drive Link'}</span>
    </a>
  `;
}

function fileToBase64Payload(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      const base64Data = commaIdx >= 0 ? result.slice(commaIdx + 1) : result;
      resolve({
        base64Data,
        mimeType: file.type || 'image/jpeg',
      });
    };
    reader.onerror = () => reject(reader.error || new Error('Failed to read file as base64'));
    reader.readAsDataURL(file);
  });
}

async function uploadMissionPhotoToDrive({ file, student, missionName, date }) {
  if (!file || !student) return null;
  try {
    const { base64Data, mimeType } = await fileToBase64Payload(file);
    const bodyPayload = {
      base64Data,
      mimeType,
      schoolName: student.schoolName && student.schoolName !== '—' ? student.schoolName : 'PLEGO STEM',
      className: student.className && student.className !== '—' ? student.className : 'General',
      studentName: student.name || 'Student',
      missionName: missionName || 'STEM Mission',
      date: date || new Date().toISOString().slice(0, 10),
    };

    const isLocalHost = typeof window !== 'undefined' && window.location && /^(localhost|127\.0\.0\.1)$/i.test(window.location.hostname);
    const configuredEndpoint = typeof window !== 'undefined' && window.PLEGO_CONFIG?.DRIVE_UPLOAD_ENDPOINT
      ? String(window.PLEGO_CONFIG.DRIVE_UPLOAD_ENDPOINT).trim()
      : '';

    let res = null;
    if (!isLocalHost || configuredEndpoint) {
      res = await fetch(configuredEndpoint || '/api/upload-drive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyPayload),
      });
    }

    if (!res || res.status === 404 || res.status === 405) {
      // Fallback for local static dev without Vercel serverless runtime
      const localScriptUrl = window.PLEGO_CONFIG?.GOOGLE_DRIVE_APPS_SCRIPT_URL ||
        'https://script.google.com/macros/s/AKfycbzmKvJe0iLV9xSg1oGK_93NfP3KfhyW1IH17VxHq7HKRi6UliYBzReYdnuh2TOK9IYK/exec';
      res = await fetch(localScriptUrl, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(bodyPayload),
      });
    }

    if (!res || !res.ok) {
      console.warn('[DriveUpload] Upload endpoint returned HTTP', res?.status);
      return null;
    }

    const data = await res.json().catch(() => ({}));
    const uploadedAt = data.drive_uploaded_at || new Date().toISOString();
    const expiresAt = data.drive_expires_at || new Date(new Date(uploadedAt).getTime() + 14 * 24 * 60 * 60 * 1000).toISOString();
    const fileId = data.drive_file_id || data.fileId || data.id || null;
    const viewUrl = data.drive_view_url || data.viewUrl || data.webViewLink || data.url || (fileId ? `https://drive.google.com/file/d/${fileId}/view` : null);

    if (!fileId && !viewUrl) return null;
    return {
      drive_file_id: fileId,
      drive_view_url: viewUrl,
      drive_uploaded_at: uploadedAt,
      drive_expires_at: expiresAt,
    };
  } catch (err) {
    console.warn('[DriveUpload] Non-fatal Drive upload warning:', err);
    return null;
  }
}

function renderParentHub() {
  const parentUser = state.currentUser?.role === 'parent';
  let students = parentUser ? state.students : state.allStudents;
  if (parentUser && (!students || students.length === 0) && state.currentUser) {
    let childName = (state.currentUser.name || '').replace(/^(mama|papa|ayah|bunda|ibu|bapak|umi|abi|orang\s*tua)\s+/i, '').trim() || 'Anak Plego';
    const fallbackStudent = {
      id: state.currentUser.childStudentIds?.[0] || state.currentUser.id || 'child-default',
      name: childName,
      nickname: childName.split(' ')[0],
      age: '—',
      classId: null,
      className: 'Kelas Future Skill',
      schoolName: 'Sekolah Mitra Plego',
      lastObsDays: 0,
      needsAttention: false,
      _fromDB: true,
    };
    state.students = [fallbackStudent];
    state.allStudents = [fallbackStudent];
    students = state.students;
  }
  const student = students.find(item => item.id === state.previewStudentId) || students[0];
  if (student) state.previewStudentId = student.id;
  const picker = document.getElementById('parent-preview-student');
  picker.innerHTML = students.map(item =>
    `<option value="${escapeHTML(item.id)}">${escapeHTML(item.name)}</option>`
  ).join('');
  picker.value = student?.id || '';
  enhanceSearchableSelect(picker);
  const pickerWrap = document.getElementById('parent-preview-picker-wrap');
  const showPicker = !parentUser || students.length > 1;
  pickerWrap.classList.toggle('hidden', !showPicker);
  pickerWrap.classList.toggle('md:flex', showPicker);
  const studentUuid = resolveStudentUuid(student ? student.id : null);
  const allStudentObservations = state.databaseObservations
    .filter(observation => student && (observation.student_id === student.id || observation.student_id === studentUuid))
    .sort((left, right) => new Date(right.created_at || 0) - new Date(left.created_at || 0));

  // Filter out any mission / observation with "izin" status
  const observations = allStudentObservations.filter(obs => !isObservationExcused(obs));

  const title = document.getElementById('parent-student-name');
  const avatar = document.getElementById('parent-student-avatar');
  const classLabel = document.getElementById('parent-class-label');
  const portfolioBadge = document.getElementById('parent-student-badge');
  const narrative = document.getElementById('parent-narrative-text');
  const count = document.getElementById('parent-observation-count');
  const masteryCount = document.getElementById('parent-mastery-count');

  title.textContent = student?.name || (state.lang === 'id' ? 'Profil anak belum ditemukan' : 'Student profile not found');
  avatar.textContent = student
    ? student.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()
    : '—';
  classLabel.textContent = student
    ? `${student.className} · ${student.schoolName}`
    : (state.lang === 'id' ? 'Anak belum terhubung ke akun orang tua di database.' : 'No child is linked to this parent account in the database.');
  portfolioBadge.textContent = state.lang === 'id' ? 'Portofolio anak' : 'Child portfolio';
  const classStat = document.getElementById('parent-stat-class');
  classStat.textContent = student?.className || '—';
  classStat.title = student ? `${student.className} · ${student.schoolName}` : '';

  const isId = state.lang !== 'en';
  const activeLang = state.lang === 'en' ? 'en' : 'id';
  const aiEyebrow = document.getElementById('parent-ai-eyebrow');
  const aiTitle = document.getElementById('parent-ai-title');
  const aiMeta = document.getElementById('parent-ai-summary-meta');
  const aiStatus = document.getElementById('parent-ai-summary-status');
  if (aiEyebrow) aiEyebrow.textContent = isId ? 'Rangkuman Otomatis Sesi Hadir' : 'Automated Summary (Attended Sessions)';
  if (aiTitle) aiTitle.textContent = isId ? 'Rangkuman Perkembangan (AI)' : 'Learning Progress Summary (AI)';
  if (aiStatus) {
    aiStatus.classList.add('hidden');
    aiStatus.textContent = '';
  }

  const cachedAi = getCachedStudentAiSummary(student, activeLang);
  const needsAiUpdate = observations.length > 0 && (
    !cachedAi ||
    !isCompleteAiSummary(cachedAi.text) ||
    cachedAi.obsCount !== observations.length
  );

  if (cachedAi && isCompleteAiSummary(cachedAi.text) && !needsAiUpdate) {
    narrative.textContent = cachedAi.text;
    if (aiMeta) {
      const dt = cachedAi.updatedAt ? new Date(cachedAi.updatedAt).toLocaleDateString(isId ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short' }) : '';
      aiMeta.textContent = dt ? `${isId ? 'Diperbarui' : 'Updated'} ${dt}` : (isId ? 'Tersimpan' : 'Cached');
    }
  } else {
    if (aiMeta) aiMeta.textContent = isId ? `${observations.length} Sesi Hadir` : `${observations.length} Attended`;
    if (observations.length === 0) {
      narrative.textContent = isId
        ? 'Belum ada catatan sesi hadir yang tersimpan untuk anak ini.'
        : 'No attended session observations recorded for this student yet.';
    } else if (getGeminiApiKey() || getAiSummaryEndpoint()) {
      const flightKey = `${student?.id || 'unknown'}_${activeLang}_${observations.length}`;
      narrative.textContent = (cachedAi && cachedAi.text)
        ? cachedAi.text
        : (isId ? 'Menyusun rangkuman perkembangan dengan Gemini AI...' : 'Generating learning summary with Gemini AI...');
      if (!__aiSummaryInFlightKeys.has(flightKey)) {
        __aiSummaryInFlightKeys.add(flightKey);
        generateStudentAiSummary(student, observations).then(res => {
          const el = document.getElementById('parent-narrative-text');
          if (el && res?.text) el.textContent = res.text;
          const metaEl = document.getElementById('parent-ai-summary-meta');
          if (metaEl && res?.updatedAt) {
            const dt = new Date(res.updatedAt).toLocaleDateString(isId ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short' });
            metaEl.textContent = `${isId ? 'Diperbarui' : 'Updated'} ${dt}`;
          }
          const stEl = document.getElementById('parent-ai-summary-status');
          if (stEl) {
            stEl.classList.add('hidden');
            stEl.textContent = '';
          }
        }).catch(err => {
          console.warn('[Gemini AI] auto-summary fallback triggered:', err);
          const el = document.getElementById('parent-narrative-text');
          if (el && (!cachedAi || !cachedAi.text)) {
            el.textContent = buildDeterministicObservationSummary(student, observations, activeLang);
          }
          const metaEl = document.getElementById('parent-ai-summary-meta');
          if (metaEl) {
            metaEl.textContent = isId ? `Ringkasan Otomatis · ${observations.length} Sesi` : `Auto Summary · ${observations.length} Sessions`;
          }
          const stEl = document.getElementById('parent-ai-summary-status');
          if (stEl) {
            stEl.classList.remove('hidden');
            stEl.textContent = isId
              ? `Disusun otomatis dari ${observations.length} catatan observasi hadir (layanan AI sedang tidak tersedia: ${err.message || 'timeout'}).`
              : `Compiled automatically from ${observations.length} attended observations (AI service unavailable: ${err.message || 'timeout'}).`;
          }
        }).finally(() => {
          __aiSummaryInFlightKeys.delete(flightKey);
        });
      }
    } else {
      narrative.textContent = buildDeterministicObservationSummary(student, observations, activeLang);
      if (aiMeta) {
        aiMeta.textContent = isId ? `Ringkasan Otomatis · ${observations.length} Sesi` : `Auto Summary · ${observations.length} Sessions`;
      }
      if (aiStatus) {
        aiStatus.classList.remove('hidden');
        aiStatus.textContent = isId
          ? `Disusun otomatis dari ${observations.length} catatan observasi sesi hadir.`
          : `Compiled automatically from ${observations.length} attended session observations.`;
      }
    }
  }
  count.textContent = String(observations.length);

  const completedMissions = observations.filter(observation => observation.mastery_level === 'mastered').length;
  document.getElementById('parent-stat-mastered').textContent = String(completedMissions);
  masteryCount.textContent = `${completedMissions} ${isId ? 'misi kolaborasi & tuntas' : 'completed & collaborative missions'}`;
  document.getElementById('parent-plant-title').textContent =
    `${isId ? 'Tanaman Belajar' : 'Learning Garden'}${student ? ` · ${student.name}` : ''}`;

  renderParentAttendanceRing(allStudentObservations);
  renderParentSkillLadder(observations);

  const observationFeed = document.getElementById('parent-observation-feed');
  const validObservations = observations;
  observationFeed.innerHTML = validObservations.length
    ? validObservations.slice(0, 5).map(observation => {
      const createdAt = observation.created_at ? new Date(observation.created_at) : null;
      const timestamp = createdAt && !Number.isNaN(createdAt.getTime())
        ? createdAt.toLocaleDateString(state.lang === 'id' ? 'id-ID' : 'en-US', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })
        : observation.time || (state.lang === 'id' ? 'Waktu tidak tersedia' : 'Date unavailable');
      const domain = getDomainColor(observation.domain);
      return `<article class="parent-observation-entry">
            <span class="parent-observation-marker" aria-hidden="true"></span>
            <div class="parent-observation-entry-content">
              <div class="parent-observation-entry-meta">
                <span>${escapeHTML(timestamp)}</span>
                <span class="parent-observation-domain ${domain.bgLight} ${domain.textColor}">${domain.label}</span>
              </div>
              <h3>${escapeHTML(observation.milestone || (state.lang === 'id' ? 'Catatan perkembangan' : 'Progress note'))}</h3>
              <p>${escapeHTML(observation.anecdote || '')}</p>
            </div>
            <span class="parent-observation-level">${getMasteryLabel(observation.mastery_level)}</span>
          </article>`;
    }).join('')
    : `<p class="parent-observation-empty">${state.lang === 'id'
      ? 'Catatan perjalanan belajar akan tampil di sini setelah pendidik menyimpan observasi.'
      : 'Learning journey notes will appear here after an educator saves an observation.'}</p>`;

  const progressContent = document.getElementById('parent-progress-content');
  const masteryLevels = ['not_observed', 'emerging', 'developing', 'mastered'];
  const masteryColors = ['bg-sand-300', 'bg-sunshine', 'bg-sky', 'bg-sage'];
  const masteryLabels = {
    not_observed: t('level.none'),
    emerging: t('level.emerging'),
    developing: t('level.developing'),
    mastered: t('level.mastered'),
  };
  progressContent.innerHTML = observations.length
    ? masteryLevels.map((level, index) => {
      const value = observations.filter(observation => observation.mastery_level === level).length;
      const percent = Math.round(value / observations.length * 100);
      return `<div>
            <div class="flex justify-between text-xs font-bold mb-1">
              <span class="text-forest">${escapeHTML(masteryLabels[level])}</span>
              <span class="text-forest-light">${value} / ${observations.length}</span>
            </div>
            <div class="w-full bg-sand-200 rounded-full h-3 overflow-hidden" role="progressbar" aria-valuenow="${percent}" aria-valuemin="0" aria-valuemax="100">
              <div class="${masteryColors[index]} h-full rounded-full transition-all duration-500" style="width:${percent}%"></div>
            </div>
          </div>`;
    }).join('')
    : `<p class="text-xs text-forest-light">${state.lang === 'id'
      ? 'Ringkasan capaian muncul setelah observasi tersimpan di database.'
      : 'Progress appears after observations are saved to the database.'}</p>`;

  // Trigger background photo signing if any observation has photo_path but not yet photo_signed_url
  if (state.showDocumentationPhotos && observations.some(obs => obs.photo_path && !obs.photo_signed_url)) {
    if (typeof signObservationPhotos === 'function') {
      signObservationPhotos(observations).then(() => {
        renderParentPhotoFeed(observations);
      }).catch(() => { });
    }
  }

  renderParentPhotoFeed(observations);
}

async function simulatePhotoAccessPayment(studentId, newStatus) {
  const targetStatus = Boolean(newStatus);
  const nowIso = targetStatus ? new Date().toISOString() : null;

  // When activating photo access, automatically turn ON photo mode so photos appear immediately
  if (targetStatus) {
    state.showDocumentationPhotos = true;
    updatePhotoToggleUI();
  }

  // 1. Update active student in state
  let targetStudent = (state.allStudents || []).find(s => s.id === studentId);
  if (!targetStudent && state.students) {
    targetStudent = state.students.find(s => s.id === studentId);
  }
  if (targetStudent) {
    targetStudent.has_photo_access = targetStatus;
    targetStudent.photo_access_paid_at = nowIso;
  }
  if (state.students) {
    const sInArray = state.students.find(s => s.id === studentId);
    if (sInArray) {
      sInArray.has_photo_access = targetStatus;
      sInArray.photo_access_paid_at = nowIso;
    }
  }

  // 2. Update currentUser if parent
  if (state.currentUser && state.currentUser.role === 'parent') {
    state.currentUser.has_photo_access = targetStatus;
    state.currentUser.photo_access_paid_at = nowIso;
  }

  // 3. Update parents in memory
  if (state.parents) {
    state.parents.forEach(p => {
      if (p.student_id === studentId || p.students?.id === studentId || (state.currentUser?.role === 'parent' && p.id === state.currentUser.id)) {
        p.has_photo_access = targetStatus;
        p.photo_access_paid_at = nowIso;
        if (p.students) {
          p.students.has_photo_access = targetStatus;
          p.students.photo_access_paid_at = nowIso;
        }
      }
    });
  }

  // 4. Update Supabase if available
  if (typeof sb !== 'undefined' && sb) {
    try {
      if (studentId && !studentId.startsWith('mock-')) {
        await sb.from('students').update({
          has_photo_access: targetStatus,
          photo_access_paid_at: nowIso,
        }).eq('id', studentId);
      }
      const parentToUpdate = (state.parents || []).find(p => p.student_id === studentId || (state.currentUser?.role === 'parent' && p.id === state.currentUser.id));
      if (parentToUpdate && parentToUpdate.id && !parentToUpdate.id.startsWith('mock-')) {
        await sb.from('parents').update({
          has_photo_access: targetStatus,
          photo_access_paid_at: nowIso,
        }).eq('id', parentToUpdate.id);
      }
    } catch (e) {
      console.warn('[Supabase] photo access simulation sync warning:', e);
    }
  }

  showToast(
    state.lang === 'id'
      ? (targetStatus ? 'Simulasi Berhasil: Paket Akses Foto Permanen AKTIF.' : 'Simulasi Berhasil: Status paket foto direset (Belum Bayar).')
      : (targetStatus ? 'Simulation Success: Permanent Photo Access is now ACTIVE.' : 'Simulation Success: Photo access status reset (Unpaid).'),
    '✓'
  );

  // Background signing on simulation activation
  if (targetStatus && typeof signObservationPhotos === 'function' && Array.isArray(state.databaseObservations) && state.databaseObservations.length > 0) {
    signObservationPhotos(state.databaseObservations, true).then(() => {
      applyDatabaseObservations();
      if (state.currentView === 'parentHub') renderParentHub();
      if (state.currentView === 'studentReport') renderStudentReportContent();
    }).catch(() => { });
  }

  if (state.currentView === 'parentHub') {
    renderParentHub();
  }
  if (state.currentView === 'parents' || document.getElementById('parents-grid')) {
    renderParents();
  }
}
window.simulatePhotoAccessPayment = simulatePhotoAccessPayment;

function openPreviewObsDriveEdit(obsId) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) return;
  state.editingPreviewDriveObsId = obsId;
  if (typeof renderParentHub === 'function') renderParentHub();
  setTimeout(() => {
    const input = document.getElementById(`preview-drive-input-${obsId}`);
    if (input) {
      input.focus();
      input.select();
    }
  }, 30);
}
window.openPreviewObsDriveEdit = openPreviewObsDriveEdit;

function cancelPreviewObsDriveEdit() {
  state.editingPreviewDriveObsId = null;
  if (typeof renderParentHub === 'function') renderParentHub();
}
window.cancelPreviewObsDriveEdit = cancelPreviewObsDriveEdit;

async function savePreviewObsDriveLink(obsId) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses edit ditolak.' : 'Permission denied.', '⚠️');
    return;
  }
  const input = document.getElementById(`preview-drive-input-${obsId}`);
  const rawUrl = (input?.value || '').trim();
  if (!rawUrl) {
    showToast(state.lang === 'id'
      ? 'Masukkan link Google Drive terlebih dahulu sebelum menyimpan.'
      : 'Please enter a Google Drive link before saving.', '⚠️');
    return;
  }
  if (!isValidHttpUrl(rawUrl)) {
    showToast(state.lang === 'id'
      ? 'Masukkan link Google Drive / URL yang valid (diawali https://).'
      : 'Please enter a valid Google Drive URL (starting with https://).', '⚠️');
    return;
  }

  const cleanUrl = rawUrl || null;
  if (typeof setLocalObsDriveLink === 'function') {
    setLocalObsDriveLink(obsId, cleanUrl);
  }
  const dbObs = (state.databaseObservations || []).find(o => o.id === obsId);
  if (dbObs) {
    dbObs.drive_photo_url = cleanUrl || '';
    dbObs.drive_view_url = cleanUrl || '';
  }

  if (typeof sb !== 'undefined' && sb && obsId && !String(obsId).startsWith('mock-')) {
    try {
      let { error } = await sb
        .from('observations')
        .update({ drive_photo_url: cleanUrl, drive_view_url: cleanUrl })
        .eq('id', obsId);
      if (error && (error.code === '42703' || /drive_view_url/i.test(String(error.message || '')))) {
        await sb.from('observations').update({ drive_photo_url: cleanUrl }).eq('id', obsId);
      }
    } catch (err) {
      console.warn('[PreviewDriveEdit] Supabase update fallback to local state:', err);
    }
  }

  state.editingPreviewDriveObsId = null;
  if (typeof applyDatabaseObservations === 'function') applyDatabaseObservations();
  if (typeof renderParentHub === 'function') renderParentHub();
  if (typeof renderObservations === 'function') renderObservations();
  showToast(state.lang === 'id' ? 'Link Google Drive berhasil diperbarui.' : 'Google Drive link updated.', '✓');
}
window.savePreviewObsDriveLink = savePreviewObsDriveLink;

function renderParentPhotoFeed(observations) {
  const feed = document.getElementById('parent-photo-feed');
  if (!feed) return;

  const canEditPreviewDrive = ['admin', 'teacher'].includes(state.currentUser?.role);
  const currentStudent = (state.currentUser?.role === 'parent' ? state.students : state.allStudents)?.find(s => s.id === state.previewStudentId) || state.students?.[0] || state.allStudents?.[0];

  // Filter out any observations with "izin" or "sakit" status defensively
  const validMissions = (observations || []).filter(obs => !isObservationExcused(obs));

  const holidayProgramsHtml = renderHolidayProgramsSectionHtml();
  const holidaySectionEl = document.getElementById('parent-holiday-programs-section');
  if (holidaySectionEl) {
    holidaySectionEl.innerHTML = holidayProgramsHtml;
  }

  const missionSectionHtml = validMissions.length ? `
    <div class="col-span-full pt-3 border-t border-sand-200/80">
      <div class="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
        <div>
          <h3 class="font-heading font-bold text-forest text-sm sm:text-base">
            ${state.lang === 'id' ? 'Daftar Misi & Akses Google Drive Per Aktivitas' : 'Mission List & Per-Activity Google Drive Access'}
          </h3>
          <p class="text-xs text-forest-light mt-0.5">
            ${state.lang === 'id' ? 'Buka tautan Google Drive dokumentasi untuk setiap misi yang telah dilaksanakan.' : 'Open the Google Drive documentation link for each completed mission.'}
          </p>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-2.5 py-1 rounded-full bg-sand-200/80 text-forest font-bold text-[11px] flex-shrink-0">
            ${state.lang === 'id' ? `${validMissions.length} Misi` : `${validMissions.length} Missions`}
          </span>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        ${validMissions.map(obs => {
          const missionTitle = obs.milestone || (state.lang === 'id' ? 'Momen Pembelajaran' : 'Learning Moment');
          const createdAt = obs.created_at ? new Date(obs.created_at) : null;
          const timestamp = createdAt && !Number.isNaN(createdAt.getTime())
            ? createdAt.toLocaleDateString(state.lang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })
            : (obs.time || '');
          const missionDriveStatus = getMissionDriveStatus(obs, currentStudent);
          const domain = getDomainColor(obs.domain);

          return `
            <div class="p-3.5 rounded-2xl bg-white border border-sand-200/90 shadow-2xs hover:border-sage/50 hover:shadow-sm transition flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${domain.bgLight} ${domain.textColor}">
                    ${escapeHTML(domain.label)}
                  </span>
                  <span class="text-[11px] text-forest-light font-medium">
                    ${escapeHTML(timestamp)}
                  </span>
                </div>

                <h4 class="font-heading font-bold text-forest text-xs sm:text-sm leading-snug line-clamp-1" title="${escapeHTML(missionTitle)}">
                  ${escapeHTML(missionTitle)}
                </h4>
                <p class="text-xs text-forest-light mt-1 line-clamp-2 leading-relaxed">
                  ${escapeHTML(obs.anecdote || (state.lang === 'id' ? 'Aktivitas pembelajaran selesai tercatat.' : 'Learning activity recorded.'))}
                </p>
              </div>

              <div class="pt-2 border-t border-sand-200/70 space-y-2">
                ${renderMissionDriveActionHtml(missionDriveStatus, state.lang, false)}
                ${canEditPreviewDrive ? (state.editingPreviewDriveObsId === obs.id ? `
                  <div class="p-2.5 rounded-xl bg-sky-50/80 border border-sky-200 space-y-2">
                    <label for="preview-drive-input-${escapeHTML(obs.id)}" class="block text-[10px] font-bold text-forest">
                      ${state.lang === 'id' ? 'Tempelkan Link Google Drive:' : 'Paste Google Drive Link:'}
                    </label>
                    <input type="url" id="preview-drive-input-${escapeHTML(obs.id)}"
                      value="${escapeHTML(missionDriveStatus.driveUrl || '')}"
                      onkeydown="if (event.key === 'Enter') { event.preventDefault(); savePreviewObsDriveLink('${escapeHTML(obs.id)}'); } else if (event.key === 'Escape') { event.preventDefault(); cancelPreviewObsDriveEdit(); }"
                      placeholder="https://drive.google.com/drive/folders/... atau /file/d/..."
                      class="w-full text-[11px] px-2.5 py-1.5 rounded-lg bg-white border border-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-500 text-forest">
                    <div class="flex items-center gap-1.5">
                      <button type="button" onclick="savePreviewObsDriveLink('${escapeHTML(obs.id)}')"
                        class="flex-1 py-1.5 px-2.5 rounded-lg !bg-sky-600 hover:!bg-sky-700 !text-white !border !border-sky-700 text-[11px] font-bold shadow-2xs transition">
                        ${state.lang === 'id' ? 'Simpan Link' : 'Save Link'}
                      </button>
                      <button type="button" onclick="cancelPreviewObsDriveEdit()"
                        class="py-1.5 px-2.5 rounded-lg !bg-white hover:!bg-sand-100 !text-forest !border !border-sand-300 text-[11px] font-bold transition">
                        ${state.lang === 'id' ? 'Batal' : 'Cancel'}
                      </button>
                    </div>
                  </div>
                ` : `
                  <button type="button" onclick="openPreviewObsDriveEdit('${escapeHTML(obs.id)}')"
                    class="w-full py-1.5 px-3 rounded-xl bg-sand-50 hover:bg-sky-50 text-forest-light hover:text-sky-800 border border-sand-200 hover:border-sky-200 text-[11px] font-bold transition flex items-center justify-center gap-1.5">
                    <span>${missionDriveStatus.driveUrl
                      ? (state.lang === 'id' ? 'Edit Link Google Drive' : 'Edit Google Drive Link')
                      : (state.lang === 'id' ? 'Isi Link Google Drive' : 'Add Google Drive Link')}</span>
                  </button>
                `) : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  ` : `
    <div class="col-span-full mt-2 p-6 text-center bg-sand-50 rounded-2xl border border-dashed border-sand-300">
      <p class="text-xs text-forest-light">${state.lang === 'id' ? 'Belum ada misi pembelajaran yang tersimpan untuk anak ini.' : 'No learning missions recorded for this child yet.'}</p>
    </div>
  `;

  feed.innerHTML = holidaySectionEl ? missionSectionHtml : (holidayProgramsHtml + missionSectionHtml);

  feed.querySelectorAll('[data-parent-photo]').forEach(button => {
    button.addEventListener('click', () => {
      openPhotoModal(
        button.dataset.parentPhoto,
        button.dataset.photoTitle,
        button.dataset.photoCaption,
        button.dataset.photoMeta
      );
    });
  });

  const activity = state.curriculumData.find(item => state.scheduleItems.some(schedule =>
    schedule.curriculumUnitId === item.id
  )) || state.curriculumData[0];
  document.getElementById('parent-home-activity-title').textContent = activity
    ? bText(activity, 'title') || (state.lang === 'id' ? 'Judul belum tersedia' : 'Title not provided')
    : (state.lang === 'id' ? 'Belum ada aktivitas dari kurikulum database' : 'No database curriculum activity available');
  document.getElementById('parent-home-activity-desc').textContent = activity
    ? bText(activity, 'elo') || (state.lang === 'id' ? 'Capaian pembelajaran belum tersedia.' : 'No learning outcome listed.')
    : '';
  document.getElementById('parent-home-activity-materials').textContent = activity?.tools || '';

  void loadMessageConversation('parent');

  const progressTitle = document.querySelector('#view-parentHub [data-i18n="parent.domainProgress"]');
  if (progressTitle) {
    progressTitle.textContent = state.lang === 'id' ? 'Ringkasan Tingkat Observasi' : 'Observation Mastery Summary';
  }
  const masteryScale = document.querySelector('#view-parentHub [data-i18n="parent.masteryScale"]');
  if (masteryScale) {
    masteryScale.textContent = state.lang === 'id'
      ? 'Berdasarkan catatan yang tersimpan'
      : 'Based on saved observation records';
  }
}

function printParentPortfolio() {
  document.body.classList.add('printing-parent-portfolio');
  window.addEventListener('afterprint', () => {
    document.body.classList.remove('printing-parent-portfolio');
  }, { once: true });
  window.print();
}

let currentPhotoZoom = 1.0;
let currentPhotoRotation = 0;

function setPhotoTransform() {
  const img = document.getElementById('modal-photo-img');
  const label = document.getElementById('modal-photo-zoom-level');
  if (img) {
    img.style.transform = `scale(${currentPhotoZoom}) rotate(${currentPhotoRotation}deg)`;
    img.classList.toggle('cursor-zoom-out', currentPhotoZoom > 1.05);
    img.classList.toggle('cursor-zoom-in', currentPhotoZoom <= 1.05);
  }
  if (label) {
    label.textContent = `${Math.round(currentPhotoZoom * 100)}%`;
  }
}

function openPhotoModal(imgUrl, title = '', caption = '', meta = '') {
  const safeUrl = safeHttpsUrl(imgUrl);
  if (!safeUrl) {
    showToast(state.lang === 'id' ? 'URL foto tidak aman atau tidak valid.' : 'The photo URL is invalid or unsafe.', '⚠️');
    return;
  }

  state.currentViewingPhotoUrl = safeUrl;
  currentPhotoZoom = 1.0;
  currentPhotoRotation = 0;

  const imgEl = document.getElementById('modal-photo-img');
  if (imgEl) {
    imgEl.src = safeUrl;
    imgEl.style.transform = 'scale(1) rotate(0deg)';
    imgEl.classList.remove('cursor-zoom-out');
    imgEl.classList.add('cursor-zoom-in');
  }

  const label = document.getElementById('modal-photo-zoom-level');
  if (label) {
    label.textContent = '100%';
  }

  const titleEl = document.getElementById('modal-photo-title');
  if (titleEl) {
    titleEl.textContent = title || (state.lang === 'id' ? 'Dokumentasi Pembelajaran STEM' : 'STEM Learning Documentation');
  }

  const metaEl = document.getElementById('modal-photo-meta');
  if (metaEl) {
    metaEl.textContent = meta || (state.lang === 'id' ? 'Foto Observasi Siswa' : 'Student Observation Photo');
  }

  const captionEl = document.getElementById('modal-photo-caption');
  if (captionEl) {
    captionEl.textContent = caption || (state.lang === 'id' ? 'Catatan refleksi pengamatan observasi tutor.' : 'Observation reflection note.');
  }

  openModal('modal-photo');
}

function setPhotoZoom(scale) {
  currentPhotoZoom = Math.min(3.0, Math.max(0.5, Math.round(scale * 100) / 100));
  setPhotoTransform();
}

function zoomPhoto(delta) {
  setPhotoZoom(currentPhotoZoom + delta);
}

function rotatePhoto(deg = 90) {
  currentPhotoRotation = (currentPhotoRotation + deg) % 360;
  setPhotoTransform();
}

function resetPhotoZoom() {
  currentPhotoZoom = 1.0;
  currentPhotoRotation = 0;
  setPhotoTransform();
}

function togglePhotoZoomClick() {
  if (currentPhotoZoom > 1.05) {
    resetPhotoZoom();
  } else {
    setPhotoZoom(1.6);
  }
}

function togglePhotoFullscreen() {
  const container = document.getElementById('modal-photo-container') || document.getElementById('modal-photo');
  if (!document.fullscreenElement) {
    if (container.requestFullscreen) {
      container.requestFullscreen();
    } else if (container.webkitRequestFullscreen) {
      container.webkitRequestFullscreen();
    } else if (container.msRequestFullscreen) {
      container.msRequestFullscreen();
    }
    const icon = document.getElementById('photo-fullscreen-icon');
    const text = document.getElementById('photo-fullscreen-text');
    if (icon) icon.textContent = '✕';
    if (text) text.textContent = state.lang === 'id' ? 'Keluar' : 'Exit';
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
    const icon = document.getElementById('photo-fullscreen-icon');
    const text = document.getElementById('photo-fullscreen-text');
    if (icon) icon.textContent = '⛶';
    if (text) text.textContent = state.lang === 'id' ? 'Layar Penuh' : 'Fullscreen';
  }
}

async function downloadCurrentPhoto() {
  const url = state.currentViewingPhotoUrl;
  if (!url) return;
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const blobUrl = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = blobUrl;
    a.download = `dokumentasi-plego-${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(blobUrl);
    document.body.removeChild(a);
    showToast(state.lang === 'id' ? 'Foto berhasil diunduh!' : 'Photo downloaded successfully!', '📥');
  } catch (err) {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.download = `dokumentasi-plego-${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

/* =====================================================================
   7. UTILITY & HELPERS
   ===================================================================== */
function getDomainColor(domain) {
  switch (domain) {
    case 'science': return { bg: 'bg-sky', bgLight: 'bg-sky-light', textColor: 'text-sky', label: state.lang === 'id' ? '🔬 Sains' : '🔬 Science' };
    case 'technology': return { bg: 'bg-violet', bgLight: 'bg-violet-light', textColor: 'text-violet', label: state.lang === 'id' ? '💻 Teknologi' : '💻 Technology' };
    case 'engineering': return { bg: 'bg-terracotta', bgLight: 'bg-terracotta-light', textColor: 'text-terracotta', label: state.lang === 'id' ? '⚙️ Rekayasa' : '⚙️ Engineering' };
    case 'math': return { bg: 'bg-sunshine', bgLight: 'bg-sunshine-light', textColor: 'text-sunshine-dark', label: state.lang === 'id' ? '📐 Matematika' : '📐 Math' };
    default: return { bg: 'bg-sage', bgLight: 'bg-sage-50', textColor: 'text-sage', label: state.lang === 'id' ? '🧭 Kehidupan Praktis' : '🧭 Practical Life' };
  }
}

function getBloomBadge(bloom) {
  if ((bloom || '').includes('Remembering')) return { bg: 'bg-sky-light', text: 'text-sky-dark' };
  if ((bloom || '').includes('Understanding')) return { bg: 'bg-sage-100', text: 'text-sage-700' };
  if ((bloom || '').includes('Applying')) return { bg: 'bg-sunshine-light', text: 'text-sunshine-dark' };
  if ((bloom || '').includes('Analyzing')) return { bg: 'bg-violet-light', text: 'text-violet' };
  return { bg: 'bg-terracotta-light', text: 'text-terracotta' };
}

function getBloomLabel(bloom) {
  if (state.lang === 'en') return bloom || '';
  const translations = {
    Remembering: 'Mengingat',
    Understanding: 'Memahami',
    Applying: 'Menerapkan',
    Analyzing: 'Menganalisis',
    Creating: 'Mencipta',
  };
  return translations[bloom] || bloom || '';
}

function getMasteryLabel(level) {
  switch (level) {
    case 'not_observed': return t('level.none');
    case 'emerging': return t('level.emerging');
    case 'developing': return t('level.developing');
    case 'mastered': return t('level.mastered');
  }
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (document.body) document.body.style.overflow = 'hidden';
    if (document.documentElement) document.documentElement.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    const anyOpen = typeof document.querySelector === 'function'
      ? document.querySelector('.fixed.inset-0.flex')
      : null;
    if (!anyOpen) {
      if (document.body) document.body.style.overflow = '';
      if (document.documentElement) document.documentElement.style.overflow = '';
    }
  }
}

function initGlobalModalInteractions() {
  if (typeof window !== 'undefined' && window.__globalModalListenersBound) return;
  if (typeof window !== 'undefined') window.__globalModalListenersBound = true;
  if (typeof document === 'undefined' || typeof document.addEventListener !== 'function') return;

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!target || !target.classList) return;
    if (target.id && target.classList.contains('fixed') && target.classList.contains('inset-0') && target.classList.contains('flex')) {
      closeModal(target.id);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openModals = typeof document.querySelectorAll === 'function'
      ? [...document.querySelectorAll('.fixed.inset-0.flex[id]')]
      : [];
    const topModal = openModals[openModals.length - 1];
    if (topModal && topModal.id) {
      closeModal(topModal.id);
    }
  });
}

function showToast(message, icon = '✨') {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = message;
  document.getElementById('toast-icon').textContent = icon;
  toast.classList.remove('translate-y-12', 'opacity-0');
  toast.classList.add('translate-y-0', 'opacity-100');
  setTimeout(() => {
    toast.classList.add('translate-y-12', 'opacity-0');
    toast.classList.remove('translate-y-0', 'opacity-100');
  }, 3000);
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    ['modal-activity', 'modal-observation', 'modal-photo', 'modal-add-curriculum', 'modal-schedule-lesson', 'modal-add-student', 'modal-add-tutor', 'modal-add-admin'].forEach(closeModal);
    document.getElementById('profile-dropdown')?.classList.add('hidden');
  }
});

/* =====================================================================
   7. STUDENT REPORT / JURNAL BELAJAR EKSTRAKURIKULER (BILINGUAL & DYNAMIC)
   ===================================================================== */

const SEMESTER_PRESETS = [
  { id: 'Semester Gasal 2026/2027', label_id: 'Semester Gasal 2026/2027', label_en: 'Odd Semester 2026/2027' },
  { id: 'Semester Genap 2026/2027', label_id: 'Semester Genap 2026/2027', label_en: 'Even Semester 2026/2027' },
  { id: 'Semester Gasal 2025/2026', label_id: 'Semester Gasal 2025/2026', label_en: 'Odd Semester 2025/2026' },
  { id: 'Semester Genap 2025/2026', label_id: 'Semester Genap 2025/2026', label_en: 'Even Semester 2025/2026' }
];

const SCHOOL_LOGO_ASSETS = {
  early_step: 'src/logo-early-step.png',
  azhari: 'src/logo-azhari.png',
  citra_alam: 'src/logo-citra-alam.png',
  masa_kecil: 'src/logo-masa-kecil.png',
  miftahul_ulum: 'src/logo-miftahul-ulum.png',
  default: 'src/logo-plego.png',
  fallback: 'src/logo-plego-tp.png',
};

function getSchoolLogoUrl(schoolKey) {
  const key = String(schoolKey || '').toLowerCase();
  return SCHOOL_LOGO_ASSETS[key] || SCHOOL_LOGO_ASSETS.default || SCHOOL_LOGO_ASSETS.fallback;
}

function buildSchoolLogoHtml(schoolKey, altText = 'Logo Sekolah', sizeClass = 'w-16 h-16') {
  const src = getSchoolLogoUrl(schoolKey);
  const fb = SCHOOL_LOGO_ASSETS.fallback || 'src/logo-plego-tp.png';
  const safeAlt = String(altText || 'Logo Sekolah').replace(/"/g, '&quot;');
  return `
    <div class="${sizeClass} rounded-2xl border border-sand-200 bg-white flex items-center justify-center p-1.5 text-center shadow-2xs flex-shrink-0 overflow-hidden">
      <img src="${src}" alt="${safeAlt}" onerror="this.onerror=null;this.src='${fb}'" class="w-full h-full object-contain">
    </div>
  `;
}

const SCHOOL_REPORT_PRESETS = {
  early_step: {
    id: 'early_step',
    category: 'tk',
    assessmentMode: 'checklist',
    displayName: 'Early Step',
    name: 'Early Step Preschool & Kindergarten',
    shortName: 'Early Step',
    badge: 'Early Step',
    boxColor: '#5B82A6',
    borderClass: 'border-[#5B82A6]',
    badgeBgClass: 'bg-[#5B82A6]',
    defaultTutors: "Karina Liandra, Ratu Rina Syafira, Rafasya Hurul 'Ain, Nadhiyaa Shafa Mufidah, Ghina Salma Susilo, S. Si.",
    headmaster: 'Beatrix Amanda, B.Ed',
    logoHtml: buildSchoolLogoHtml('early_step', 'Logo Early Step', 'w-16 h-16 sm:w-20 sm:h-20')
  },
  azhari: {
    id: 'azhari',
    category: 'sd',
    assessmentMode: 'scores',
    displayName: 'Azhari',
    name: 'Azhari Islamic School Lebak Bulus',
    shortName: 'Azhari',
    badge: 'Azhari Islamic School',
    boxColor: '#5B82A6',
    borderClass: 'border-[#5B82A6]',
    badgeBgClass: 'bg-[#5B82A6]',
    defaultTutors: 'Karina Liandra, Thalitha Eka Dhea Putri, Devina Maharani, Ghina Salma Susilo, S. Si.',
    headmaster: 'Dra. Hj. Nurjanah, M.Pd',
    logoHtml: `
      <div class="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center p-0.5 text-center flex-shrink-0 overflow-hidden">
        <img src="src/logo-azhari.png" alt="Logo Azhari" class="w-full h-full object-contain">
      </div>
    `
  },
  masa_kecil: {
    id: 'masa_kecil',
    category: 'tk',
    assessmentMode: 'checklist',
    displayName: 'Masa Kecil',
    name: 'Masa Kecil',
    shortName: 'Masa Kecil',
    badge: 'Masa Kecil',
    boxColor: '#9C5236',
    borderClass: 'border-[#9C5236]',
    badgeBgClass: 'bg-[#9C5236]',
    defaultTutors: 'Karina Liandra, S.Pd · Ratasya Andhini · Ratu Rina Syafira, S.Pd',
    headmaster: 'Siti Rahmawati, M.Psi',
    logoHtml: `
      <div class="w-16 h-16 rounded-full border-2 border-amber-600 bg-white flex items-center justify-center p-1 text-center shadow-2xs flex-shrink-0 overflow-hidden">
        <img src="src/logo-masa-kecil.png" alt="Logo Sekolah Masa Kecil" class="w-full h-full object-contain">
      </div>
    `
  },
  citra_alam: {
    id: 'citra_alam',
    category: 'sd',
    assessmentMode: 'checklist',
    displayName: 'Citra Alam',
    name: 'Citra Alam Ciganjur',
    shortName: 'Citra Alam',
    badge: 'Citra Alam',
    boxColor: '#5B82A6',
    borderClass: 'border-[#5B82A6]',
    badgeBgClass: 'bg-[#5B82A6]',
    defaultTutors: 'Ai Syarifah Maulida · Athiyyah Syifa, S.Pd · Ghina Salma Susilo, S.Si',
    headmaster: 'Ir. Hendra Gunawan',
    logoHtml: buildSchoolLogoHtml('citra_alam', 'Logo Citra Alam', 'w-16 h-16 sm:w-20 sm:h-20')
  },
  miftahul_ulum: {
    id: 'miftahul_ulum',
    category: 'sd',
    assessmentMode: 'scores',
    displayName: 'Miftahul Ulum',
    name: 'Miftahul Ulum Cinere Depok',
    shortName: 'Miftahul Ulum',
    badge: 'Miftahul Ulum',
    boxColor: '#5B82A6',
    borderClass: 'border-[#5B82A6]',
    badgeBgClass: 'bg-[#5B82A6]',
    defaultTutors: 'Karina Liandra, Thalitha Eka Dhea Putri, Devina Maharani, Ghina Salma Susilo, S. Si.',
    headmaster: 'Drs. H. Ahmad Fauzi, M.Pd',
    logoHtml: buildSchoolLogoHtml('miftahul_ulum', 'Logo Miftahul Ulum', 'w-16 h-16 sm:w-20 sm:h-20')
  }
};

const SKILL_LEVEL_ROWS = [
  { key: 'mandiri_berinisiatif', label_id: 'Mandiri & Berinisiatif', label_en: 'Independent & Proactive' },
  { key: 'mandiri', label_id: 'Mandiri', label_en: 'Independent' },
  { key: 'dengan_pendampingan', label_id: 'Dengan pendampingan', label_en: 'With Guidance' },
  { key: 'mulai_berkembang', label_id: 'Mulai berkembang', label_en: 'Emerging' },
  { key: 'belum_teramati', label_id: 'Belum teramati', label_en: 'Not Observed' }
];

const SKILL_COLUMNS = [
  { key: 'keterlibatan_aktif', label_id: 'Keterlibatan Aktif', label_en: 'Active Engagement' },
  { key: 'kreatif', label_id: 'Kreatif', label_en: 'Creative' },
  { key: 'digital_innovation', label_id: 'Digital Innovation & Inquiry', label_en: 'Digital Innovation & Inquiry' },
  { key: 'problem_solving', label_id: 'Problem Solving', label_en: 'Problem Solving' },
  { key: 'collaboration', label_id: 'Collaboration', label_en: 'Collaboration' }
];

const DUMMY_REPORT_STUDENTS = [
  {
    id: 'stu-abrar',
    name: 'Abrar Musa Hagia',
    age_id: '5 Tahun',
    age_en: '5 Years',
    schoolId: 'early_step',
    learningObjectives: {
      id: [
        'Mengenal tombol dan sensor sederhana (sensor cahaya & sensor gerak).',
        'Mengenal alat penanda sederhana, seperti lampu LED, suara buzzer, dan dinamo penggerak.',
        'Belajar cara kerja sensor miring (tilt sensor) untuk menyalakan lampu atau suara saat posisinya dimiringkan.',
        'Menggunakan dinamo kecil (motor DC) untuk membuat rakitan bisa berputar dan bergerak.',
        'Belajar menyambungkan sensor dan alat penggerak sederhana agar rakitan bisa bekerja otomatis.'
      ],
      en: [
        'Identify simple buttons and sensors (light sensor & motion sensor).',
        'Recognize indicator tools, such as LED lights, buzzer sounds, and motor drivers.',
        'Learn how a tilt sensor works to trigger lights or sounds when tilted.',
        'Use mini DC motors to make assembled mechanisms rotate and move.',
        'Connect sensors to basic motor outputs to build automatic mechanisms.'
      ]
    },
    skillRatings: {
      keterlibatan_aktif: 'mandiri',
      kreatif: 'mandiri',
      digital_innovation: 'mandiri',
      problem_solving: 'dengan_pendampingan',
      collaboration: 'dengan_pendampingan'
    },
    narrativeFeedback: {
      id: 'Abrar menunjukkan antusiasme yang sangat baik dalam kegiatan eksplorasi sensor dan perakitan motor gerak. Ia mampu bekerja secara mandiri saat menghubungkan modul kabel dan lampu penanda. Dalam tahapan pemecahan masalah rangkaian otomatis, Abrar menunjukkan kemauan tinggi untuk mencoba kembali dengan bimbingan tutor. Kerjasama dengan rekan sekelas berkembang semakin positif.',
      en: 'Abrar shows remarkable enthusiasm during sensor exploration and DC motor assembly activities. He works independently when connecting modular wiring and indicator lights. During automatic circuit troubleshooting, Abrar demonstrates perseverance and willingness to retry with facilitator guidance. Collaborative skills with peers continue to grow positively.'
    },
    attendance: { percent: 100, note_id: '12 dari 12 Pertemuan', note_en: '12 of 12 Sessions' },
    gallery: [
      {
        title_id: 'Rancang Sensor Miring',
        title_en: 'Tilt Sensor Design',
        date: '15 Okt 2026',
        caption_id: 'Abrar menguji respons lampu LED saat tilt sensor dimiringkan 45 derajat.',
        caption_en: 'Abrar tests LED light response when the tilt sensor is angled at 45 degrees.',
        bgGradient: 'from-sky-500/10 to-teal-500/20'
      },
      {
        title_id: 'Perakitan Motor DC',
        title_en: 'DC Motor Assembly',
        date: '29 Okt 2026',
        caption_id: 'Memasang dinamo penggerak pada bilah baling-baling putar otomatis.',
        caption_en: 'Mounting the electric motor onto automatic rotating propeller blades.',
        bgGradient: 'from-blue-500/10 to-indigo-500/20'
      },
      {
        title_id: 'Uji Rangkaian Otomatis',
        title_en: 'Automated Circuit Test',
        date: '12 Nov 2026',
        caption_id: 'Menyambungkan kabel sensor cahaya ke buzzer peringatan.',
        caption_en: 'Connecting light sensor wires directly to the warning buzzer.',
        bgGradient: 'from-emerald-500/10 to-sky-500/20'
      }
    ]
  },
  {
    id: 'stu-aileen',
    name: 'Aileen Shaqueena',
    age_id: '4 Tahun 8 Bulan',
    age_en: '4 Years 8 Months',
    schoolId: 'azhari',
    learningObjectives: {
      id: [
        'Mengenal konsep dasar polaritas magnetik (daya tarik & tolak) melalui sensori-bin eksploratif.',
        'Melatih koordinasi motorik bilateral dan diskriminasi visual saat menguji daya apung material alami di siklus air.',
        'Membangun fokus kerja bertahap dan kemandirian merapikan aparatus Future Skill ke rak kerja.'
      ],
      en: [
        'Understand basic magnetic polarity (attraction & repulsion) using an exploratory sensory bin.',
        'Develop bilateral motor coordination and visual discrimination while testing natural buoyancy in water.',
        'Cultivate focused exploration and independence in returning Future Skill apparatus to shelves.'
      ]
    },
    skillRatings: {
      keterlibatan_aktif: 'mandiri_berinisiatif',
      kreatif: 'mandiri',
      digital_innovation: 'mandiri',
      problem_solving: 'mandiri',
      collaboration: 'dengan_pendampingan'
    },
    narrativeFeedback: {
      id: 'Aileen menunjukkan kematangan konsentrasi dan penalaran sensori yang sangat menonjol. Ia memiliki inisiatif tinggi dalam mengeksplorasi polaritas magnetik dan mampu menyelesaikan seluruh siklus kerja secara tenang. Sikap mandiri dan keteraturan Aileen saat merapikan aparatus patut diapresiasi.',
      en: 'Aileen exhibits exceptional maturity in concentration and sensory inquiry. She displays high initiative exploring magnetic polarity and completes entire Future Skill work cycles with poise. Her independence and neatness when restoring apparatus are commendable.'
    },
    attendance: { percent: 100, note_id: '12 dari 12 Pertemuan', note_en: '12 of 12 Sessions' },
    gallery: [
      {
        title_id: 'Labirin Magnetik',
        title_en: 'Magnetic Maze',
        date: '12 Okt 2026',
        caption_id: 'Mengendalikan tongkat magnetik melewati rintangan kayu dengan presisi tinggi.',
        caption_en: 'Guiding the magnetic wand through wooden obstacles with high hand precision.',
        bgGradient: 'from-emerald-500/10 to-teal-500/20'
      },
      {
        title_id: 'Eksplorasi Daya Apung',
        title_en: 'Buoyancy Inquiry',
        date: '26 Okt 2026',
        caption_id: 'Memilah material alami dan mencatat reaksi apung-tenggelam pada sensory sheet.',
        caption_en: 'Sorting natural materials and recording sink-or-float reactions on sensory logs.',
        bgGradient: 'from-amber-500/10 to-orange-500/20'
      },
      {
        title_id: 'Restorasi Aparatus',
        title_en: 'Apparatus Restoration',
        date: '09 Nov 2026',
        caption_id: 'Merapikan kembali baki kerja ke rak aparatus kelas secara mandiri.',
        caption_en: 'Independently returning activity trays to designated classroom shelves.',
        bgGradient: 'from-sky-500/10 to-blue-500/20'
      }
    ]
  },
  {
    id: 'stu-kenzie',
    name: 'Kenzie Al-Fatih',
    age_id: '5 Tahun 2 Bulan',
    age_en: '5 Years 2 Months',
    schoolId: 'masa_kecil',
    learningObjectives: {
      id: [
        'Memahami mekanisme gerak roda dan poros kayu melalui perakitan mobil seluncur bertingkat.',
        'Menerapkan konsep pengurutan berat (seriation) balok dan mengamati dampaknya terhadap laju luncur.',
        'Melatih kesabaran dalam prosedur eksperimen kelompok dan etika bergantian alat (turn-taking).'
      ],
      en: [
        'Understand wheel and axle mechanisms through multi-tier ramp car assembly.',
        'Apply weight seriation principles and observe velocity changes across inclined planes.',
        'Practice patience in group lab procedures and peer turn-taking habits.'
      ]
    },
    skillRatings: {
      keterlibatan_aktif: 'mandiri',
      kreatif: 'mandiri_berinisiatif',
      digital_innovation: 'mandiri',
      problem_solving: 'dengan_pendampingan',
      collaboration: 'mulai_berkembang'
    },
    narrativeFeedback: {
      id: 'Kenzie memiliki daya kreasi rekayasa fisik yang sangat hidup. Ia sangat menikmati aktivitas bongkar pasang mekanik roda dan menunjukkan ketekunan tinggi ketika merancang konstruksi stabil. Kenzie terus kami bimbing untuk semakin sabar dalam bergantian alat bersama teman.',
      en: 'Kenzie possesses vibrant engineering creativity. He thoroughly enjoys wheel mechanical assembly and demonstrates high persistence designing stable structures. We continue nurturing his patience and turn-taking in team settings.'
    },
    attendance: { percent: 92, note_id: '11 dari 12 Pertemuan', note_en: '11 of 12 Sessions' },
    gallery: [
      {
        title_id: 'Konstruksi Poros Roda',
        title_en: 'Wheel & Axle Build',
        date: '14 Okt 2026',
        caption_id: 'Memasang roda kayu dan memastikan putaran as simetris bebas hambatan.',
        caption_en: 'Fitting wooden wheels and ensuring symmetrical low-friction axle spinning.',
        bgGradient: 'from-amber-600/10 to-stone-500/20'
      },
      {
        title_id: 'Uji Sudut Elevasi',
        title_en: 'Ramp Angle Testing',
        date: '28 Okt 2026',
        caption_id: 'Mengamati perbandingan kecepatan luncur pada sudut landai vs curam.',
        caption_en: 'Observing launch velocity differences across gentle vs steep ramp angles.',
        bgGradient: 'from-emerald-500/10 to-green-500/20'
      },
      {
        title_id: 'Diskusi Desain Mobil',
        title_en: 'Design Discussion',
        date: '11 Nov 2026',
        caption_id: 'Menceritakan rancang bangun mobil luncur di depan tutor pendamping.',
        caption_en: 'Explaining car chassis concepts directly to the facilitators.',
        bgGradient: 'from-sky-500/10 to-indigo-500/20'
      }
    ]
  },
  {
    id: 'stu-rafa',
    name: 'Rafa Khairy',
    age_id: '5 Tahun 6 Bulan',
    age_en: '5 Years 6 Months',
    schoolId: 'citra_alam',
    learningObjectives: {
      id: [
        'Meneliti kapilaritas cairan dan kromatografi pigmen alami dedaunan dan bunga liar.',
        'Menghubungkan proses penyerapan air pada akar tanaman dengan konsep kapilaritas serat tanaman.',
        'Melatih kepedulian ekologis dengan mendaur ulang cairan eksperimen ke wadah kompos alami.'
      ],
      en: [
        'Investigate fluid capillarity and natural pigment chromatography in leaves and wild flora.',
        'Connect plant root water absorption to fibrous capillary action.',
        'Cultivate ecological care by returning organic experiment residues to soil compost bins.'
      ]
    },
    skillRatings: {
      keterlibatan_aktif: 'mandiri',
      kreatif: 'mandiri',
      digital_innovation: 'dengan_pendampingan',
      problem_solving: 'mandiri',
      collaboration: 'mandiri'
    },
    narrativeFeedback: {
      id: 'Rafa memiliki rasa ingin tahu yang sangat tinggi terhadap sains alam dan makhluk hidup. Pengamatannya terhadap perubahan warna kromatografi sangat cermat. Rafa juga secara aktif mempraktikkan pemilahan sisa materi organik ke wadah komposter kelas dengan penuh tanggung jawab.',
      en: 'Rafa exhibits passionate curiosity toward life and natural sciences. His chromatography color observations are meticulous. Rafa also actively practices composting organic waste with admirable responsibility.'
    },
    attendance: { percent: 100, note_id: '12 dari 12 Pertemuan', note_en: '12 of 12 Sessions' },
    gallery: [
      {
        title_id: 'Kapilaritas Warna',
        title_en: 'Fluid Capillarity',
        date: '21 Okt 2026',
        caption_id: 'Mengamati cairan merambat melintasi jembatan serat pori kertas saring.',
        caption_en: 'Observing colored water traveling upwards through porous paper fibers.',
        bgGradient: 'from-teal-500/10 to-emerald-500/20'
      },
      {
        title_id: 'Kromatografi Klorofil',
        title_en: 'Chlorophyll Paper Test',
        date: '04 Nov 2026',
        caption_id: 'Mengekstrak pigmen hijau daun pandan untuk diuji pemisahan warnanya.',
        caption_en: 'Extracting pandan leaf pigments to study band separation patterns.',
        bgGradient: 'from-green-500/10 to-lime-500/20'
      },
      {
        title_id: 'Observasi Urat Daun',
        title_en: 'Leaf Vein Observation',
        date: '11 Nov 2026',
        caption_id: 'Mengamati pola saluran kapiler daun menggunakan kaca pembesar di kebun.',
        caption_en: 'Tracing leaf capillary structures using magnifying lenses outdoors.',
        bgGradient: 'from-amber-500/10 to-yellow-500/20'
      }
    ]
  }
];

/* =====================================================================
   REAL-DATA REPORT MAPPING & DYNAMIC SCHOOL FILTERING
   ===================================================================== */
function resolveStudentUuid(studentId) {
  if (!studentId) return '';
  return String(studentId).trim();
}

function isPrimarySchool(schoolKey, student) {
  const preset = SCHOOL_REPORT_PRESETS[schoolKey];
  if (preset && preset.category) {
    return preset.category === 'sd';
  }
  const key = String(schoolKey || '').toLowerCase();
  if (key === 'azhari' || key === 'citra_alam' || key === 'miftahul_ulum') return true;
  if (key === 'masa_kecil' || key === 'early_step') return false;

  const schName = String(student?.schoolName || student?.school_name || '').toLowerCase();
  const clsName = String(student?.className || student?.class_name || '').toLowerCase();
  if (schName.includes('sd') || schName.includes('azhari') || schName.includes('miftahul') || schName.includes('citra alam')) return true;
  if (clsName.includes('sd') || clsName.includes('1a') || clsName.includes('1b')) return true;

  return false;
}

function getDefaultSchoolReportMode(schoolKey, student) {
  const key = String(schoolKey || '').toLowerCase();
  const preset = SCHOOL_REPORT_PRESETS[key];
  if (preset && preset.assessmentMode) {
    return preset.assessmentMode;
  }
  if (key === 'citra_alam' || key === 'masa_kecil' || key === 'early_step') {
    return 'checklist';
  }
  return isPrimarySchool(schoolKey, student) ? 'scores' : 'checklist';
}

function resolveReportAssessmentMode(schoolKey, student, activeData) {
  const ratings = activeData?.skillRatings;
  if (ratings && (ratings._explicitMode === 'checklist' || ratings._explicitMode === 'scores')) {
    return ratings._explicitMode;
  }
  if (String(schoolKey || '').toLowerCase() === 'citra_alam') {
    return 'checklist';
  }
  if (ratings?._format === 'checklist') return 'checklist';
  if (ratings?._format === 'sd') return 'scores';
  return getDefaultSchoolReportMode(schoolKey, student);
}

function applyEditReportAssessmentModeUI(mode, activeData = null) {
  const useScores = mode === 'scores';
  const tkSkillSection = document.getElementById('edit-report-skills-tk-section');
  const sdSkillSection = document.getElementById('edit-report-skills-sd-section');
  const notesLabel = document.getElementById('edit-report-notes-label');
  const notesInput = document.getElementById('edit-report-notes');
  const modeSelect = document.getElementById('edit-report-assessment-mode');
  if (modeSelect && modeSelect.value !== mode) {
    modeSelect.value = mode;
  }

  if (useScores) {
    if (tkSkillSection) tkSkillSection.style.display = 'none';
    if (sdSkillSection) sdSkillSection.classList.remove('hidden');
    if (notesLabel) notesLabel.textContent = 'Saran Pengampu (1 Poin per Baris)';
    if (notesInput) {
      notesInput.placeholder = 'Tuliskan poin-poin saran pengampu (1 poin per baris)...';
      if (activeData) notesInput.value = activeData.developmentNotes || '';
    }
    if (activeData) {
      const scores = activeData.skillRatings?.scores || {
        keterlibatan_aktif: 95,
        kreatif: 92,
        digital_innovation: 90,
        problem_solving: 88,
        collaboration: 90
      };
      setSdScoreInput('aktif', scores.keterlibatan_aktif ?? 95);
      setSdScoreInput('kreatif', scores.kreatif ?? (scores.eksplorasi_alat ?? 92));
      setSdScoreInput('digital', scores.digital_innovation ?? (scores.digital_inquiry ?? 90));
      setSdScoreInput('problem', scores.problem_solving ?? (scores.kemandirian_fokus ?? 88));
      setSdScoreInput('collab', scores.collaboration ?? (scores.kolaborasi_sosial ?? 90));
    }
  } else {
    if (tkSkillSection) tkSkillSection.style.display = '';
    if (sdSkillSection) sdSkillSection.classList.add('hidden');
    if (notesLabel) notesLabel.textContent = 'Catatan Perkembangan Siswa (Deskriptif)';
    if (notesInput) {
      notesInput.placeholder = 'Tuliskan ulasan naratif mengenai perkembangan fokus, antusiasme, dan kemandirian siswa...';
      if (activeData) notesInput.value = activeData.developmentNotes || '';
    }
    if (activeData) {
      renderEditReportSkillMatrix(activeData.skillRatings);
    } else {
      renderEditReportSkillMatrix(window.__lastEditReportRatings || {});
    }
  }
}

function handleReportAssessmentModeChange(mode) {
  const normalized = mode === 'scores' ? 'scores' : 'checklist';
  applyEditReportAssessmentModeUI(normalized, null);
}
window.handleReportAssessmentModeChange = handleReportAssessmentModeChange;

function getScorePredicate(score, lang = 'id') {
  const num = parseInt(score, 10);
  const isEn = lang === 'en';
  if (isNaN(num)) return isEn ? 'Proficient' : 'Mahir';
  if (num >= 90) return isEn ? 'Very Proficient' : 'Sangat Mahir';
  if (num >= 81) return isEn ? 'Proficient' : 'Mahir';
  if (num >= 71) return isEn ? 'Moderately Proficient' : 'Cukup Mahir';
  return isEn ? 'Needs Guidance' : 'Perlu Bimbingan';
}

function getSdSkillNarrative(skillKey, predicate, score, lang = 'id') {
  const p = String(predicate || '').toLowerCase();
  const isEn = lang === 'en';
  const num = typeof score === 'number' ? score : parseInt(score, 10);

  const narratives = {
    keterlibatan_aktif: {
      'sangat mahir': isEn
        ? 'Highly enthusiastic, fully engaged, and demonstrates independent focus throughout all exploratory activities.'
        : 'Sangat antusias, berpartisipasi aktif secara penuh, serta fokus mandiri sepanjang proses eksplorasi.',
      'mahir': isEn
        ? 'Actively participates, responsive to instructions, and shows commendable learning curiosity.'
        : 'Aktif berpartisipasi dalam pembelajaran, responsif, dan menunjukkan rasa ingin tahu yang baik.',
      'berkembang': isEn
        ? 'Shows emerging active participation with regular encouragement and guidance from facilitators.'
        : 'Mulai menunjukkan ketertarikan dan keterlibatan aktif dengan dorongan dan arahan berkala.',
      'perlu bimbingan': isEn
        ? 'Requires continuous encouragement and step-by-step guidance to participate actively in sessions.'
        : 'Memerlukan motivasi dan pendampingan bertahap agar lebih aktif terlibat dalam sesi belajar.'
    },
    kreatif: {
      'sangat mahir': isEn
        ? 'Creates original assembly ideas and independently modifies mechanical models with great confidence.'
        : 'Mampu merancang ide rakitan orisinal dan memodifikasi solusi model secara mandiri dan percaya diri.',
      'mahir': isEn
        ? 'Skilled at combining modular blocks and exploring creative structural variations effectively.'
        : 'Kreatif memadukan komponen blok dan mengeksplorasi variasi bentuk baru dengan baik.',
      'berkembang': isEn
        ? 'Explores new structural shapes with initial reference and step-by-step tutor guidance.'
        : 'Mampu mengembangkan variasi bentuk baru dengan bantuan panduan atau contoh instruksi.',
      'perlu bimbingan': isEn
        ? 'Follows standard sample models and requires support to express personal creative ideas.'
        : 'Masih mengikuti contoh dasar dan membutuhkan bimbingan dalam memunculkan ide kreatif.'
    },
    digital_innovation: {
      'sangat mahir': isEn
        ? 'Exceptionally adept at analyzing sensor behaviors, system logic, and digital cause-and-effect relationships.'
        : 'Sangat terampil menganalisis fungsi sensor, logika sistem, dan keterkaitan sebab-akibat digital.',
      'mahir': isEn
        ? 'Understands sensor functions and accurately applies electronic module logic in assemblies.'
        : 'Memahami fungsi sensor dan menerapkan logika modul elektronik pada rangkaian dengan tepat.',
      'berkembang': isEn
        ? 'Begins grasping sensor workflows and fundamental logic through guided practice.'
        : 'Mulai mengenali fungsi sensor dan modul elektronik melalui latihan serta arahan tutor.',
      'perlu bimbingan': isEn
        ? 'Needs close assistance to comprehend electronic components and basic digital circuitry logic.'
        : 'Perlu bimbingan intensif untuk mengenali komponen teknologi dan logika rangkaian dasar.'
    },
    problem_solving: {
      'sangat mahir': isEn
        ? 'Swiftly diagnoses circuit or mechanical errors and independently discovers logical solutions.'
        : 'Sangat cekatan menganalisis kendala mekanik/rangkaian dan menemukan solusi secara mandiri.',
      'mahir': isEn
        ? 'Identifies build errors accurately and rectifies them through sound logical reasoning.'
        : 'Mampu mengenali kesalahan rangkaian dan memperbaikinya dengan penalaran logis yang baik.',
      'berkembang': isEn
        ? 'Resolves simple technical issues when guided towards the root cause by facilitators.'
        : 'Dapat memecahkan kendala teknis sederhana setelah diarahkan pada sumber permasalahan.',
      'perlu bimbingan': isEn
        ? 'Requires structured assistance and patient mentoring when encountering technical obstacles.'
        : 'Memerlukan bantuan dan bimbingan terarah saat menghadapi kesulitan dalam perakitan.'
    },
    collaboration: {
      'sangat mahir': isEn
        ? 'Outstanding team communicator, deeply values peer ideas, and fosters a harmonious collaborative atmosphere.'
        : 'Sangat komunikatif, menghargai ide teman, dan mampu membangun kerja sama tim yang harmonis.',
      'mahir': isEn
        ? 'Works well with peers, shares materials politely, and contributes positively to group builds.'
        : 'Mampu bekerja sama dengan baik bersama teman, berbagi alat, dan berkontribusi dalam kelompok.',
      'berkembang': isEn
        ? 'Participates in group tasks and learns to take turns with occasional reminders from tutors.'
        : 'Mulai dapat bekerja sama dalam kelompok walaupun sesekali perlu diingatkan untuk berbagi.',
      'perlu bimbingan': isEn
        ? 'Needs encouragement to interact comfortably and share components within team learning settings.'
        : 'Perlu dorongan berkala untuk berinteraksi dan berbagi alat dalam kerja kelompok.'
    }
  };

  const skillData = narratives[skillKey] || narratives.keterlibatan_aktif;
  let key = 'mahir';
  if (!isNaN(num)) {
    if (num >= 90) key = 'sangat mahir';
    else if (num >= 81) key = 'mahir';
    else if (num >= 71) key = 'berkembang';
    else key = 'perlu bimbingan';
  } else if (p.includes('sangat') || p.includes('very')) {
    key = 'sangat mahir';
  } else if (p.includes('cukup') || p.includes('moderately') || p.includes('berkembang')) {
    key = 'berkembang';
  } else if (p.includes('bimbingan') || p.includes('perlu') || p.includes('needs')) {
    key = 'perlu bimbingan';
  }

  return skillData[key] || (isEn ? 'Demonstrates solid mastery of this learning domain.' : 'Menunjukkan capaian yang baik dan terarah pada domain pembelajaran ini.');
}

function setSdScoreInput(key, val) {
  const input = document.getElementById(`edit-report-sd-${key}`);
  const predEl = document.getElementById(`edit-report-sd-pred-${key}`);
  if (input) input.value = val;
  if (predEl) predEl.textContent = getScorePredicate(val);
}

function handleSdScoreChange(fieldKey) {
  const input = document.getElementById(`edit-report-sd-${fieldKey}`);
  const label = document.getElementById(`edit-report-sd-pred-${fieldKey}`);
  if (!input || !label) return;
  const val = parseInt(input.value, 10);
  label.textContent = getScorePredicate(val);
}

function getStudentSchoolKey(student) {
  if (!student) return 'other';
  const clsName = String(student.className || student.class_name || student.classes?.name || '').toLowerCase();
  const schName = String(student.schoolName || student.school_name || student.classes?.schools?.name || '').toLowerCase();
  const schId = String(student.schoolId || student.school_id || student.classes?.school_id || '').toLowerCase();

  // Azhari
  if (clsName.includes('azhari') || schName.includes('azhari') || schId === 'cad815e1-84e8-4b89-87a5-0e927f345af6') {
    return 'azhari';
  }
  // Masa Kecil (Prioritize Masa Kecil check before Miftahul Ulum if class name has masa kecil)
  if (clsName.includes('masa kecil') || (schName.includes('masa kecil') && !clsName.includes('miftahul')) || schId === 'd26923b7-8737-42b1-92af-b0baff7e9063' || (schId === '6b73bd45-cba2-46b8-95f9-199108be69e7' && clsName.includes('green'))) {
    return 'masa_kecil';
  }
  // Miftahul Ulum
  if (clsName.includes('miftahul') || schName.includes('miftahul') || schId === '6b73bd45-cba2-46b8-95f9-199108be69e7') {
    return 'miftahul_ulum';
  }
  // Early Step
  if (clsName.includes('early step') || schName.includes('early step') || schId === 'e944af7e-2c78-4fd3-88b9-9039b2a33baf') {
    return 'early_step';
  }
  // Citra Alam
  if (clsName.includes('citra alam') || schName.includes('citra alam') || schId === '25894778-cb3c-403f-8ea4-61b186d20bb4') {
    return 'citra_alam';
  }
  return 'other';
}

function findReportStudent(studentId) {
  if (!studentId) return null;
  const currentSchoolId = state.reportSelectedSchool || 'masa_kecil';

  // 1. Look up in state.allStudents by ID or UUID
  if (state.allStudents && state.allStudents.length > 0) {
    const found = state.allStudents.find(s => s.id === studentId || s.id === resolveStudentUuid(studentId));
    if (found) {
      const schKey = getStudentSchoolKey(found);
      const isYellow = String(found.className || '').toLowerCase().includes('yellow');
      const defaultAge = isYellow ? '6 Tahun' : '5 Tahun';
      const defaultAgeEn = isYellow ? '6 Years' : '5 Years';
      const isSdStudent = isPrimarySchool(schKey, found);

      const defaultObjectives = isSdStudent ? {
        id: [
          'Mengenali berbagai jenis input sederhana, seperti tombol, sensor cahaya, dan sensor gerak.',
          'Mengenali berbagai jenis output sederhana, seperti LED, buzzer, dan motor.',
          'Menunjukkan pemahaman cara kerja Tilt Sensor sebagai input untuk mengaktifkan output.',
          'Mencoba menggunakan Motor DC sebagai aktuator untuk menghasilkan gerakan.',
          'Membuat rangkaian sederhana yang menghubungkan sensor sebagai input dan aktuator sebagai output.'
        ],
        en: [
          'Identify various basic input components, such as buttons, light sensors, and motion sensors.',
          'Recognize basic output components, such as LEDs, buzzers, and DC motors.',
          'Demonstrate understanding of how a Tilt Sensor works as an input to trigger outputs.',
          'Use a DC Motor as an actuator to produce mechanical motion.',
          'Build a simple circuit connecting sensors as inputs and actuators as outputs.'
        ]
      } : {
        id: [
          'Mengenal konsep dasar mekanika, keseimbangan, dan eksplorasi STEM secara konkret.',
          'Melatih koordinasi motorik halus dan ketekunan dalam merakit model STEM.',
          'Menunjukkan rasa ingin tahu, kreativitas, dan kerja sama selama kegiatan berlangsung.'
        ],
        en: [
          'Recognize basic mechanics, balance, and hands-on STEM exploration concepts.',
          'Develop fine motor coordination and focus while assembling STEM models.',
          'Demonstrate curiosity, creativity, and collaboration during learning sessions.'
        ]
      };

      const defaultPercent = schKey === 'masa_kecil' ? 90 : (isSdStudent || schKey === 'azhari' ? 92 : 100);
      const defaultNoteId = schKey === 'masa_kecil'
        ? '90% Kehadiran'
        : ((isSdStudent || schKey === 'azhari') ? '11 dari 12 Pertemuan' : '12 dari 12 Pertemuan');
      const defaultNoteEn = schKey === 'masa_kecil'
        ? '90% Attendance'
        : ((isSdStudent || schKey === 'azhari') ? '11 of 12 Sessions' : '12 of 12 Sessions');

      return {
        id: found.id,
        name: found.name || found.full_name || 'Siswa',
        age_id: found.age_id || defaultAge,
        age_en: found.age_en || defaultAgeEn,
        schoolId: schKey,
        className: found.className || '',
        learningObjectives: defaultObjectives,
        attendance: {
          percent: defaultPercent,
          note_id: defaultNoteId,
          note_en: defaultNoteEn
        },
        gallery: []
      };
    }
  }

  // 2. Check fallback to DUMMY_REPORT_STUDENTS only if no DB students loaded at all
  if (!state.allStudents || state.allStudents.length === 0) {
    const dummy = DUMMY_REPORT_STUDENTS.find(s => s.id === studentId || s.id === resolveStudentUuid(studentId));
    if (dummy) return dummy;
    return DUMMY_REPORT_STUDENTS[0];
  }

  // 3. Fallback to first student of current school
  const schoolStudents = (state.allStudents || []).filter(s => getStudentSchoolKey(s) === currentSchoolId);
  if (schoolStudents.length > 0) {
    return findReportStudent(schoolStudents[0].id);
  }

  return null;
}

async function switchReportSchool(schoolId) {
  state.reportSelectedSchool = schoolId;
  if (!state.allStudents || state.allStudents.length === 0) {
    if (typeof loadStudentsFromSupabase === 'function') {
      await loadStudentsFromSupabase().catch(() => { });
    }
  }
  const schoolStudents = (state.allStudents || []).filter(s => getStudentSchoolKey(s) === schoolId);
  if (schoolStudents.length > 0) {
    state.reportSelectedStudentId = schoolStudents[0].id;
  } else {
    state.reportSelectedStudentId = null;
  }
  // If active top class selector is from a different school, reset it so all students of this school are shown
  if (state.activeClassId) {
    const activeClsStudent = (state.allStudents || []).find(s => s.classId === state.activeClassId);
    if (activeClsStudent && getStudentSchoolKey(activeClsStudent) !== schoolId) {
      state.activeClassId = null;
      state.students = state.allStudents;
      renderClassSelector();
    }
  }
  renderStudentReport();
}

function switchReportStudent(studentId) {
  if (!studentId) return;
  state.reportSelectedStudentId = studentId;
  const found = (state.allStudents || []).find(s => s.id === studentId || s.id === resolveStudentUuid(studentId));
  if (found) {
    const schKey = getStudentSchoolKey(found);
    if (schKey && schKey !== 'other') {
      state.reportSelectedSchool = schKey;
    }
  }
  renderStudentReport();
}

function switchReportTerm(termName) {
  state.reportSelectedTerm = termName || 'Semester Gasal 2026/2027';
  renderStudentReport();
}

function printStudentReport() {
  document.body.classList.add('printing-student-report');
  window.print();
  setTimeout(() => {
    document.body.classList.remove('printing-student-report');
  }, 1000);
}

function renderStudentReport() {
  const isParent = state.currentUser?.role === 'parent';
  const canEdit = state.currentUser?.role === 'admin' || state.currentUser?.role === 'tutor' || state.currentUser?.role === 'teacher';
  const lang = state.lang || 'id';

  // 1. Sync Toolbar Labels with Language
  const pageTitleEl = document.getElementById('report-page-title');
  if (pageTitleEl) pageTitleEl.textContent = t('report.pageTitle') || (lang === 'id' ? 'Preview & Cetak Jurnal Belajar' : 'Preview & Print Learning Journal');

  const pageSubtitleEl = document.getElementById('report-page-subtitle');
  if (pageSubtitleEl) pageSubtitleEl.textContent = t('report.pageSubtitle') || (lang === 'id' ? 'Dokumen resmi evaluasi perkembangan ekstrakurikuler STEM' : 'Official STEM extracurricular development evaluation document');

  const backBtn = document.getElementById('report-back-btn');
  if (backBtn) {
    backBtn.classList.toggle('hidden', isParent);
  }

  const backBtnText = document.getElementById('report-back-btn-text');
  if (backBtnText) {
    backBtnText.textContent = t('report.back') || (lang === 'id' ? 'Kembali' : 'Back');
  }

  const printBtnText = document.getElementById('report-print-btn-text');
  if (printBtnText) printBtnText.textContent = t('report.print') || (lang === 'id' ? 'Cetak / Unduh PDF' : 'Print / Download PDF');

  const editBtnText = document.getElementById('report-edit-btn-text');
  if (editBtnText) editBtnText.textContent = lang === 'id' ? 'Edit Jurnal' : 'Edit Journal';

  const labelSchool = document.getElementById('label-report-school');
  if (labelSchool) labelSchool.textContent = t('report.school') || (lang === 'id' ? 'Sekolah:' : 'School:');

  const labelStudent = document.getElementById('label-report-student');
  if (labelStudent) labelStudent.textContent = t('report.student') || (lang === 'id' ? 'Siswa:' : 'Student:');

  const labelSemester = document.getElementById('label-report-semester');
  if (labelSemester) labelSemester.textContent = t('report.semester') || (lang === 'id' ? 'Semester:' : 'Semester:');

  // 2. Hide Staff-Only Controls for Parent & Toggle Edit / Import Buttons
  const staffControls = document.getElementById('report-staff-controls');
  if (staffControls) {
    staffControls.classList.toggle('hidden', isParent);
  }
  const importBtn = document.getElementById('report-import-btn');
  if (importBtn) {
    importBtn.classList.toggle('hidden', isParent);
  }

  const allSt = state.allStudents || [];

  // Count real students per school from Supabase
  const counts = {
    early_step: allSt.filter(s => getStudentSchoolKey(s) === 'early_step').length,
    azhari: allSt.filter(s => getStudentSchoolKey(s) === 'azhari').length,
    masa_kecil: allSt.filter(s => getStudentSchoolKey(s) === 'masa_kecil').length,
    citra_alam: allSt.filter(s => getStudentSchoolKey(s) === 'citra_alam').length,
    miftahul_ulum: allSt.filter(s => getStudentSchoolKey(s) === 'miftahul_ulum').length,
  };

  // Automatically select the parent's child and their school if parent is logged in
  if (isParent) {
    const parentChild = (state.students && state.students[0]) || (state.allStudents && state.allStudents[0]);
    if (parentChild) {
      state.reportSelectedStudentId = parentChild.id;
      state.reportSelectedSchool = getStudentSchoolKey(parentChild);
    }
  } else if (!state.reportSelectedSchool || !counts[state.reportSelectedSchool]) {
    if (counts.masa_kecil > 0) state.reportSelectedSchool = 'masa_kecil';
    else if (counts.azhari > 0) state.reportSelectedSchool = 'azhari';
    else if (counts.miftahul_ulum > 0) state.reportSelectedSchool = 'miftahul_ulum';
    else state.reportSelectedSchool = 'early_step';
  }

  const currentSchoolId = state.reportSelectedSchool;

  // 3. Sync School Switcher Buttons with real student count badges!
  const schoolLabels = {
    early_step: `Early Step (${counts.early_step})`,
    azhari: `Azhari (${counts.azhari})`,
    masa_kecil: `Masa Kecil (${counts.masa_kecil})`,
    citra_alam: `Citra Alam (${counts.citra_alam})`,
    miftahul_ulum: `Miftahul Ulum (${counts.miftahul_ulum})`,
  };

  ['early_step', 'azhari', 'masa_kecil', 'citra_alam', 'miftahul_ulum'].forEach(id => {
    const btn = document.getElementById(`btn-school-${id}`);
    if (btn) {
      btn.textContent = schoolLabels[id] || id;
      if (id === currentSchoolId) {
        btn.className = 'report-school-btn px-3 py-1.5 rounded-xl text-xs font-bold transition bg-forest text-white shadow-xs';
      } else {
        btn.className = 'report-school-btn px-3 py-1.5 rounded-xl text-xs font-bold transition text-forest hover:bg-sand-200';
      }
    }
  });

  // 4. Get students for currently selected school only
  const schoolStudents = isParent ? ((state.students && state.students.length > 0) ? state.students : allSt) : allSt.filter(s => getStudentSchoolKey(s) === currentSchoolId);

  // If active selected student doesn't belong to current school, pick the first one
  if (schoolStudents.length > 0) {
    const isCurrentInSchool = schoolStudents.some(s => s.id === state.reportSelectedStudentId);
    if (!isCurrentInSchool) {
      state.reportSelectedStudentId = schoolStudents[0].id;
    }
  } else {
    state.reportSelectedStudentId = null;
  }

  // 5. Sync Student Select Dropdown (ONLY students of this selected school!)
  const currentTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const studentSelect = document.getElementById('report-student-select');
  if (studentSelect) {
    if (schoolStudents.length === 0) {
      studentSelect.innerHTML = `<option value="" disabled selected>(Belum ada siswa di sekolah ini)</option>`;
      studentSelect.disabled = true;
    } else {
      studentSelect.disabled = false;
      studentSelect.innerHTML = schoolStudents.map(s => {
        const isSelected = s.id === state.reportSelectedStudentId;
        const clsBadge = s.className ? ` [${escapeHTML(s.className)}]` : '';
        const sUuid = resolveStudentUuid(s.id);
        const isReal = Boolean(state.studentReportsCache?.[`${sUuid}_${currentTerm}`]);
        const statusText = isReal
          ? (lang === 'id' ? '🟢 [Sudah Diisi]' : '🟢 [Completed]')
          : (lang === 'id' ? '🟡 [Data Dummy]' : '🟡 [Dummy]');
        return `
          <option value="${s.id}" ${isSelected ? 'selected' : ''}>
            ${escapeHTML(s.name)}${clsBadge} · ${statusText}
          </option>
        `;
      }).join('');
    }
  }

  // 5b. Update Visual Status Badges in Toolbar
  updateReportStatusBadges(schoolStudents);

  // 6. Toggle Edit & Print buttons availability
  const editBtn = document.getElementById('report-edit-btn');
  const printBtn = document.getElementById('report-print-btn');
  if (editBtn) {
    editBtn.classList.toggle('hidden', !canEdit || schoolStudents.length === 0);
  }
  if (printBtn) {
    printBtn.disabled = schoolStudents.length === 0;
    printBtn.classList.toggle('opacity-50', schoolStudents.length === 0);
    printBtn.classList.toggle('cursor-not-allowed', schoolStudents.length === 0);
  }

  // 7. Sync Semester Select Dropdown (Bilingual)
  const termSelect = document.getElementById('report-term-select');
  if (termSelect) {
    const currentTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
    termSelect.innerHTML = SEMESTER_PRESETS.map(sem => `
      <option value="${sem.id}" ${sem.id === currentTerm ? 'selected' : ''}>
        ${lang === 'id' ? sem.label_id : sem.label_en}
      </option>
    `).join('');
  }

  // 8. Subscribe Realtime and Load Supabase Report in Background
  if (state.reportSelectedStudentId) {
    subscribeStudentReportsRealtime();
    loadStudentReportFromSupabase(state.reportSelectedStudentId, state.reportSelectedTerm);
    loadAllStudentReportsForTerm(state.reportSelectedTerm);
  }

  // Load observations if not already loaded so photos are populated
  if (!state.databaseObservations || state.databaseObservations.length === 0) {
    if (typeof loadObservationsFromSupabase === 'function') {
      loadObservationsFromSupabase().then(() => {
        renderStudentReportContent();
      }).catch(() => { });
    }
  }

  // 9. Render the Full Printable Report Document
  renderStudentReportContent();
}

async function loadAllStudentReportsForTerm(term, force = false) {
  const selectedTerm = term || state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  if (!state.studentReportsCache) state.studentReportsCache = {};
  if (!state.loadedReportsTerms) state.loadedReportsTerms = new Set();

  if (!force && state.loadedReportsTerms.has(selectedTerm)) {
    const currentSchoolStudents = (state.allStudents || []).filter(s => getStudentSchoolKey(s) === state.reportSelectedSchool);
    updateReportStatusBadges(currentSchoolStudents);
    return;
  }

  if (typeof sb !== 'undefined' && sb) {
    try {
      const { data, error } = await sb
        .from('student_reports')
        .select('id, student_id, term, learning_objectives, skill_ratings, development_notes, attendance_percentage, updated_at')
        .eq('term', selectedTerm);

      if (!error && Array.isArray(data)) {
        data.forEach(row => {
          if (row.student_id && row.term) {
            state.studentReportsCache[`${row.student_id}_${row.term}`] = row;
          }
        });
        state.loadedReportsTerms.add(selectedTerm);
        const currentSchoolStudents = (state.allStudents || []).filter(s => getStudentSchoolKey(s) === state.reportSelectedSchool);
        updateReportStatusBadges(currentSchoolStudents);
        if (state.currentView === 'studentReport') {
          renderStudentReportContent();
        }
      }
    } catch (err) {
      console.warn('[studentReport] loadAllStudentReportsForTerm warning:', err);
    }
  }
}

function updateReportStatusBadges(schoolStudentsList) {
  const lang = state.lang || 'id';
  const currentTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const activeStudentUuid = resolveStudentUuid(state.reportSelectedStudentId);
  const activeIsReal = Boolean(state.studentReportsCache?.[`${activeStudentUuid}_${currentTerm}`]);

  const badgeContainer = document.getElementById('report-status-badge-container');
  const progressContainer = document.getElementById('report-school-progress-container');
  const schoolStudents = schoolStudentsList || (state.allStudents || []).filter(s => getStudentSchoolKey(s) === state.reportSelectedSchool);

  if (badgeContainer) {
    if (!schoolStudents || schoolStudents.length === 0) {
      badgeContainer.innerHTML = '';
    } else if (activeIsReal) {
      badgeContainer.innerHTML = `
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-2xs text-xs font-extrabold" title="Data laporan tersimpan resmi di tabel student_reports Supabase">
          <span class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>${lang === 'id' ? 'Sudah Diisi (Data Asli DB)' : 'Completed (Real Data)'}</span>
        </span>
      `;
    } else {
      badgeContainer.innerHTML = `
        <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 text-amber-800 border border-amber-300 shadow-2xs text-xs font-bold" title="Laporan ini masih menggunakan format bawaan template (belum diisi nilai asli oleh pengampu)">
          <span class="w-2 h-2 rounded-full bg-amber-500"></span>
          <span>${lang === 'id' ? 'Belum Diisi (Data Dummy)' : 'Incomplete (Dummy Data)'}</span>
        </span>
      `;
    }
  }

  if (progressContainer) {
    if (!schoolStudents || schoolStudents.length === 0) {
      progressContainer.innerHTML = '';
    } else {
      let completedCount = 0;
      schoolStudents.forEach(s => {
        const sUuid = resolveStudentUuid(s.id);
        if (state.studentReportsCache?.[`${sUuid}_${currentTerm}`]) completedCount++;
      });
      const isAllDone = completedCount === schoolStudents.length && schoolStudents.length > 0;
      progressContainer.innerHTML = `
        <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-sand-200 text-forest shadow-2xs">
          <span>📋</span>
          <span>${lang === 'id' ? 'Progres:' : 'Progress:'} <b class="${isAllDone ? 'text-emerald-700' : 'text-amber-700'}">${completedCount} / ${schoolStudents.length}</b> ${lang === 'id' ? 'Diisi' : 'Done'}</span>
        </span>
      `;
    }
  }
}

function renderStudentReportContent() {
  const container = document.getElementById('student-report-document');
  if (!container) return;

  const isParent = state.currentUser?.role === 'parent';
  const lang = state.lang || 'id';
  let student = findReportStudent(state.reportSelectedStudentId);

  // Parent guarantee: ALWAYS resolve the parent's linked child and their school
  if (isParent) {
    const parentChild = (state.students && state.students[0]) || (state.allStudents && state.allStudents[0]);
    if (parentChild) {
      student = findReportStudent(parentChild.id) || parentChild;
      state.reportSelectedStudentId = parentChild.id;
      state.reportSelectedSchool = getStudentSchoolKey(parentChild);
    }
  }
  const schoolKey = (student && student.schoolId) || state.reportSelectedSchool || 'masa_kecil';
  const school = SCHOOL_REPORT_PRESETS[schoolKey] || SCHOOL_REPORT_PRESETS.masa_kecil || SCHOOL_REPORT_PRESETS.early_step;

  // If this school currently has 0 registered students (e.g. Early Step or Citra Alam)
  if (!student) {
    container.innerHTML = `
      <div class="py-16 px-6 text-center bg-sand-50 rounded-3xl border border-sand-300">
        <div class="w-16 h-16 rounded-full bg-sand-200 text-forest mx-auto flex items-center justify-center text-3xl mb-3 shadow-2xs">
          🏫
        </div>
        <h3 class="text-lg font-bold text-forest mb-1.5">
          ${lang === 'id' ? `Belum Ada Siswa Terdaftar di ${escapeHTML(school.displayName)}` : `No Students Registered in ${escapeHTML(school.displayName)}`}
        </h3>
        <p class="text-xs sm:text-sm text-forest-light max-w-lg mx-auto leading-relaxed mb-5">
          ${lang === 'id'
        ? 'Saat ini siswa yang sudah terdaftar di database baru Sekolah <b>Azhari (9 Siswa)</b> dan <b>Masa Kecil (10 Siswa)</b>. Silakan klik tombol di bawah untuk melihat jurnal belajar siswa.'
        : 'Currently, registered students in the database are only at <b>Azhari (9 Students)</b> and <b>Masa Kecil (10 Students)</b>. Click below to view learning journals.'}
        </p>
        <div class="flex items-center justify-center gap-2.5 flex-wrap">
          <button type="button" onclick="switchReportSchool('masa_kecil')"
            class="px-4 py-2.5 rounded-xl bg-forest hover:bg-forest/90 text-white font-bold text-xs shadow-soft transition">
            Lihat Masa Kecil (10 Siswa) ➔
          </button>
          <button type="button" onclick="switchReportSchool('azhari')"
            class="px-4 py-2.5 rounded-xl bg-sand-200 hover:bg-sand-300 text-forest font-bold text-xs transition">
            Lihat Azhari (9 Siswa) ➔
          </button>
        </div>
      </div>
    `;
    return;
  }

  const activeSemester = SEMESTER_PRESETS.find(s => s.id === state.reportSelectedTerm) || SEMESTER_PRESETS[0];
  const termDisplayName = lang === 'id' ? activeSemester.label_id : activeSemester.label_en;

  // Retrieve active values from DB cache or defaults
  const activeData = getActiveReportValues(student, state.reportSelectedTerm);

  const studentAge = activeData.studentAge || student.age || (student.className?.includes('Yellow') ? '6 Tahun' : '5 Tahun');
  const learningObjs = activeData.objectives || [];
  const narrativeText = activeData.developmentNotes || '';
  const attendanceDisplay = activeData.attendanceDisplay || '100% (12 dari 12 Pertemuan)';
  const facilitatorsText = (Array.isArray(activeData.facilitators) && activeData.facilitators.length > 0)
    ? activeData.facilitators.join(' · ')
    : (typeof activeData.facilitators === 'string' && activeData.facilitators.trim().length > 0)
      ? activeData.facilitators.trim()
      : school.defaultTutors;
  const leadTutor = ((Array.isArray(activeData.facilitators) && activeData.facilitators.length > 0)
    ? activeData.facilitators[0]
    : (typeof activeData.facilitators === 'string' && activeData.facilitators.trim().length > 0)
      ? activeData.facilitators.split(/[,·]/)[0]
      : (school.defaultTutors || '').split(/[,·]/)[0]
  ).trim();

  // Documentation photos from observations (shared for both TK & SD) - Filter out "izin" observations
  const studentUuid = resolveStudentUuid(student.id);
  const studentObs = (state.databaseObservations || [])
    .filter(obs => (obs.student_id === student.id || obs.student_id === studentUuid) && !isObservationExcused(obs))
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));

  if (state.showDocumentationPhotos && studentObs.some(obs => obs.photo_path && !obs.photo_signed_url)) {
    if (typeof signObservationPhotos === 'function') {
      signObservationPhotos(state.databaseObservations).then(() => {
        renderStudentReportContent();
      }).catch(() => { });
    }
  }

  const obsPhotos = studentObs
    .map(obs => {
      let rawUrl = (state.showDocumentationPhotos ? (obs.photo_signed_url || obs.photo_url) : '') || '';
      if (state.showDocumentationPhotos && !rawUrl && obs.photo_path && typeof signedPhotoCache !== 'undefined' && signedPhotoCache.has(obs.photo_path)) {
        rawUrl = signedPhotoCache.get(obs.photo_path).url;
      }
      const safeUrl = typeof safeHttpsUrl === 'function' ? safeHttpsUrl(rawUrl) : rawUrl;
      const createdAt = obs.created_at ? new Date(obs.created_at) : null;
      const dateFormatted = createdAt && !Number.isNaN(createdAt.getTime())
        ? createdAt.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' })
        : (obs.time || '');
      const missionDriveStatus = getMissionDriveStatus(obs, student);
      return {
        id: obs.id,
        photoPath: obs.original_photo_path || obs.photo_path,
        url: safeUrl,
        title: obs.milestone || (lang === 'id' ? 'Momen Pembelajaran' : 'Learning Moment'),
        caption: obs.anecdote || '',
        date: dateFormatted,
        driveUrl: missionDriveStatus.driveUrl,
        driveStatus: missionDriveStatus,
        isOff: !state.showDocumentationPhotos,
      };
    })
    .filter(item => item.url || item.photoPath || item.caption || item.driveUrl);

  const photos = obsPhotos.length > 0
    ? obsPhotos
    : (activeData.photos && activeData.photos.length > 0 ? activeData.photos : (student.gallery || []));

  window.__currentReportPhotos = photos;
  const hasPhotoAccess = Boolean(student?.has_photo_access ?? (isParent ? state.currentUser?.has_photo_access : true));

  // -------------------------------------------------------------
  // CONDITIONAL TEMPLATE ROUTING:
  // Kategori SD ("Azhari", "Miftahul Ulum", "Citra Alam") vs PAUD / TK ("Masa Kecil", "Early Step")
  // -------------------------------------------------------------
  const isSD = isPrimarySchool(schoolKey, student);
  const useScoresMode = resolveReportAssessmentMode(schoolKey, student, activeData) === 'scores';

  if (useScoresMode) {
    // ============================================================
    // SD TEMPLATE (Matching User Spec & media_1794964923846_f0d3e72b.png)
    // NOTE: Tanda Tangan (TTD) dihapus khusus template SD agar bersih
    // ============================================================
    const sdScores = {
      keterlibatan_aktif: activeData.skillRatings?.scores?.keterlibatan_aktif
        ?? (typeof activeData.skillRatings?.keterlibatan_aktif === 'number' ? activeData.skillRatings.keterlibatan_aktif : 95),
      kreatif: activeData.skillRatings?.scores?.kreatif
        ?? (typeof activeData.skillRatings?.kreatif === 'number' ? activeData.skillRatings.kreatif : 92),
      digital_innovation: activeData.skillRatings?.scores?.digital_innovation
        ?? (typeof activeData.skillRatings?.digital_innovation === 'number' ? activeData.skillRatings.digital_innovation : 90),
      problem_solving: activeData.skillRatings?.scores?.problem_solving
        ?? (typeof activeData.skillRatings?.problem_solving === 'number' ? activeData.skillRatings.problem_solving : 88),
      collaboration: activeData.skillRatings?.scores?.collaboration
        ?? (typeof activeData.skillRatings?.collaboration === 'number' ? activeData.skillRatings.collaboration : 90)
    };

    const sdPredicates = {
      keterlibatan_aktif: getScorePredicate(sdScores.keterlibatan_aktif, lang),
      kreatif: getScorePredicate(sdScores.kreatif, lang),
      digital_innovation: getScorePredicate(sdScores.digital_innovation, lang),
      problem_solving: getScorePredicate(sdScores.problem_solving, lang),
      collaboration: getScorePredicate(sdScores.collaboration, lang)
    };

    let saranList = [];
    if (activeData.developmentNotes && activeData.developmentNotes.trim().length > 0) {
      saranList = activeData.developmentNotes
        .split('\n')
        .map(line => line.replace(/^[-*•]\s*/, '').trim())
        .filter(line => line.length > 0);
    }
    if (saranList.length === 0) {
      saranList = [
        'menunjukkan keaktifan dan pemahaman yang sangat baik selama kegiatan',
        'terus mengembangkan kreativitas melalui berbagai proyek sederhana'
      ];
    }

    const attMatch = String(activeData.attendanceDisplay || '').match(/(\d+)%/);
    let attendancePct = attMatch ? parseInt(attMatch[1], 10) : 92;
    if (isNaN(attendancePct) || attendancePct < 0) attendancePct = 92;
    if (attendancePct > 100) attendancePct = 100;

    const defaultSdObjs = [
      'mengenali berbagai jenis input sederhana, seperti tombol, sensor cahaya, dan sensor gerak',
      'mengenali berbagai jenis output sederhana, seperti LED, buzzer, dan motor',
      'menunjukkan pemahaman cara kerja Tilt Sensor sebagai input untuk mengaktifkan output',
      'mencoba menggunakan Motor DC sebagai aktuator untuk menghasilkan gerakan',
      'membuat rangkaian sederhana yang menghubungkan sensor sebagai input dan aktuator sebagai output'
    ];
    const sdObjs = (learningObjs && learningObjs.length > 0) ? learningObjs : defaultSdObjs;

    const currentActiveUuid = resolveStudentUuid(student ? student.id : null);
    const currentSelectedTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
    const savedReportSd = activeData.savedReport || state.studentReportsCache?.[`${currentActiveUuid}_${currentSelectedTerm}`] || (student ? state.studentReportsCache?.[`${student.id}_${currentSelectedTerm}`] : null);
    const isRealData = Boolean(savedReportSd) || (
      Boolean(activeData.developmentNotes) &&
      activeData.developmentNotes.trim().length > 0 &&
      !activeData.developmentNotes.includes('menunjukkan keaktifan dan pemahaman yang sangat baik selama kegiatan\nterus mengembangkan kreativitas') &&
      !activeData.developmentNotes.includes('menunjukkan ketertarikan yang tinggi dalam mengeksplorasi perancangan modul')
    );
    // Status alert banner is EXCLUSIVELY for admin & tutors. Parents must NEVER see status badges/banners!
    const statusAlertBanner = (!isParent && isRealData) ? `
      <!-- Screen-Only Status Alert (Data Asli) -->
      <div class="print:hidden p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-between gap-3 text-xs shadow-2xs mb-2">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-2xs">✓</span>
          <div>
            <span class="font-extrabold text-emerald-950 text-xs sm:text-sm block">Status Data Jurnal: Sudah Diisi (Data Asli Database)</span>
            <span class="text-emerald-800 text-[11px] block mt-0.5">Laporan siswa ini telah diinput dan tersimpan resmi di database Supabase (Tersinkronisasi Realtime).</span>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-900 font-extrabold text-[10px] tracking-wider uppercase flex-shrink-0">
          ● Data Asli
        </span>
      </div>
    ` : (!isParent && !isRealData) ? `
      <!-- Screen-Only Status Alert (Data Dummy) -->
      <div class="print:hidden p-3.5 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xs mb-2">
        <div class="flex items-center gap-2.5">
          <span class="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-2xs">ℹ</span>
          <div>
            <span class="font-extrabold text-amber-950 text-xs sm:text-sm block">Status Data Jurnal: Belum Diisi (Data Dummy / Template)</span>
            <span class="text-amber-800 text-[11px] block mt-0.5">Nilai dan catatan di bawah masih berupa data contoh bawaan template. Klik tombol <b>"Edit Jurnal"</b> di atas untuk memasukkan nilai dan catatan asli.</span>
          </div>
        </div>
        <span class="px-2.5 py-1 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] tracking-wider uppercase flex-shrink-0 self-start sm:self-auto">
          ○ Data Dummy
        </span>
      </div>
    ` : '';

    container.innerHTML = `
      <div class="space-y-5 font-sans text-slate-900">
        ${statusAlertBanner}

        <!-- ================= 1. HEADER SD ================= -->
        <header class="pb-3.5 border-b border-slate-200 report-break-avoid">
          <div class="flex items-start justify-between gap-4">
            <div class="flex items-center gap-4 sm:gap-6">
              <div class="flex-shrink-0">
                ${school.logoHtml}
              </div>

              <div>
                <p class="text-xs sm:text-sm font-bold text-slate-800 tracking-wider uppercase mb-0.5">
                  ${lang === 'id' ? 'LAPORAN EKSTRAKURIKULER' : 'EXTRACURRICULAR REPORT'}
                </p>
                <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  ${escapeHTML(school.displayName)}
                </h1>
                <p class="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wider mt-0.5">
                  ${escapeHTML(termDisplayName.toUpperCase())}
                </p>
              </div>
            </div>

            <!-- Top Right: Official Plego Logo / Platform Identity -->
            <div class="flex items-center flex-shrink-0 pt-1">
              <img src="src/logo-plego-tp.png" alt="Logo Plego" class="h-10 sm:h-12 w-auto object-contain">
            </div>
          </div>

          <!-- Student Identity Block -->
          <div class="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-800 font-medium">
            <div class="grid grid-cols-[140px_10px_1fr] sm:grid-cols-[160px_12px_1fr] items-start">
              <span class="font-bold text-slate-900">${lang === 'id' ? 'Nama Peserta Didik' : 'Student Name'}</span>
              <span class="font-bold text-slate-900">:</span>
              <span class="font-bold text-slate-900">${escapeHTML(student.name)} ${student.nickname ? `<span class="text-slate-800 font-bold">(${escapeHTML(student.nickname)})</span>` : ''}</span>
            </div>
            <div class="grid grid-cols-[140px_10px_1fr] sm:grid-cols-[160px_12px_1fr] items-start">
              <span class="font-bold text-slate-900">${lang === 'id' ? 'Kelas' : 'Class'}</span>
              <span class="font-bold text-slate-900">:</span>
              <span class="font-semibold text-slate-800">${escapeHTML(student.className || '1A')}</span>
            </div>
            <div class="grid grid-cols-[140px_10px_1fr] sm:grid-cols-[160px_12px_1fr] items-start">
              <span class="font-bold text-slate-900">${lang === 'id' ? 'Pengampu' : 'Facilitators'}</span>
              <span class="font-bold text-slate-900">:</span>
              <span class="leading-relaxed text-slate-800">${escapeHTML(facilitatorsText)}</span>
            </div>
          </div>
        </header>

        <!-- ================= 2. BLOK OBJEKTIF PEMBELAJARAN ================= -->
        <section class="rounded-2xl border-2 border-[#1E3A8A] p-4 sm:p-5 relative report-break-avoid bg-white">
          <div class="inline-block bg-[#1E3A8A] text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3 shadow-2xs">
            ${lang === 'id' ? 'OBJEKTIF PEMBELAJARAN' : 'LEARNING OBJECTIVES'}
          </div>
          <ul class="space-y-1.5 text-xs sm:text-sm text-slate-800 leading-relaxed list-disc list-inside">
            ${sdObjs.map(obj => `
              <li>${escapeHTML(obj)}</li>
            `).join('')}
          </ul>
        </section>

        <!-- ================= 3. BLOK SKILL / KEMAMPUAN & SARAN PENGAMPU ================= -->
        <section class="rounded-2xl border-2 border-[#1E3A8A] p-4 sm:p-5 relative report-break-avoid bg-white">
          <div class="inline-block bg-[#1E3A8A] text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3.5 shadow-2xs">
            ${lang === 'id' ? 'SKILL / KEMAMPUAN &amp; DESKRIPSI CAPAIAN' : 'SKILLS, ABILITIES &amp; DESCRIPTIONS'}
          </div>

          <!-- Skill Scores Table with Narrative Descriptions -->
          <div class="overflow-x-auto">
            <table class="w-full border-collapse border border-[#1E3A8A]/30 text-xs sm:text-sm text-slate-800">
              <thead>
                <tr class="bg-slate-50/80">
                  <th class="border border-[#1E3A8A]/20 p-2.5 sm:p-3 text-center font-bold text-slate-900 w-1/5">Keterlibatan Aktif</th>
                  <th class="border border-[#1E3A8A]/20 p-2.5 sm:p-3 text-center font-bold text-slate-900 w-1/5">Kreatif</th>
                  <th class="border border-[#1E3A8A]/20 p-2.5 sm:p-3 text-center font-bold text-slate-900 w-1/5">Digital Innovation &amp; Inquiry</th>
                  <th class="border border-[#1E3A8A]/20 p-2.5 sm:p-3 text-center font-bold text-slate-900 w-1/5">Problem Solving</th>
                  <th class="border border-[#1E3A8A]/20 p-2.5 sm:p-3 text-center font-bold text-slate-900 w-1/5">Collaboration</th>
                </tr>
              </thead>
              <tbody>
                <tr class="bg-white">
                  <td class="border border-[#1E3A8A]/20 p-2.5 text-center font-extrabold text-[#1E3A8A] text-base sm:text-lg bg-blue-50/40">${sdScores.keterlibatan_aktif}</td>
                  <td class="border border-[#1E3A8A]/20 p-2.5 text-center font-extrabold text-[#1E3A8A] text-base sm:text-lg bg-blue-50/40">${sdScores.kreatif}</td>
                  <td class="border border-[#1E3A8A]/20 p-2.5 text-center font-extrabold text-[#1E3A8A] text-base sm:text-lg bg-blue-50/40">${sdScores.digital_innovation}</td>
                  <td class="border border-[#1E3A8A]/20 p-2.5 text-center font-extrabold text-[#1E3A8A] text-base sm:text-lg bg-blue-50/40">${sdScores.problem_solving}</td>
                  <td class="border border-[#1E3A8A]/20 p-2.5 text-center font-extrabold text-[#1E3A8A] text-base sm:text-lg bg-blue-50/40">${sdScores.collaboration}</td>
                </tr>
                <tr class="bg-white">
                  <td class="border border-[#1E3A8A]/20 p-3 text-left align-top bg-white">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] mb-1.5">
                      ${escapeHTML(sdPredicates.keterlibatan_aktif)}
                    </span>
                    <p class="text-[11px] sm:text-xs text-slate-700 leading-snug">
                      ${escapeHTML(getSdSkillNarrative('keterlibatan_aktif', sdPredicates.keterlibatan_aktif, sdScores.keterlibatan_aktif, lang))}
                    </p>
                  </td>
                  <td class="border border-[#1E3A8A]/20 p-3 text-left align-top bg-white">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] mb-1.5">
                      ${escapeHTML(sdPredicates.kreatif)}
                    </span>
                    <p class="text-[11px] sm:text-xs text-slate-700 leading-snug">
                      ${escapeHTML(getSdSkillNarrative('kreatif', sdPredicates.kreatif, sdScores.kreatif, lang))}
                    </p>
                  </td>
                  <td class="border border-[#1E3A8A]/20 p-3 text-left align-top bg-white">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] mb-1.5">
                      ${escapeHTML(sdPredicates.digital_innovation)}
                    </span>
                    <p class="text-[11px] sm:text-xs text-slate-700 leading-snug">
                      ${escapeHTML(getSdSkillNarrative('digital_innovation', sdPredicates.digital_innovation, sdScores.digital_innovation, lang))}
                    </p>
                  </td>
                  <td class="border border-[#1E3A8A]/20 p-3 text-left align-top bg-white">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] mb-1.5">
                      ${escapeHTML(sdPredicates.problem_solving)}
                    </span>
                    <p class="text-[11px] sm:text-xs text-slate-700 leading-snug">
                      ${escapeHTML(getSdSkillNarrative('problem_solving', sdPredicates.problem_solving, sdScores.problem_solving, lang))}
                    </p>
                  </td>
                  <td class="border border-[#1E3A8A]/20 p-3 text-left align-top bg-white">
                    <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#EFF6FF] text-[#1E3A8A] border border-[#BFDBFE] mb-1.5">
                      ${escapeHTML(sdPredicates.collaboration)}
                    </span>
                    <p class="text-[11px] sm:text-xs text-slate-700 leading-snug">
                      ${escapeHTML(getSdSkillNarrative('collaboration', sdPredicates.collaboration, sdScores.collaboration, lang))}
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Saran Pengampu Sub-Block -->
          <div class="mt-4 pt-3">
            <div class="inline-block bg-[#1E3A8A] text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-2.5 shadow-2xs">
              ${lang === 'id' ? 'SARAN PENGAMPU' : 'FACILITATOR SUGGESTIONS'}
            </div>
            <ul class="space-y-1.5 text-xs sm:text-sm text-slate-800 leading-relaxed list-disc list-inside">
              ${saranList.map(saran => `
                <li>${escapeHTML(saran)}</li>
              `).join('')}
            </ul>
          </div>
        </section>

        <!-- ================= 4. BLOK KEHADIRAN (Bar Indicator) ================= -->
        <section class="rounded-2xl border-2 border-[#1E3A8A] p-3 sm:p-4 flex items-center gap-3 sm:gap-4 relative report-break-avoid bg-white">
          <div class="inline-block bg-[#1E3A8A] text-white text-[11px] sm:text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-2xs flex-shrink-0">
            ${lang === 'id' ? 'KEHADIRAN' : 'ATTENDANCE'}
          </div>
          
          <!-- Progress Bar Track -->
          <div class="flex-1 bg-slate-100 rounded-full h-6 p-0.5 overflow-hidden border border-slate-200">
            <div class="bg-[#1E3A8A] h-full rounded-full transition-all duration-500" style="width: ${attendancePct}%;"></div>
          </div>

          <!-- Attendance Percentage Number -->
          <span class="text-base sm:text-lg font-black text-slate-900 flex-shrink-0 min-w-12 text-right">
            ${attendancePct}%
          </span>
        </section>

        <!-- ================= 5. BLOK DOKUMENTASI MOMEN PEMBELAJARAN (SD) ================= -->
        <section class="rounded-2xl border-2 border-[#1E3A8A] p-4 sm:p-5 relative report-break-avoid bg-white">
          <div class="inline-block bg-[#1E3A8A] text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3.5 shadow-2xs">
            ${lang === 'id' ? 'DOKUMENTASI MOMEN PEMBELAJARAN' : 'LEARNING MOMENT DOCUMENTATION'}
          </div>

          <!-- Documentation Drive Links Grid -->
          <div class="mt-2">
            ${photos && photos.length > 0 ? `
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                ${photos.map((item) => {
                  const missionDrive = item.driveUrl || student.drive_archive_url || '';
                  return `
                    <div class="rounded-xl border border-sand-300 p-3 bg-white flex flex-col justify-between hover:shadow-xs transition">
                      <div>
                        <span class="block text-xs font-bold text-slate-900 line-clamp-1" title="${escapeHTML(item.title || '')}">${escapeHTML(item.title || (lang === 'id' ? 'Momen Pembelajaran' : 'Learning Moment'))}</span>
                        <span class="block text-[10px] text-slate-500 mt-0.5">${escapeHTML(item.date || '')}</span>
                        <p class="text-[11px] text-slate-700 mt-1.5 leading-snug line-clamp-2">
                          ${escapeHTML(item.caption || '')}
                        </p>
                      </div>
                      <div class="mt-2.5 pt-2 border-t border-slate-200">
                        ${renderMissionDriveActionHtml(item.driveStatus || { isExpired: false, driveUrl: missionDrive }, lang, false)}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            ` : `
              <div class="py-8 px-4 text-center bg-sand-50/60 rounded-xl border border-dashed border-[#1E3A8A]/30">
                <p class="text-xs font-bold text-slate-800">
                  ${lang === 'id' ? 'Belum Ada Dokumentasi Observasi' : 'No Observation Documentation Yet'}
                </p>
                <p class="text-[11px] text-slate-600 mt-0.5">
                  ${lang === 'id' ? 'Tautan Google Drive dokumentasi observasi siswa akan muncul di sini setelah dicatat oleh tutor.' : 'Student observation Google Drive links will appear here once recorded by the tutor.'}
                </p>
              </div>
            `}
          </div>
        </section>

      </div>
    `;
    return;
  }

  // ============================================================
  // PAUD / TK TEMPLATE (Sekolah Masa Kecil Montessori & TK Early Step)
  // Checkbox Matrix & Standard Development Notes Template
  // ============================================================

  const currentActiveUuidTk = resolveStudentUuid(student ? student.id : null);
  const currentSelectedTermTk = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const savedReportTk = activeData.savedReport || state.studentReportsCache?.[`${currentActiveUuidTk}_${currentSelectedTermTk}`] || (student ? state.studentReportsCache?.[`${student.id}_${currentSelectedTermTk}`] : null);
  const isRealDataTk = Boolean(savedReportTk) || (
    Boolean(activeData.developmentNotes) &&
    activeData.developmentNotes.trim().length > 0 &&
    !activeData.developmentNotes.includes('menunjukkan keaktifan dan pemahaman yang sangat baik selama kegiatan\nterus mengembangkan kreativitas') &&
    !activeData.developmentNotes.includes('menunjukkan ketertarikan yang tinggi dalam mengeksplorasi perancangan modul')
  );
  // Status alert banner is EXCLUSIVELY for admin & tutors. Parents must NEVER see status badges/banners!
  const statusAlertBannerTk = (!isParent && isRealDataTk) ? `
    <!-- Screen-Only Status Alert (Data Asli) -->
    <div class="print:hidden p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 flex items-center justify-between gap-3 text-xs shadow-2xs mb-2">
      <div class="flex items-center gap-2.5">
        <span class="w-7 h-7 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-2xs">✓</span>
        <div>
          <span class="font-extrabold text-emerald-950 text-xs sm:text-sm block">Status Data Jurnal: Sudah Diisi (Data Asli Database)</span>
          <span class="text-emerald-800 text-[11px] block mt-0.5">Laporan siswa ini telah diinput dan tersimpan resmi di database Supabase (Tersinkronisasi Realtime).</span>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-900 font-extrabold text-[10px] tracking-wider uppercase flex-shrink-0">
        ● Data Asli
      </span>
    </div>
  ` : (!isParent && !isRealDataTk) ? `
    <!-- Screen-Only Status Alert (Data Dummy) -->
    <div class="print:hidden p-3.5 rounded-2xl bg-amber-50 border border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-2xs mb-2">
      <div class="flex items-center gap-2.5">
        <span class="w-7 h-7 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold text-sm flex-shrink-0 shadow-2xs">ℹ</span>
        <div>
          <span class="font-extrabold text-amber-950 text-xs sm:text-sm block">Status Data Jurnal: Belum Diisi (Data Dummy / Template)</span>
          <span class="text-amber-800 text-[11px] block mt-0.5">Catatan perkembangan di bawah masih berupa data contoh bawaan template. Klik tombol <b>"Edit Jurnal"</b> di atas untuk memasukkan catatan observasi asli.</span>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full bg-amber-200 text-amber-900 font-extrabold text-[10px] tracking-wider uppercase flex-shrink-0 self-start sm:self-auto">
        ○ Data Dummy
      </span>
    </div>
  ` : '';

  container.innerHTML = `
    <div class="space-y-6 font-sans text-slate-900">
      ${statusAlertBannerTk}

      <!-- ================= 1. HEADER SEKOLAH DINAMIS & LOGO ================= -->
      <header class="pb-4 border-b border-slate-200 report-break-avoid">
        <div class="flex items-start justify-between gap-4">
          
          <div class="flex items-center gap-4">
            <!-- School Circular Logo -->
            ${school.logoHtml}

            <!-- School Title & Subtitles -->
            <div>
              <p class="text-[11px] font-bold text-slate-700 tracking-wider uppercase leading-none mb-1">
                ${lang === 'id' ? 'JURNAL BELAJAR EKSTRAKURIKULER' : 'EXTRACURRICULAR LEARNING JOURNAL'}
              </p>
              <h1 class="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                ${escapeHTML(school.displayName)}
              </h1>
              <p class="text-xs font-bold text-slate-800 uppercase tracking-wider mt-1">
                ${escapeHTML(termDisplayName)}
              </p>
            </div>
          </div>

          <!-- Top Right: Official Plego Logo -->
          <div class="flex items-center flex-shrink-0 pt-1">
            <img src="src/logo-plego-tp.png" alt="Logo Plego" class="h-10 sm:h-12 w-auto object-contain">
          </div>
        </div>

        <!-- Student Identity Block -->
        <div class="mt-5 space-y-1.5 text-xs sm:text-sm text-slate-800 font-medium">
          <div class="grid grid-cols-[115px_8px_1fr] sm:grid-cols-[160px_12px_1fr] items-start">
            <span class="font-bold text-slate-900">${lang === 'id' ? 'Nama Peserta Didik' : 'Student Name'}</span>
            <span class="font-bold text-slate-900">:</span>
            <span class="font-bold text-slate-900">${escapeHTML(student.name)} ${student.className ? `<span class="text-slate-500 font-normal text-xs">(${escapeHTML(student.className)})</span>` : ''}</span>
          </div>
          <div class="grid grid-cols-[115px_8px_1fr] sm:grid-cols-[160px_12px_1fr] items-start">
            <span class="font-bold text-slate-900">${lang === 'id' ? 'Umur' : 'Age'}</span>
            <span class="font-bold text-slate-900">:</span>
            <span>${escapeHTML(studentAge)}</span>
          </div>
          <div class="grid grid-cols-[115px_8px_1fr] sm:grid-cols-[160px_12px_1fr] items-start">
            <span class="font-bold text-slate-900">${lang === 'id' ? 'Pengampu' : 'Facilitators'}</span>
            <span class="font-bold text-slate-900">:</span>
            <span class="leading-relaxed">${escapeHTML(facilitatorsText)}</span>
          </div>
        </div>
      </header>

      <!-- ================= 2. BLOK OBJEKTIF PEMBELAJARAN ================= -->
      <section class="rounded-2xl border-2 ${school.borderClass} p-4 sm:p-5 relative report-break-avoid">
        <div class="inline-block ${school.badgeBgClass} text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3 shadow-2xs">
          ${lang === 'id' ? 'OBJEKTIF PEMBELAJARAN' : 'LEARNING OBJECTIVES'}
        </div>
        <ul class="space-y-1.5 text-xs text-slate-800 leading-relaxed list-disc list-inside">
          ${learningObjs.map(obj => `
            <li>${escapeHTML(obj)}</li>
          `).join('')}
        </ul>
      </section>

      <!-- ================= 3. BLOK SKILL / KEMAMPUAN ================= -->
      <section class="rounded-2xl border-2 ${school.borderClass} p-4 sm:p-5 relative report-break-avoid">
        <div class="inline-block ${school.badgeBgClass} text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-3 shadow-2xs">
          ${lang === 'id' ? 'SKILL / KEMAMPUAN' : 'SKILLS &amp; ABILITIES'}
        </div>

        <div class="overflow-x-auto">
          <table class="w-full border-collapse border ${school.borderClass} text-xs text-slate-800">
            <thead>
              <tr class="bg-white">
                <th class="border ${school.borderClass} p-2.5 text-center font-bold text-slate-900 w-28 sm:w-32 bg-slate-50/50">
                  ${lang === 'id' ? 'Hasil observasi' : 'Observation Results'}
                </th>
                ${SKILL_COLUMNS.map(col => `
                  <th class="border ${school.borderClass} p-2 sm:p-2.5 text-center font-bold text-slate-900">
                    ${escapeHTML(lang === 'id' ? col.label_id : col.label_en)}
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              ${SKILL_LEVEL_ROWS.map(row => `
                <tr>
                  <td class="border ${school.borderClass} p-2 sm:p-2.5 font-medium text-center bg-slate-50/30 text-xs text-slate-800 leading-tight">
                    ${escapeHTML(lang === 'id' ? row.label_id : row.label_en)}
                  </td>
                  ${SKILL_COLUMNS.map(col => {
    const studentLevel = activeData.skillRatings?.[col.key];
    const isMatch = studentLevel === row.key;
    return `
                      <td class="border ${school.borderClass} p-2 text-center align-middle bg-white h-11 sm:h-12">
                        ${isMatch
        ? '<div class="w-7 h-7 sm:w-8 sm:h-8 mx-auto rounded-full border-2 border-emerald-600 text-emerald-600 font-bold flex items-center justify-center text-sm shadow-2xs">✓</div>'
        : ''}
                      </td>
                    `;
  }).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>

        <p class="text-[10px] sm:text-[11px] text-slate-600 mt-2.5 italic">
          ${lang === 'id'
      ? '✓ menunjukkan tingkat perkembangan yang paling menggambarkan perilaku anak berdasarkan pengamatan selama kegiatan Future Skill STEM &amp; Robotik.'
      : '✓ indicates the developmental stage that best reflects the child’s behavior based on Future Skill STEM &amp; Robotics observations.'}
        </p>

        <div class="mt-3 pt-2.5 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px] sm:text-[11px] text-slate-600">
          <div><strong class="text-slate-800">${lang === 'id' ? 'Mandiri &amp; Berinisiatif:' : 'Independent &amp; Proactive:'}</strong> ${lang === 'id' ? 'Mampu memimpin &amp; menyelesaikan eksplorasi secara mandiri dengan inisiatif tinggi.' : 'Leads and completes exploration independently with high initiative.'}</div>
          <div><strong class="text-slate-800">${lang === 'id' ? 'Mandiri:' : 'Independent:'}</strong> ${lang === 'id' ? 'Mampu merangkai &amp; menjalankan modul sesuai tujuan tanpa arahan berulang.' : 'Assembles and operates modules purposefully without repeated prompts.'}</div>
          <div><strong class="text-slate-800">${lang === 'id' ? 'Dengan Pendampingan:' : 'With Guidance:'}</strong> ${lang === 'id' ? 'Memahami alur kerja dan mampu menyelesaikan aktivitas dengan bimbingan tutor.' : 'Understands workflows and completes tasks with facilitator guidance.'}</div>
          <div><strong class="text-slate-800">${lang === 'id' ? 'Mulai Berkembang:' : 'Emerging:'}</strong> ${lang === 'id' ? 'Mulai menunjukkan ketertarikan, pengenalan sensor, dan eksplorasi awal.' : 'Shows emerging interest, sensor recognition, and initial exploration.'}</div>
        </div>
      </section>

      <!-- ================= 4. BLOK CATATAN PERKEMBANGAN SISWA ================= -->
      <section class="rounded-2xl border-2 ${school.borderClass} p-4 sm:p-5 relative report-break-avoid">
        <div class="inline-block ${school.badgeBgClass} text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider mb-2.5 shadow-2xs">
          ${lang === 'id' ? 'CATATAN PERKEMBANGAN SISWA' : 'STUDENT PROGRESS NOTES'}
        </div>
        <p class="text-xs text-slate-800 leading-relaxed font-normal whitespace-pre-line">
          ${escapeHTML(narrativeText)}
        </p>
      </section>

      <!-- ================= 5. BLOK KEHADIRAN & DOKUMENTASI PEMBELAJARAN ================= -->
      <section class="rounded-2xl border-2 ${school.borderClass} p-4 sm:p-5 relative report-break-avoid">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div class="inline-block ${school.badgeBgClass} text-white text-[11px] sm:text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider shadow-2xs">
            ${lang === 'id' ? 'KEHADIRAN &amp; DOKUMENTASI PEMBELAJARAN' : 'ATTENDANCE &amp; LEARNING DOCUMENTATION'}
          </div>
          <div class="text-xs font-bold text-slate-800">
            ${lang === 'id' ? 'Kehadiran' : 'Attendance'}: <span class="text-emerald-700 font-extrabold">${escapeHTML(attendanceDisplay)}</span>
          </div>
        </div>

        <!-- Documentation Drive Links Grid -->
        <div class="mt-2">
          ${photos && photos.length > 0 ? `
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
              ${photos.map((item) => {
                const missionDrive = item.driveUrl || student.drive_archive_url || '';
                return `
                  <div class="rounded-xl border ${school.borderClass}/40 p-3 bg-white flex flex-col justify-between hover:shadow-xs transition">
                    <div>
                      <span class="block text-xs font-bold text-forest line-clamp-1" title="${escapeHTML(item.title || '')}">${escapeHTML(item.title || (lang === 'id' ? 'Momen Pembelajaran' : 'Learning Moment'))}</span>
                      <span class="block text-[10px] text-forest-light mt-0.5">${escapeHTML(item.date || '')}</span>
                      <p class="text-[11px] text-forest-light mt-1.5 leading-snug line-clamp-2">
                        ${escapeHTML(item.caption || '')}
                      </p>
                    </div>
                    <div class="mt-2.5 pt-2 border-t border-sand-200">
                      ${renderMissionDriveActionHtml(item.driveStatus || { isExpired: false, driveUrl: missionDrive }, lang, false)}
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          ` : `
            <div class="py-8 px-4 text-center bg-sand-50/60 rounded-xl border border-dashed border-sand-300">
              <p class="text-xs font-bold text-forest">
                ${lang === 'id' ? 'Belum Ada Dokumentasi Observasi' : 'No Observation Documentation Yet'}
              </p>
              <p class="text-[11px] text-forest-light mt-0.5">
                ${lang === 'id' ? 'Tautan Google Drive dokumentasi observasi siswa akan muncul di sini setelah dicatat oleh tutor.' : 'Student observation Google Drive links will appear here once recorded by the tutor.'}
              </p>
            </div>
          `}
        </div>
      </section>


    </div>
  `;
}


function handleAttendanceSessionChange() {
  const attendedInput = document.getElementById('edit-report-attended-sessions');
  const totalInput = document.getElementById('edit-report-total-sessions');
  const percentInput = document.getElementById('edit-report-attendance-percent');
  const percentDisplay = document.getElementById('edit-report-attendance-percent-display');
  const previewText = document.getElementById('edit-report-attendance-preview-text');

  let attended = parseInt(attendedInput?.value, 10);
  let total = parseInt(totalInput?.value, 10);

  if (isNaN(total) || total < 1) total = 12;
  if (isNaN(attended) || attended < 0) attended = 0;
  if (attended > total) attended = total;

  if (attendedInput) attendedInput.value = attended;
  if (totalInput) totalInput.value = total;

  const pct = Math.round((attended / total) * 100);
  if (percentInput) percentInput.value = pct;
  if (percentDisplay) percentDisplay.textContent = `${pct}%`;
  if (previewText) previewText.textContent = `(${attended} dari ${total} Pertemuan)`;
}

function setAttendancePreset(attended, total = 12) {
  const attendedInput = document.getElementById('edit-report-attended-sessions');
  const totalInput = document.getElementById('edit-report-total-sessions');
  if (attendedInput) attendedInput.value = attended;
  if (totalInput) totalInput.value = total;
  handleAttendanceSessionChange();
}

function handleAttendancePercentDirectChange() {
  // Maintained for backward compatibility, delegates to session change
  handleAttendanceSessionChange();
}

// -------------------------------------------------------------
// FACILITATORS AUTO-DETECTION & MULTI-SELECT DROPDOWN HELPERS
// -------------------------------------------------------------
function getScheduledFacilitators(student) {
  if (!student) return '';

  const studentUuid = resolveStudentUuid(student.id);
  const dbStudent = (state.allStudents || []).find(s => s.id === studentUuid || s.id === student.id);
  const targetClassId = dbStudent?.classId || student.classId;
  const currentSchoolKey = student.schoolId || state.reportSelectedSchool || 'early_step';
  const schoolPreset = SCHOOL_REPORT_PRESETS[currentSchoolKey] || SCHOOL_REPORT_PRESETS.early_step;

  const foundTutors = new Set();

  if (Array.isArray(state.scheduleItems) && state.scheduleItems.length > 0) {
    // 1. Match by classId if available
    let matchingSchedules = targetClassId
      ? state.scheduleItems.filter(item => item.classId === targetClassId)
      : [];

    // 2. If no direct classId match, match by school keywords in class name
    if (matchingSchedules.length === 0) {
      const keywords = {
        early_step: ['early step', 'tk b', 'tk-b'],
        azhari: ['azhari', 'rasuna'],
        masa_kecil: ['masa kecil', 'green'],
        citra_alam: ['citra alam', 'red', 'yellow']
      }[currentSchoolKey] || [currentSchoolKey];

      matchingSchedules = state.scheduleItems.filter(item => {
        const clsName = String(item.className || '').toLowerCase();
        return keywords.some(kw => clsName.includes(kw));
      });
    }

    matchingSchedules.forEach(item => {
      if (item.tutorName && item.tutorName !== '—' && !item.tutorName.includes('null')) {
        foundTutors.add(item.tutorName.trim());
      }
      if (item.assistantTutorName && item.assistantTutorName !== '—' && !item.assistantTutorName.includes('null')) {
        foundTutors.add(item.assistantTutorName.trim());
      }
    });
  }

  if (foundTutors.size > 0) {
    return Array.from(foundTutors).join(' · ');
  }

  return (state.lang === 'id' ? schoolPreset.defaultTutors_id : schoolPreset.defaultTutors_en) || schoolPreset.defaultTutors || 'Tim Tutor Plego';
}

function getAllEducatorsList() {
  const tutors = [];
  const admins = [];

  // Tutors from state.tutors
  (state.tutors || []).forEach(t => {
    if (t && t.full_name && !tutors.some(existing => existing.name.toLowerCase() === t.full_name.toLowerCase())) {
      tutors.push({ id: t.id, name: t.full_name, type: 'tutor' });
    }
  });

  // Common preset tutors fallback
  const defaultTutorNames = [
    'Athiyyah Syifa, S.Pd',
    'Karina Liandra, S.Pd',
    'Astria, S.Si',
    'Ghina Salma Susilo, S.Si',
    'Ratu Rina Syafira, S.Pd',
    'Ai Syarifah Maulida',
    'Nadhiyaa Shafa Mufidah',
    'Rafasya Hurul \'Ain',
    'Ratasya Andhini'
  ];
  defaultTutorNames.forEach(name => {
    const baseName = name.split(',')[0].toLowerCase().trim();
    if (!tutors.some(t => t.name.toLowerCase().includes(baseName))) {
      tutors.push({ id: `preset-${name}`, name: name, type: 'tutor' });
    }
  });

  // Admins from state.admins and ADMIN_IDENTITIES
  (state.admins || []).forEach(a => {
    if (a && a.full_name && !admins.some(existing => existing.name.toLowerCase() === a.full_name.toLowerCase())) {
      admins.push({ id: a.id, name: a.full_name, type: 'admin' });
    }
  });
  Object.values(ADMIN_IDENTITIES).forEach(name => {
    if (!admins.some(a => a.name.toLowerCase() === name.toLowerCase())) {
      admins.push({ id: `admin-${name}`, name: name, type: 'admin' });
    }
  });

  return { tutors, admins };
}

function populateFacilitatorDropdown() {
  const tutorOptgroup = document.getElementById('optgroup-facilitator-tutors');
  const adminOptgroup = document.getElementById('optgroup-facilitator-admins');
  if (!tutorOptgroup || !adminOptgroup) return;

  const { tutors, admins } = getAllEducatorsList();

  tutorOptgroup.innerHTML = tutors.map(t => `
    <option value="${escapeHTML(t.name)}">${escapeHTML(t.name)}</option>
  `).join('');

  adminOptgroup.innerHTML = admins.map(a => `
    <option value="${escapeHTML(a.name)}">${escapeHTML(a.name)} (Admin)</option>
  `).join('');
}

function renderFacilitatorPills() {
  const container = document.getElementById('edit-report-facilitator-pills');
  if (!container) return;

  const input = document.getElementById('edit-report-facilitators');
  const currentVal = (input?.value || '').toLowerCase();

  const { tutors, admins } = getAllEducatorsList();
  const candidateNames = [];
  tutors.forEach(t => {
    if (!candidateNames.includes(t.name)) candidateNames.push(t.name);
  });
  admins.forEach(a => {
    if (!candidateNames.includes(a.name)) candidateNames.push(a.name);
  });

  container.innerHTML = `
    <span class="text-[10px] text-forest-light font-bold self-center">Pilih cepat:</span>
    ${candidateNames.slice(0, 7).map(name => {
    const baseName = name.split(',')[0].toLowerCase().trim();
    const isSelected = currentVal.includes(baseName);
    return `
        <button type="button" onclick="toggleFacilitatorName('${escapeHTML(name)}')"
          class="px-2 py-0.5 rounded-full text-[10px] font-bold transition flex items-center gap-1 cursor-pointer ${isSelected
        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
        : 'bg-sand-100 hover:bg-sand-200 text-forest border border-sand-300'
      }">
          <span>${isSelected ? '✓' : '＋'}</span>
          <span>${escapeHTML(name.split(',')[0])}</span>
        </button>
      `;
  }).join('')}
  `;
}

function handleSelectFacilitatorFromDropdown(selectEl) {
  if (!selectEl || !selectEl.value) return;
  const nameToAdd = selectEl.value.trim();
  addFacilitatorName(nameToAdd);
  selectEl.value = '';
}

function addFacilitatorName(name) {
  const input = document.getElementById('edit-report-facilitators');
  if (!input) return;
  const currentVal = input.value.trim();
  if (!currentVal) {
    input.value = name;
  } else {
    const baseName = name.split(',')[0].toLowerCase().trim();
    if (currentVal.toLowerCase().includes(baseName)) {
      showToast(state.lang === 'id' ? `${name} sudah ada dalam daftar pengampu.` : `${name} is already listed.`, 'ℹ️');
      return;
    }
    input.value = `${currentVal} · ${name}`;
  }
  renderFacilitatorPills();
  showToast(state.lang === 'id' ? `${name} ditambahkan!` : `${name} added!`, '✅');
}

function toggleFacilitatorName(name) {
  const input = document.getElementById('edit-report-facilitators');
  if (!input) return;
  const currentVal = input.value.trim();
  if (!currentVal) {
    input.value = name;
    renderFacilitatorPills();
    return;
  }
  let items = currentVal.split(/\s*·\s*/).map(s => s.trim()).filter(Boolean);
  const baseName = name.split(',')[0].toLowerCase().trim();
  const existingIndex = items.findIndex(item => item.toLowerCase().includes(baseName));
  if (existingIndex >= 0) {
    items.splice(existingIndex, 1);
    input.value = items.join(' · ');
  } else {
    items.push(name);
    input.value = items.join(' · ');
  }
  renderFacilitatorPills();
}

function syncFacilitatorsFromSchedule() {
  const student = findReportStudent(state.reportSelectedStudentId);
  const scheduled = getScheduledFacilitators(student);
  const facInput = document.getElementById('edit-report-facilitators');
  if (facInput && scheduled) {
    facInput.value = scheduled;
    renderFacilitatorPills();
    showToast(state.lang === 'id' ? 'Nama pengampu disinkronkan dari jadwal mengajar.' : 'Facilitators synced from schedule.', '📅');
  }
}

function getActiveReportValues(student, term) {
  const studentUuid = resolveStudentUuid(student.id);
  const currentTerm = term || state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const cacheKey = `${studentUuid}_${currentTerm}`;
  const savedReport = state.studentReportsCache?.[cacheKey] || (student ? state.studentReportsCache?.[`${student.id}_${currentTerm}`] : null);
  const lang = state.lang || 'id';
  const schoolKey = student.schoolId || state.reportSelectedSchool || 'masa_kecil';
  const isSD = isPrimarySchool(schoolKey, student);

  // 1. Learning Objectives
  let objectives = [];
  if (savedReport && Array.isArray(savedReport.learning_objectives) && savedReport.learning_objectives.length > 0) {
    objectives = savedReport.learning_objectives;
  } else if (student.learningObjectives) {
    objectives = (lang === 'id' ? student.learningObjectives.id : student.learningObjectives.en) || student.learningObjectives || [];
  } else if (isSD) {
    objectives = [
      'mengenali berbagai jenis input sederhana, seperti tombol, sensor cahaya, dan sensor gerak',
      'mengenali berbagai jenis output sederhana, seperti LED, buzzer, dan motor',
      'menunjukkan pemahaman cara kerja Tilt Sensor sebagai input untuk mengaktifkan output',
      'mencoba menggunakan Motor DC sebagai aktuator untuk menghasilkan gerakan',
      'membuat rangkaian sederhana yang menghubungkan sensor sebagai input dan aktuator sebagai output'
    ];
  }

  // 2. Skill Ratings
  let skillRatings = {};
  const defaultMode = getDefaultSchoolReportMode(schoolKey, student);
  if (savedReport && savedReport.skill_ratings && typeof savedReport.skill_ratings === 'object') {
    skillRatings = savedReport.skill_ratings;
  } else if (student.skillRatings) {
    skillRatings = student.skillRatings;
  } else if (defaultMode === 'scores') {
    skillRatings = {
      _format: 'sd',
      scores: { keterlibatan_aktif: 95, kreatif: 92, digital_innovation: 90, problem_solving: 88, collaboration: 90 },
      predicates: { keterlibatan_aktif: 'Sangat Mahir', kreatif: 'Sangat Mahir', digital_innovation: 'Sangat Mahir', problem_solving: 'Mahir', collaboration: 'Sangat Mahir' }
    };
  } else {
    skillRatings = {
      _format: 'checklist',
      keterlibatan_aktif: 'mandiri',
      kreatif: 'mandiri',
      digital_innovation: 'mandiri',
      problem_solving: 'mandiri',
      collaboration: 'mandiri'
    };
  }

  // 3. Development Notes / Saran Pengampu
  let developmentNotes = '';
  if (savedReport && typeof savedReport.development_notes === 'string') {
    developmentNotes = savedReport.development_notes;
  } else if (student.narrativeFeedback) {
    developmentNotes = (lang === 'id' ? student.narrativeFeedback.id : student.narrativeFeedback.en) || student.narrativeFeedback || '';
  } else if (isSD) {
    developmentNotes = 'menunjukkan keaktifan dan pemahaman yang sangat baik selama kegiatan\nterus mengembangkan kreativitas melalui berbagai proyek sederhana';
  }

  // 4. Attendance
  let attendanceDisplay = '';
  if (savedReport && savedReport.attendance_percentage) {
    attendanceDisplay = savedReport.attendance_percentage;
  } else if (student.attendance) {
    const note = lang === 'id' ? student.attendance.note_id : student.attendance.note_en;
    attendanceDisplay = `${student.attendance.percent}% (${note || ''})`;
  } else if (isSD) {
    attendanceDisplay = '92% (11 dari 12 Pertemuan)';
  } else {
    attendanceDisplay = '100% (12 dari 12 Pertemuan)';
  }

  // 5. Umur & Pengampu (Customizable per report in skill_ratings._custom_age & _custom_tutors)
  let studentAge = '';
  if (savedReport && savedReport.skill_ratings && savedReport.skill_ratings._custom_age) {
    studentAge = savedReport.skill_ratings._custom_age;
  } else {
    studentAge = (lang === 'id' ? student.age_id : student.age_en) || student.age || '5 Tahun';
  }

  let facilitators = '';
  if (savedReport && savedReport.skill_ratings && savedReport.skill_ratings._custom_tutors) {
    facilitators = savedReport.skill_ratings._custom_tutors;
  } else {
    // Automatically retrieve from teaching schedule (Request 1)
    facilitators = getScheduledFacilitators(student);
  }

  return {
    objectives,
    skillRatings,
    developmentNotes,
    attendanceDisplay,
    studentAge,
    facilitators,
    savedReport
  };
}

async function loadStudentReportFromSupabase(studentId, term, force = false) {
  const studentUuid = resolveStudentUuid(studentId);
  const selectedTerm = term || state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const cacheKey = `${studentUuid}_${selectedTerm}`;

  if (!state.studentReportsCache) state.studentReportsCache = {};

  if (!force && state.studentReportsCache[cacheKey]) {
    return state.studentReportsCache[cacheKey];
  }

  if (typeof sb !== 'undefined' && sb) {
    try {
      const { data, error } = await sb
        .from('student_reports')
        .select('id, student_id, term, learning_objectives, skill_ratings, development_notes, attendance_percentage, updated_at')
        .eq('student_id', studentUuid)
        .eq('term', selectedTerm)
        .maybeSingle();

      if (!error && data) {
        state.studentReportsCache[cacheKey] = data;
        // Trigger live re-render if matches currently active view
        const currentActiveUuid = resolveStudentUuid(state.reportSelectedStudentId);
        if (currentActiveUuid === studentUuid) {
          renderStudentReportContent();
          updateReportStatusBadges();
        }
      }
    } catch (err) {
      console.warn('[studentReport] Supabase select warning:', err);
    }
  }

  return state.studentReportsCache[cacheKey] || null;
}

function subscribeStudentReportsRealtime() {
  if (typeof sb === 'undefined' || !sb || state.studentReportsSubscribed) return;
  try {
    sb.channel('student_reports_realtime_sync')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'student_reports' }, payload => {
        const record = payload.new;
        if (record && record.student_id && record.term) {
          const cacheKey = `${record.student_id}_${record.term}`;
          if (!state.studentReportsCache) state.studentReportsCache = {};
          state.studentReportsCache[cacheKey] = record;

          const currentStudentUuid = resolveStudentUuid(state.reportSelectedStudentId);
          const currentTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
          if (record.student_id === currentStudentUuid && record.term === currentTerm) {
            renderStudentReportContent();
          }
        }
      })
      .subscribe();
    state.studentReportsSubscribed = true;
  } catch (err) {
    console.warn('[studentReport] realtime subscribe warning:', err);
  }
}

function renderEditReportSkillMatrix(currentRatings = {}) {
  const tbody = document.getElementById('edit-report-skills-tbody');
  if (!tbody) return;
  const lang = state.lang || 'id';

  tbody.innerHTML = SKILL_LEVEL_ROWS.map(row => `
    <tr class="hover:bg-sand-50/70 transition">
      <td class="p-2.5 font-bold text-forest text-xs bg-sand-50/50">
        ${escapeHTML(lang === 'id' ? row.label_id : row.label_en)}
      </td>
      ${SKILL_COLUMNS.map(col => {
    const isChecked = currentRatings[col.key] === row.key;
    return `
          <td class="p-2 text-center align-middle border-l border-sand-200">
            <label class="inline-flex items-center justify-center p-1.5 cursor-pointer rounded-lg hover:bg-emerald-50 transition">
              <input type="radio" name="skill_${col.key}" value="${row.key}"
                ${isChecked ? 'checked' : ''}
                class="w-4 h-4 text-emerald-600 focus:ring-emerald-500 accent-emerald-600 cursor-pointer">
            </label>
          </td>
        `;
  }).join('')}
    </tr>
  `).join('');
}

function openEditReportModal() {
  const isParent = state.currentUser?.role === 'parent';
  if (isParent) {
    showToast(state.lang === 'id' ? 'Akses dibatasi. Hanya Admin dan Tutor yang dapat mengedit rapor.' : 'Access restricted to Admin and Tutor.', '🔒');
    return;
  }

  const student = findReportStudent(state.reportSelectedStudentId);
  if (!student) {
    showToast(state.lang === 'id' ? 'Pilih siswa terlebih dahulu untuk mengedit rapor.' : 'Please select a student first to edit report.', '⚠️');
    return;
  }
  const schoolKey = (student && student.schoolId) || state.reportSelectedSchool || 'masa_kecil';
  const school = SCHOOL_REPORT_PRESETS[schoolKey] || SCHOOL_REPORT_PRESETS.masa_kecil || SCHOOL_REPORT_PRESETS.early_step;
  const currentTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';

  // 1. Set Modal Meta Information
  const nameEl = document.getElementById('edit-report-student-name');
  if (nameEl) nameEl.textContent = `${student.name} (${school.shortName || school.name})`;

  const termEl = document.getElementById('edit-report-term-label');
  if (termEl) termEl.textContent = currentTerm;

  // 2. Fetch Active Data (from DB cache or student presets)
  const activeData = getActiveReportValues(student, currentTerm);
  const isSD = isPrimarySchool(schoolKey, student);

  // 0. Fill Student Age & Facilitators
  const ageWrapper = document.getElementById('edit-report-age-wrapper');
  if (ageWrapper) {
    ageWrapper.style.display = isSD ? 'none' : '';
  }
  const ageInput = document.getElementById('edit-report-student-age');
  if (ageInput) ageInput.value = activeData.studentAge || student.age || '5 Tahun';

  const facInput = document.getElementById('edit-report-facilitators');
  if (facInput) {
    const facVal = (typeof activeData.facilitators === 'string' ? activeData.facilitators : (Array.isArray(activeData.facilitators) ? activeData.facilitators.join(' · ') : '')) || school.defaultTutors;
    facInput.value = facVal;
  }
  populateFacilitatorDropdown();
  renderFacilitatorPills();

  // 3. Fill Learning Objectives Textarea
  const objInput = document.getElementById('edit-report-objectives');
  if (objInput) {
    objInput.value = Array.isArray(activeData.objectives) ? activeData.objectives.join('\n') : '';
  }

  // 4. Toggle & Populate Skill Section (Checklist Matrix vs Numeric Scores)
  const activeMode = resolveReportAssessmentMode(schoolKey, student, activeData);
  window.__lastEditReportRatings = activeData.skillRatings || {};
  applyEditReportAssessmentModeUI(activeMode, activeData);

  // 6. Fill Attendance Sessions
  const attMatch = String(activeData.attendanceDisplay || '').match(/(\d+)\s*dari\s*(\d+)/i);
  const attended = attMatch ? parseInt(attMatch[1], 10) : (isSD ? 11 : 12);
  const total = attMatch ? parseInt(attMatch[2], 10) : 12;
  const attendedInput = document.getElementById('edit-report-attended-sessions');
  const totalInput = document.getElementById('edit-report-total-sessions');
  if (attendedInput) attendedInput.value = attended;
  if (totalInput) totalInput.value = total;
  handleAttendanceSessionChange();

  // Show Modal
  openModal('modal-edit-report');
}

async function handleSaveStudentReportSubmit(event) {
  if (event) event.preventDefault();

  const isParent = state.currentUser?.role === 'parent';
  if (isParent) {
    showToast(state.lang === 'id' ? 'Akses dibatasi.' : 'Access restricted.', '🔒');
    return;
  }

  const student = findReportStudent(state.reportSelectedStudentId);
  if (!student) {
    showToast(state.lang === 'id' ? 'Pilih siswa terlebih dahulu.' : 'Please select a student first.', '⚠️');
    return;
  }
  const studentUuid = resolveStudentUuid(student.id);
  const currentTerm = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const schoolKey = (student && student.schoolId) || state.reportSelectedSchool || 'masa_kecil';
  const isSD = isPrimarySchool(schoolKey, student);

  // 1. Objectives array
  const rawObj = document.getElementById('edit-report-objectives')?.value || '';
  const learning_objectives = rawObj
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0);

  if (learning_objectives.length === 0) {
    showToast(state.lang === 'id' ? 'Mohon cantumkan minimal satu poin objektif pembelajaran.' : 'Please enter at least one learning objective.', '⚠️');
    return;
  }

  // 2. Skill ratings matrix (Mode: Checklist vs Numeric Scores)
  const selectedMode = document.getElementById('edit-report-assessment-mode')?.value
    || resolveReportAssessmentMode(schoolKey, student, null);
  let skill_ratings = {};
  if (selectedMode === 'scores') {
    const aktifScore = parseInt(document.getElementById('edit-report-sd-aktif')?.value, 10) || 95;
    const kreatifScore = parseInt(document.getElementById('edit-report-sd-kreatif')?.value, 10) || 92;
    const digitalScore = parseInt(document.getElementById('edit-report-sd-digital')?.value, 10) || 90;
    const problemScore = parseInt(document.getElementById('edit-report-sd-problem')?.value, 10) || 88;
    const collabScore = parseInt(document.getElementById('edit-report-sd-collab')?.value, 10) || 90;

    skill_ratings = {
      _format: 'sd',
      _explicitMode: 'scores',
      scores: {
        keterlibatan_aktif: aktifScore,
        kreatif: kreatifScore,
        digital_innovation: digitalScore,
        problem_solving: problemScore,
        collaboration: collabScore
      },
      predicates: {
        keterlibatan_aktif: getScorePredicate(aktifScore),
        kreatif: getScorePredicate(kreatifScore),
        digital_innovation: getScorePredicate(digitalScore),
        problem_solving: getScorePredicate(problemScore),
        collaboration: getScorePredicate(collabScore)
      }
    };
  } else {
    skill_ratings = {
      _format: 'checklist',
      _explicitMode: 'checklist'
    };
    SKILL_COLUMNS.forEach(col => {
      const checked = document.querySelector(`input[name="skill_${col.key}"]:checked`);
      skill_ratings[col.key] = checked ? checked.value : 'mandiri';
    });
  }

  // 3. Development notes / Saran Pengampu
  const development_notes = (document.getElementById('edit-report-notes')?.value || '').trim();

  // 4. Attendance percentage from session inputs
  const attendedInput = document.getElementById('edit-report-attended-sessions');
  const totalInput = document.getElementById('edit-report-total-sessions');
  const attended = attendedInput ? parseInt(attendedInput.value, 10) || 12 : 12;
  const total = totalInput ? parseInt(totalInput.value, 10) || 12 : 12;
  const percent = Math.round((attended / total) * 100);
  const attendance_percentage = `${percent}% (${attended} dari ${total} Pertemuan)`;

  // 5. Custom Student Age & Facilitators inside skill_ratings
  const customAge = (document.getElementById('edit-report-student-age')?.value || '').trim();
  const customFacilitators = (document.getElementById('edit-report-facilitators')?.value || '').trim();
  if (customAge && !isSD) skill_ratings._custom_age = customAge;
  if (customFacilitators) skill_ratings._custom_tutors = customFacilitators;

  // Build Payload according to student_reports schema
  const payload = {
    student_id: studentUuid,
    term: currentTerm,
    learning_objectives: learning_objectives,
    skill_ratings: skill_ratings,
    development_notes: development_notes,
    attendance_percentage: attendance_percentage,
    updated_at: new Date().toISOString()
  };

  const cacheKey = `${studentUuid}_${currentTerm}`;
  const existingRecord = state.studentReportsCache?.[cacheKey];
  if (existingRecord && existingRecord.id && !String(existingRecord.id).startsWith('local-')) {
    payload.id = existingRecord.id;
  }

  // Visual loading state
  const saveBtn = document.getElementById('btn-save-report');
  const spinner = document.getElementById('save-report-spinner');
  const btnText = document.getElementById('save-report-btn-text');
  if (saveBtn) saveBtn.disabled = true;
  if (spinner) spinner.classList.remove('hidden');
  if (btnText) btnText.textContent = state.lang === 'id' ? 'Menyimpan...' : 'Saving...';

  try {
    let savedData = null;

    if (typeof sb !== 'undefined' && sb) {
      // Upsert query to Supabase student_reports table
      let { data, error } = await sb
        .from('student_reports')
        .upsert(payload)
        .select()
        .single();

      if (error) {
        console.warn('[Supabase] student_reports upsert error:', error);
        if (error.code === 'PGRST205' || error.message?.includes('not find the table') || error.message?.includes('does not exist')) {
          showToast(state.lang === 'id'
            ? 'Tabel student_reports belum dibuat di Supabase. Silakan jalankan student_reports.sql di SQL Editor.'
            : 'student_reports table not found. Please run student_reports.sql in Supabase SQL Editor.', '⚠️');
        } else {
          showToast(`Error Supabase: ${error.message || 'Gagal menyimpan'}`, '❌');
        }
        // Fallback local save to guarantee no data loss for tutor
        savedData = { ...payload, id: payload.id || 'local-' + Date.now() };
      } else {
        savedData = data;
        showToast(state.lang === 'id' ? 'Jurnal Belajar berhasil disimpan ke Supabase!' : 'Learning Journal successfully saved to Supabase!', '✅');
      }
    } else {
      savedData = { ...payload, id: payload.id || 'local-' + Date.now() };
      showToast(state.lang === 'id' ? 'Tersimpan lokal (database offline)' : 'Saved locally (offline)', 'ℹ️');
    }

    // Update in-memory cache
    if (!state.studentReportsCache) state.studentReportsCache = {};
    state.studentReportsCache[cacheKey] = savedData;

    // Close Modal
    closeModal('modal-edit-report');

    // Requirement 4: Sinkronisasi Real-Time
    // Immediately reflect changes on preview and printable sheet
    renderStudentReportContent();

  } catch (err) {
    console.error('[studentReport] Error during save:', err);
    showToast(state.lang === 'id' ? 'Terjadi kesalahan saat menyimpan data.' : 'An error occurred while saving.', '❌');
  } finally {
    if (saveBtn) saveBtn.disabled = false;
    if (spinner) spinner.classList.add('hidden');
    if (btnText) btnText.textContent = state.lang === 'id' ? 'Simpan Perubahan' : 'Save Changes';
  }
}



function handleReportPhotoClick(index) {
  const photo = window.__currentReportPhotos?.[index];
  if (!photo) return;
  if (!photo.url && photo.id) {
    loadAndPreviewSinglePhoto(photo.id);
    return;
  }
  openPhotoModal(photo.url, photo.title, photo.caption, photo.date);
}

window.handleReportPhotoClick = handleReportPhotoClick;
window.resolveStudentUuid = resolveStudentUuid;
window.getStudentSchoolKey = getStudentSchoolKey;
window.findReportStudent = findReportStudent;
window.isPrimarySchool = isPrimarySchool;
window.getScorePredicate = getScorePredicate;
window.setSdScoreInput = setSdScoreInput;
window.handleSdScoreChange = handleSdScoreChange;
window.switchReportSchool = switchReportSchool;
window.switchReportStudent = switchReportStudent;
window.switchReportTerm = switchReportTerm;
window.printStudentReport = printStudentReport;
window.loadParentsFromSupabase = loadParentsFromSupabase;
window.filterParentsList = filterParentsList;
window.renderParents = renderParents;
window.openEditParentModal = openEditParentModal;
window.handleSaveEditParent = handleSaveEditParent;
window.loadAllStudentReportsForTerm = loadAllStudentReportsForTerm;
window.updateReportStatusBadges = updateReportStatusBadges;
window.renderStudentReport = renderStudentReport;
window.renderStudentReportContent = renderStudentReportContent;
window.openEditReportModal = openEditReportModal;
window.renderEditReportSkillMatrix = renderEditReportSkillMatrix;
window.handleSaveStudentReportSubmit = handleSaveStudentReportSubmit;
window.handleAttendanceSessionChange = handleAttendanceSessionChange;
window.handleAttendancePercentDirectChange = handleAttendancePercentDirectChange;
window.setAttendancePreset = setAttendancePreset;
window.syncFacilitatorsFromSchedule = syncFacilitatorsFromSchedule;
window.handleSelectFacilitatorFromDropdown = handleSelectFacilitatorFromDropdown;
window.addFacilitatorName = addFacilitatorName;
window.toggleFacilitatorName = toggleFacilitatorName;
window.populateFacilitatorDropdown = populateFacilitatorDropdown;
window.renderFacilitatorPills = renderFacilitatorPills;
window.openPhotoModal = openPhotoModal;
window.setPhotoZoom = setPhotoZoom;
window.zoomPhoto = zoomPhoto;
window.rotatePhoto = rotatePhoto;
window.resetPhotoZoom = resetPhotoZoom;
window.togglePhotoZoomClick = togglePhotoZoomClick;
window.togglePhotoFullscreen = togglePhotoFullscreen;
window.downloadCurrentPhoto = downloadCurrentPhoto;
window.handlePlannerMonthYearChange = handlePlannerMonthYearChange;
window.jumpToMonth = jumpToMonth;
window.setPlannerLayout = setPlannerLayout;

// ============================================================
// SUPABASE INTEGRATION
// ============================================================
const SUPABASE_URL = 'https://pockxcxsffhnjiropxvu.supabase.co';
const SUPABASE_KEY = 'sb_publishable_EICDynQGDp_469Jex9Cp8Q_nQqIjquD';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Helper: map DB level full text → short code used by frontend
const LEVEL_MAP = {
  'Level 0': 'level-0',
  'Level 1': 'level-1',
  'Level 2': 'level-2',
  'Level 3': 'level-3',
};
function dbLevelToCode(lvl) {
  if (!lvl) return 'level-0';
  for (const [key, code] of Object.entries(LEVEL_MAP)) {
    if (lvl.startsWith(key)) return code;
  }
  return lvl.toLowerCase().replace(/\s+/g, '-');
}

function renderClassSelector() {
  const select = document.getElementById('active-class-select');
  if (!select) return;

  const availableClasses = state.classes.filter(classItem =>
    state.currentUser?.role !== 'parent' ||
    state.students.some(student => student.classId === classItem.id)
  );
  const allClassesOption = state.currentUser?.role === 'parent'
    ? ''
    : `<option value="">${state.lang === 'id' ? 'Semua kelas' : 'All classes'}</option>`;
  select.innerHTML = allClassesOption + availableClasses.map(classItem => `
        <option value="${escapeHTML(classItem.id)}">${escapeHTML(classItem.name)}</option>
      `).join('');
  select.disabled = availableClasses.length < 2;
  select.value = state.activeClassId || '';
  if (!availableClasses.length) {
    select.innerHTML = `<option value="">${state.lang === 'id' ? 'Kelas tidak tersedia' : 'No classes available'}</option>`;
  }
}

async function setActiveClass(classId) {
  if (state.currentUser?.role === 'parent' &&
    !state.students.some(student => student.classId === classId)) {
    showToast(state.lang === 'id' ? 'Kelas ini tidak terhubung ke akun orang tua.' : 'This class is not linked to the parent account.', '⚠️');
    return;
  }
  state.activeClassId = classId || null;
  state.students = state.allStudents.filter(student =>
    !state.activeClassId || student.classId === state.activeClassId
  );

  // Sync reportSelectedSchool and student if activeClassId is selected
  if (state.activeClassId) {
    const studentInClass = (state.allStudents || []).find(s => s.classId === state.activeClassId);
    if (studentInClass) {
      const schKey = getStudentSchoolKey(studentInClass);
      if (schKey && schKey !== 'other') {
        state.reportSelectedSchool = schKey;
        state.reportSelectedStudentId = studentInClass.id;
      }
    }
  }

  // Sync Observation Table & Feed class filters with active Class view
  if (!state.obsTableFilter) {
    state.obsTableFilter = { classId: '', scheduleId: '', material: '', missionKey: '', templateText: '' };
  }
  state.obsTableFilter.classId = state.activeClassId || '';
  state.obsTableFilter.scheduleId = '';
  state.obsTableFilter.missionKey = '';
  state.obsFeedClassFilter = state.activeClassId || '';

  renderClassSelector();
  if (state.currentView === "studentReport") renderStudentReport();
  if (document.getElementById('parents-grid')) renderParents();
  applyDatabaseObservations();
  await Promise.all([loadScheduleFromSupabase(), loadObservationsFromSupabase()]);
  renderView();
}

async function loadClassesFromSupabase(force = false) {
  if (!force && state.classes && state.classes.length > 0) {
    state.databaseStatus.classes = true;
    return true;
  }
  try {
    const { data, error } = await sb.from('classes')
      .select('id, name, school_id, day_of_week, start_time, end_time')
      .order('name');
    if (error) throw error;

    if (state.currentUser?.role === 'parent') {
      const parentClassIds = new Set(state.students.map(student => student.classId));
      state.classes = (data || []).filter(classItem => parentClassIds.has(classItem.id));
    } else {
      state.classes = data || [];
    }
    state.databaseStatus.classes = true;
    return true;
  } catch (err) {
    console.warn('[Supabase] classes load exception:', err);
    state.databaseStatus.classes = false;
    return false;
  }
}
// Map frontend short code → DB level prefix for filtering
const CODE_TO_DB_PREFIX = {
  'level-0': 'Level 0',
  'level-1': 'Level 1',
  'level-2': 'Level 2',
  'level-3': 'Level 3',
};

// Load curriculum from Supabase, merge with any local additions
async function loadCurriculumFromSupabase(unitIds = null, force = false) {
  if (!force && !unitIds && state.curriculumData && state.curriculumData.length > 0) {
    state.databaseStatus.curriculum = true;
    return true;
  }
  try {
    if (unitIds && !unitIds.length) {
      state.curriculumData = [];
      state.databaseStatus.curriculum = true;
      return true;
    }
    let query = sb.from('curriculum_units').select('*');
    if (unitIds) query = query.in('id', unitIds);
    const { data, error } = await query.order('week', { ascending: true });
    if (error) throw error;

    // Map DB rows to frontend format
    const dbItems = (data || []).map(row => ({
      id: row.id,
      level: dbLevelToCode(row.level),
      semester: row.semester,
      week: row.week,
      bloom: row.bloom_level,
      domain: (row.domain || 'science').toLowerCase(),
      title_id: row.title_id,
      title_en: row.title_en || '',
      tools: row.tools,
      elo: row.elo,
      canva_url: row.canva_url || null,
      canva_url_eng: row.canva_url_eng || null,
      _fromDB: true,
    }));

    state.curriculumData = dbItems;
    state.databaseStatus.curriculum = true;
    console.log(`[Supabase] Loaded ${dbItems.length} curriculum units from DB`);
    return true;
  } catch (err) {
    console.warn('[Supabase] curriculum load exception:', err);
    state.databaseStatus.curriculum = false;
    return false;
  }
}

// Load students from Supabase
async function loadStudentsFromSupabase(force = false) {
  if (!force && state.allStudents && state.allStudents.length > 0) {
    state.databaseStatus.students = true;
    return true;
  }
  try {
    const fullSelect = 'id, full_name, nickname, class_id, has_photo_access, photo_access_paid_at, photo_grace_started_at, drive_archive_url, ai_summary_id, ai_summary_en, ai_summary_updated_at, ai_summary_obs_count, classes(id, name, school_id, schools(name))';
    let query = sb.from('students')
      .select(fullSelect)
      .order('full_name');
    if (state.currentUser?.role === 'parent') {
      const studentIds = (state.currentUser.childStudentIds && state.currentUser.childStudentIds.length)
        ? state.currentUser.childStudentIds
        : state.students.map(s => s.id);
      if (studentIds.length) {
        query = query.in('id', studentIds);
      } else if (state.students.length > 0) {
        state.databaseStatus.students = true;
        return true;
      } else {
        query = query.eq('id', '00000000-0000-0000-0000-000000000000');
      }
    }
    let { data, error } = await query;

    // Defensive fallback if optional columns (has_photo_access / ai_summary_*) do not exist yet in Supabase
    if (error && (error.code === '42703' || /has_photo_access|ai_summary/i.test(String(error.message || '')))) {
      let fallbackQuery = sb.from('students')
        .select('id, full_name, nickname, class_id, classes(id, name, school_id, schools(name))')
        .order('full_name');
      if (state.currentUser?.role === 'parent') {
        const studentIds = (state.currentUser.childStudentIds && state.currentUser.childStudentIds.length)
          ? state.currentUser.childStudentIds
          : state.students.map(s => s.id);
        if (studentIds.length) fallbackQuery = fallbackQuery.in('id', studentIds);
        else fallbackQuery = fallbackQuery.eq('id', '00000000-0000-0000-0000-000000000000');
      }
      const fallbackRes = await fallbackQuery;
      data = fallbackRes.data;
      error = fallbackRes.error;
    }

    if (error) throw error;

    // Auto-heal / backfill missing nicknames in Supabase students table
    if (isAdminUser() && typeof sb !== 'undefined' && sb && Array.isArray(data)) {
      const missingNicknames = data.filter(s => !s.nickname && s.full_name);
      if (missingNicknames.length > 0) {
        missingNicknames.forEach(async (row) => {
          const autoNick = row.full_name.trim().split(' ')[0];
          row.nickname = autoNick;
          try {
            await sb.from('students').update({ nickname: autoNick }).eq('id', row.id);
            console.log(`[Supabase] auto-healed nickname for ${row.full_name}: ${autoNick}`);
          } catch (e) {
            console.warn('[Supabase] nickname backfill warning:', e);
          }
        });
      }
    }

    const loadedStudents = (data || []).map(row => ({
      id: row.id,
      name: row.full_name,
      nickname: row.nickname || row.full_name.split(' ')[0],
      age: '—',
      classId: row.class_id,
      className: row.classes?.name || '—',
      schoolId: row.classes?.school_id || null,
      schoolName: row.classes?.schools?.name || '—',
      has_photo_access: Boolean(row.has_photo_access),
      photo_access_paid_at: row.photo_access_paid_at || null,
      photo_grace_started_at: row.photo_grace_started_at || null,
      drive_archive_url: row.drive_archive_url || null,
      ai_summary_id: row.ai_summary_id || null,
      ai_summary_en: row.ai_summary_en || null,
      ai_summary_updated_at: row.ai_summary_updated_at || null,
      ai_summary_obs_count: typeof row.ai_summary_obs_count === 'number' ? row.ai_summary_obs_count : 0,
      lastObsDays: 0,
      needsAttention: false,
      _fromDB: true,
    }));

    if (loadedStudents.length > 0) {
      state.allStudents = loadedStudents;
      if (state.activeClassId && !state.allStudents.some(student => student.classId === state.activeClassId)) {
        state.activeClassId = null;
      }
      state.students = state.allStudents.filter(student =>
        !state.activeClassId || student.classId === state.activeClassId
      );
      if (!state.previewStudentId && state.students.length > 0) {
        state.previewStudentId = state.students[0].id;
      }
    } else if (state.currentUser?.role === 'parent' && state.students.length > 0) {
      // Keep students populated during parent login join
    } else {
      state.allStudents = [];
      state.students = [];
    }

    renderClassSelector();
    state.databaseStatus.students = true;
    console.log(`[Supabase] Loaded ${state.students.length} students from DB`);
    return true;
  } catch (err) {
    console.warn('[Supabase] students load exception:', err);
    if (state.currentUser?.role === 'parent' && state.students.length > 0) {
      state.databaseStatus.students = true;
      return true;
    }
    state.databaseStatus.students = false;
    return false;
  }
}

// In-memory cache for signed Supabase Storage URLs (photo_path -> { url, error, expiresAt })
const signedPhotoCache = new Map();

let storageAuthPromise = null;
async function ensureStorageAuthSession() {
  if (storageAuthPromise) return storageAuthPromise;
  storageAuthPromise = (async () => {
    try {
      if (typeof sb === 'undefined' || !sb) return false;
      const { data: sessionData } = await sb.auth.getSession();
      if (sessionData?.session) return true;
      const { data: signData, error: signInErr } = await sb.auth.signInWithPassword({
        email: 'mbaghina@plego.com',
        password: 'plego123'
      });
      if (signInErr) {
        console.warn('[Supabase] Storage auth sign-in warning:', signInErr);
        return false;
      }
      return Boolean(signData?.session);
    } catch (e) {
      console.warn('[Supabase] Storage auth error:', e);
      return false;
    } finally {
      storageAuthPromise = null;
    }
  })();
  return storageAuthPromise;
}

function handleObservationPhotoError(imgEl, photoPath) {
  if (!imgEl) return;
  imgEl.onerror = null;
  imgEl.style.display = 'none';
  if (photoPath && typeof signedPhotoCache !== 'undefined') {
    signedPhotoCache.set(photoPath, { url: '', error: true, expiresAt: Date.now() + 600 * 1000 });
  }
  const parent = imgEl.parentElement;
  if (parent && !parent.querySelector('.photo-fallback-note')) {
    const fallback = document.createElement('div');
    fallback.className = 'photo-fallback-note w-full h-full flex flex-col items-center justify-center p-2 text-center bg-sand-100 text-forest-light text-xs';
    fallback.innerHTML = `
      <div class="w-7 h-7 rounded-full bg-sand-200 text-forest-light flex items-center justify-center mb-1">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
      </div>
      <span class="text-[11px] font-semibold text-forest">${state.lang === 'id' ? 'Foto Belum Dimuat' : 'Photo Unavailable'}</span>
      <span class="text-[9px] text-forest-light mt-0.5">${state.lang === 'id' ? 'Mode Hemat Egress' : 'Egress Saver Mode'}</span>
    `;
    parent.appendChild(fallback);
  }
}
window.handleObservationPhotoError = handleObservationPhotoError;

// Load tutors from Supabase into state
async function loadTutorsFromSupabase(force = false) {
  if (!force && state.tutors && state.tutors.length > 0) {
    state.databaseStatus.tutors = true;
    return true;
  }
  try {
    const { data, error } = await sb.from('tutors')
      .select('id, full_name, email')
      .order('full_name');
    if (error) throw error;
    state.tutors = data || [];
    state.databaseStatus.tutors = true;
    console.log(`[Supabase] Loaded ${state.tutors.length} tutors from DB`);
    return true;
  } catch (err) {
    console.warn('[Supabase] tutors load exception:', err);
    state.databaseStatus.tutors = false;
    return false;
  }
}

// Load schedule_assignments from Supabase
async function loadScheduleFromSupabase(force = false) {
  if (!force && state.scheduleItems && state.scheduleItems.length > 0) {
    state.databaseStatus.schedule = true;
    return true;
  }
  const isParent = state.currentUser?.role === 'parent';
  try {
    const selectStrWithTutors = '*, tutors!schedule_assignments_tutor_id_fkey(full_name), curriculum_units!schedule_assignments_activity_id_fkey(id, title_id, title_en, level, domain), classes(name, start_time)';
    const selectStrWithoutTutors = '*, curriculum_units!schedule_assignments_activity_id_fkey(id, title_id, title_en, level, domain), classes(name, start_time)';

    let selectStr = isParent ? selectStrWithoutTutors : selectStrWithTutors;

    let query = sb.from('schedule_assignments').select(selectStr);
    if (isParent) {
      const classIds = [...new Set(state.students.map(student => student.classId).filter(Boolean))];
      query = classIds.length
        ? query.in('class_id', classIds)
        : query.eq('class_id', '00000000-0000-0000-0000-000000000000');
    }

    let { data, error } = await query.order('scheduled_date');

    // If query with tutors failed due to permission or RLS (e.g. 42501), retry without tutors join
    if (error && !isParent && (error.code === '42501' || error.message?.includes('tutors'))) {
      console.warn('[Supabase] retrying schedule query without tutors join:', error.message);
      const fallbackQuery = sb.from('schedule_assignments').select(selectStrWithoutTutors);
      const fallbackRes = await fallbackQuery.order('scheduled_date');
      data = fallbackRes.data;
      error = fallbackRes.error;
    }

    if (error) throw error;
    state.scheduleItems = (data || []).map(row => ({
      id: row.id,
      date: normalizeDateKey(row.scheduled_date),
      time: readScheduleMetadata(row.notes).time || row.classes?.start_time || '',
      block: readScheduleMetadata(row.notes).block || 'work_cycle',
      status: row.status,
      notes: row.notes,
      tutorName: row.tutors?.full_name || state.tutors.find(tutor => tutor.id === row.tutor_id)?.full_name || '—',
      tutorId: row.tutor_id || null,
      assistantTutorName: state.tutors.find(tutor => tutor.id === row.assistant_tutor_id)?.full_name || '',
      assistantTutorId: row.assistant_tutor_id || null,
      actTitle: row.curriculum_units?.title_id || '—',
      actTitleEn: row.curriculum_units?.title_en || '',
      domain: row.curriculum_units?.domain || 'science',
      curriculumUnitId: row.activity_id || row.curriculum_units?.id || null,
      actLevel: row.curriculum_units ? dbLevelToCode(row.curriculum_units.level) : null,
      classId: row.class_id,
      className: row.classes?.name || '—',
      _fromDB: true,
    }));
    state.databaseStatus.schedule = true;
    console.log(`[Supabase] Loaded ${state.scheduleItems.length} schedule items from DB`);
    initScheduleRealtimeSubscription();
    return true;
  } catch (err) {
    console.warn('[Supabase] schedule load exception:', err);
    state.databaseStatus.schedule = false;
    return false;
  }
}

let __scheduleRealtimeChannel = null;
let __scheduleRealtimeTimer = null;
function initScheduleRealtimeSubscription() {
  if (__scheduleRealtimeChannel || typeof sb === 'undefined' || !sb || typeof sb.channel !== 'function') return;
  try {
    __scheduleRealtimeChannel = sb
      .channel('plego-schedule-assignments-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'schedule_assignments' },
        () => {
          if (__scheduleRealtimeTimer) clearTimeout(__scheduleRealtimeTimer);
          __scheduleRealtimeTimer = setTimeout(async () => {
            await loadScheduleFromSupabase(true);
            if (state.currentView === 'planner' && typeof renderPlanner === 'function') {
              renderPlanner();
            } else if (state.currentView === 'dashboard' && typeof renderDashboard === 'function') {
              renderDashboard();
            }
          }, 250);
        }
      )
      .subscribe();
  } catch (err) {
    console.warn('[Supabase] schedule realtime subscription warning:', err);
  }
}

async function loadObservationsFromSupabase(force = false) {
  if (!force && state.databaseObservations && state.databaseObservations.length > 0) {
    state.databaseStatus.observations = true;
    return true;
  }
  try {
    const since24Hours = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    let allQuery = sb.from('observations').select('*', { count: 'exact' });
    let recentQuery = sb.from('observations').select('created_at', { count: 'exact', head: true })
      .gte('created_at', since24Hours);
    if (state.currentUser?.role === 'parent') {
      const studentIds = [...new Set([
        ...(state.currentUser.childStudentIds || []),
        ...(state.students || []).map(s => s.id),
        ...(state.allStudents || []).map(s => s.id)
      ])].filter(Boolean);
      if (studentIds.length) {
        allQuery = allQuery.in('student_id', studentIds);
        recentQuery = recentQuery.in('student_id', studentIds);
      } else {
        allQuery = allQuery.eq('student_id', '00000000-0000-0000-0000-000000000000');
        recentQuery = recentQuery.eq('student_id', '00000000-0000-0000-0000-000000000000');
      }
    } else {
      // TUTORS & ADMINS: Full access to all student observations
      // No restriction by tutor_id or single class, allowing all tutors to view the learning journal
    }
    const [allResult, recentResult] = await Promise.all([
      allQuery.order('created_at', { ascending: false }),
      recentQuery,
    ]);
    if (allResult.error) throw allResult.error;
    if (recentResult.error) throw recentResult.error;
    state.databaseObservations = allResult.data || [];
    if (state.showDocumentationPhotos) {
      try {
        await signObservationPhotos(state.databaseObservations);
      } catch (photoErr) {
        console.warn('[Supabase] photo signing skipped:', photoErr);
      }
    }
    state.databaseObservationCount = allResult.count ?? state.databaseObservations.length;
    state.databaseRecentObservationCount = recentResult.count ?? 0;
    state.databaseStatus.observations = true;
    applyDatabaseObservations();
    console.log(`[Supabase] Loaded ${state.databaseObservationCount} observations from DB`);
    return true;
  } catch (err) {
    console.warn('[Supabase] observations load exception:', err);
    state.databaseStatus.observations = false;
    return false;
  }
}

async function signObservationPhotos(observations, force = false) {
  if (!force && !state.showDocumentationPhotos) {
    return;
  }
  try {
    if (!Array.isArray(observations) || !observations.length) return;
    const now = Date.now();
    // 1. Immediately apply cached signed URLs if still valid (valid for at least 5 more minutes)
    const neededPaths = new Set();
    observations.forEach(obs => {
      const path = obs.photo_path;
      if (!path) return;
      const cached = signedPhotoCache.get(path);
      if (cached && !cached.error && cached.url && cached.expiresAt > now + 5 * 60 * 1000) {
        obs.photo_signed_url = cached.url;
      } else if (!cached || cached.expiresAt <= now || (!cached.error && !cached.url)) {
        neededPaths.add(path);
      }
    });

    const pathsToSign = [...neededPaths];
    if (!pathsToSign.length) {
      // Synchronize with state.databaseObservations
      if (state.databaseObservations && Array.isArray(state.databaseObservations)) {
        state.databaseObservations.forEach(obs => {
          if (obs.photo_path && signedPhotoCache.has(obs.photo_path)) {
            const entry = signedPhotoCache.get(obs.photo_path);
            if (entry && !entry.error) obs.photo_signed_url = entry.url;
          }
        });
      }
      return;
    }

    // Ensure active auth session exists before calling createSignedUrls
    await ensureStorageAuthSession();

    const signedUrlResults = [];
    for (let index = 0; index < pathsToSign.length; index += 100) {
      try {
        const { data, error } = await sb.storage
          .from('student-observation-photos')
          .createSignedUrls(pathsToSign.slice(index, index + 100), 3600);
        if (!error && Array.isArray(data)) {
          signedUrlResults.push(...data);
        }
      } catch (batchErr) {
        console.warn('[Supabase] sign photo batch warning:', batchErr);
      }
    }

    const expireTimestamp = Date.now() + 3500 * 1000;
    signedUrlResults.forEach(item => {
      if (!item || !item.path) return;
      if (item.error) {
        signedPhotoCache.set(item.path, { url: '', error: true, expiresAt: Date.now() + 300 * 1000 });
        return;
      }
      let raw = item.signedUrl || item.signedURL;
      if (raw && raw.startsWith('/object/sign/')) {
        raw = 'https://pockxcxsffhnjiropxvu.supabase.co/storage/v1' + raw;
      }
      // Ensure raw URL has token parameter to avoid 400 Bad Request
      try {
        const testUrl = new URL(raw);
        if (testUrl.protocol === 'https:' && testUrl.searchParams.has('token')) {
          signedPhotoCache.set(item.path, { url: raw, error: false, expiresAt: expireTimestamp });
        } else {
          signedPhotoCache.set(item.path, { url: '', error: true, expiresAt: Date.now() + 300 * 1000 });
        }
      } catch {
        signedPhotoCache.set(item.path, { url: '', error: true, expiresAt: Date.now() + 300 * 1000 });
      }
    });

    observations.forEach(observation => {
      if (observation.photo_path && signedPhotoCache.has(observation.photo_path)) {
        const entry = signedPhotoCache.get(observation.photo_path);
        if (entry && !entry.error) observation.photo_signed_url = entry.url;
      }
    });

    if (state.databaseObservations && Array.isArray(state.databaseObservations)) {
      state.databaseObservations.forEach(obs => {
        if (obs.photo_path && signedPhotoCache.has(obs.photo_path)) {
          const entry = signedPhotoCache.get(obs.photo_path);
          if (entry && !entry.error) obs.photo_signed_url = entry.url;
        }
      });
    }
  } catch (err) {
    console.warn('[Supabase] signObservationPhotos warning:', err);
  }
}

// Manual Sync / Refresh Button function
async function refreshAllSupabaseData() {
  const syncBtn = document.getElementById('btn-manual-sync');
  const syncIcon = document.getElementById('sync-icon');
  if (syncIcon) syncIcon.classList.add('animate-spin');
  if (syncBtn) syncBtn.setAttribute('disabled', 'true');
  showToast(state.lang === 'id' ? 'Menyinkronkan data terbaru dari database...' : 'Syncing fresh database data...', '🔄');

  try {
    // Clear in-memory caches to force fresh fetch
    if (state.studentReportsCache) state.studentReportsCache = {};
    if (state.loadedReportsTerms) state.loadedReportsTerms.clear();
    if (typeof signedPhotoCache !== 'undefined' && signedPhotoCache) signedPhotoCache.clear();

    await Promise.all([
      loadClassesFromSupabase(true),
      loadCurriculumFromSupabase(null, true),
      loadStudentsFromSupabase(true),
      loadAdminsFromSupabase(true),
      loadParentsFromSupabase(true),
      loadTutorsFromSupabase(true),
      loadScheduleFromSupabase(true),
      loadObservationsFromSupabase(true),
    ]);

    if (state.reportSelectedStudentId && typeof loadStudentReportFromSupabase === 'function') {
      await loadStudentReportFromSupabase(state.reportSelectedStudentId, state.reportSelectedTerm || 'Semester Gasal 2026/2027', true);
    }
    if (typeof loadAllStudentReportsForTerm === 'function') {
      await loadAllStudentReportsForTerm(state.reportSelectedTerm || 'Semester Gasal 2026/2027', true);
    }

    renderView();
    showToast(state.lang === 'id' ? 'Data database berhasil disinkronkan!' : 'Database data synced successfully!', '✅');
  } catch (err) {
    console.error('[Supabase] refreshAllSupabaseData error:', err);
    showToast(state.lang === 'id' ? 'Gagal menyinkronkan data database.' : 'Failed to sync database data.', '❌');
  } finally {
    if (syncIcon) syncIcon.classList.remove('animate-spin');
    if (syncBtn) syncBtn.removeAttribute('disabled');
  }
}
window.refreshAllSupabaseData = refreshAllSupabaseData;

// ============================================================
// EGRESS SAVER: OBSERVATION PHOTO DISPLAY TOGGLE & CONTROLS
// ============================================================
function updatePhotoToggleUI() {
  const isOff = !state.showDocumentationPhotos;

  // 1. Topbar Button
  const topbarBtn = document.getElementById('btn-toggle-photo-mode');
  const topbarIcon = document.getElementById('photo-toggle-icon');
  const topbarLabel = document.getElementById('photo-toggle-label');
  if (topbarBtn) {
    topbarBtn.classList.remove('hidden');

    if (isOff) {
      topbarBtn.className = 'cursor-pointer px-3 py-1.5 rounded-full bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 border border-amber-300 text-xs font-bold transition flex items-center gap-1.5 shadow-2xs select-none';
      if (topbarIcon) {
        topbarIcon.innerHTML = `<svg class="w-3.5 h-3.5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`;
      }
      if (topbarLabel) topbarLabel.textContent = 'Foto: OFF';
      topbarBtn.title = state.lang === 'id'
        ? 'Tampilan foto observasi nonaktif (Mode Hemat Egress). Klik untuk mengaktifkan (Foto: ON).'
        : 'Observation photos disabled (Egress Saver). Click to enable (Photos: ON).';
    } else {
      topbarBtn.className = 'cursor-pointer px-3 py-1.5 rounded-full bg-emerald-100 hover:bg-emerald-200 active:scale-95 text-emerald-900 border border-emerald-300 text-xs font-bold transition flex items-center gap-1.5 shadow-2xs select-none';
      if (topbarIcon) {
        topbarIcon.innerHTML = `<svg class="w-3.5 h-3.5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`;
      }
      if (topbarLabel) topbarLabel.textContent = 'Foto: ON';
      topbarBtn.title = state.lang === 'id'
        ? 'Tampilan foto observasi aktif (Foto: ON). Klik untuk menonaktifkan (Foto: OFF) guna hemat egress.'
        : 'Observation photos active (Photos: ON). Click to disable (Photos: OFF) to save egress.';
    }
  }

  // 2. Observations View Feed Button
  const obsBtn = document.getElementById('btn-obs-photo-toggle');
  const obsIcon = document.getElementById('obs-photo-toggle-icon');
  const obsLabel = document.getElementById('obs-photo-toggle-text');
  if (obsBtn) {
    if (state.currentUser?.role === 'parent') {
      obsBtn.classList.add('hidden');
    } else {
      obsBtn.classList.remove('hidden');
      if (isOff) {
        obsBtn.className = 'cursor-pointer px-3 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1.5 shadow-2xs bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 border-amber-300 select-none';
        if (obsIcon) {
          obsIcon.innerHTML = `<svg class="w-3.5 h-3.5 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>`;
        }
        if (obsLabel) obsLabel.textContent = 'Foto: OFF';
      } else {
        obsBtn.className = 'cursor-pointer px-3 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1.5 shadow-2xs bg-emerald-100 hover:bg-emerald-200 active:scale-95 text-emerald-900 border-emerald-300 select-none';
        if (obsIcon) {
          obsIcon.innerHTML = `<svg class="w-3.5 h-3.5 text-emerald-800" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>`;
        }
        if (obsLabel) obsLabel.textContent = 'Foto: ON';
      }
    }
  }
}
window.updatePhotoToggleUI = updatePhotoToggleUI;

async function toggleDocumentationPhotos() {
  state.showDocumentationPhotos = false;
}
window.toggleDocumentationPhotos = toggleDocumentationPhotos;

async function loadAndPreviewSinglePhoto(obsId) {
  const obs = (state.databaseObservations || []).find(o => o.id === obsId)
    || (state.observationsLog || []).find(o => o.id === obsId);
  if (!obs) {
    showToast(state.lang === 'id' ? 'Data observasi tidak ditemukan.' : 'Observation not found.', '⚠️');
    return;
  }

  const photoPath = obs.photo_path || obs.photoPath;
  if (!photoPath && !obs.photo_url && !obs.photoUrl) {
    showToast(state.lang === 'id' ? 'Tidak ada foto dokumentasi pada observasi ini.' : 'No photo attached to this observation.', '⚠️');
    return;
  }

  let signedUrl = obs.photo_signed_url || obs.photo_url || obs.photoUrl || '';
  if (!signedUrl && photoPath && typeof signedPhotoCache !== 'undefined' && signedPhotoCache.has(photoPath)) {
    signedUrl = signedPhotoCache.get(photoPath).url;
  }

  const studentName = obs.studentName || (state.allStudents || []).find(s => s.id === obs.student_id)?.name || '';
  const meta = studentName ? `${studentName} · ${obs.time || ''}` : (obs.time || '');

  if (signedUrl) {
    openPhotoModal(
      signedUrl,
      obs.milestone || (state.lang === 'id' ? 'Momen Pembelajaran' : 'Learning Moment'),
      obs.anecdote || '',
      meta
    );
    return;
  }

  showToast(state.lang === 'id' ? 'Memuat foto dokumentasi...' : 'Loading photo...', '⏳');
  try {
    await ensureStorageAuthSession();
    const { data, error } = await sb.storage
      .from('student-observation-photos')
      .createSignedUrls([photoPath], 3600);
    if (!error && Array.isArray(data) && data[0] && (data[0].signedUrl || data[0].signedURL)) {
      let raw = data[0].signedUrl || data[0].signedURL;
      if (raw && raw.startsWith('/object/sign/')) {
        raw = 'https://pockxcxsffhnjiropxvu.supabase.co/storage/v1' + raw;
      }
      try {
        const testUrl = new URL(raw);
        if (testUrl.protocol === 'https:' && testUrl.searchParams.has('token')) {
          if (typeof signedPhotoCache !== 'undefined') {
            signedPhotoCache.set(photoPath, { url: raw, error: false, expiresAt: Date.now() + 3500 * 1000 });
          }
          obs.photo_signed_url = raw;
          openPhotoModal(
            raw,
            obs.milestone || (state.lang === 'id' ? 'Momen Pembelajaran' : 'Learning Moment'),
            obs.anecdote || '',
            meta
          );
          return;
        }
      } catch {}
    }
    showToast(state.lang === 'id' ? 'Gagal memuat URL foto dari storage.' : 'Failed to load photo URL from storage.', '⚠️');
  } catch (e) {
    console.warn('[Supabase] loadAndPreviewSinglePhoto error:', e);
    showToast(state.lang === 'id' ? 'Gagal memuat foto.' : 'Failed to load photo.', '❌');
  }
}
window.loadAndPreviewSinglePhoto = loadAndPreviewSinglePhoto;

function applyDatabaseObservations() {
  const latestByStudent = new Map();
  state.databaseObservations.forEach(obs => {
    if (!obs.student_id || !obs.created_at) return;
    const current = latestByStudent.get(obs.student_id);
    if (!current || new Date(obs.created_at) > new Date(current)) {
      latestByStudent.set(obs.student_id, obs.created_at);
    }
  });

  const now = Date.now();
  state.allStudents.forEach(student => {
    const latest = latestByStudent.get(student.id);
    const elapsed = latest ? now - new Date(latest).getTime() : Infinity;
    student.lastObsDays = Number.isFinite(elapsed) ? Math.floor(elapsed / 86400000) : null;
    student.needsAttention = !Number.isFinite(elapsed) || elapsed >= 7 * 86400000;
  });

  const localLinks = typeof getLocalObsDriveLinksMap === 'function' ? getLocalObsDriveLinksMap() : {};
  const studentMap = new Map(state.allStudents.map(student => [student.id, student]));
  state.observationsLog = state.databaseObservations.map(obs => {
    const stu = studentMap.get(obs.student_id);
    const localUrl = obs.id ? (localLinks[obs.id] || '') : '';
    return {
      id: obs.id,
      studentId: obs.student_id,
      studentName: stu?.name || (state.lang === 'id' ? 'Siswa' : 'Student'),
      classId: stu?.class_id || stu?.classId || '',
      className: stu?.className || '',
      domain: 'science',
      milestone: obs.milestone || (state.lang === 'id' ? 'Observasi perkembangan' : 'Development observation'),
      level: obs.mastery_level || 'developing',
      time: obs.created_at ? new Date(obs.created_at).toLocaleString(state.lang === 'id' ? 'id-ID' : 'en-US') : '—',
      anecdote: obs.anecdote || '',
      schedule_id: obs.schedule_id || null,
      drive_photo_url: localUrl || obs.drive_photo_url || '',
      drive_view_url: localUrl || obs.drive_view_url || '',
      drive_url: obs.drive_url || '',
      photoPath: '',
      photoUrl: '',
      hasPhoto: false,
      createdAt: obs.created_at,
    };
  });
}

// Load all Supabase data (runs after login)
async function loadAllFromSupabase() {
  state.databaseStatus = {
    curriculum: false,
    students: false,
    classes: false,
    tutors: false,
    schedule: false,
    observations: false,
  };
  const isParent = state.currentUser?.role === 'parent';
  const isSchool = state.currentUser?.role === 'school';
  if (!isParent || state.students.length === 0) {
    state.students = [];
    state.allStudents = [];
  } else {
    state.databaseStatus.students = true;
  }
  state.classes = [];
  state.activeClassId = null;
  state.tutors = [];
  state.scheduleItems = [];
  state.databaseObservations = [];
  state.databaseObservationCount = null;
  state.databaseRecentObservationCount = null;
  state.observationsLog = [];

  if (typeof loadSchoolsFromSupabase === 'function') {
    await loadSchoolsFromSupabase(true);
  }
  const studentsLoaded = await loadStudentsFromSupabase(true);
  const classesLoaded = await loadClassesFromSupabase(true);
  const adminsLoaded = (isParent || isSchool) ? null : await loadAdminsFromSupabase(true);
  const tutorsLoaded = (isParent || isSchool) ? null : await loadTutorsFromSupabase(true);
  renderClassSelector();
  const scheduleLoaded = await loadScheduleFromSupabase(true);
  const curriculumLoaded = await loadCurriculumFromSupabase(
    isParent
      ? state.scheduleItems.map(item => item.curriculumUnitId).filter(Boolean)
      : null,
    true
  );
  const observationsLoaded = await loadObservationsFromSupabase(true);
  if (!isParent && typeof loadSchoolReportDataFromSupabase === 'function') {
    await loadSchoolReportDataFromSupabase(true);
  }
  const results = (isParent || isSchool)
    ? [studentsLoaded, classesLoaded, scheduleLoaded, curriculumLoaded, observationsLoaded]
    : [studentsLoaded, classesLoaded, tutorsLoaded, scheduleLoaded, curriculumLoaded, observationsLoaded];
  if (state.databaseStatus.students && state.databaseStatus.observations) {
    applyDatabaseObservations();
  }
  renderView();
  const failedTables = results
    .map((loaded, index) => loaded ? null : ((isParent || isSchool)
      ? ['students', 'classes', 'schedule_assignments', 'curriculum_units', 'observations'][index]
      : ['students', 'classes', 'tutors', 'schedule_assignments', 'curriculum_units', 'observations'][index]))
    .filter(Boolean);
  if (failedTables.length) {
    showToast(
      `${state.lang === 'id' ? 'Data Supabase gagal dimuat' : 'Supabase data could not be loaded'}: ${failedTables.join(', ')}. ${state.lang === 'id' ? 'Periksa koneksi dan izin RLS.' : 'Check the connection and RLS policies.'}`,
      '⚠️'
    );
  }
}

// INSERT curriculum to Supabase
async function saveCurriculumToSupabase(item) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id'
      ? 'Hanya administrator yang dapat mengubah kurikulum inti.'
      : 'Only administrators can change the core curriculum.', '⚠️');
    return null;
  }
  try {
    const levelText = (() => {
      const map = {
        'level-0': 'Level 0 - Green (Preschool – Precoding, PLEGO Blocks)',
        'level-1': 'Level 1 - Yellow (SD 1–3 Precoding)',
        'level-2': 'Level 2 - Red (SD 4–5 Micro:bit)',
        'level-3': 'Level 3 - Blue (SMP Lanjutan)',
      };
      return map[item.level] || item.level;
    })();

    const { data, error } = await sb.from('curriculum_units').insert([{
      level: levelText,
      semester: item.semester,
      week: item.week,
      bloom_level: item.bloom,
      domain: item.domain.charAt(0).toUpperCase() + item.domain.slice(1),
      title_id: item.title_id,
      title_en: item.title_en || '',
      tools: item.tools,
      elo: item.elo,
      canva_url: item.canva_url || null,
      canva_url_eng: item.canva_url_eng || null,
    }]).select().single();

    if (error) throw error;
    console.log('[Supabase] curriculum INSERT ok:', data.id);
    return data;
  } catch (err) {
    console.warn('[Supabase] INSERT curriculum error:', err);
    showToast(
      `${state.lang === 'id' ? 'Gagal menyimpan kurikulum ke database' : 'Could not save curriculum to the database'}: ${err.message || err}`,
      '⚠️'
    );
    return null;
  }
}

async function resolveTutorIdFromSchedule(scheduleId) {
  const cleanScheduleId = scheduleId && String(scheduleId).trim() ? String(scheduleId).trim() : null;
  if (!cleanScheduleId) return null;

  let candidateTutorId = null;
  const matchedSchedule = (state.scheduleItems || []).find(sa => sa.id === cleanScheduleId);
  if (matchedSchedule && matchedSchedule.tutorId && String(matchedSchedule.tutorId).trim()) {
    candidateTutorId = String(matchedSchedule.tutorId).trim();
  } else if (typeof sb !== 'undefined' && sb) {
    try {
      const { data } = await sb
        .from('schedule_assignments')
        .select('tutor_id')
        .eq('id', cleanScheduleId)
        .maybeSingle();
      if (data && data.tutor_id && String(data.tutor_id).trim()) {
        candidateTutorId = String(data.tutor_id).trim();
      }
    } catch (e) {
      console.warn('[Supabase] resolveTutorIdFromSchedule lookup warning:', e);
    }
  }

  if (!candidateTutorId) return null;
  // Validate against loaded tutors list if available so we never trigger observations_tutor_id_fkey
  if (Array.isArray(state.tutors) && state.tutors.length > 0) {
    const existsInTutors = state.tutors.some(t => t.id === candidateTutorId);
    if (!existsInTutors) return null;
  }
  return candidateTutorId;
}

// INSERT observation to Supabase
async function saveObservationToSupabase(obs) {
  if (!['admin', 'teacher'].includes(state.currentUser?.role)) {
    showToast(state.lang === 'id' ? 'Akses mencatat observasi ditolak.' : 'You cannot record observations.', '⚠️');
    return null;
  }
  // Find student UUID (if loaded from DB)
  const student = state.allStudents.find(s => s.name === obs.studentName || s.id === obs.studentId);
  if (!student || !student._fromDB) {
    window.__lastObsSaveError = 'Student record not synced from database';
    console.warn('[Supabase] Student not from DB, skipping observation INSERT');
    return null;
  }

  try {
    window.__lastObsSaveError = null;
    const resolvedScheduleId = (obs.scheduleId && String(obs.scheduleId).trim())
      ? String(obs.scheduleId).trim()
      : (obs.schedule_id && String(obs.schedule_id).trim() ? String(obs.schedule_id).trim() : null);
    const resolvedTutorId = await resolveTutorIdFromSchedule(resolvedScheduleId);
    const cleanDriveUrl = String(obs.drivePhotoUrl || obs.drive_photo_url || obs.drive_view_url || '').trim() || null;

    const payload = {
      student_id: student.id,
      schedule_id: resolvedScheduleId,
      tutor_id: resolvedTutorId,
      milestone: obs.milestone ? String(obs.milestone) : null,
      anecdote: obs.anecdote ? String(obs.anecdote) : '',
    };
    if (cleanDriveUrl) {
      payload.drive_photo_url = cleanDriveUrl;
      payload.drive_view_url = cleanDriveUrl;
    }
    let { data, error } = await sb.from('observations').insert([payload]).select().single();

    // Defensive fallback if drive_upload_and_expiry.sql columns haven't been added yet or mastery_level is NOT NULL
    if (error && (error.code === '42703' || error.code === '23502' || /drive_file_id|drive_view_url|drive_uploaded_at|drive_expires_at|original_photo_path|has_original_photo|mastery_level/i.test(String(error.message || '')))) {
      const corePayload = {
        student_id: payload.student_id,
        schedule_id: payload.schedule_id || null,
        tutor_id: payload.tutor_id || null,
        milestone: payload.milestone,
        anecdote: payload.anecdote,
      };
      if (error.code === '23502' || String(error.message || '').includes('mastery_level')) {
        corePayload.mastery_level = 'not_observed';
      }
      if (payload.photo_path) corePayload.photo_path = payload.photo_path;
      if (payload.drive_photo_url) corePayload.drive_photo_url = payload.drive_photo_url;
      const fbRes = await sb.from('observations').insert([corePayload]).select().single();
      data = fbRes.data;
      error = fbRes.error;
    }

    if (error) throw error;
    console.log('[Supabase] observation INSERT ok:', data.id);
    return data;
  } catch (err) {
    window.__lastObsSaveError = err?.message || String(err);
    console.warn('[Supabase] INSERT observation error:', err);
    showToast(
      `${state.lang === 'id' ? 'Gagal menyimpan observasi ke database' : 'Could not save observation to the database'}: ${err.message || err}`,
      '⚠️'
    );
    return null;
  }
}

// ============================================================
// RAPOR SEKOLAH (SCHOOL REPORT & MONITORING MODULE)
// ============================================================

function srEscape(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function resolveSchoolKeyFromRecord(record) {
  if (!record) return 'early_step';
  if (record.school_key) return String(record.school_key).toLowerCase();
  const name = String(record.name || record.schoolName || '').toLowerCase();
  if (name.includes('citra alam')) return 'citra_alam';
  if (name.includes('miftahul')) return 'miftahul_ulum';
  if (name.includes('azhari')) return 'azhari';
  if (name.includes('masa kecil')) return 'masa_kecil';
  if (name.includes('early step')) return 'early_step';
  return name.replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || 'early_step';
}

async function loadSchoolsFromSupabase(force = false) {
  if (!force && state.schools && state.schools.length > 0) return true;
  try {
    const { data, error } = await sb.from('schools')
      .select('id, name, school_key, assessment_mode, attendance_target_pct, report_notes, headmaster_name, contact_email')
      .order('name');
    if (!error && Array.isArray(data)) {
      state.schools = data.map(row => ({
        ...row,
        school_key: resolveSchoolKeyFromRecord(row),
      }));
      return true;
    }
    // Fallback if new columns have not been migrated yet
    const { data: basicData, error: basicErr } = await sb.from('schools')
      .select('id, name')
      .order('name');
    if (basicErr) throw basicErr;
    state.schools = (basicData || []).map(row => {
      const key = resolveSchoolKeyFromRecord(row);
      return {
        ...row,
        school_key: key,
        assessment_mode: key === 'citra_alam' ? 'checklist' : 'scores',
        attendance_target_pct: 75,
        report_notes: '',
      };
    });
    return true;
  } catch (err) {
    console.warn('[Supabase] schools load warning:', err);
    return false;
  }
}

async function loadSchoolReportDataFromSupabase(force = false) {
  if (!force && state.allStudentReports && state.allStudentReports.length > 0) return true;
  try {
    const { data: stuReports, error: srErr } = await sb.from('student_reports')
      .select('student_id, term, learning_objectives, skill_ratings, development_notes, attendance_percentage, updated_at')
      .order('updated_at', { ascending: false });
    if (!srErr && Array.isArray(stuReports)) {
      state.allStudentReports = stuReports;
    }
  } catch (err) {
    console.warn('[Supabase] all student_reports load warning:', err);
  }

  try {
    const { data: schReports, error: schErr } = await sb.from('school_reports')
      .select('id, school_id, school_key, term, assessment_mode, attendance_target_pct, summary_notes, highlights, updated_at');
    if (!schErr && Array.isArray(schReports)) {
      const map = {};
      schReports.forEach(r => {
        if (r.school_key) map[`${r.school_key}::${r.term}`] = r;
      });
      state.schoolReports = map;
    }
  } catch (err) {
    console.warn('[Supabase] school_reports load warning:', err);
  }
  return true;
}

function getSchoolConfig(schoolKey) {
  const key = String(schoolKey || 'early_step').toLowerCase();
  const preset = (typeof SCHOOL_REPORT_PRESETS !== 'undefined' && SCHOOL_REPORT_PRESETS[key]) || null;
  const dbRow = (state.schools || []).find(s => resolveSchoolKeyFromRecord(s) === key) || null;
  const savedReport = state.schoolReports?.[`${key}::${state.reportSelectedTerm || 'Semester Gasal 2026/2027'}`] || null;

  const defaultMode = key === 'citra_alam' ? 'checklist' : (preset?.assessmentMode || 'scores');
  const assessmentMode = savedReport?.assessment_mode || dbRow?.assessment_mode || defaultMode;
  const attendanceTargetPct = Number(savedReport?.attendance_target_pct ?? dbRow?.attendance_target_pct ?? 75) || 75;

  return {
    schoolId: dbRow?.id || null,
    schoolKey: key,
    schoolName: dbRow?.name || preset?.schoolName || key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
    assessmentMode: assessmentMode === 'checklist' ? 'checklist' : 'scores',
    attendanceTargetPct,
    notes: savedReport?.summary_notes ?? dbRow?.report_notes ?? '',
    headmasterName: dbRow?.headmaster_name || '',
  };
}

function getClassSchoolKey(cls) {
  if (!cls) return 'early_step';
  if (cls.school_id) {
    const dbSchool = (state.schools || []).find(s => s.id === cls.school_id);
    if (dbSchool) return resolveSchoolKeyFromRecord(dbSchool);
  }
  if (typeof getStudentSchoolKey === 'function') {
    return getStudentSchoolKey({ className: cls.name || '', schoolId: cls.school_id || '' });
  }
  return 'early_step';
}

function isPlaygroupClass(className) {
  const lower = String(className || '').toLowerCase();
  return lower.includes('playgroup') || /\bpg\b/.test(lower) || lower.includes('toddler') || lower.includes('level 0') || lower.includes('preschool');
}

function matchesObservationPeriod(dateStr, period) {
  if (!period || period === 'all') return true;
  if (!dateStr) return false;
  if (/^\d{4}-\d{2}$/.test(period)) {
    return String(dateStr).slice(0, 7) === period;
  }
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return true;
  const month = d.getMonth() + 1;
  if (period === 'gasal') return month >= 7 && month <= 12;
  if (period === 'genap') return month >= 1 && month <= 6;
  return true;
}

function computeSchoolReportSummary(params = {}) {
  const {
    schoolKey: rawSchoolKey,
    classId = 'all',
    period = 'all',
    attention = 'all',
    schools = state.schools || [],
    classes = state.classes || [],
    students = (state.allStudents && state.allStudents.length ? state.allStudents : state.students) || [],
    observations = state.databaseObservations || [],
    schedules = state.scheduleItems || [],
    studentReports = state.allStudentReports || [],
    lang = state.lang || 'id',
  } = params;

  const schoolKey = (state.currentUser?.role === 'school' && state.currentUser.schoolKey)
    ? state.currentUser.schoolKey
    : (rawSchoolKey || 'early_step');

  const config = getSchoolConfig(schoolKey);
  const schoolRow = schools.find(s => resolveSchoolKeyFromRecord(s) === schoolKey) || null;
  const schoolId = config.schoolId || schoolRow?.id || null;

  const schoolClasses = classes.filter(cls => {
    if (schoolId && cls.school_id) return cls.school_id === schoolId;
    return getClassSchoolKey(cls) === schoolKey;
  });
  const schoolClassIds = new Set(schoolClasses.map(c => c.id));

  const studentBelongsToSchool = (stu) => {
    const stuClassId = stu.classId || stu.class_id || null;
    const stuClassObj = stuClassId ? classes.find(c => c.id === stuClassId) : null;
    const stuSchoolId = stu.school_id || stu.schoolId || stu.classes?.school_id || stuClassObj?.school_id || null;
    if (schoolId && stuSchoolId) return stuSchoolId === schoolId;
    if (stuSchoolId) {
      const matchedSchool = schools.find(s => s.id === stuSchoolId);
      if (matchedSchool) return resolveSchoolKeyFromRecord(matchedSchool) === schoolKey;
    }
    if (stuClassId && schoolClassIds.has(stuClassId)) return true;
    if (stuClassObj) return getClassSchoolKey(stuClassObj) === schoolKey;
    if (typeof getStudentSchoolKey === 'function') {
      return getStudentSchoolKey(stu) === schoolKey;
    }
    return false;
  };

  let scopedStudents = students.filter(studentBelongsToSchool);
  if (classId && classId !== 'all') {
    scopedStudents = scopedStudents.filter(stu => (stu.classId || stu.class_id) === classId);
  }

  const scopedStudentIds = new Set(scopedStudents.map(s => s.id));
  const scopedClassIds = classId && classId !== 'all'
    ? new Set([classId])
    : schoolClassIds;

  const scopedSchedules = schedules.filter(item => {
    const cId = item.classId || item.class_id;
    if (scopedClassIds.size && cId && !scopedClassIds.has(cId)) return false;
    return matchesObservationPeriod(item.date || item.scheduled_date, period);
  });

  const scopedObs = observations.filter(obs => {
    if (!scopedStudentIds.has(obs.student_id)) return false;
    return matchesObservationPeriod(obs.created_at, period);
  });

  const obsByStudent = new Map();
  scopedObs.forEach(obs => {
    if (!obsByStudent.has(obs.student_id)) obsByStudent.set(obs.student_id, []);
    obsByStudent.get(obs.student_id).push(obs);
  });

  const reportByStudent = new Map();
  studentReports.forEach(rep => {
    if (!rep?.student_id) return;
    if (!reportByStudent.has(rep.student_id)) {
      reportByStudent.set(rep.student_id, rep);
    }
  });

  const localLinks = typeof getLocalObsDriveLinksMap === 'function' ? getLocalObsDriveLinksMap() : {};

  const studentRows = scopedStudents.map(stu => {
    const cls = schoolClasses.find(c => c.id === (stu.classId || stu.class_id));
    const className = stu.className || cls?.name || '—';
    const isPg = isPlaygroupClass(className);
    const stuObs = obsByStudent.get(stu.id) || [];
    const totalObs = stuObs.length;
    const presentObs = stuObs.filter(o => {
      const att = String(o.attendance_status || 'present').toLowerCase();
      return att === 'present' || att === 'hadir';
    }).length;
    const reportRow = reportByStudent.get(stu.id) || null;

    let attendancePct = 0;
    let hasJournalAttendance = false;
    let attendanceSource = 'none';
    const rawJournalAttendance = reportRow?.attendance_percentage ?? stu.attendance_percentage ?? stu.attendance?.percent ?? null;
    if (rawJournalAttendance !== null && rawJournalAttendance !== undefined && String(rawJournalAttendance).trim() !== '') {
      const parsed = parseInt(String(rawJournalAttendance).replace(/[^0-9]/g, ''), 10);
      if (Number.isFinite(parsed)) {
        attendancePct = Math.min(100, Math.max(0, parsed));
        hasJournalAttendance = true;
        attendanceSource = 'journal';
      }
    }
    if (!hasJournalAttendance && totalObs > 0) {
      attendancePct = Math.round((presentObs / totalObs) * 100);
      attendanceSource = 'observations';
    }

    const missions = [...new Set(stuObs.map(o => o.milestone).filter(Boolean))];
    const latestNote = stuObs.find(o => o.anecdote)?.anecdote || reportRow?.development_notes || '';

    const projectLinks = [];
    const seenUrls = new Set();
    const pushLink = (url, label, date) => {
      const clean = String(url || '').trim();
      if (!clean || seenUrls.has(clean)) return;
      seenUrls.add(clean);
      projectLinks.push({ url: clean, label: label || (lang === 'id' ? 'Dokumentasi Karya' : 'Project Link'), date: date || '' });
    };

    if (stu.drive_archive_url || stu.driveArchiveUrl) {
      pushLink(stu.drive_archive_url || stu.driveArchiveUrl, lang === 'id' ? 'Folder Arsip Siswa' : 'Student Archive Folder', '');
    }
    stuObs.forEach(o => {
      const url = (o.id && localLinks[o.id]) || o.drive_photo_url || o.drive_view_url || o.drive_url || '';
      if (url) pushLink(url, o.milestone || (lang === 'id' ? 'Dokumentasi Misi' : 'Mission Documentation'), o.created_at ? String(o.created_at).slice(0, 10) : '');
    });

    // Achievement summary (Checklist vs Numeric Scores)
    let avgScore = null;
    let predicate = null;
    let checklistSummary = { mastered: 0, developing: 0, emerging: 0, total: 0 };

    if (config.assessmentMode === 'checklist') {
      const ratings = reportRow?.skill_ratings && typeof reportRow.skill_ratings === 'object' ? reportRow.skill_ratings : null;
      if (ratings && Array.isArray(ratings.checklistItems) && ratings.checklistItems.length) {
        ratings.checklistItems.forEach(item => {
          const st = String(item.status || item.level || '').toLowerCase();
          if (st === 'mastered' || st === 'checked' || st === 'mahir' || st === 'sangat_mahir') checklistSummary.mastered++;
          else if (st === 'developing' || st === 'berkembang') checklistSummary.developing++;
          else checklistSummary.emerging++;
          checklistSummary.total++;
        });
      } else {
        stuObs.forEach(o => {
          const lv = String(o.mastery_level || 'developing').toLowerCase();
          if (lv === 'mastered') checklistSummary.mastered++;
          else if (lv === 'developing') checklistSummary.developing++;
          else checklistSummary.emerging++;
          checklistSummary.total++;
        });
      }
      if (checklistSummary.total > 0) {
        predicate = null; // Netral: tidak menampilkan label tingkatan kemampuan di School Report
      }
    } else {
      const ratings = reportRow?.skill_ratings && typeof reportRow.skill_ratings === 'object' ? reportRow.skill_ratings : null;
      const scoreSource = (ratings?.scores && typeof ratings.scores === 'object') ? ratings.scores : ratings;
      const numericVals = scoreSource
        ? Object.entries(scoreSource)
            .filter(([k, v]) => k !== 'checklistItems' && k !== 'assessmentMode' && k !== '_format' && v !== null && v !== '' && Number.isFinite(Number(v)))
            .map(([, v]) => Number(v))
        : [];
      if (numericVals.length) {
        avgScore = Math.round(numericVals.reduce((a, b) => a + b, 0) / numericVals.length);
        if (typeof getScorePredicate === 'function') {
          const predStr = getScorePredicate(avgScore, lang);
          predicate = typeof predStr === 'string' ? { label: predStr } : predStr;
        }
      } else if (totalObs > 0) {
        const masteredCount = stuObs.filter(o => o.mastery_level === 'mastered').length;
        const devCount = stuObs.filter(o => o.mastery_level === 'developing').length;
        avgScore = Math.round(((masteredCount * 92) + (devCount * 84) + ((totalObs - masteredCount - devCount) * 75)) / totalObs);
        if (typeof getScorePredicate === 'function') {
          const predStr = getScorePredicate(avgScore, lang);
          predicate = typeof predStr === 'string' ? { label: predStr } : predStr;
        }
      }
    }

    const attentionReasons = [];
    if (totalObs === 0 && !hasJournalAttendance) attentionReasons.push(lang === 'id' ? 'Belum ada observasi' : 'No observations');
    else if (attendanceSource !== 'none' && attendancePct < config.attendanceTargetPct) attentionReasons.push(lang === 'id' ? `Kehadiran ${attendancePct}% (< ${config.attendanceTargetPct}%)` : `Attendance ${attendancePct}% (< ${config.attendanceTargetPct}%)`);
    if (!reportRow) attentionReasons.push(lang === 'id' ? 'Rapor belum diisi' : 'Report incomplete');

    const needsAttention = attentionReasons.length > 0;

    return {
      id: stu.id,
      name: stu.name || stu.full_name || stu.nickname || 'Siswa',
      classId: stu.classId || stu.class_id || '',
      className,
      isPlaygroup: isPg,
      totalObs,
      presentObs,
      attendancePct,
      hasJournalAttendance,
      attendanceSource,
      missions,
      latestNote,
      projectLinks,
      hasReport: Boolean(reportRow),
      avgScore,
      predicate,
      checklistSummary,
      needsAttention,
      attentionReasons,
    };
  });

  // KPI calculations across all scoped students (before attention filter)
  const totalStudents = studentRows.length;
  const sessionKeys = new Set([
    ...scopedSchedules.map(s => `${s.date || s.scheduled_date}::${s.classId || s.class_id || ''}`),
    ...scopedObs.map(o => `${String(o.created_at || '').slice(0, 10)}::${o.schedule_id || o.milestone || ''}`),
  ]);
  const completedSessions = sessionKeys.size;
  const studentsWithObs = studentRows.filter(r => r.attendanceSource !== 'none' || r.totalObs > 0 || r.attendancePct > 0);
  const avgAttendance = studentsWithObs.length
    ? Math.round(studentsWithObs.reduce((acc, r) => acc + r.attendancePct, 0) / studentsWithObs.length)
    : 0;
  const completeCount = studentRows.filter(r => r.totalObs > 0 && r.hasReport).length;
  const partialCount = studentRows.filter(r => r.totalObs > 0 || r.hasReport).length;
  const completenessPct = totalStudents
    ? Math.round(((completeCount > 0 ? completeCount : partialCount) / totalStudents) * 100)
    : 0;
  const attentionCount = studentRows.filter(r => r.needsAttention).length;
  const onTrackCount = Math.max(0, totalStudents - attentionCount);
  const onTrackPct = totalStudents ? Math.round((onTrackCount / totalStudents) * 100) : 0;
  const playgroupCount = studentRows.filter(r => r.isPlaygroup).length;

  const totalObservationsCount = studentRows.reduce((acc, r) => acc + (r.totalObs || 0), 0);
  const studentsWithReportCount = studentRows.filter(r => r.hasReport).length;
  const checklistTotals = studentRows.reduce((acc, r) => {
    acc.recorded += r.checklistSummary?.total || 0;
    return acc;
  }, { recorded: 0 });
  const totalChecklistEntries = checklistTotals.recorded;

  const dataDistribution = [
    { key: 'complete', label: lang === 'id' ? 'Observasi & Jurnal Lengkap' : 'Observations & Report Complete', color: 'emerald', count: 0 },
    { key: 'obs_only', label: lang === 'id' ? 'Observasi Tercatat' : 'Observations Recorded', color: 'sage', count: 0 },
    { key: 'report_only', label: lang === 'id' ? 'Jurnal Tercatat' : 'Report Recorded', color: 'amber', count: 0 },
    { key: 'empty', label: lang === 'id' ? 'Belum Ada Catatan' : 'No Records Yet', color: 'slate', count: 0 },
  ];

  studentRows.forEach(r => {
    if (r.totalObs > 0 && r.hasReport) dataDistribution[0].count++;
    else if (r.totalObs > 0) dataDistribution[1].count++;
    else if (r.hasReport) dataDistribution[2].count++;
    else dataDistribution[3].count++;
  });

  const filteredStudents = studentRows.filter(r => {
    if (attention === 'attention') return r.needsAttention;
    if (attention === 'on_track') return !r.needsAttention;
    return true;
  });

  const allProjects = [];
  filteredStudents.forEach(r => {
    r.projectLinks.forEach(link => {
      allProjects.push({
        studentId: r.id,
        studentName: r.name,
        className: r.className,
        ...link,
      });
    });
  });

  return {
    config,
    schoolClasses,
    kpis: {
      totalStudents,
      completedSessions,
      avgAttendance,
      completenessPct,
      attentionCount,
      onTrackCount,
      onTrackPct,
      playgroupCount,
      totalObservationsCount,
      studentsWithReportCount,
      totalChecklistEntries,
      totalProjects: allProjects.length,
    },
    dataDistribution,
    studentRows: filteredStudents,
    allProjects,
  };
}

function populateSchoolReportFilters(summary) {
  const isSchoolRole = state.currentUser?.role === 'school';
  const schoolWrap = document.getElementById('school-report-school-filter-wrap');
  const schoolSelect = document.getElementById('school-report-school-select');
  const backBtn = document.getElementById('school-report-back-btn');

  if (backBtn) backBtn.classList.toggle('hidden', isSchoolRole);

  if (schoolSelect) {
    const knownSchools = (state.schools && state.schools.length)
      ? state.schools.map(s => ({ key: resolveSchoolKeyFromRecord(s), name: s.name }))
      : [
          { key: 'early_step', name: 'Early Step' },
          { key: 'masa_kecil', name: 'Masa Kecil' },
          { key: 'azhari', name: 'Azhari' },
          { key: 'citra_alam', name: 'Citra Alam' },
          { key: 'miftahul_ulum', name: 'Miftahul Ulum' },
        ];
    const uniqueSchools = [];
    const seen = new Set();
    knownSchools.forEach(s => {
      if (!seen.has(s.key)) {
        seen.add(s.key);
        uniqueSchools.push(s);
      }
    });
    schoolSelect.innerHTML = uniqueSchools
      .map(s => `<option value="${srEscape(s.key)}">${srEscape(s.name)}</option>`)
      .join('');
    schoolSelect.value = summary.config.schoolKey;
    schoolSelect.disabled = isSchoolRole;
    if (schoolWrap) {
      schoolWrap.classList.toggle('opacity-75', isSchoolRole);
    }
  }

  const classSelect = document.getElementById('school-report-class-select');
  if (classSelect) {
    const curClass = state.schoolReportFilters.classId || 'all';
    classSelect.innerHTML = `<option value="all">${state.lang === 'id' ? 'Semua Kelas' : 'All Classes'}</option>` +
      summary.schoolClasses.map(c => `<option value="${srEscape(c.id)}">${srEscape(c.name)}</option>`).join('');
    classSelect.value = summary.schoolClasses.some(c => c.id === curClass) ? curClass : 'all';
  }

  const periodSelect = document.getElementById('school-report-period-select');
  if (periodSelect) {
    const curPeriod = state.schoolReportFilters.period || 'all';
    const months = new Set();
    (state.databaseObservations || []).forEach(o => {
      if (o.created_at) months.add(String(o.created_at).slice(0, 7));
    });
    (state.scheduleItems || []).forEach(s => {
      const d = s.date || s.scheduled_date;
      if (d) months.add(String(d).slice(0, 7));
    });
    const sortedMonths = [...months].filter(m => /^\d{4}-\d{2}$/.test(m)).sort().reverse();
    periodSelect.innerHTML = `
      <option value="all">${state.lang === 'id' ? 'Semua Periode' : 'All Periods'}</option>
      <option value="gasal">${state.lang === 'id' ? 'Semester Gasal (Jul–Des)' : 'Odd Semester (Jul–Dec)'}</option>
      <option value="genap">${state.lang === 'id' ? 'Semester Genap (Jan–Jun)' : 'Even Semester (Jan–Jun)'}</option>
      ${sortedMonths.map(m => `<option value="${srEscape(m)}">${srEscape(m)}</option>`).join('')}
    `;
    periodSelect.value = curPeriod;
  }

  const attentionSelect = document.getElementById('school-report-attention-select');
  if (attentionSelect) {
    attentionSelect.value = state.schoolReportFilters.attention || 'all';
  }
}

function setSchoolReportFilter(key, value) {
  if (key === 'school') {
    if (state.currentUser?.role === 'school') return;
    state.schoolReportFilters.schoolKey = value || 'early_step';
    state.schoolReportFilters.classId = 'all';
  } else if (key === 'classId') {
    state.schoolReportFilters.classId = value || 'all';
  } else if (key === 'period') {
    state.schoolReportFilters.period = value || 'all';
  } else if (key === 'attention') {
    state.schoolReportFilters.attention = value || 'all';
  }
  renderSchoolReport();
}

function renderSchoolReport() {
  const container = document.getElementById('school-report-document');
  if (!container) return;

  const summary = computeSchoolReportSummary({
    schoolKey: state.schoolReportFilters.schoolKey,
    classId: state.schoolReportFilters.classId,
    period: state.schoolReportFilters.period,
    attention: state.schoolReportFilters.attention,
  });

  populateSchoolReportFilters(summary);

  const { config, schoolClasses, kpis, dataDistribution, studentRows, allProjects } = summary;
  const isId = state.lang === 'id';
  const modeLabel = config.assessmentMode === 'checklist'
    ? (isId ? 'Mode Ceklis / Matriks' : 'Checklist / Matrix Mode')
    : (isId ? 'Mode Nilai Angka & Predikat' : 'Numeric Score & Predicate Mode');
  const todayLabel = new Date().toLocaleDateString(isId ? 'id-ID' : 'en-US', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
  const canEditNotes = state.currentUser?.role === 'admin';
  const schoolPayStatus = normalizeSchoolPaymentStatus(state.currentUser?.paymentStatus);
  const isPaymentLocked = state.currentUser?.role === 'school' && schoolPayStatus !== 'paid';
  const payBadgeLabel = schoolPayStatus === 'pending'
    ? (isId ? 'Menunggu Konfirmasi Pembayaran' : 'Payment Pending Confirmation')
    : (isId ? 'Belum Bayar' : 'Unpaid');

  // Group project links by student to avoid repetitive cards
  const projectsByStudent = [];
  const projectGroupMap = new Map();
  allProjects.forEach(p => {
    const key = p.studentId || p.studentName;
    if (!projectGroupMap.has(key)) {
      const grp = { studentName: p.studentName, className: p.className, links: [] };
      projectGroupMap.set(key, grp);
      projectsByStudent.push(grp);
    }
    projectGroupMap.get(key).links.push(p);
  });

  const barColors = {
    emerald: 'bg-emerald-500',
    sage: 'bg-sage',
    amber: 'bg-amber-500',
    rose: 'bg-rose-500',
    slate: 'bg-slate-300',
  };
  const pillColors = {
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    sage: 'bg-sage/10 text-forest border-sage/30',
    amber: 'bg-amber-50 text-amber-800 border-amber-200',
    rose: 'bg-rose-50 text-rose-800 border-rose-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
  };

  container.innerHTML = `
    <!-- School Report Header -->
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-sand-200 report-break-avoid">
      <div class="flex items-center gap-3.5">
        ${typeof buildSchoolLogoHtml === 'function' ? buildSchoolLogoHtml(config.schoolKey, config.schoolName, 'w-14 h-14 sm:w-16 sm:h-16') : ''}
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sage/15 text-sage-700 tracking-wide">PLEGO STEM · RAPOR SEKOLAH</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${config.assessmentMode === 'checklist' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${srEscape(modeLabel)}</span>
          </div>
          <h3 class="text-xl sm:text-2xl font-heading font-extrabold text-forest">${srEscape(config.schoolName)}</h3>
          <p class="text-xs text-forest-light">
            ${isId ? 'Target Kehadiran' : 'Attendance Target'}: <strong>${config.attendanceTargetPct}%</strong>
            · ${schoolClasses.length} ${isId ? 'Kelas' : 'Classes'}
            · ${srEscape(todayLabel)}
          </p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        ${kpis.attentionCount > 0 ? `
          <div class="px-4 py-2.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
            <span>⚠️</span>
            <span>${kpis.attentionCount} ${isId ? 'Perlu Perhatian' : 'Need Attention'}</span>
          </div>
        ` : `
          <div class="px-4 py-2.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <span>✅</span>
            <span>${isId ? 'Semua Siswa On Track' : 'All Students On Track'}</span>
          </div>
        `}
      </div>
    </div>

    <!-- Expanded Parameter & KPI Summary Cards (6 Cards) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4 report-break-avoid">
      <!-- 1. Total Siswa -->
      <div class="sr-kpi-card bg-cream/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-forest-light uppercase tracking-wider">${isId ? 'Total Siswa' : 'Total Students'}</span>
          <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-white border border-sand-200 text-forest">${schoolClasses.length} ${isId ? 'Kelas' : 'Classes'}</span>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-extrabold text-forest">${kpis.totalStudents}</span>
          <span class="text-xs text-forest-light">${kpis.playgroupCount > 0 ? `(${kpis.playgroupCount} Playgroup)` : (isId ? 'Siswa aktif' : 'Active')}</span>
        </div>
      </div>

      <!-- 2. Sesi Terlaksana -->
      <div class="sr-kpi-card bg-cream/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-forest-light uppercase tracking-wider">${isId ? 'Sesi Terlaksana' : 'Completed Sessions'}</span>
          <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-white border border-sand-200 text-forest">${kpis.totalProjects} ${isId ? 'Dokumentasi' : 'Links'}</span>
        </div>
        <div class="flex items-baseline gap-2">
          <span class="text-2xl font-extrabold text-forest">${kpis.completedSessions}</span>
          <span class="text-xs text-forest-light">${isId ? 'Pertemuan tercatat' : 'Recorded sessions'}</span>
        </div>
      </div>

      <!-- 3. Rata-rata Kehadiran -->
      <div class="sr-kpi-card bg-cream/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-forest-light uppercase tracking-wider">${isId ? 'Rata-rata Kehadiran' : 'Avg Attendance'}</span>
          <span class="text-[11px] font-bold text-forest-light">${isId ? 'Target' : 'Target'} ${config.attendanceTargetPct}%</span>
        </div>
        <div class="flex items-baseline justify-between">
          <span class="text-2xl font-extrabold ${kpis.avgAttendance >= config.attendanceTargetPct ? 'text-emerald-700' : 'text-amber-700'}">${kpis.avgAttendance}%</span>
        </div>
        <div class="w-full h-2 rounded-full bg-sand-200 overflow-hidden">
          <div class="h-full rounded-full ${kpis.avgAttendance >= config.attendanceTargetPct ? 'bg-emerald-500' : 'bg-amber-500'}" style="width: ${Math.min(100, kpis.avgAttendance)}%"></div>
        </div>
      </div>

      <!-- 4. Kelengkapan Observasi & Rapor -->
      <div class="sr-kpi-card bg-cream/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-forest-light uppercase tracking-wider">${isId ? 'Kelengkapan Data' : 'Data Completeness'}</span>
          <span class="text-[11px] font-semibold text-forest-light">${isId ? 'Observasi & Jurnal' : 'Obs & Reports'}</span>
        </div>
        <div class="flex items-baseline justify-between">
          <span class="text-2xl font-extrabold text-forest">${kpis.completenessPct}%</span>
        </div>
        <div class="w-full h-2 rounded-full bg-sand-200 overflow-hidden">
          <div class="h-full rounded-full bg-sage" style="width: ${Math.min(100, kpis.completenessPct)}%"></div>
        </div>
      </div>

      <!-- 5. Status Monitoring (On Track vs Perlu Perhatian) -->
      <div class="sr-kpi-card bg-cream/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-forest-light uppercase tracking-wider">${isId ? 'Status Monitoring' : 'Monitoring Status'}</span>
          <span class="text-[11px] font-bold text-emerald-700">${kpis.onTrackPct}% On Track</span>
        </div>
        <div class="flex items-center gap-3 text-xs font-bold">
          <span class="text-emerald-700">✓ ${kpis.onTrackCount} ${isId ? 'Sesuai' : 'On Track'}</span>
          <span class="text-rose-700">• ${kpis.attentionCount} ${isId ? 'Perhatian' : 'Attention'}</span>
        </div>
        <div class="w-full h-2 rounded-full bg-rose-200 overflow-hidden flex">
          <div class="h-full bg-emerald-500" style="width: ${kpis.onTrackPct}%"></div>
        </div>
      </div>

      <!-- 6. Ringkasan Catatan Aktivitas & Jurnal (Netral) -->
      <div class="sr-kpi-card bg-cream/70 rounded-2xl p-4 border border-sand-200 flex flex-col justify-between gap-2">
        <div class="flex items-center justify-between">
          <span class="text-[11px] font-bold text-forest-light uppercase tracking-wider">${config.assessmentMode === 'checklist' ? (isId ? 'Catatan Ceklis' : 'Checklist Records') : (isId ? 'Jurnal & Observasi' : 'Reports & Obs')}</span>
          <span class="text-[11px] font-semibold text-forest-light">${config.assessmentMode === 'checklist' ? 'Checklist' : (isId ? 'Rekap Data' : 'Records')}</span>
        </div>
        ${config.assessmentMode === 'checklist' ? `
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-extrabold text-forest">${kpis.totalChecklistEntries}</span>
            <span class="text-xs text-forest-light">${isId ? 'item tercatat' : 'items recorded'}</span>
          </div>
          <div class="text-[11px] text-forest-light">${kpis.studentsWithReportCount}/${kpis.totalStudents} ${isId ? 'jurnal siswa terisi' : 'student reports filled'}</div>
        ` : `
          <div class="flex items-baseline gap-2">
            <span class="text-2xl font-extrabold text-forest">${kpis.studentsWithReportCount}/${kpis.totalStudents}</span>
            <span class="text-xs text-forest-light">${isId ? 'jurnal terisi' : 'reports filled'}</span>
          </div>
          <div class="text-[11px] text-forest-light">${kpis.totalObservationsCount} ${isId ? 'total observasi sesi' : 'total session observations'}</div>
        `}
      </div>
    </div>

    ${isPaymentLocked ? `
      <div class="rounded-3xl border-2 border-amber-200 bg-amber-50/70 p-6 sm:p-8 text-center space-y-4 report-break-avoid">
        <div class="w-12 h-12 mx-auto rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl">🔒</div>
        <div class="space-y-1.5 max-w-xl mx-auto">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200">${srEscape(payBadgeLabel)}</span>
          <h4 class="text-base sm:text-lg font-heading font-extrabold text-forest">
            ${isId ? 'Detail Rapor Sekolah Terkunci' : 'School Report Details Locked'}
          </h4>
          <p class="text-xs text-forest-light leading-relaxed">
            ${isId
              ? 'Ringkasan angka di atas menunjukkan data siswa dan observasi yang telah tercatat. Detail observasi per siswa, tautan dokumentasi karya, dan laporan lengkap akan terbuka otomatis setelah pembayaran dikonfirmasi oleh Admin Plego.'
              : 'The summary metrics above show recorded student and observation counts. Per-student observation details, project links, and full reports will unlock automatically once payment is confirmed by Plego Admin.'}
          </p>
          ${state.currentUser?.paymentNote ? `
            <p class="text-[11px] text-amber-800 font-semibold bg-white/80 border border-amber-200 rounded-xl px-3 py-2 inline-block mt-1">
              ${isId ? 'Catatan Admin' : 'Admin Note'}: ${srEscape(state.currentUser.paymentNote)}
            </p>
          ` : ''}
        </div>
        <div class="print:hidden pt-1">
          <button type="button" onclick="refreshSchoolPaymentStatus()"
            class="px-4 py-2 rounded-xl bg-forest hover:bg-forest/90 text-cream text-xs font-bold shadow-soft transition">
            ${isId ? 'Periksa Status Pembayaran' : 'Check Payment Status'}
          </button>
        </div>
      </div>
    ` : `
    <!-- Parameter Distribution Bar (Netral & Objektif) -->
    <div class="rounded-2xl border border-sand-200 bg-white p-4 space-y-3 report-break-avoid">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h4 class="text-xs font-extrabold text-forest uppercase tracking-wider">${isId ? 'Distribusi Kelengkapan Data & Partisipasi Siswa' : 'Data Completeness & Participation Distribution'}</h4>
        <span class="text-[11px] text-forest-light font-semibold">${kpis.totalStudents} ${isId ? 'siswa terdata' : 'students tracked'}</span>
      </div>
      ${kpis.totalStudents > 0 ? `
        <div class="w-full h-3 rounded-full bg-sand-100 overflow-hidden flex">
          ${dataDistribution.filter(d => d.count > 0).map(d => `
            <div class="h-full ${barColors[d.color] || 'bg-sage'}" style="width: ${Math.round((d.count / kpis.totalStudents) * 100)}%" title="${srEscape(d.label)}: ${d.count}"></div>
          `).join('')}
        </div>
        <div class="flex flex-wrap gap-2">
          ${dataDistribution.map(d => `
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-bold ${pillColors[d.color] || pillColors.slate}">
              <span>${srEscape(d.label)}:</span>
              <span>${d.count}</span>
            </span>
          `).join('')}
        </div>
      ` : `
        <p class="text-xs text-forest-light">${isId ? 'Belum ada siswa untuk dihitung distribusinya.' : 'No students to calculate distribution.'}</p>
      `}
    </div>

    <!-- Section 1: Ringkasan Siswa Terpadu (Partisipasi, Catatan & Status) -->
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <h4 class="text-sm font-extrabold text-forest">${isId ? '1. Ringkasan Siswa (Partisipasi, Aktivitas & Status)' : '1. Student Summary (Participation, Activity & Status)'}</h4>
        <span class="text-[11px] font-semibold text-forest-light">${studentRows.length} ${isId ? 'siswa' : 'students'}</span>
      </div>
      ${studentRows.length === 0 ? `
        <div class="rounded-2xl border border-dashed border-sand-300 bg-sand-50/60 p-6 text-center text-xs text-forest-light">
          ${isId ? 'Belum ada data siswa yang cocok dengan filter saat ini.' : 'No student records match the current filters.'}
        </div>
      ` : `
        <div class="overflow-x-auto rounded-2xl border border-sand-200">
          <table class="w-full text-left text-xs">
            <thead class="bg-sand-100 text-forest font-bold">
              <tr>
                <th class="px-4 py-3">${isId ? 'Siswa & Kelas' : 'Student & Class'}</th>
                <th class="px-4 py-3 text-center">${isId ? 'Kehadiran' : 'Attendance'}</th>
                <th class="px-4 py-3 text-center">${isId ? 'Misi' : 'Missions'}</th>
                <th class="px-4 py-3">${config.assessmentMode === 'checklist' ? (isId ? 'Catatan Ceklis' : 'Checklist Records') : (isId ? 'Observasi & Jurnal' : 'Obs & Report')}</th>
                <th class="px-4 py-3">${isId ? 'Status' : 'Status'}</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-sand-200 bg-white">
              ${studentRows.map(r => `
                <tr class="${r.needsAttention ? 'bg-rose-50/30' : ''} hover:bg-sand-50/60 transition">
                  <td class="px-4 py-3">
                    <div class="font-bold text-forest flex items-center gap-1.5 flex-wrap">
                      <span>${srEscape(r.name)}</span>
                      ${r.isPlaygroup ? `<span class="px-1.5 py-0.5 rounded bg-sunshine-light text-sunshine-dark text-[10px] font-bold">Playgroup</span>` : ''}
                    </div>
                    <div class="text-[11px] text-forest-light mt-0.5">${srEscape(r.className)}</div>
                  </td>
                  <td class="px-4 py-3 text-center">
                    <div class="font-bold ${r.attendanceSource !== 'none' ? (r.attendancePct >= config.attendanceTargetPct ? 'text-emerald-700' : 'text-rose-700') : 'text-forest-light'}">
                      ${r.attendanceSource !== 'none' ? `${r.attendancePct}%` : '—'}
                    </div>
                    ${r.hasJournalAttendance
                      ? `<div class="text-[10px] text-forest-light">${isId ? 'Dari jurnal' : 'From journal'}</div>`
                      : (r.totalObs > 0 ? `<div class="text-[10px] text-forest-light">${r.presentObs}/${r.totalObs} sesi</div>` : '')}
                  </td>
                  <td class="px-4 py-3 text-center">
                    <span class="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-sand-100 text-forest font-bold text-[11px]">
                      ${r.missions.length} ${isId ? 'misi' : 'missions'}
                    </span>
                  </td>
                  <td class="px-4 py-3">
                    ${config.assessmentMode === 'checklist'
                      ? (r.checklistSummary.total > 0
                          ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-sand-100 text-forest text-[11px] font-bold">${r.checklistSummary.total} ${isId ? 'item tercatat' : 'recorded'}</span>`
                          : `<span class="text-forest-light font-semibold">—</span>`)
                      : ((r.totalObs > 0 || r.hasReport)
                          ? `<div class="flex items-center gap-1.5 flex-wrap">
                               <span class="px-2 py-0.5 rounded-full bg-sand-100 text-forest text-[11px] font-bold">${r.totalObs} ${isId ? 'obs' : 'obs'}</span>
                               <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${r.hasReport ? 'bg-sage/15 text-forest' : 'bg-slate-100 text-slate-500'}">${r.hasReport ? (isId ? 'Jurnal ✓' : 'Report ✓') : (isId ? 'Jurnal —' : 'Report —')}</span>
                             </div>`
                          : `<span class="text-forest-light font-semibold">—</span>`)}
                  </td>
                  <td class="px-4 py-3">
                    ${r.needsAttention
                      ? `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-[11px] font-bold">${srEscape(r.attentionReasons[0])}</span>`
                      : `<span class="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">${isId ? 'On Track' : 'On Track'}</span>`}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `}
    </div>

    <!-- Section 2: Rekap Karya / Dokumentasi Siswa (Dikelompokkan per Siswa) -->
    <div class="space-y-3 report-break-avoid">
      <div class="flex items-center justify-between">
        <h4 class="text-sm font-extrabold text-forest">${isId ? '2. Tautan Karya & Dokumentasi Drive' : '2. Student Projects & Drive Documentation'}</h4>
        <span class="text-[11px] font-semibold text-forest-light">${allProjects.length} ${isId ? 'tautan' : 'links'}</span>
      </div>
      ${projectsByStudent.length === 0 ? `
        <div class="rounded-2xl border border-dashed border-sand-300 bg-sand-50/60 p-5 text-center text-xs text-forest-light">
          ${isId ? 'Belum ada tautan karya atau dokumentasi Google Drive pada filter ini.' : 'No project or Google Drive links for this filter.'}
        </div>
      ` : `
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${projectsByStudent.map(grp => `
            <div class="rounded-2xl border border-sand-200 bg-cream/50 p-3.5 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <p class="text-xs font-bold text-forest truncate">${srEscape(grp.studentName)}</p>
                <span class="text-[11px] text-forest-light font-semibold shrink-0">${srEscape(grp.className)}</span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${grp.links.map(p => `
                  <a href="${srEscape(p.url)}" target="_blank" rel="noopener noreferrer"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white hover:bg-sand-100 border border-sand-200 text-[11px] font-bold text-sage-700 transition">
                    <span class="truncate max-w-[160px]">${srEscape(p.label)}</span>
                    <span>↗</span>
                  </a>
                `).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      `}
    </div>

    <!-- Section 3: Catatan Evaluasi Sekolah -->
    <div class="rounded-2xl border border-sand-200 bg-cream/50 p-4 space-y-2 report-break-avoid">
      <div class="flex items-center justify-between">
        <h4 class="text-xs font-extrabold text-forest uppercase tracking-wider">${isId ? 'Catatan Rapor Sekolah' : 'School Report Notes'}</h4>
        ${canEditNotes ? `<button type="button" onclick="saveSchoolReportNotes('${srEscape(config.schoolKey)}')" class="print:hidden px-3 py-1 rounded-xl bg-sage text-white text-[11px] font-bold hover:bg-sage/90 transition">${isId ? 'Simpan Catatan' : 'Save Notes'}</button>` : ''}
      </div>
      ${canEditNotes
        ? `<textarea id="school-report-notes-input" rows="2" class="w-full rounded-xl border border-sand-200 bg-white p-2.5 text-xs text-forest focus:ring-2 focus:ring-sage focus:outline-none" placeholder="${isId ? 'Tambahkan ringkasan evaluasi sekolah...' : 'Add school evaluation summary...'}">${srEscape(config.notes)}</textarea>`
        : `<p class="text-xs text-forest-light">${config.notes ? srEscape(config.notes) : (isId ? 'Belum ada catatan tambahan untuk periode ini.' : 'No additional notes for this period.')}</p>`}
    </div>
    `}
  `;
}

async function saveSchoolReportNotes(schoolKey) {
  const input = document.getElementById('school-report-notes-input');
  if (!input) return;
  const notes = input.value.trim();
  const config = getSchoolConfig(schoolKey);
  const term = state.reportSelectedTerm || 'Semester Gasal 2026/2027';
  const cacheKey = `${config.schoolKey}::${term}`;
  state.schoolReports[cacheKey] = {
    ...(state.schoolReports[cacheKey] || {}),
    school_id: config.schoolId,
    school_key: config.schoolKey,
    term,
    assessment_mode: config.assessmentMode,
    attendance_target_pct: config.attendanceTargetPct,
    summary_notes: notes,
  };
  try {
    const { error } = await sb.from('school_reports').upsert({
      school_id: config.schoolId,
      school_key: config.schoolKey,
      term,
      assessment_mode: config.assessmentMode,
      attendance_target_pct: config.attendanceTargetPct,
      summary_notes: notes,
      updated_by: state.currentUser?.id || null,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'school_key,term' });
    if (error) throw error;
    showToast(state.lang === 'id' ? 'Catatan Rapor Sekolah tersimpan.' : 'School report notes saved.', '✅');
  } catch (err) {
    console.warn('[Supabase] saveSchoolReportNotes warning:', err);
    showToast(state.lang === 'id' ? 'Catatan disimpan di sesi lokal (migrasi DB belum dijalankan).' : 'Notes saved locally.', 'ℹ️');
  }
}

function printSchoolReport() {
  document.body.classList.remove('printing-student-report', 'printing-parent-portfolio', 'printing-planner');
  document.body.classList.add('printing-school-report');
  const cleanup = () => document.body.classList.remove('printing-school-report');
  window.addEventListener('afterprint', cleanup, { once: true });
  setTimeout(() => window.print(), 60);
}

window.loadSchoolsFromSupabase = loadSchoolsFromSupabase;
window.loadSchoolReportDataFromSupabase = loadSchoolReportDataFromSupabase;
window.computeSchoolReportSummary = computeSchoolReportSummary;
window.setSchoolReportFilter = setSchoolReportFilter;
window.renderSchoolReport = renderSchoolReport;
window.saveSchoolReportNotes = saveSchoolReportNotes;
window.printSchoolReport = printSchoolReport;

// ============================================================
// ADMIN MANAGEMENT: SCHOOL ACCOUNTS & PAYMENT CONFIRMATION
// ============================================================

async function loadSchoolAccountsFromSupabase(force = false) {
  if (!force && state.schoolAccounts && state.schoolAccounts.length > 0) return true;
  try {
    const fullSelect = 'id, auth_id, email, password, full_name, school_id, school_key, payment_status, payment_updated_at, payment_note, is_active, created_at, schools(id, name, school_key)';
    let { data, error } = await sb.from('school_accounts').select(fullSelect).order('created_at', { ascending: false });
    if (error && (error.code === '42703' || /payment_status|payment_updated_at|payment_note/i.test(String(error.message || '')))) {
      const fb = await sb.from('school_accounts')
        .select('id, auth_id, email, password, full_name, school_id, school_key, is_active, created_at, schools(id, name, school_key)')
        .order('created_at', { ascending: false });
      data = fb.data;
      error = fb.error;
    }
    if (error) throw error;
    state.schoolAccounts = (data || []).map(row => ({
      ...row,
      payment_status: normalizeSchoolPaymentStatus(row.payment_status),
    }));
    return true;
  } catch (err) {
    console.warn('[Supabase] loadSchoolAccountsFromSupabase warning:', err);
    return false;
  }
}

function filterSchoolAccountsList(query) {
  state.schoolAccountSearchQuery = String(query || '').trim().toLowerCase();
  renderSchoolAccounts();
}

function getPaymentStatusBadgeMeta(status, isId = true) {
  const s = normalizeSchoolPaymentStatus(status);
  if (s === 'paid') {
    return {
      status: 'paid',
      label: isId ? 'Sudah Bayar (Lunas)' : 'Paid',
      cls: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    };
  }
  if (s === 'pending') {
    return {
      status: 'pending',
      label: isId ? 'Menunggu Konfirmasi' : 'Pending',
      cls: 'bg-amber-100 text-amber-800 border-amber-200',
    };
  }
  return {
    status: 'unpaid',
    label: isId ? 'Belum Bayar' : 'Unpaid',
    cls: 'bg-rose-100 text-rose-800 border-rose-200',
  };
}

function renderSchoolAccounts() {
  const grid = document.getElementById('school-accounts-grid');
  const countLabel = document.getElementById('school-accounts-count-label');
  if (!grid) return;

  const isId = state.lang === 'id';
  const allAccounts = state.schoolAccounts || [];
  const query = state.schoolAccountSearchQuery || '';
  const filtered = allAccounts.filter(acc => {
    if (!query) return true;
    const schObj = Array.isArray(acc.schools) ? acc.schools[0] : acc.schools;
    const hay = `${acc.full_name || ''} ${acc.email || ''} ${acc.school_key || ''} ${schObj?.name || ''}`.toLowerCase();
    return hay.includes(query);
  });

  if (countLabel) {
    const paidCount = allAccounts.filter(a => normalizeSchoolPaymentStatus(a.payment_status) === 'paid').length;
    countLabel.textContent = isId
      ? `Total: ${allAccounts.length} akun sekolah (${paidCount} sudah bayar, ${filtered.length} ditampilkan)`
      : `Total: ${allAccounts.length} school accounts (${paidCount} paid, ${filtered.length} shown)`;
  }

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="col-span-full p-8 text-center bg-sand-50 rounded-2xl border border-sand-200">
        <span class="text-3xl block mb-2">🏫</span>
        <p class="text-forest font-bold text-sm">${isId ? 'Belum ada akun sekolah yang sesuai' : 'No school accounts found'}</p>
        <p class="text-forest-light text-xs mt-1">${isId ? 'Klik "Tambah Akun Sekolah" untuk mendaftarkan akun login sekolah mitra.' : 'Click "Add School Account" to register a partner school account.'}</p>
      </div>`;
    return;
  }

  grid.innerHTML = filtered.map(acc => {
    const schObj = Array.isArray(acc.schools) ? acc.schools[0] : acc.schools;
    const schName = schObj?.name || SCHOOL_REPORT_PRESETS?.[acc.school_key]?.schoolName || acc.school_key || 'Sekolah Mitra';
    const meta = getPaymentStatusBadgeMeta(acc.payment_status, isId);
    const curStatus = meta.status;
    return `
      <article class="p-4 rounded-2xl bg-sand-50 border border-sand-200 hover:border-sage transition shadow-xs space-y-3">
        <div class="flex items-start justify-between gap-3">
          <div class="min-w-0">
            <div class="flex items-center gap-2 flex-wrap">
              <h3 class="font-heading font-bold text-forest text-sm truncate">${srEscape(acc.full_name || schName)}</h3>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${meta.cls}">${srEscape(meta.label)}</span>
            </div>
            <p class="text-xs font-semibold text-sage-700 mt-0.5">${srEscape(schName)}</p>
            <p class="text-xs text-forest-light truncate">${srEscape(acc.email || '—')}</p>
            ${acc.payment_note ? `<p class="text-[11px] text-forest-light mt-1 italic">${srEscape(acc.payment_note)}</p>` : ''}
          </div>
          <button type="button" onclick="deleteSchoolAccountFromSupabase('${srEscape(acc.id)}')"
            title="${isId ? 'Hapus Akun Sekolah' : 'Delete School Account'}"
            class="p-2 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition text-xs font-bold shrink-0">
            🗑️
          </button>
        </div>

        <div class="pt-2.5 border-t border-sand-200/80 flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] font-bold text-forest-light">${isId ? 'Ubah Status Pembayaran:' : 'Payment Status:'}</span>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="updateSchoolAccountPaymentStatus('${srEscape(acc.id)}', 'unpaid')"
              class="px-2.5 py-1 rounded-xl text-[11px] font-bold border transition ${curStatus === 'unpaid' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-forest border-sand-200 hover:bg-rose-50'}">
              ${isId ? 'Belum Bayar' : 'Unpaid'}
            </button>
            <button type="button" onclick="updateSchoolAccountPaymentStatus('${srEscape(acc.id)}', 'pending')"
              class="px-2.5 py-1 rounded-xl text-[11px] font-bold border transition ${curStatus === 'pending' ? 'bg-amber-500 text-white border-amber-500' : 'bg-white text-forest border-sand-200 hover:bg-amber-50'}">
              ${isId ? 'Menunggu' : 'Pending'}
            </button>
            <button type="button" onclick="updateSchoolAccountPaymentStatus('${srEscape(acc.id)}', 'paid')"
              class="px-2.5 py-1 rounded-xl text-[11px] font-bold border transition ${curStatus === 'paid' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-forest border-sand-200 hover:bg-emerald-50'}">
              ${isId ? 'Sudah Bayar' : 'Paid'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

async function updateSchoolAccountPaymentStatus(accountId, newStatus) {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat mengonfirmasi pembayaran.' : 'Only admins can confirm payment.', '⚠️');
    return false;
  }
  const normalized = normalizeSchoolPaymentStatus(newStatus);
  const nowIso = new Date().toISOString();

  const targetAcc = (state.schoolAccounts || []).find(a => a.id === accountId);
  if (targetAcc) {
    targetAcc.payment_status = normalized;
    targetAcc.payment_updated_at = nowIso;
  }
  if (state.currentUser?.role === 'school' && state.currentUser.schoolAccountId === accountId) {
    state.currentUser.paymentStatus = normalized;
    state.currentUser.paymentUpdatedAt = nowIso;
    try { localStorage.setItem(SCHOOL_SESSION_STORAGE_KEY, JSON.stringify(state.currentUser)); } catch (_) { }
  }
  renderSchoolAccounts();

  try {
    const { error } = await sb.from('school_accounts')
      .update({ payment_status: normalized, payment_updated_at: nowIso })
      .eq('id', accountId);
    if (error) throw error;
    const meta = getPaymentStatusBadgeMeta(normalized, state.lang === 'id');
    showToast(
      state.lang === 'id'
        ? `Status pembayaran diperbarui: ${meta.label}`
        : `Payment status updated: ${meta.label}`,
      normalized === 'paid' ? '✅' : 'ℹ️'
    );
    return true;
  } catch (err) {
    console.warn('[Supabase] updateSchoolAccountPaymentStatus error:', err);
    showToast(`${state.lang === 'id' ? 'Gagal memperbarui status pembayaran' : 'Failed to update payment status'}: ${err.message || err}`, '⚠️');
    return false;
  }
}

function openAddSchoolAccountModal() {
  if (!isAdminUser()) {
    showToast(state.lang === 'id' ? 'Hanya admin yang dapat menambah akun sekolah.' : 'Only admins can add school accounts.', '⚠️');
    return;
  }
  const schoolSelect = document.getElementById('new-school-acc-school');
  if (schoolSelect && Array.isArray(state.schools) && state.schools.length > 0) {
    const seen = new Set();
    const opts = [];
    state.schools.forEach(s => {
      const k = resolveSchoolKeyFromRecord(s);
      if (!seen.has(k)) {
        seen.add(k);
        opts.push(`<option value="${srEscape(k)}">${srEscape(s.name)}</option>`);
      }
    });
    if (opts.length) schoolSelect.innerHTML = opts.join('');
  }
  document.getElementById('new-school-acc-name').value = '';
  document.getElementById('new-school-acc-email').value = '';
  document.getElementById('new-school-acc-password').value = 'plego123';
  document.getElementById('new-school-acc-payment').value = 'unpaid';
  document.getElementById('new-school-acc-note').value = '';
  openModal('modal-add-school-account');
  document.getElementById('new-school-acc-name').focus();
}

async function saveNewSchoolAccount(event) {
  if (event && event.preventDefault) event.preventDefault();
  if (!isAdminUser()) return;

  const schoolKey = document.getElementById('new-school-acc-school')?.value || 'early_step';
  const fullName = document.getElementById('new-school-acc-name')?.value.trim() || '';
  const email = document.getElementById('new-school-acc-email')?.value.trim().toLowerCase() || '';
  const password = document.getElementById('new-school-acc-password')?.value.trim() || 'plego123';
  const paymentStatus = normalizeSchoolPaymentStatus(document.getElementById('new-school-acc-payment')?.value);
  const paymentNote = document.getElementById('new-school-acc-note')?.value.trim() || null;

  if (!fullName || !email || !password) return;

  const matchedSchool = (state.schools || []).find(s => resolveSchoolKeyFromRecord(s) === schoolKey) || null;
  const payload = {
    full_name: fullName,
    email,
    password,
    school_id: matchedSchool?.id || null,
    school_key: schoolKey,
    payment_status: paymentStatus,
    payment_updated_at: new Date().toISOString(),
    payment_note: paymentNote,
    is_active: true,
  };

  try {
    const { data, error } = await sb.from('school_accounts').insert([payload]).select('*, schools(id, name, school_key)').single();
    if (error) throw error;
    state.schoolAccounts = [data, ...(state.schoolAccounts || [])];
    closeModal('modal-add-school-account');
    renderSchoolAccounts();
    showToast(state.lang === 'id' ? `Akun sekolah "${fullName}" berhasil ditambahkan.` : `School account "${fullName}" added.`, '✅');
  } catch (err) {
    console.warn('[Supabase] saveNewSchoolAccount error:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menambah akun sekolah' : 'Failed to add school account'}: ${err.message || err}`, '⚠️');
  }
}

async function deleteSchoolAccountFromSupabase(accountId) {
  if (!isAdminUser() || !accountId) return;
  try {
    const { error } = await sb.from('school_accounts').delete().eq('id', accountId);
    if (error) throw error;
    state.schoolAccounts = (state.schoolAccounts || []).filter(a => a.id !== accountId);
    renderSchoolAccounts();
    showToast(state.lang === 'id' ? 'Akun sekolah dihapus.' : 'School account deleted.', '🗑️');
  } catch (err) {
    console.warn('[Supabase] deleteSchoolAccountFromSupabase error:', err);
    showToast(`${state.lang === 'id' ? 'Gagal menghapus akun sekolah' : 'Failed to delete school account'}: ${err.message || err}`, '⚠️');
  }
}

async function refreshSchoolPaymentStatus() {
  if (state.currentUser?.role !== 'school' || !state.currentUser?.email) return;
  try {
    const { data, error } = await fetchSchoolAccountByEmail(state.currentUser.email);
    if (!error && data) {
      const updated = buildSchoolUserFromAccount(data);
      state.currentUser = updated;
      try { localStorage.setItem(SCHOOL_SESSION_STORAGE_KEY, JSON.stringify(updated)); } catch (_) { }
      renderSchoolReport();
      showToast(
        updated.paymentStatus === 'paid'
          ? (state.lang === 'id' ? 'Pembayaran telah dikonfirmasi! Rapor Sekolah terbuka.' : 'Payment confirmed! School Report unlocked.')
          : (state.lang === 'id' ? 'Status pembayaran masih belum dikonfirmasi.' : 'Payment status is still pending confirmation.'),
        updated.paymentStatus === 'paid' ? '✅' : 'ℹ️'
      );
    }
  } catch (err) {
    console.warn('[Supabase] refreshSchoolPaymentStatus warning:', err);
  }
}

window.loadSchoolAccountsFromSupabase = loadSchoolAccountsFromSupabase;
window.filterSchoolAccountsList = filterSchoolAccountsList;
window.renderSchoolAccounts = renderSchoolAccounts;
window.updateSchoolAccountPaymentStatus = updateSchoolAccountPaymentStatus;
window.openAddSchoolAccountModal = openAddSchoolAccountModal;
window.saveNewSchoolAccount = saveNewSchoolAccount;
window.deleteSchoolAccountFromSupabase = deleteSchoolAccountFromSupabase;
window.refreshSchoolPaymentStatus = refreshSchoolPaymentStatus;

// ============================================================
// IMPORT LEARNING JOURNAL / RAPOR (PDF MODE NILAI & JSON CHECKLIST)
// ============================================================

const CHECKLIST_JSON_PROMPT_TEMPLATE = `Ekstrak seluruh data siswa dari file/gambar rapor ini menjadi JSON array yang valid (tanpa teks tambahan di luar JSON).
Gunakan struktur persis seperti berikut untuk setiap siswa:
[
  {
    "studentName": "Nama Lengkap Siswa",
    "school": "azhari | miftahul_ulum | early_step | masa_kecil | citra_alam",
    "term": "Semester Gasal 2026/2027",
    "assessmentMode": "scores | checklist",
    "attendance": "92% (11 dari 12 Pertemuan)",
    "facilitators": "Nama Pengampu 1, Nama Pengampu 2",
    "learningObjectives": [
      "Poin objektif pembelajaran 1",
      "Poin objektif pembelajaran 2"
    ],
    "skillRatings": {
      "keterlibatan_aktif": 95,
      "kreatif": 92,
      "digital_innovation": 90,
      "problem_solving": 88,
      "collaboration": 90
    },
    "developmentNotes": "Ringkasan saran pengampu atau catatan perkembangan siswa"
  }
]
Aturan pengisian:
- Jika rapor menggunakan NILAI ANGKA (0-100): isi "assessmentMode": "scores" dan isi 5 key pada "skillRatings" dengan angka 0-100 (kolom berurutan: Keterlibatan Aktif, Kreatif, Digital Innovation & Inquiry, Problem Solving, Collaboration).
- Jika rapor menggunakan MATRIKS CEKLIS: isi "assessmentMode": "checklist" dan isi tiap key pada "skillRatings" dengan tepat satu nilai dari: "mandiri_berinisiatif", "mandiri", "dengan_pendampingan", "mulai_berkembang", atau "belum_teramati".
- Jika ada beberapa siswa/halaman, kembalikan semuanya dalam satu JSON array.`;

const importReportState = {
  items: [],
};

function openImportReportModal() {
  if (state.currentUser?.role === 'parent' || state.currentUser?.role === 'school') {
    showToast(state.lang === 'id' ? 'Akses import dibatasi untuk Admin/Tutor.' : 'Import restricted to Admin/Tutor.', '🔒');
    return;
  }

  importReportState.items = [];
  const promptBox = document.getElementById('import-json-prompt-box');
  if (promptBox) promptBox.value = CHECKLIST_JSON_PROMPT_TEMPLATE;

  const termSelect = document.getElementById('import-target-term');
  if (termSelect && state.reportSelectedTerm) {
    termSelect.value = state.reportSelectedTerm;
  }

  const allSt = (state.allStudents && state.allStudents.length ? state.allStudents : state.students) || [];
  const initialId = state.reportSelectedStudentId || allSt[0]?.id || '';
  selectImportTargetStudent(initialId, false);

  const jsonFile = document.getElementById('import-json-file-input');
  if (jsonFile) jsonFile.value = '';
  const jsonText = document.getElementById('import-json-textarea');
  if (jsonText) jsonText.value = '';
  const previewSec = document.getElementById('import-preview-section');
  if (previewSec) previewSec.classList.add('hidden');

  toggleImportStudentPicker();
  openModal('modal-import-report');
}

function toggleImportStudentPicker() {
  const scope = document.getElementById('import-target-scope')?.value || 'school';
  const wrap = document.getElementById('import-student-picker-wrap');
  if (wrap) wrap.classList.toggle('hidden', scope !== 'student');
  if (importReportState.items.length > 0) {
    renderImportPreviewList();
  }
}

async function copyChecklistJsonPrompt() {
  try {
    if (navigator?.clipboard?.writeText) {
      await navigator.clipboard.writeText(CHECKLIST_JSON_PROMPT_TEMPLATE);
    } else {
      const box = document.getElementById('import-json-prompt-box');
      if (box) { box.select(); document.execCommand('copy'); }
    }
    showToast(state.lang === 'id' ? 'Prompt JSON berhasil disalin! Tempel ke Gemini bersama PDF.' : 'JSON prompt copied!', '📋');
  } catch (err) {
    showToast(state.lang === 'id' ? 'Silakan salin teks prompt secara manual.' : 'Please copy the prompt manually.', 'ℹ️');
  }
}

function getFilteredImportStudents(query = '') {
  const allSt = (state.allStudents && state.allStudents.length ? state.allStudents : state.students) || [];
  const q = String(query || '').trim().toLowerCase();
  if (!q) return allSt;
  return allSt.filter(s => {
    const name = String(s.name || s.full_name || s.nickname || '').toLowerCase();
    const cls = String(s.className || s.class_name || '').toLowerCase();
    const sch = String(s.schoolName || s.school_name || '').toLowerCase();
    return name.includes(q) || cls.includes(q) || sch.includes(q);
  });
}

function getImportStudentLabel(s) {
  if (!s) return '';
  const name = s.name || s.full_name || 'Siswa';
  return s.className ? `${name} (${s.className})` : name;
}

function getImportStudentById(id) {
  if (!id) return null;
  const allSt = (state.allStudents && state.allStudents.length ? state.allStudents : state.students) || [];
  return allSt.find(s => s.id === id) || null;
}

function openImportTargetStudentDropdown(toggle = false) {
  const dropdown = document.getElementById('import-target-student-dropdown');
  const combo = document.getElementById('import-target-student-combo');
  if (!dropdown) return;
  if (toggle && !dropdown.classList.contains('hidden')) {
    dropdown.classList.add('hidden');
    return;
  }
  const curId = document.getElementById('import-target-student')?.value || '';
  const curStu = getImportStudentById(curId);
  const rawVal = combo?.value || '';
  const query = (curStu && rawVal === getImportStudentLabel(curStu)) ? '' : rawVal;
  renderImportTargetDropdownItems(query);
  dropdown.classList.remove('hidden');
}

function renderImportTargetDropdownItems(query = '') {
  const dropdown = document.getElementById('import-target-student-dropdown');
  if (!dropdown) return;
  const curId = document.getElementById('import-target-student')?.value || '';
  const filtered = getFilteredImportStudents(query);
  if (!filtered.length) {
    dropdown.innerHTML = '<div class="px-3 py-2.5 text-xs text-forest-light italic">Tidak ada siswa yang cocok.</div>';
    return;
  }
  dropdown.innerHTML = filtered.slice(0, 40).map(s => {
    const isSel = s.id === curId;
    return `
      <button type="button" onmousedown="event.preventDefault(); selectImportTargetStudent('${srEscape(s.id)}')"
        class="w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 hover:bg-sand-100 transition ${isSel ? 'bg-sage/15 font-bold text-forest' : 'text-forest'}">
        <span class="truncate">${srEscape(s.name || s.full_name || 'Siswa')}</span>
        ${s.className ? `<span class="text-[10px] text-forest-light shrink-0">${srEscape(s.className)}</span>` : ''}
      </button>
    `;
  }).join('');
}

function filterImportTargetStudentOptions(query = '') {
  const dropdown = document.getElementById('import-target-student-dropdown');
  renderImportTargetDropdownItems(query);
  if (dropdown) dropdown.classList.remove('hidden');
}

function selectImportTargetStudent(studentId, rerenderPreview = true) {
  const hiddenInput = document.getElementById('import-target-student');
  const combo = document.getElementById('import-target-student-combo');
  const dropdown = document.getElementById('import-target-student-dropdown');
  const stu = getImportStudentById(studentId);
  if (hiddenInput) hiddenInput.value = stu ? stu.id : '';
  if (combo) combo.value = stu ? getImportStudentLabel(stu) : '';
  if (dropdown) dropdown.classList.add('hidden');
  if (rerenderPreview && importReportState.items.length > 0) {
    renderImportPreviewList();
  }
}

function renderImportPreviewDropdownItems(idx, query = '') {
  const dropdown = document.getElementById(`import-preview-dropdown-${idx}`);
  const item = importReportState.items?.[idx];
  if (!dropdown || !item) return;
  const filtered = getFilteredImportStudents(query);
  const curVal = item.matchedStudentId || '';
  if (!filtered.length) {
    dropdown.innerHTML = '<div class="px-3 py-2.5 text-xs text-forest-light italic">Tidak ada siswa yang cocok.</div>';
    return;
  }
  dropdown.innerHTML = filtered.slice(0, 40).map(s => {
    const isSel = s.id === curVal;
    return `
      <button type="button" onmousedown="event.preventDefault(); selectImportPreviewStudent(${idx}, '${srEscape(s.id)}')"
        class="w-full text-left px-3 py-2 text-xs flex items-center justify-between gap-2 hover:bg-sand-100 transition ${isSel ? 'bg-sage/15 font-bold text-forest' : 'text-forest'}">
        <span class="truncate">${srEscape(s.name || s.full_name || 'Siswa')}</span>
        ${s.className ? `<span class="text-[10px] text-forest-light shrink-0">${srEscape(s.className)}</span>` : ''}
      </button>
    `;
  }).join('');
}

function openImportPreviewStudentDropdown(idx, toggle = false) {
  const dropdown = document.getElementById(`import-preview-dropdown-${idx}`);
  const combo = document.getElementById(`import-preview-combo-${idx}`);
  const item = importReportState.items?.[idx];
  if (!dropdown || !item) return;
  if (toggle && !dropdown.classList.contains('hidden')) {
    dropdown.classList.add('hidden');
    return;
  }
  const curStu = getImportStudentById(item.matchedStudentId);
  const rawVal = combo?.value || '';
  const query = (curStu && rawVal === getImportStudentLabel(curStu)) ? '' : rawVal;
  renderImportPreviewDropdownItems(idx, query);
  dropdown.classList.remove('hidden');
}

function filterImportPreviewStudent(idx, query = '') {
  const item = importReportState.items?.[idx];
  if (!item) return;
  item.studentSearchQuery = query;
  if (!String(query || '').trim()) {
    item.matchedStudentId = '';
  }
  const dropdown = document.getElementById(`import-preview-dropdown-${idx}`);
  renderImportPreviewDropdownItems(idx, query);
  if (dropdown) dropdown.classList.remove('hidden');
}

function selectImportPreviewStudent(idx, studentId) {
  const item = importReportState.items?.[idx];
  if (!item) return;
  const stu = getImportStudentById(studentId);
  item.matchedStudentId = stu ? stu.id : '';
  item.studentSearchQuery = stu ? getImportStudentLabel(stu) : '';
  const dropdown = document.getElementById(`import-preview-dropdown-${idx}`);
  if (dropdown) dropdown.classList.add('hidden');
  renderImportPreviewList();
}

function matchStudentForImport(studentName, schoolHint = null) {
  const allSt = (state.allStudents && state.allStudents.length ? state.allStudents : state.students) || [];
  if (!allSt.length || !studentName) return null;
  const cleanTarget = String(studentName).trim().toLowerCase().replace(/\s+/g, ' ');
  const pool = schoolHint
    ? allSt.filter(s => typeof getStudentSchoolKey === 'function' && getStudentSchoolKey(s) === schoolHint)
    : [];
  const searchList = pool.length ? pool : allSt;

  let match = searchList.find(s => String(s.name || s.full_name || '').trim().toLowerCase() === cleanTarget);
  if (match) return match;
  match = searchList.find(s => {
    const n = String(s.name || s.full_name || '').trim().toLowerCase();
    return n.includes(cleanTarget) || cleanTarget.includes(n);
  });
  return match || null;
}

function normalizeChecklistLevel(val) {
  const s = String(val || '').trim().toLowerCase().replace(/[\s\-]+/g, '_');
  if (s.includes('berinisiatif') || s.includes('proactive') || s === 'sangat_mahir') return 'mandiri_berinisiatif';
  if (s === 'mandiri' || s === 'independent' || s === 'mastered' || s === 'mahir') return 'mandiri';
  if (s.includes('pendampingan') || s.includes('guidance') || s === 'developing') return 'dengan_pendampingan';
  if (s.includes('mulai') || s.includes('emerging')) return 'mulai_berkembang';
  if (s.includes('belum') || s.includes('not_observed')) return 'belum_teramati';
  return 'mandiri';
}

function detectJsonAssessmentMode(row, rawSkills = {}) {
  const explicit = String(row?.assessmentMode || row?.mode || row?.assessment_mode || '').trim().toLowerCase();
  if (explicit === 'scores' || explicit === 'score' || explicit === 'nilai' || explicit === 'sd') return 'scores';
  if (explicit === 'checklist' || explicit === 'ceklis' || explicit === 'tk') return 'checklist';
  const vals = Object.values(rawSkills?.scores && typeof rawSkills.scores === 'object' ? rawSkills.scores : rawSkills);
  const hasNumeric = vals.some(v => typeof v === 'number' || (typeof v === 'string' && /^\d{1,3}$/.test(v.trim())));
  return hasNumeric ? 'scores' : 'checklist';
}

function parseUnifiedReportJsonPayload(rawJson) {
  const cleaned = String(rawJson || '')
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();
  if (!cleaned) throw new Error('JSON kosong.');
  const parsed = JSON.parse(cleaned);
  const arr = Array.isArray(parsed) ? parsed : [parsed];

  const skillKeys = ['keterlibatan_aktif', 'kreatif', 'digital_innovation', 'problem_solving', 'collaboration'];

  return arr.map((row, idx) => {
    const studentName = String(row.studentName || row.student_name || row.name || `Siswa ${idx + 1}`).trim();
    const schoolHint = row.school || row.schoolKey || null;
    const matchedStudent = matchStudentForImport(studentName, schoolHint);
    const rawSkills = row.skillRatings || row.skill_ratings || {};
    const mode = detectJsonAssessmentMode(row, rawSkills);
    const objectives = Array.isArray(row.learningObjectives || row.learning_objectives)
      ? (row.learningObjectives || row.learning_objectives).map(s => String(s).trim()).filter(Boolean)
      : [];

    let scores = null;
    let checklistRatings = null;
    if (mode === 'scores') {
      const src = (rawSkills.scores && typeof rawSkills.scores === 'object') ? rawSkills.scores : rawSkills;
      scores = {};
      skillKeys.forEach(k => {
        const val = src[k];
        if (val !== null && val !== undefined && val !== '' && Number.isFinite(Number(val))) {
          scores[k] = Math.min(100, Math.max(0, parseInt(val, 10)));
        } else {
          scores[k] = null;
        }
      });
    } else {
      checklistRatings = {
        _format: 'checklist',
        _explicitMode: 'checklist',
      };
      skillKeys.forEach(k => {
        checklistRatings[k] = normalizeChecklistLevel(rawSkills[k]);
      });
    }

    return {
      id: `imp-json-${idx}`,
      include: true,
      mode,
      sourceLabel: `JSON #${idx + 1} (${mode === 'scores' ? 'Nilai' : 'Checklist'})`,
      studentName,
      schoolHint: schoolHint || '',
      term: String(row.term || '').trim(),
      matchedStudentId: matchedStudent?.id || '',
      studentSearchQuery: '',
      attendance: String(row.attendance || row.attendance_percentage || '').trim(),
      facilitators: String(row.facilitators || '').trim(),
      scores,
      checklistRatings,
      learningObjectives: objectives,
      developmentNotes: String(row.developmentNotes || row.development_notes || '').trim(),
    };
  });
}
const parseChecklistJsonPayload = parseUnifiedReportJsonPayload;

function handleImportJsonFileSelect(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const box = document.getElementById('import-json-textarea');
    if (box) box.value = String(reader.result || '');
    parseAndPreviewImportJson();
  };
  reader.readAsText(file);
}

function parseAndPreviewImportJson() {
  const raw = document.getElementById('import-json-textarea')?.value || '';
  try {
    importReportState.items = parseChecklistJsonPayload(raw);
    renderImportPreviewList();
    showToast(`${importReportState.items.length} data checklist siap di-preview.`, '✅');
  } catch (err) {
    showToast(`Format JSON tidak valid: ${err.message || err}`, '⚠️');
  }
}

function renderImportPreviewList() {
  const section = document.getElementById('import-preview-section');
  const listEl = document.getElementById('import-preview-list');
  const summaryEl = document.getElementById('import-preview-summary');
  if (!section || !listEl) return;

  const items = importReportState.items || [];
  if (!items.length) {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');

  const scope = document.getElementById('import-target-scope')?.value || 'school';
  const singleStudentId = document.getElementById('import-target-student')?.value || '';
  const allSt = (state.allStudents && state.allStudents.length ? state.allStudents : state.students) || [];

  if (summaryEl) {
    const matchedCount = items.filter(it => (scope === 'student' ? Boolean(singleStudentId) : Boolean(it.matchedStudentId))).length;
    summaryEl.textContent = `${items.length} data ditemukan · ${matchedCount} cocok dengan siswa terdaftar`;
  }

  listEl.innerHTML = items.map((item, idx) => {
    const effectiveStudentId = scope === 'student' ? singleStudentId : item.matchedStudentId;
    const matchedStuObj = getImportStudentById(effectiveStudentId);
    const comboDisplayVal = matchedStuObj ? getImportStudentLabel(matchedStuObj) : (item.studentSearchQuery || '');
    return `
      <div class="rounded-2xl border border-sand-200 bg-white p-4 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-sand-100">
          <label class="flex items-center gap-2 font-bold text-forest cursor-pointer">
            <input type="checkbox" ${item.include ? 'checked' : ''} onchange="importReportState.items[${idx}].include = this.checked" class="rounded text-sage">
            <span>${srEscape(item.sourceLabel)} · ${srEscape(item.studentName)}</span>
          </label>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${effectiveStudentId ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
            ${effectiveStudentId ? 'Siswa Cocok ✓' : 'Pilih Siswa Manual'}
          </span>
        </div>

        ${item.previewImageUrl ? `
          <div class="rounded-xl border border-sand-200 bg-sand-50 p-2 flex items-center gap-3">
            <img src="${srEscape(item.previewImageUrl)}" alt="${srEscape(item.studentName)}" class="w-16 h-20 object-cover rounded-lg border border-sand-200 flex-shrink-0">
            <p class="text-[11px] text-forest-light">Preview gambar PNG terlampir. Periksa nilai, kehadiran, dan nama siswa di bawah sebelum menyimpan.</p>
          </div>
        ` : ''}

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="relative space-y-1">
            <label for="import-preview-combo-${idx}" class="block text-[11px] font-bold text-forest-light">Target Siswa di Database:</label>
            <div class="relative">
              <input type="text" id="import-preview-combo-${idx}" autocomplete="off"
                ${scope === 'student' ? 'disabled' : ''}
                value="${srEscape(comboDisplayVal)}"
                onfocus="openImportPreviewStudentDropdown(${idx})"
                oninput="filterImportPreviewStudent(${idx}, this.value)"
                placeholder="Ketik nama siswa atau kelas/sekolah..."
                class="w-full p-2 pr-8 rounded-xl bg-sand-50 border ${effectiveStudentId ? 'border-emerald-300' : 'border-amber-300'} text-xs font-semibold text-forest focus:bg-white focus:outline-none focus:ring-2 focus:ring-sage">
              ${scope !== 'student' ? `
                <button type="button" onclick="openImportPreviewStudentDropdown(${idx}, true)" tabindex="-1" aria-label="Buka daftar siswa"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 text-forest-light hover:text-forest text-xs">▾</button>
              ` : ''}
            </div>
            <div id="import-preview-dropdown-${idx}"
              class="hidden absolute left-0 right-0 z-30 mt-1 max-h-52 overflow-y-auto rounded-xl bg-white border border-sand-200 shadow-float divide-y divide-sand-100">
            </div>
          </div>
          <div class="space-y-2">
            <div>
              <label class="block text-[11px] font-bold text-forest-light mb-1">Kehadiran:</label>
              <input type="text" value="${srEscape(item.attendance)}" placeholder="Misal: 92% (11 dari 12 Pertemuan)"
                oninput="importReportState.items[${idx}].attendance = this.value"
                class="w-full p-2 rounded-xl bg-sand-50 border border-sand-200 text-xs font-semibold text-forest">
            </div>
            <div>
              <label class="block text-[11px] font-bold text-forest-light mb-1">Pengampu / Facilitators:</label>
              <input type="text" value="${srEscape(item.facilitators || '')}" placeholder="Nama pengampu (opsional)"
                oninput="importReportState.items[${idx}].facilitators = this.value"
                class="w-full p-2 rounded-xl bg-sand-50 border border-sand-200 text-xs font-semibold text-forest">
            </div>
          </div>
        </div>

        ${item.mode === 'scores' ? `
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2">
            ${Object.entries(item.scores).map(([k, v]) => `
              <div class="bg-sand-50 p-2 rounded-xl border ${v === null || v === undefined ? 'border-amber-300 bg-amber-50/40' : 'border-sand-200'}">
                <label class="block text-[10px] font-bold text-forest-light truncate">${srEscape(k.replace(/_/g, ' '))}</label>
                <input type="number" min="0" max="100" value="${v === null || v === undefined ? '' : v}" placeholder="—"
                  oninput="importReportState.items[${idx}].scores['${k}'] = this.value === '' ? null : Math.min(100, Math.max(0, parseInt(this.value, 10)))"
                  class="w-full mt-1 p-1 rounded-lg bg-white border border-sand-200 text-xs font-bold text-forest">
              </div>
            `).join('')}
          </div>
        ` : `
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            ${['keterlibatan_aktif', 'kreatif', 'digital_innovation', 'problem_solving', 'collaboration'].map(k => `
              <div class="bg-sand-50 p-2 rounded-xl border border-sand-200">
                <label class="block text-[10px] font-bold text-forest-light truncate">${srEscape(k.replace(/_/g, ' '))}</label>
                <select onchange="importReportState.items[${idx}].checklistRatings['${k}'] = this.value"
                  class="w-full mt-1 p-1 rounded-lg bg-white border border-sand-200 text-[11px] font-bold text-forest">
                  <option value="mandiri_berinisiatif" ${item.checklistRatings?.[k] === 'mandiri_berinisiatif' ? 'selected' : ''}>Mandiri &amp; Berinisiatif</option>
                  <option value="mandiri" ${item.checklistRatings?.[k] === 'mandiri' ? 'selected' : ''}>Mandiri</option>
                  <option value="dengan_pendampingan" ${item.checklistRatings?.[k] === 'dengan_pendampingan' ? 'selected' : ''}>Dengan pendampingan</option>
                  <option value="mulai_berkembang" ${item.checklistRatings?.[k] === 'mulai_berkembang' ? 'selected' : ''}>Mulai berkembang</option>
                  <option value="belum_teramati" ${item.checklistRatings?.[k] === 'belum_teramati' ? 'selected' : ''}>Belum teramati</option>
                </select>
              </div>
            `).join('')}
          </div>
        `}

        <div>
          <label class="block text-[11px] font-bold text-forest-light mb-1">Objektif Pembelajaran (1 Poin per Baris):</label>
          <textarea rows="2" placeholder="Masukkan poin objektif pembelajaran..."
            oninput="importReportState.items[${idx}].learningObjectives = this.value.split('\\n').map(l => l.trim()).filter(Boolean)"
            class="w-full p-2 rounded-xl bg-sand-50 border border-sand-200 text-xs text-forest">${srEscape((item.learningObjectives || []).join('\n'))}</textarea>
        </div>

        <div>
          <label class="block text-[11px] font-bold text-forest-light mb-1">Saran / Catatan Pengampu:</label>
          <textarea rows="2" placeholder="Belum terbaca / silakan isi saran pengampu..."
            oninput="importReportState.items[${idx}].developmentNotes = this.value"
            class="w-full p-2 rounded-xl bg-sand-50 border border-sand-200 text-xs text-forest">${srEscape(item.developmentNotes)}</textarea>
        </div>
      </div>
    `;
  }).join('');
}

async function commitImportedReports() {
  const scope = document.getElementById('import-target-scope')?.value || 'school';
  const singleStudentId = document.getElementById('import-target-student')?.value || '';
  const term = document.getElementById('import-target-term')?.value || state.reportSelectedTerm || 'Semester Gasal 2026/2027';

  const toSave = (importReportState.items || []).filter(it => it.include).map(it => ({
    ...it,
    targetStudentId: scope === 'student' ? singleStudentId : it.matchedStudentId,
  })).filter(it => Boolean(it.targetStudentId));

  if (!toSave.length) {
    showToast(state.lang === 'id' ? 'Tidak ada data valid yang dipilih atau cocok dengan siswa.' : 'No valid student records selected.', '⚠️');
    return;
  }

  let savedCount = 0;
  let firstSavedTarget = null;
  for (const item of toSave) {
    const studentUuid = typeof resolveStudentUuid === 'function' ? resolveStudentUuid(item.targetStudentId) : item.targetStudentId;
    let skill_ratings;
    if (item.mode === 'scores') {
      const cleanScores = {};
      const predicates = {};
      ['keterlibatan_aktif', 'kreatif', 'digital_innovation', 'problem_solving', 'collaboration'].forEach(k => {
        const rawVal = item.scores?.[k];
        if (rawVal !== null && rawVal !== undefined && rawVal !== '' && Number.isFinite(Number(rawVal))) {
          const numVal = Math.min(100, Math.max(0, parseInt(rawVal, 10)));
          cleanScores[k] = numVal;
          predicates[k] = getScorePredicate(numVal);
        }
      });
      skill_ratings = {
        _format: 'sd',
        _explicitMode: 'scores',
        scores: cleanScores,
        predicates,
      };
    } else {
      skill_ratings = { ...item.checklistRatings };
    }
    if (item.facilitators) skill_ratings._custom_tutors = item.facilitators;

    const itemTerm = term;
    const cacheKey = `${studentUuid}_${itemTerm}`;
    const existingRecord = state.studentReportsCache?.[cacheKey] || state.studentReportsCache?.[`${item.targetStudentId}_${itemTerm}`];
    const payload = {
      student_id: studentUuid,
      term: itemTerm,
      learning_objectives: Array.isArray(item.learningObjectives) ? item.learningObjectives.filter(Boolean) : [],
      skill_ratings,
      development_notes: item.developmentNotes || '',
      attendance_percentage: item.attendance || '',
      updated_at: new Date().toISOString(),
    };
    if (existingRecord && existingRecord.id && !String(existingRecord.id).startsWith('local-')) {
      payload.id = existingRecord.id;
    }

    let savedRecord = null;
    try {
      if (typeof sb !== 'undefined' && sb) {
        const { data, error } = await sb.from('student_reports')
          .upsert(payload, { onConflict: 'student_id,term' })
          .select()
          .single();
        if (error) throw error;
        savedRecord = data || payload;
      } else {
        savedRecord = { ...payload, id: payload.id || `local-${Date.now()}` };
      }
    } catch (err) {
      console.warn('[Import Save] Supabase upsert fallback for', item.studentName, err);
      savedRecord = { ...payload, id: payload.id || `local-${Date.now()}` };
    }

    if (!state.studentReportsCache) state.studentReportsCache = {};
    state.studentReportsCache[cacheKey] = savedRecord;
    state.studentReportsCache[`${item.targetStudentId}_${itemTerm}`] = savedRecord;
    if (Array.isArray(state.allStudentReports)) {
      const idxInAll = state.allStudentReports.findIndex(r => r.student_id === studentUuid && r.term === itemTerm);
      if (idxInAll >= 0) state.allStudentReports[idxInAll] = savedRecord;
      else state.allStudentReports.unshift(savedRecord);
    }
    if (!firstSavedTarget) firstSavedTarget = item.targetStudentId;
    savedCount++;
  }

  if (typeof loadSchoolReportDataFromSupabase === 'function') {
    await loadSchoolReportDataFromSupabase(true).catch(() => { });
  }
  if (firstSavedTarget) {
    state.reportSelectedTerm = term;
    state.reportSelectedStudentId = firstSavedTarget;
    const savedStuObj = getImportStudentById(firstSavedTarget);
    if (savedStuObj && typeof getStudentSchoolKey === 'function') {
      state.reportSelectedSchool = getStudentSchoolKey(savedStuObj);
    }
    const termSel = document.getElementById('report-term-select');
    if (termSel) termSel.value = term;
  }
  closeModal('modal-import-report');
  if (typeof renderStudentReport === 'function') renderStudentReport();
  if (typeof renderStudentReportContent === 'function') renderStudentReportContent();
  if (state.currentView === 'schoolReport' && typeof renderSchoolReport === 'function') renderSchoolReport();
  showToast(
    state.lang === 'id'
      ? `${savedCount} dari ${toSave.length} rapor berhasil diimport & disimpan.`
      : `${savedCount} of ${toSave.length} reports imported & saved.`,
    '✅'
  );
}

window.SCHOOL_LOGO_ASSETS = SCHOOL_LOGO_ASSETS;
window.getSchoolLogoUrl = getSchoolLogoUrl;
window.buildSchoolLogoHtml = buildSchoolLogoHtml;
window.openImportTargetStudentDropdown = openImportTargetStudentDropdown;
window.filterImportTargetStudentOptions = filterImportTargetStudentOptions;
window.selectImportTargetStudent = selectImportTargetStudent;
window.openImportPreviewStudentDropdown = openImportPreviewStudentDropdown;
window.filterImportPreviewStudent = filterImportPreviewStudent;
window.selectImportPreviewStudent = selectImportPreviewStudent;
window.openImportReportModal = openImportReportModal;
window.toggleImportStudentPicker = toggleImportStudentPicker;
window.copyChecklistJsonPrompt = copyChecklistJsonPrompt;
window.parseUnifiedReportJsonPayload = parseUnifiedReportJsonPayload;
window.parseChecklistJsonPayload = parseChecklistJsonPayload;
window.handleImportJsonFileSelect = handleImportJsonFileSelect;
window.parseAndPreviewImportJson = parseAndPreviewImportJson;
window.renderImportPreviewList = renderImportPreviewList;
window.commitImportedReports = commitImportedReports;
window.importReportState = importReportState;

// ============================================================
// STARTUP LIFECYCLE: Enforce starting at the Login Screen
document.addEventListener('DOMContentLoaded', () => {
  initGlobalModalInteractions();
  // Ensure default language (English) is applied across all data-i18n elements on startup
  setLanguage(state.lang || 'en');

  // Default to Parent login tab on startup so parents can immediately enter their phone number & PIN
  switchLoginTab('parent');
  document.getElementById('tab-login-parent')?.addEventListener('click', () => switchLoginTab('parent'));
  document.getElementById('tab-login-staff')?.addEventListener('click', () => switchLoginTab('staff'));
  updateCurriculumFormLanguage();
  if (typeof updatePhotoToggleUI === 'function') updatePhotoToggleUI();
  document.getElementById('auth-screen').classList.remove('hidden');
  document.getElementById('app-wrapper').classList.add('hidden');
  document.querySelectorAll('[data-demo-role]').forEach(button => {
    button.addEventListener('click', () => quickLoginDemo(button.dataset.demoRole));
  });

  // Planner filter controls (Semua Jadwal vs Jadwal Saya)
  const btnFilterAll = document.getElementById('planner-filter-all');
  if (btnFilterAll) {
    btnFilterAll.addEventListener('click', () => setPlannerFilter('all'));
  }
  const btnFilterMine = document.getElementById('planner-filter-mine');
  if (btnFilterMine) {
    btnFilterMine.addEventListener('click', () => setPlannerFilter('mine'));
  }

  // Photo toggle controls setup
  const topbarPhotoBtn = document.getElementById('btn-toggle-photo-mode');
  if (topbarPhotoBtn) {
    topbarPhotoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleDocumentationPhotos();
    });
  }
  const obsPhotoBtn = document.getElementById('btn-obs-photo-toggle');
  if (obsPhotoBtn) {
    obsPhotoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      toggleDocumentationPhotos();
    });
  }

  // Observation photo drag and drop initializer
  initObsPhotoDropzone();
  updatePhotoToggleUI();
  // Always start on the login screen at initial load (do not auto-jump into school dashboard)
  try {
    localStorage.removeItem(SCHOOL_SESSION_STORAGE_KEY);
  } catch (_) { }
});

// Immediate initialization if already loaded
if (document.readyState === 'complete' || document.readyState === 'interactive') {
  initObsPhotoDropzone();
  updatePhotoToggleUI();
}

window.removeObsPhoto = removeObsPhoto;
window.handleObsPhotoSelect = handleObsPhotoSelect;
window.initObsPhotoDropzone = initObsPhotoDropzone;
window.ensureJpegCompatiblePhoto = ensureJpegCompatiblePhoto;
window.saveObservation = saveObservation;
window.switchObsInputMode = switchObsInputMode;
window.setBulkItemLevel = setBulkItemLevel;
window.setAllBulkLevels = setAllBulkLevels;
window.handleBulkFileInputChange = handleBulkFileInputChange;
window.handleBulkPhotoSelect = handleBulkPhotoSelect;
window.removeBulkPhoto = removeBulkPhoto;
window.handleBulkAnecdoteChange = handleBulkAnecdoteChange;
window.handleObsSubmit = handleObsSubmit;
window.saveBulkObservations = saveBulkObservations;
window.confirmDeleteObservation = confirmDeleteObservation;
window.executeDeleteObservation = executeDeleteObservation;
window.setObsAttendanceStatus = setObsAttendanceStatus;
window.setBulkItemAttendance = setBulkItemAttendance;
window.setAllBulkAttendance = setAllBulkAttendance;
window.toggleShowAllObsMissions = toggleShowAllObsMissions;
window.getStudentObservedMilestones = getStudentObservedMilestones;
window.isMissionCompletedForStudent = isMissionCompletedForStudent;
window.getStudentObservations = getStudentObservations;
window.isMissionObservedForStudent = isMissionObservedForStudent;
