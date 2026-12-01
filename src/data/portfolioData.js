/**
 * Portfolio Data Store — Project Coordination positioning, bilingual (EN / ID)
 */

export const portfolioData = {
  profile: {
    name:     'Athaulla Hafizh',
    location: 'Malang, Indonesia',
    email:    'athaullahafizh@gmail.com',
    phone:    '+62 896-4634-7878',
    // TODO: replace with per-file Drive links once the new PDFs are uploaded.
    resume: {
      en: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
      id: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
    },
    photo: '/src/assets/profile.jpg',
    social: {
      linkedin:  'https://www.linkedin.com/in/athaullahafizh/',
      github:    'https://github.com/athfizh',
      instagram: 'https://www.instagram.com/athfizh',
    },
    en: {
      role:         'Project Coordination & Technical Delivery',
      availability: 'Open for Project Coordinator and PM internship roles',
      tagline:      'I run the proposal, monitoring, and evaluation process for 11 programs across 5 departments and 60+ members at HMTI Polinema.',
    },
    id: {
      role:         'Koordinasi Proyek & Delivery Teknis',
      availability: 'Terbuka untuk posisi Project Coordinator dan magang Manajemen Proyek',
      tagline:      'Saya menjalankan proses proposal, monitoring, dan evaluasi untuk 11 program kerja di 5 departemen dengan 60+ anggota di HMTI Polinema.',
    },
  },

  ui: {
    en: {
      nav: [
        { label: 'About',        href: '#about'       },
        { label: 'Experience',   href: '#experience'  },
        { label: 'Case Studies', href: '#case-studies'},
        { label: 'Toolkit',      href: '#skills'      },
        { label: 'Recognition',  href: '#awards'      },
        { label: 'Contact',      href: '#contact'     },
      ],
      sections: {
        impactLabel:     'Impact',
        impactTitle:     'Scale I work at',
        experienceLabel: 'Experience',
        experienceTitle: 'Roles & Delivery',
        caseLabel:       'Case Studies',
        caseTitle:       'How I deliver',
        awardsLabel:     'Recognition',
        awardsTitle:     'Awards',
        projectsLabel:   'Technical',
        projectsTitle:   'Technical Delivery Evidence',
        skillsLabel:     'Toolkit',
        skillsTitle:     'Competencies, Tools & Technical Literacy',
        capabilities:    'PM Competencies',
        tools:           'PM Tools',
        technical:       'Technical Literacy',
        certifications:  'Certifications',
        inProgress:      'Planned',
        nextUp:          'Next up',
        education:       'Education',
        gpa:             'GPA',
        currently:       'Currently',
        languages:       'Languages',
        artifacts:       'Artifacts',
        context:         'Context',
        scope:           'Scope',
        approach:        'Approach',
        risks:           'Risks & mitigations',
        results:         'Results',
        reflection:      'Reflection',
        contactHeading:  'Available for Project Coordinator and PM internship roles.',
        contactTagline:  'Based in Malang. Open to on-site, hybrid, and remote work.',
      },
      actions: {
        cv:             'Download CV',
        copyEmail:      'Copy Email',
        copied:         'Email copied to clipboard',
        preview:        'Preview',
        verify:         'Verify',
        viewLive:       'View Live',
        viewCode:       'GitHub',
        allRights:      'All rights reserved',
        cmdPlaceholder: 'Type a command or search a section',
        noCmdResults:   'No matching commands.',
      },
    },
    id: {
      nav: [
        { label: 'Tentang',       href: '#about'       },
        { label: 'Pengalaman',    href: '#experience'  },
        { label: 'Studi Kasus',   href: '#case-studies'},
        { label: 'Perangkat',     href: '#skills'      },
        { label: 'Penghargaan',   href: '#awards'      },
        { label: 'Kontak',        href: '#contact'     },
      ],
      sections: {
        impactLabel:     'Dampak',
        impactTitle:     'Skala kerja saya',
        experienceLabel: 'Pengalaman',
        experienceTitle: 'Peran & Delivery',
        caseLabel:       'Studi Kasus',
        caseTitle:       'Cara saya mengantar proyek',
        awardsLabel:     'Penghargaan',
        awardsTitle:     'Prestasi',
        projectsLabel:   'Teknis',
        projectsTitle:   'Bukti Delivery Teknis',
        skillsLabel:     'Perangkat',
        skillsTitle:     'Kompetensi, Alat & Literasi Teknis',
        capabilities:    'Kompetensi PM',
        tools:           'Alat PM',
        technical:       'Literasi Teknis',
        certifications:  'Sertifikasi',
        inProgress:      'Rencana',
        nextUp:          'Berikutnya',
        education:       'Pendidikan',
        gpa:             'IPK',
        currently:       'Fokus Saat Ini',
        languages:       'Bahasa',
        artifacts:       'Artefak',
        context:         'Konteks',
        scope:           'Cakupan',
        approach:        'Pendekatan',
        risks:           'Risiko & mitigasi',
        results:         'Hasil',
        reflection:      'Refleksi',
        contactHeading:  'Terbuka untuk posisi Project Coordinator dan magang Manajemen Proyek.',
        contactTagline:  'Berdomisili di Malang. Terbuka untuk kerja on-site, hybrid, dan remote.',
      },
      actions: {
        cv:             'Unduh CV',
        copyEmail:      'Salin Email',
        copied:         'Alamat email disalin',
        preview:        'Lihat Foto',
        verify:         'Verifikasi',
        viewLive:       'Buka Situs',
        viewCode:       'GitHub',
        allRights:      'Hak cipta dilindungi',
        cmdPlaceholder: 'Ketik perintah atau cari bagian',
        noCmdResults:   'Perintah tidak ditemukan.',
      },
    },
  },

  about: {
    philosophy: 'Wong Liyo Ngerti Opo.',
    en: {
      bio: [
        'I am an Informatics Engineering student at Politeknik Negeri Malang (GPA 3.86/4.00). As Chairman of HMTI Polinema 2026/2027, I lead five departments and 60+ members. The association runs 11 programs a year. I own the process that moves each one from proposal to evaluation: weekly alignment, a monitoring tracker, a document SOP, and a retrospective template.',
        'I also build software. I built modules for the Tulusbesar village information system, shipped front-end work for MAGANGIN, and co-developed SehatSync, which placed third in the Smart City category at INTERKOM 2025. That background is why I can read a technical plan and ask whether it will actually ship. Next on my list is the Google Project Management Certificate.',
      ],
      philosophyTranslation: 'A Javanese proverb about staying humble and keeping focus.',
      currentFocus: [
        'Running HMTI program delivery for the 2026/2027 term',
        'Building a public PM portfolio: case studies, charters, WBS, RACI, risk registers',
        'Planning the Google Project Management Certificate for 2027',
      ],
      education: {
        degree:      'D-IV Informatics Engineering (Applied Bachelor)',
        institution: 'Politeknik Negeri Malang (Polinema)',
        gpa:         '3.86 / 4.00',
        period:      'Aug 2024 to Present',
      },
    },
    id: {
      bio: [
        'Saya mahasiswa D-IV Teknik Informatika di Politeknik Negeri Malang (IPK 3,86/4,00). Sebagai Ketua Umum HMTI Polinema 2026/2027, saya memimpin lima departemen dan 60+ anggota. Himpunan menjalankan 11 program kerja per tahun. Saya memegang proses yang menggerakkan tiap program dari proposal sampai evaluasi: penyelarasan mingguan, tracker monitoring, SOP dokumen, dan template retrospektif.',
        'Saya juga membangun perangkat lunak. Saya membangun modul sistem informasi Desa Tulusbesar, mengerjakan front-end MAGANGIN, dan ikut mengembangkan SehatSync yang meraih Juara 3 kategori Smart City di INTERKOM 2025. Latar itu yang membuat saya bisa membaca rencana teknis dan menanyakan apakah benar-benar akan terkirim. Berikutnya dalam rencana saya adalah sertifikasi Google Project Management.',
      ],
      philosophyTranslation: 'Pepatah Jawa tentang rendah hati dan menjaga fokus.',
      currentFocus: [
        'Menjalankan delivery program kerja HMTI periode 2026/2027',
        'Menyusun portofolio PM publik: studi kasus, charter, WBS, RACI, risk register',
        'Merencanakan sertifikasi Google Project Management pada 2027',
      ],
      education: {
        degree:      'D-IV Teknik Informatika (Sarjana Terapan)',
        institution: 'Politeknik Negeri Malang (Polinema)',
        gpa:         '3,86 / 4,00',
        period:      'Agu 2024 - Sekarang',
      },
    },
  },

  impact: {
    en: [
      { value: '60+',  label: 'Members coordinated' },
      { value: '5',    label: 'Departments led' },
      { value: '11',   label: 'Programs governed' },
      { value: '3.86', label: 'GPA / 4.00' },
    ],
    id: [
      { value: '60+',  label: 'Anggota dikoordinasikan' },
      { value: '5',    label: 'Departemen dipimpin' },
      { value: '11',   label: 'Program dikelola' },
      { value: '3,86', label: 'IPK / 4,00' },
    ],
  },

  panel: {
    en: {
      title: 'delivery.process',
      status: 'Active',
      rows: [
        { key: 'gates',    val: 'proposal, execution, evaluation' },
        { key: 'programs', val: '11 across 5 departments' },
        { key: 'members',  val: '60+ active' },
        { key: 'cadence',  val: '5 sessions per project' },
        { key: 'tracker',  val: 'one sheet, status per document' },
        { key: 'funding',  val: 'DIPA, reserve, self-funded' },
      ],
      foot: 'HMTI Polinema, term 2026/2027',
    },
    id: {
      title: 'proses.delivery',
      status: 'Aktif',
      rows: [
        { key: 'gate',     val: 'proposal, eksekusi, evaluasi' },
        { key: 'program',  val: '11 di 5 departemen' },
        { key: 'anggota',  val: '60+ aktif' },
        { key: 'cadence',  val: '5 sesi per proyek' },
        { key: 'tracker',  val: 'satu sheet, status per dokumen' },
        { key: 'dana',     val: 'DIPA, dana abadi, swadana' },
      ],
      foot: 'HMTI Polinema, periode 2026/2027',
    },
  },
  experiences: [
    {
      id: 'exp-1',
      category: { en: 'Program & Operations', id: 'Program & Operasional' },
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      en: {
        role:         'Chairman',
        organization: 'Student Association of Information Technology (HMTI) - Polinema',
        description:  'Owns program delivery for a 60+ member organization: 11 programs across 5 departments, with the process that moves each one from proposal to evaluation.',
        highlights: [
          'Lead 5 departments and 60+ active members, covering 11 programs and 30+ agendas.',
          'Built the association delivery process: proposal-LPJ stage gates, a live monitoring tracker, a document-control SOP, and a standardized retrospective format.',
          'Completed the proposal stage for all 11 programs; early-cycle programs delivered, with evaluation reports in progress.',
          'Manage three funding streams: campus DIPA, reserve fund, and self-funded contributions.',
          'Run a fixed coordination cadence (Rakor 1-3 and Sharing 1-2) covering scope, schedule, progress, and evaluation.',
          'Coordinate multi-stakeholder events with 60+ members, class delegates, partner communities WRI and ITDEC, and alumni.',
        ],
      },
      idLang: {
        role:         'Ketua Umum',
        organization: 'Himpunan Mahasiswa Teknologi Informasi (HMTI) - Polinema',
        description:  'Memegang delivery program untuk organisasi 60+ anggota: 11 program di 5 departemen, dengan proses yang menggerakkan tiap program dari proposal sampai evaluasi.',
        highlights: [
          'Memimpin 5 departemen dan 60+ anggota aktif, mencakup 11 program kerja dan 30+ agenda.',
          'Membangun proses delivery himpunan: stage gate proposal-LPJ, tracker monitoring, SOP kendali dokumen, dan format retrospektif baku.',
          'Menyelesaikan tahap proposal untuk seluruh 11 program; program siklus awal telah terlaksana, laporan pertanggungjawaban masih berjalan.',
          'Mengelola tiga jalur pendanaan: DIPA kampus, dana abadi, dan swadana.',
          'Menjalankan cadence koordinasi tetap (Rakor 1-3 dan Sharing 1-2) yang mencakup cakupan, jadwal, progres, dan evaluasi.',
          'Mengoordinasikan acara multi-pemangku kepentingan dengan 60+ anggota, delegasi kelas, komunitas mitra WRI dan ITDEC, serta demisioner.',
        ],
      },
      images: [
        {
          src: '/src/assets/experiences/Ketua Umum HMTI.jpg',
          caption: {
            en: 'Chairman of HMTI Polinema, 2026/2027 term',
            id: 'Ketua Umum HMTI Polinema periode 2026/2027',
          },
        },
      ],
    },
    {
      id: 'exp-2',
      category: { en: 'Event Delivery', id: 'Delivery Acara' },
      period: { en: 'Aug 2022 to Jan 2024', id: 'Agu 2022 - Jan 2024' },
      en: {
        role:         'Event Project Lead',
        organization: 'OSIS SMA Negeri 1 Malang',
        description:  'Ran student programs and the school-side coordination that kept them moving.',
        highlights: [
          'Delivered "KTS Sinau Nang Desa 2022" as Event Executive Chairman, from planning to execution.',
          'Primary liaison between student leaders and school administration, resolving operational bottlenecks.',
        ],
      },
      idLang: {
        role:         'Ketua Pelaksana Acara',
        organization: 'OSIS SMA Negeri 1 Malang',
        description:  'Menjalankan program siswa dan koordinasi dengan pihak sekolah agar tetap berjalan.',
        highlights: [
          'Menyelesaikan "KTS Sinau Nang Desa 2022" sebagai Ketua Pelaksana, dari perencanaan sampai eksekusi.',
          'Penghubung utama antara pengurus siswa dan administrasi sekolah untuk menyelesaikan hambatan operasional.',
        ],
      },
      images: [
        {
          src: '/src/assets/experiences/Event Executive Chairman of KTS 2022.jpg',
          caption: {
            en: 'Event Executive Chairman, KTS Sinau Nang Desa 2022',
            id: 'Ketua Pelaksana, KTS Sinau Nang Desa 2022',
          },
        },
      ],
    },
    {
      id: 'exp-3',
      category: { en: 'Full-Stack Development', id: 'Pengembangan Full-Stack' },
      period: { en: 'Aug 2026', id: 'Agu 2026' },
      en: {
        role:         'Full-Stack Developer',
        organization: 'Tulusbesar Village Information System (KKN)',
        description:  'Built modules for a village information system during a one-month community service program, inside a shared team repository.',
        highlights: [
          'Implemented village data resources in Filament on top of an existing Laravel application.',
          'Built map-based location input, Google sign-in, and QR, PDF, and Word document generation.',
          'Containerized the app with Docker so the server build could be repeated.',
          'Contributed to the release now running at tulusbesar.com.',
        ],
      },
      idLang: {
        role:         'Pengembang Full-Stack',
        organization: 'Sistem Informasi Desa Tulusbesar (KKN)',
        description:  'Membangun modul sistem informasi desa selama program pengabdian satu bulan, di dalam repositori tim.',
        highlights: [
          'Membangun resource data desa di Filament pada aplikasi Laravel yang sudah ada.',
          'Membuat input lokasi berbasis peta, login Google, serta pembuatan dokumen QR, PDF, dan Word.',
          'Mengemas aplikasi dengan Docker agar build di server bisa diulang.',
          'Berkontribusi pada rilis yang kini berjalan di tulusbesar.com.',
        ],
      },
      images: [],
    },
    {
      id: 'exp-4',
      category: { en: 'Cross-team Delivery', id: 'Delivery Lintas Tim' },
      period: { en: 'Jun 2026', id: 'Jun 2026' },
      en: {
        role:         'Front-End Developer',
        organization: 'MAGANGIN Internship Platform',
        description:  'Delivered the front end of a student internship platform and kept integration dependencies moving with the back-end team.',
        highlights: [
          'Built the interface for Polinema IT students to apply to partner companies.',
          'Coordinated API integration dependencies with the Laravel and Filament back end.',
        ],
      },
      idLang: {
        role:         'Pengembang Front-End',
        organization: 'Platform Magang MAGANGIN',
        description:  'Menyelesaikan front-end platform magang mahasiswa dan menjaga dependensi integrasi dengan tim back-end.',
        highlights: [
          'Membangun antarmuka bagi mahasiswa TI Polinema untuk melamar ke perusahaan mitra.',
          'Mengoordinasikan dependensi integrasi API dengan back-end Laravel dan Filament.',
        ],
      },
      images: [],
    },
    {
      id: 'exp-5',
      category: { en: 'Competition Delivery', id: 'Delivery Kompetisi' },
      period: { en: 'Dec 2025', id: 'Des 2025' },
      en: {
        role:         'Project Researcher',
        organization: 'SehatSync (3rd Place, Smart City)',
        description:  'Delivered a health-referral concept under a competition deadline, covering QR data transfer, UU PDP compliance, and SATUSEHAT interoperability.',
        highlights: [
          'Framed the referral-delay problem with Kabupaten Malang health data constraints.',
          'Mapped compliance against UU PDP and interoperability against SATUSEHAT.',
          'Presented the solution to an academic judging panel; placed third in the Smart City category.',
        ],
      },
      idLang: {
        role:         'Peneliti Proyek',
        organization: 'SehatSync (Juara 3, Smart City)',
        description:  'Menyelesaikan konsep rujukan kesehatan di bawah tenggat kompetisi, mencakup transfer data QR, kepatuhan UU PDP, dan interoperabilitas SATUSEHAT.',
        highlights: [
          'Merumuskan masalah keterlambatan rujukan dengan batasan data kesehatan Kabupaten Malang.',
          'Memetakan kepatuhan terhadap UU PDP dan interoperabilitas terhadap SATUSEHAT.',
          'Mempresentasikan solusi di depan dewan juri akademisi; meraih Juara 3 kategori Smart City.',
        ],
      },
      images: [
        {
          src: '/src/assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.jpg',
          caption: {
            en: '3rd Place, Smart City category, INTERKOM 2025 (SehatSync)',
            id: 'Juara 3 kategori Smart City, INTERKOM 2025 (SehatSync)',
          },
        },
      ],
    },
  ],

  caseStudies: [
    {
      id: 'cs-1',
      slug: 'hmti-program-delivery',
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      role:   { en: 'Chairman (program owner)', id: 'Ketua Umum (pemilik program)' },
      focus:  ['Program management', 'Stage-gate control', 'Document control', 'Stakeholder communication'],
      link:   '',
      en: {
        title:   'HMTI Program Delivery & Governance',
        context: 'An association of 60+ members runs 11 programs a year across 5 departments, with three funding streams and no single place to track status. Proposals, letters, certificates, and evaluation reports moved through separate chats and folders.',
        scope:   '11 programs, 5 departments, 30+ agendas, one annual term.',
        approach: [
          'Defined stage gates: proposal, execution, evaluation (LPJ).',
          'Built a monitoring tracker with status per program and per document.',
          'Wrote a document-control SOP for proposals, letters, certificates, and archiving.',
          'Set a fixed coordination cadence: Rakor 1-3 for scope and schedule, Sharing 1-2 for progress and evaluation.',
          'Standardized the retrospective format: job description, constraint, current fix, future fix.',
        ],
        risks: [
          'Funding disbursement delays from campus DIPA and reserve fund.',
          'Document compliance gaps that stall approval and archiving.',
          'Schedule slippage when departments move at different speeds.',
        ],
        results: [
          'Proposal stage completed for all 11 programs.',
          'Early-cycle programs delivered; evaluation reports in progress.',
          'Status visible in one tracker instead of separate chats.',
        ],      },
      idLang: {
        title:   'Delivery & Tata Kelola Program HMTI',
        context: 'Himpunan dengan 60+ anggota menjalankan 11 program kerja per tahun di 5 departemen, dengan tiga jalur pendanaan dan tanpa satu tempat untuk memantau status. Proposal, surat, sertifikat, dan laporan evaluasi berpindah lewat chat dan folder terpisah.',
        scope:   '11 program, 5 departemen, 30+ agenda, satu periode kepengurusan.',
        approach: [
          'Menetapkan stage gate: proposal, eksekusi, evaluasi (LPJ).',
          'Membangun tracker monitoring dengan status per program dan per dokumen.',
          'Menyusun SOP kendali dokumen untuk proposal, surat, sertifikat, dan arsip.',
          'Menetapkan cadence koordinasi tetap: Rakor 1-3 untuk cakupan dan jadwal, Sharing 1-2 untuk progres dan evaluasi.',
          'Membakukan format retrospektif: job desc, kendala, solusi saat ini, solusi ke depan.',
        ],
        risks: [
          'Keterlambatan pencairan dana dari DIPA kampus dan dana abadi.',
          'Gap kepatuhan dokumen yang menahan persetujuan dan pengarsipan.',
          'Jadwal bergeser saat departemen bergerak dengan kecepatan berbeda.',
        ],
        results: [
          'Tahap proposal selesai untuk seluruh 11 program.',
          'Program siklus awal terlaksana; laporan evaluasi masih berjalan.',
          'Status terlihat di satu tracker, bukan di chat terpisah.',
        ],      },
    },
    {
      id: 'cs-2',
      slug: 'tulusbesar-village-system',
      period: { en: 'Aug 2026', id: 'Agu 2026' },
      role:   { en: 'Full-Stack Developer', id: 'Pengembang Full-Stack' },
      focus:  ['Laravel & Filament', 'Map input', 'Document generation', 'Docker'],
      link:   'https://tulusbesar.com/',
      en: {
        title:   'Tulusbesar Village Information System',
        context: 'A village needed a public information system during a one-month community service program. Data, documents, and map boundaries sat on paper and in spreadsheets, with nothing publishing them in one place.',
        scope:   'Village data resources, map-based location input, Google sign-in, QR, PDF, and Word generation, Docker deployment.',
        approach: [
          'Implemented village data resources in Filament on top of the existing Laravel application.',
          'Wired map-based location input and Google sign-in into the admin flow.',
          'Built QR, PDF, and Word generation so village documents could be produced from stored records.',
          'Containerized the app with Docker so the server build matched local.',
        ],
        risks: [
          'One month to ship, with source data still arriving on paper.',
          'Field formats that did not match between paper records and the database.',
          'Local and server environments behaving differently on deploy.',
        ],
        results: [
          'Live at tulusbesar.com.',
          'Village staff can publish records and generate documents from the admin panel.',
        ],
      },
      idLang: {
        title:   'Sistem Informasi Desa Tulusbesar',
        context: 'Desa membutuhkan sistem informasi publik selama program pengabdian satu bulan. Data, dokumen, dan batas wilayah masih tersebar di kertas dan spreadsheet, belum ada satu tempat untuk menerbitkannya.',
        scope:   'Resource data desa, input lokasi berbasis peta, login Google, pembuatan QR, PDF, dan Word, deployment Docker.',
        approach: [
          'Membangun resource data desa di Filament pada aplikasi Laravel yang sudah ada.',
          'Menghubungkan input lokasi berbasis peta dan login Google ke alur admin.',
          'Membuat pembuatan QR, PDF, dan Word agar dokumen desa bisa dihasilkan dari data tersimpan.',
          'Mengemas aplikasi dengan Docker agar build server sama dengan lokal.',
        ],
        risks: [
          'Waktu satu bulan, sementara data sumber masih datang dalam bentuk kertas.',
          'Format field yang tidak cocok antara catatan kertas dan basis data.',
          'Perbedaan perilaku antara lingkungan lokal dan server saat deploy.',
        ],
        results: [
          'Live di tulusbesar.com.',
          'Perangkat desa bisa menerbitkan data dan membuat dokumen dari panel admin.',
        ],
      },
    },
    {
      slug: 'sehatsync',
      period: { en: 'Dec 2025', id: 'Des 2025' },
      role:   { en: 'Co-Developer & Project Researcher', id: 'Co-Developer & Peneliti Proyek' },
      focus:  ['Deadline delivery', 'Risk & compliance', 'Solution presentation'],
      link:   '',
      en: {
        title:   'SehatSync: Health Referral Integration',
        context: 'Referrals between first-level clinics and hospitals in Kabupaten Malang were delayed by manual paperwork. A competition brief asked for a Smart City solution on a fixed deadline.',
        scope:   'QR-based patient data transfer, UU PDP compliance, SATUSEHAT interoperability, competition pitch.',
        approach: [
          'Framed the delay problem before proposing technology.',
          'Mapped each data field against UU PDP requirements.',
          'Aligned the data model with SATUSEHAT before designing the interface.',
          'Split work by risk: compliance first, prototype second, pitch last.',
        ],
        risks: [
          'Fixed deadline with no room to slip.',
          'Regulatory missteps that would invalidate the concept.',
          'Integration assumptions that could not be verified inside the competition.',
        ],
        results: [
          '3rd Place, Smart City category, INTERKOM 2025.',
        ],      },
      idLang: {
        title:   'SehatSync: Integrasi Rujukan Kesehatan',
        context: 'Rujukan antara faskes tingkat pertama dan rumah sakit di Kabupaten Malang tertunda oleh berkas manual. Brief kompetisi meminta solusi Smart City dengan tenggat tetap.',
        scope:   'Transfer data pasien berbasis QR, kepatuhan UU PDP, interoperabilitas SATUSEHAT, pitch kompetisi.',
        approach: [
          'Merumuskan masalah keterlambatan sebelum mengusulkan teknologi.',
          'Memetakan tiap field data terhadap ketentuan UU PDP.',
          'Menyelaraskan model data dengan SATUSEHAT sebelum merancang antarmuka.',
          'Memilah pekerjaan berdasarkan risiko: kepatuhan dulu, prototipe kedua, pitch terakhir.',
        ],
        risks: [
          'Tenggat tetap tanpa ruang untuk mundur.',
          'Kesalahan regulasi yang membatalkan konsep.',
          'Asumsi integrasi yang tidak bisa diverifikasi di dalam kompetisi.',
        ],
        results: [
          'Juara 3 kategori Smart City, INTERKOM 2025.',
        ],      },
    },
  ],

  projects: [
    {
      id:     '01',
      title:  'Kenali Batikmu',
      year:   'On Going',
      status: { en: 'In Development', id: 'Sedang Dikembangkan' },
      github: '',
      live:   '',
      tech:   ['Flutter', 'TensorFlow Lite', 'Dart', 'Android'],
      en: {
        subtitle:    'Batik motif recognition, Android',
        description: 'Android app that identifies Indonesian batik motifs with on-device image classification.',
      },
      idLang: {
        subtitle:    'Pengenalan motif batik, Android',
        description: 'Aplikasi Android yang mengenali motif batik Indonesia dengan klasifikasi gambar on-device.',
      },
      images: [],
    },
    {
      id:     '02',
      title:  'Tulusbesar Village Information System',
      year:   'Aug 2026',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/KKN-TulusBesar',
      live:   'https://tulusbesar.com/',
      tech:   ['Laravel', 'Filament', 'MySQL', 'Docker'],
      en: {
        subtitle:    'Village information system, KKN',
        description: 'Full-stack village system with map input, Google sign-in, and QR, PDF, and Word generation.',
      },
      idLang: {
        subtitle:    'Sistem informasi desa, KKN',
        description: 'Sistem desa full-stack dengan input peta, login Google, serta pembuatan QR, PDF, dan Word.',
      },
      images: [],
    },
    {
      id:     '03',
      title:  'MAGANGIN',
      year:   'Jun 2026',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/magangin',
      live:   '',
      tech:   ['Tailwind CSS', 'JavaScript', 'Vite', 'Laravel', 'Filament'],
      en: {
        subtitle:    'Student internship platform, front end',
        description: 'Front-end interface for Polinema IT students to apply to partner companies.',
      },
      idLang: {
        subtitle:    'Platform magang mahasiswa, front end',
        description: 'Antarmuka front-end bagi mahasiswa TI Polinema untuk melamar ke perusahaan mitra.',
      },
      images: [],
    },
    {
      id:     '04',
      title:  'NCS Lab Website',
      year:   'Dec 2025',
      status: { en: 'Completed', id: 'Selesai' },
      github: '',
      live:   '',
      tech:   ['HTML5', 'CSS', 'JavaScript'],
      en: {
        subtitle:    'Laboratory website, Project-Based Learning',
        description: 'Website for the Network and Cyber Security Lab, built to share research and teaching material.',
      },
      idLang: {
        subtitle:    'Website laboratorium, Pembelajaran Berbasis Proyek',
        description: 'Website Laboratorium Network and Cyber Security untuk berbagi riset dan materi ajar.',
      },
      images: [
        {
          src: '/src/assets/experiences/PBL Semester 3.jpg',
          caption: {
            en: 'NCS Lab website team, PBL semester 3',
            id: 'Tim website Lab NCS, PBL semester 3',
          },
        },
      ],
    },
  ],

  capabilities: [
    {
      key:   'pm',
      area:  { en: 'PM Competencies', id: 'Kompetensi PM' },
      items: [
        'Project Planning', 'Scope Management', 'Stakeholder Management',
        'Risk & Issue Tracking', 'Document Control (SOP)', 'Meeting Facilitation',
        'Status Reporting', 'Retrospective', 'Requirements Gathering', 'Team Leadership',
      ],
    },
    {
      key:   'tools',
      area:  { en: 'PM Tools', id: 'Alat PM' },
      items: [
        'Google Workspace', 'Notion', 'Trello', 'GitHub Projects',
        'Spreadsheet trackers', 'Jira (learning)', 'Asana (learning)',
      ],
    },
    {
      key:   'technical',
      area:  { en: 'Technical Literacy', id: 'Literasi Teknis' },
      items: [
        'Laravel', 'PHP', 'Filament', 'MySQL', 'Tailwind CSS', 'Vite',
        'Docker', 'Git', 'Flutter', 'TensorFlow Lite', 'Python',
      ],
    },
  ],

  certifications: [
    {
      title:        'Engineer AI Agents with Agent Development Kit (ADK)',
      issuer:       'Google',
      year:         'Aug 2026',
      status:       'done',
      credentialId: '76b9b08e-e3a7-4240-9b8d-f41fbd46f87d',
      verify:       'https://www.credly.com/badges/76b9b08e-e3a7-4240-9b8d-f41fbd46f87d',
    },
    {
      title:        'Create Your First Gemini Enterprise Application',
      issuer:       'Google',
      year:         'Aug 2026',
      status:       'done',
      credentialId: '8005855d-3b45-4418-998b-543c8cf8e883',
      verify:       'https://www.credly.com/badges/8005855d-3b45-4418-998b-543c8cf8e883',
    },
    {
      title:        'Building LLM Applications With Prompt Engineering',
      issuer:       'NVIDIA',
      year:         'Nov 2025',
      status:       'done',
      credentialId: 'g-2IIRd1RO6ZWcYuaAXLtA',
      verify:       'https://learn.nvidia.com/certificates?id=g:2IRD18O6ZWCYuaAxL1A',
    },
    {
      title:        'Intensive Camp UI/UX Design',
      issuer:       'Special Skill Indonesia',
      year:         'Oct 2025',
      status:       'done',
      credentialId: 'SSB27B029',
      verify:       'https://specialskill.id/sertifikat',
    },
    {
      title:        'Machine Learning Bootcamp & Intensive Camp',
      issuer:       'Special Skill Indonesia',
      year:         'Sep 2025',
      status:       'done',
      credentialId: 'SSB2SP101 / SPECIAL/342b36/10092025/0043',
      verify:       'https://specialskill.id/sertifikat',
    },
    {
      title:        'Belajar Dasar Pemrograman Web',
      issuer:       'Dicoding Indonesia',
      year:         'Dec 2024',
      status:       'done',
      credentialId: 'KEXL7E3ERXG2',
      verify:       'https://dicoding.com/certificates/KEXL7E3ERXG2',
    },
    {
      title:        'Google Project Management Certificate',
      issuer:       'Google',
      year:         'Target 2027',
      status:       'planned',
      credentialId: '',
      verify:       '',
    },
  ],

  awards: [
    {
      event:  'INTERKOM 2026',
      issuer: 'HMTI Polinema',
      date:   { en: 'Jun 2026', id: 'Jun 2026' },
      en: {
        title:       '2nd Place, English Speech',
        description: 'Second place in English Speech, judged on argument structure, delivery, and critical reasoning.',
      },
      idLang: {
        title:       'Juara 2, Pidato Bahasa Inggris',
        description: 'Juara 2 Pidato Bahasa Inggris, dinilai dari struktur argumen, penyampaian, dan penalaran kritis.',
      },
      images: [
        {
          src: '/src/assets/awards/Awarding Juara 2 Internal Competition Speech 2026.jpg',
          caption: {
            en: '2nd Place, English Speech, INTERKOM 2026',
            id: 'Juara 2 Pidato Bahasa Inggris, INTERKOM 2026',
          },
        },
      ],
    },
    {
      event:  'INTERKOM 2025',
      issuer: 'HMTI Polinema',
      date:   { en: 'Dec 2025', id: 'Des 2025' },
      en: {
        title:       '3rd Place, Smart City',
        description: 'Third place in Smart City for SehatSync, a health referral concept with QR data transfer, UU PDP compliance, and SATUSEHAT interoperability.',
      },
      idLang: {
        title:       'Juara 3, Smart City',
        description: 'Juara 3 kategori Smart City untuk SehatSync, konsep rujukan kesehatan dengan transfer data QR, kepatuhan UU PDP, dan interoperabilitas SATUSEHAT.',
      },
      images: [
        {
          src: '/src/assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.jpg',
          caption: {
            en: '3rd Place, Smart City, INTERKOM 2025 (SehatSync)',
            id: 'Juara 3 kategori Smart City, INTERKOM 2025 (SehatSync)',
          },
        },
      ],
    },
  ],

  languages: [
    { name: { en: 'Indonesian', id: 'Bahasa Indonesia' }, level: { en: 'Native', id: 'Penutur asli' } },
    { name: { en: 'English', id: 'Bahasa Inggris' },     level: { en: 'Professional working proficiency', id: 'Kemampuan kerja profesional' } },
  ],

  footer: {
    year: 2026,
  },
};
