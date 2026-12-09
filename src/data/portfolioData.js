/**
 * Portfolio Data Store — Project Coordination positioning, bilingual (EN / ID)
 */

export const portfolioData = {
  profile: {
    name:     'Athaulla Hafizh',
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
      availability: 'Open for Project Coordinator and PM internship roles, onsite or hybrid',
      tagline:      'I coordinate delivery for programs and projects. On the technical side, I build Laravel admin panels, Flutter apps, automated tests, and CI pipelines.',
    },
    id: {
      role:         'Koordinasi Proyek & Delivery Teknis',
      availability: 'Terbuka untuk posisi Project Coordinator dan magang Manajemen Proyek, onsite atau hybrid',
      tagline:      'Saya mengoordinasikan delivery program dan proyek. Di sisi teknis, saya membangun panel admin Laravel, aplikasi Flutter, tes otomatis, dan pipeline CI.',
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
        inProgressWork:  'In progress',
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
        contactTagline:  'Onsite, hybrid, or remote.',
      },
      actions: {
        cv:             'Download CV',
        copyEmail:      'Copy Email',
        copied:         'Email copied to clipboard',
        preview:        'Preview',
        verify:         'Verify',
        viewLive:       'View Live',
        viewCode:       'GitHub',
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
        inProgressWork:  'Sedang dikerjakan',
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
        contactTagline:  'Onsite, hybrid, atau remote.',
      },
      actions: {
        cv:             'Unduh CV',
        copyEmail:      'Salin Email',
        copied:         'Alamat email disalin',
        preview:        'Lihat Foto',
        verify:         'Verifikasi',
        viewLive:       'Buka Situs',
        viewCode:       'GitHub',
        cmdPlaceholder: 'Ketik perintah atau cari bagian',
        noCmdResults:   'Perintah tidak ditemukan.',
      },
    },
  },

  about: {
    philosophy: 'Wong Liyo Ngerti Opo.',
    en: {
      bio: [
        'Most of my time goes into delivery. I decide what goes into scope, track what is actually moving, and keep the documents in order so nothing gets stuck at a signature. I learned this during my 2026/2027 term as HMTI chairman, when I set up the process for 10 programs across 5 departments and 60+ members.',
        'I also build software, separately from the HMTI work. I wrote modules for the Tulusbesar village system, worked on MAGANGIN, and helped build SehatSync, which took third place in the Smart City category at INTERKOM 2025. That is why I can read a technical plan and judge whether it will ship. On the Flutter track I work with a test suite and a CI pipeline, and the numbers are in the case study below.',
      ],
      philosophyTranslation: 'A Javanese proverb about staying humble and keeping focus.',
      currentFocus: [
        'Publishing charters, WBS, risk registers, and quality gates from coordinated programs',
        'Finishing Kenali Batikmu, an Android batik recognition app',
        'Preparing the Google Project Management Certificate',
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
        'Sebagian besar waktu saya habis di sisi delivery. Saya menentukan apa yang masuk cakupan, memantau apa yang benar-benar berjalan, dan menjaga dokumen tetap rapi supaya tidak macet di meja tanda tangan. Saya belajar ini selama periode saya sebagai Ketua Umum HMTI 2026/2027, saat saya menyusun proses untuk 10 program di 5 departemen dengan 60+ anggota.',
        'Saya juga membangun software, terpisah dari kerja HMTI. Saya menulis modul untuk sistem Desa Tulusbesar, mengerjakan MAGANGIN, dan membantu membangun SehatSync yang meraih Juara 3 kategori Smart City di INTERKOM 2025. Dari situ saya bisa membaca rencana teknis dan menilai apakah proyeknya benar-benar akan rilis. Di track Flutter saya bekerja dengan test suite dan pipeline CI, dan angkanya ada di studi kasus di bawah.',
      ],
      philosophyTranslation: 'Pepatah Jawa tentang rendah hati dan menjaga fokus.',
      currentFocus: [
        'Menerbitkan charter, WBS, risk register, dan quality gate dari program yang dikoordinasikan',
        'Menyelesaikan Kenali Batikmu, aplikasi Android pengenal motif batik',
        'Menyiapkan sertifikasi Google Project Management',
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
      { value: '5',    label: 'Projects delivered' },
      { value: '6',    label: 'Certifications' },
      { value: '2',    label: 'Competition awards' },
      { value: '3.86', label: 'GPA / 4.00' },
    ],
    id: [
      { value: '5',    label: 'Proyek diselesaikan' },
      { value: '6',    label: 'Sertifikasi' },
      { value: '2',    label: 'Penghargaan kompetisi' },
      { value: '3,86', label: 'IPK / 4,00' },
    ],
  },

  panel: {
    en: {
      title: 'How I run a project',
      status: 'Open',
      rows: [
        { key: 'plan',     val: 'Agree on the scope, write it down, then lock it' },
        { key: 'meetings', val: 'Same rhythm every week, with minutes' },
        { key: 'status',   val: 'One tracker, updated by whoever owns the item' },
        { key: 'gate',     val: 'Each stage needs evidence, not a verbal update' },
        { key: 'risk',     val: 'Name the risk and give it an owner' },
        { key: 'handover', val: 'Planned from day one, not the last week' },
      ],
      foot: 'Updated Dec 2026',
    },
    id: {
      title: 'Cara saya jalankan proyek',
      status: 'Terbuka',
      rows: [
        { key: 'rencana', val: 'Sepakati cakupan, tulis, lalu kunci' },
        { key: 'rapat',   val: 'Ritme sama tiap minggu, lengkap dengan notulen' },
        { key: 'status',  val: 'Satu tracker, diperbarui oleh pemiliknya' },
        { key: 'gate',    val: 'Tiap tahap butuh bukti, bukan laporan lisan' },
        { key: 'risiko',  val: 'Sebut risikonya dan tunjuk penanggung jawabnya' },
        { key: 'serah',   val: 'Direncanakan sejak awal, bukan minggu terakhir' },
      ],
      foot: 'Diperbarui Des 2026',
    },
  },
  experiences: [
    {
      id: 'exp-1',
      category: { en: 'Program Delivery', id: 'Delivery Program' },
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      en: {
        role:         'Chairman',
        organization: 'Student Association of Information Technology (HMTI) - Polinema',
        description:  'Set up and ran the delivery process for 10 programs across 5 departments, using stage gates, one tracker, a document SOP, and a fixed coordination rhythm.',
        highlights: [
          'Led 5 departments and 60+ active members, covering 10 programs and 30+ agendas.',
          'Built the delivery process: proposal and LPJ stage gates, one monitoring tracker, a document SOP, and a standard retrospective format.',
          'Required evidence at each stage gate, so no program advanced on a verbal update alone.',
          'Finished the proposal stage for all 10 programs. Early-cycle programs are delivered, and evaluation reports are in progress.',
          'Managed three funding streams: campus DIPA, reserve fund, and self-funded contributions.',
          'Ran a fixed coordination rhythm (three planning meetings and two evaluation sessions) covering scope, schedule, progress, and results.',
          'Coordinated events for 60+ members, class delegates, partner communities WRI and ITDEC, and alumni.',
        ],
      },
      idLang: {
        role:         'Ketua Umum',
        organization: 'Himpunan Mahasiswa Teknologi Informasi (HMTI) - Polinema',
        description:  'Menyusun dan menjalankan proses delivery untuk 10 program di 5 departemen, memakai stage gate, satu tracker, SOP dokumen, dan ritme koordinasi yang tetap.',
        highlights: [
          'Memimpin 5 departemen dan 60+ anggota aktif, mencakup 10 program kerja dan 30+ agenda.',
          'Membangun proses delivery: stage gate proposal dan LPJ, satu tracker monitoring, SOP dokumen, dan format retrospektif baku.',
          'Mewajibkan bukti di tiap stage gate, jadi tidak ada program yang lanjut hanya bermodal laporan lisan.',
          'Menyelesaikan tahap proposal untuk seluruh 10 program. Program siklus awal sudah terlaksana, dan laporan pertanggungjawaban masih berjalan.',
          'Mengelola tiga jalur pendanaan: DIPA kampus, dana abadi, dan swadana.',
          'Menjalankan ritme koordinasi tetap (tiga rapat perencanaan dan dua sesi evaluasi) yang mencakup cakupan, jadwal, progres, dan hasil.',
          'Mengoordinasikan acara untuk 60+ anggota, delegasi kelas, komunitas mitra WRI dan ITDEC, serta demisioner.',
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
        description:  'Ran student programs and handled the coordination with the school that kept them moving.',
        highlights: [
          'Delivered "KTS Sinau Nang Desa 2022" as Event Executive Chairman, from planning through execution.',
          'Acted as the main link between student leaders and school administration, clearing operational bottlenecks.',
        ],
      },
      idLang: {
        role:         'Ketua Pelaksana Acara',
        organization: 'OSIS SMA Negeri 1 Malang',
        description:  'Menjalankan program siswa dan mengurus koordinasi dengan pihak sekolah supaya semuanya tetap berjalan.',
        highlights: [
          'Menyelesaikan "KTS Sinau Nang Desa 2022" sebagai Ketua Pelaksana, dari perencanaan sampai eksekusi.',
          'Menjadi penghubung utama antara pengurus siswa dan pihak sekolah untuk menyelesaikan hambatan operasional.',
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
        description:  'Built modules for a village information system during a one-month community service program, working inside a shared team repository.',
        highlights: [
          'Implemented 13 Filament resources and 3 services (DOCX generation, Google Sheets sync, population sync) on an existing Laravel application.',
          'Built map-based location input, Google sign-in, and QR, PDF, and Word document generation.',
          'Containerized the app with Docker so the server build could be repeated.',
          'Contributed to the release now running at tulusbesar.com.',
        ],
      },
      idLang: {
        role:         'Pengembang Full-Stack',
        organization: 'Sistem Informasi Desa Tulusbesar (KKN)',
        description:  'Membangun modul sistem informasi desa selama program pengabdian satu bulan, bekerja di dalam repositori tim.',
        highlights: [
          'Membangun 13 resource Filament dan 3 service (generasi DOCX, sinkronisasi Google Sheets, sinkronisasi penduduk) pada aplikasi Laravel yang sudah ada.',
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
        role:         'Full-Stack Developer',
        organization: 'MAGANGIN Internship Platform',
        description:  'Built the interface for a student internship platform and kept the integration work in step with the back-end team.',
        highlights: [
          'Built the interface across student pages and the lecturer, coordinator, and mentor panels with Blade, Tailwind CSS, and Filament.',
          'Aligned API contracts and data fields with the Laravel back end, reducing integration rework.',
        ],
      },
      idLang: {
        role:         'Pengembang Full-Stack',
        organization: 'Platform Magang MAGANGIN',
        description:  'Membangun antarmuka platform magang mahasiswa dan menjaga pekerjaan integrasi tetap sejalan dengan tim back-end.',
        highlights: [
          'Membangun antarmuka pada halaman mahasiswa serta panel dosen, koordinator, dan mentor memakai Blade, Tailwind CSS, dan Filament.',
          'Menyelaraskan kontrak API dan field data dengan back end Laravel, sehingga rework integrasi berkurang.',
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
        description:  'Built a health-referral concept against a competition deadline, covering QR data transfer, UU PDP compliance, and SATUSEHAT interoperability.',
        highlights: [
          'Framed the referral-delay problem with Kabupaten Malang health data constraints.',
          'Mapped compliance against UU PDP and interoperability against SATUSEHAT.',
          'Presented the solution to an academic judging panel and took third place in the Smart City category.',
        ],
      },
      idLang: {
        role:         'Peneliti Proyek',
        organization: 'SehatSync (Juara 3, Smart City)',
        description:  'Menyusun konsep rujukan kesehatan dengan tenggat kompetisi, mencakup transfer data QR, kepatuhan UU PDP, dan interoperabilitas SATUSEHAT.',
        highlights: [
          'Merumuskan masalah keterlambatan rujukan dengan batasan data kesehatan Kabupaten Malang.',
          'Memetakan kepatuhan terhadap UU PDP dan interoperabilitas terhadap SATUSEHAT.',
          'Mempresentasikan solusi di depan dewan juri akademisi dan meraih Juara 3 kategori Smart City.',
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
      slug: 'delivery-process',
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      role:   { en: 'Chairman (program owner)', id: 'Ketua Umum (pemilik program)' },
      focus:  ['Process design', 'Stage gates', 'Document control', 'Status reporting'],
      link:   '',
      en: {
        title:   'Building a Delivery Process from Scratch',
        context: 'Ten programs in one term, five departments, 60+ members, and no single place to check status. Proposals, letters, certificates, and evaluation reports moved through separate chats and folders, so "where is this" needed three people to answer.',
        scope:   '10 programs, 5 departments, 30+ agendas, one term.',
        approach: [
          'Set the approval stages: proposal, execution, then evaluation (LPJ).',
          'Built one tracker for the status of every program and every document.',
          'Wrote a document SOP for proposals, letters, certificates, and archiving.',
          'Required evidence at each gate, so no program advanced on a verbal update.',
          'Fixed the coordination rhythm: three planning meetings for scope and schedule, two sessions for progress and evaluation.',
          'Standardized the evaluation format: task, constraint, current fix, and future fix.',
        ],
        risks: [
          'Funding disbursement delays from campus DIPA and reserve fund.',
          'Document compliance gaps that stall approval and archiving.',
          'Schedule slippage when departments move at different speeds.',
        ],
        results: [
          'Proposal stage completed for all 10 programs.',
          'Early-cycle programs are delivered. Evaluation reports are still in progress.',
          'Status visible in one tracker instead of separate chats.',
        ],
      },
      idLang: {
        title:   'Membangun Proses Delivery dari Nol',
        context: 'Sepuluh program dalam satu periode, lima departemen, 60+ anggota, dan tidak ada satu tempat untuk mengecek status. Proposal, surat, sertifikat, dan laporan evaluasi berpindah lewat chat dan folder terpisah, sehingga pertanyaan "ini sudah sampai mana" butuh tiga orang untuk dijawab.',
        scope:   '10 program, 5 departemen, 30+ agenda, satu periode kepengurusan.',
        approach: [
          'Menetapkan tahap persetujuan: proposal, eksekusi, lalu evaluasi (LPJ).',
          'Membuat satu tracker untuk memantau status tiap program dan tiap dokumen.',
          'Menyusun SOP dokumen untuk proposal, surat, sertifikat, dan pengarsipan.',
          'Mewajibkan bukti di tiap gate, jadi tidak ada program yang lanjut hanya bermodal laporan lisan.',
          'Menetapkan ritme koordinasi tetap: Rakor 1-3 untuk cakupan dan jadwal, Sharing 1-2 untuk progres dan evaluasi.',
          'Membakukan format evaluasi: uraian tugas, kendala, solusi saat ini, dan solusi ke depan.',
        ],
        risks: [
          'Keterlambatan pencairan dana dari DIPA kampus dan dana abadi.',
          'Celah kepatuhan dokumen yang menahan persetujuan dan pengarsipan.',
          'Jadwal bergeser saat departemen bergerak dengan kecepatan berbeda.',
        ],
        results: [
          'Tahap proposal selesai untuk seluruh 10 program.',
          'Program siklus awal sudah terlaksana. Laporan evaluasi masih berjalan.',
          'Status terlihat di satu tracker, bukan di chat terpisah.',
        ],
      },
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
      role:   { en: 'Project Researcher', id: 'Peneliti Proyek' },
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
        ],
      },
      idLang: {
        title:   'SehatSync: Integrasi Rujukan Kesehatan',
        context: 'Rujukan antara faskes tingkat pertama dan rumah sakit di Kabupaten Malang tertunda karena berkas masih manual. Ketentuan lomba meminta solusi Smart City dengan tenggat tetap.',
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
        ],
      },
    },
    {
      id: 'cs-4',
      slug: 'quality-gate',
      period: { en: 'Aug 2026 to Dec 2026', id: 'Agu 2026 - Des 2026' },
      role:   { en: 'Quality gate owner (Flutter track)', id: 'Pemilik quality gate (track Flutter)' },
      focus:  ['Acceptance criteria', 'Automated tests', 'CI pipeline', 'Release reporting'],
      link:   '',
      en: {
        title:   'A Quality Gate for the Flutter Track',
        context: 'A 16-week Flutter track produced a working app but no reliable way to prove it still worked after each change. Reviews caught style issues, but nothing caught a broken login flow before it reached the demo.',
        scope:   'Test strategy for the Campus Notify app: unit, widget, and integration tests, plus a CI gate on 8 weekly projects.',
        approach: [
          'Wrote acceptance criteria as observable results, not adjectives: an empty note title must be rejected with a message.',
          'Replaced network and database dependencies with fake repositories so tests run in two seconds and never touch production data.',
          'Covered three levels: unit tests for validation and pagination, widget tests for form state, one integration test from login to a saved note.',
          'Put the gate in CI: analyze, format check, and test must pass before a merge. The release week builds APK and AAB artifacts.',
          'Reported coverage and gaps together, so a green run never implied the app was complete.',
        ],
        risks: [
          'Coverage treated as a target, which invites tests without assertions.',
          'Tests coupled to UI text, which break on every copy change.',
          'A flaky integration test that gets ignored instead of fixed.',
        ],
        results: [
          '65 automated tests passing with 67.52% coverage.',
          'CI green across 8 weekly projects, with APK and AAB artifacts on the release week.',
          'Regressions now fail the pipeline instead of reaching the demo.',
        ],
      },
      idLang: {
        title:   'Quality Gate untuk Track Flutter',
        context: 'Track Flutter 16 minggu menghasilkan aplikasi yang jalan, tetapi belum ada cara yang bisa diandalkan untuk membuktikan aplikasinya masih jalan setelah tiap perubahan. Review menangkap masalah gaya, tetapi tidak ada yang menangkap alur login rusak sebelum demo.',
        scope:   'Strategi tes untuk aplikasi Campus Notify: unit, widget, dan integration test, plus gate CI di 8 proyek mingguan.',
        approach: [
          'Menulis kriteria penerimaan sebagai hasil yang bisa diamati, bukan kata sifat: judul catatan kosong harus ditolak dengan pesan.',
          'Mengganti dependensi jaringan dan database dengan fake repository supaya tes berjalan dalam dua detik dan tidak menyentuh data produksi.',
          'Mencakup tiga level: unit test untuk validasi dan paginasi, widget test untuk state form, satu integration test dari login sampai catatan tersimpan.',
          'Memasang gate di CI: analyze, cek format, dan test wajib lulus sebelum merge. Minggu rilis membangun artefak APK dan AAB.',
          'Melaporkan cakupan bersama celahnya, jadi hasil hijau tidak pernah berarti aplikasinya sudah lengkap.',
        ],
        risks: [
          'Cakupan dijadikan target, yang mendorong tes tanpa asersi.',
          'Tes terikat ke teks UI, sehingga rusak setiap kali copy berubah.',
          'Integration test yang flaky lalu diabaikan, bukan diperbaiki.',
        ],
        results: [
          '65 tes otomatis lulus dengan cakupan 67,52%.',
          'CI hijau di 8 proyek mingguan, dengan artefak APK dan AAB pada minggu rilis.',
          'Regresi sekarang menggagalkan pipeline, bukan sampai ke demo.',
        ],
      },
    },
  ],

  projects: [
    {
      id:     '01',
      title:  'Tulusbesar Village Information System',
      year:   'Aug 2026',
      status: { en: 'Live', id: 'Live' },
      github: 'https://github.com/athfizh/KKN-TulusBesar',
      live:   'https://tulusbesar.com/',
      tech:   ['Laravel', 'Filament', 'MySQL', 'Docker'],
      en: {
        subtitle:    'Village information system, KKN',
        description: 'Village system with 13 Filament resources, 3 services, map input, Google sign-in, and QR, PDF, and Word generation. Running at tulusbesar.com.',
      },
      idLang: {
        subtitle:    'Sistem informasi desa, KKN',
        description: 'Sistem desa dengan 13 resource Filament, 3 service, input peta, login Google, serta pembuatan QR, PDF, dan Word. Berjalan di tulusbesar.com.',
      },
      images: [],
    },
    {
      id:     '02',
      title:  'Campus Notify (16-week Flutter track)',
      year:   'Aug 2026 to Dec 2026',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/244107020030-mobile-course',
      live:   '',
      tech:   ['Flutter', 'Riverpod', 'SQLite', 'Firebase', 'GitHub Actions'],
      en: {
        subtitle:    'Mobile delivery with a measurable quality gate',
        description: 'Clean Architecture, offline-first SQLite, FCM, and Gemini SSE, with a test suite and a CI gate that runs analyze, format, and test across 8 projects.',
      },
      idLang: {
        subtitle:    'Delivery mobile dengan quality gate yang terukur',
        description: 'Clean Architecture, SQLite offline-first, FCM, dan Gemini SSE, dengan test suite dan gate CI yang menjalankan analyze, format, dan test di 8 proyek.',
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
      tech:   ['Laravel', 'Filament', 'Blade', 'Tailwind CSS', 'Vite'],
      en: {
        subtitle:    'Student internship platform, full-stack panels',
        description: 'Interface across student pages and the lecturer, coordinator, and mentor panels for Polinema IT internship applications, aligned with the Laravel back end.',
      },
      idLang: {
        subtitle:    'Platform magang mahasiswa, panel full-stack',
        description: 'Antarmuka pada halaman mahasiswa serta panel dosen, koordinator, dan mentor untuk pengajuan magang TI Polinema, selaras dengan back end Laravel.',
      },
      images: [],
    },
    {
      id:     '04',
      title:  'KedaiKopi POS & Inventory',
      year:   'Dec 2025 to Present',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/KedaiKopiApp-CakBudibud',
      live:   '',
      tech:   ['Java 17', 'PostgreSQL', 'HikariCP', 'JFreeChart', 'Apache POI'],
      en: {
        subtitle:    'Desktop POS and inventory, single-owner build',
        description: 'Point-of-sale system with role-based access, automatic stock updates, 58mm receipt printing, Excel export, and chart analytics.',
      },
      idLang: {
        subtitle:    'POS dan inventori desktop, dikerjakan sendiri',
        description: 'Sistem kasir dengan akses berbasis peran, pembaruan stok otomatis, cetak struk 58mm, ekspor Excel, dan analitik chart.',
      },
      images: [],
    },
    {
      id:     '05',
      title:  'NCS Lab Website',
      year:   'Dec 2025',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/PBL-Lab-NCS',
      live:   '',
      tech:   ['PHP', 'PostgreSQL', 'Bootstrap'],
      en: {
        subtitle:    'Laboratory website, Project-Based Learning',
        description: 'Website for the Network and Cyber Security Lab, built to share research and teaching material as part of a semester project.',
      },
      idLang: {
        subtitle:    'Website laboratorium, Pembelajaran Berbasis Proyek',
        description: 'Website Laboratorium Network and Cyber Security untuk berbagi riset dan materi ajar sebagai bagian dari proyek semester.',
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

  inProgress: [
    {
      title:  'Kenali Batikmu',
      status: { en: 'In development', id: 'Sedang dikembangkan' },
      tech:   ['Flutter', 'TensorFlow Lite', 'Dart', 'Android'],
      en: {
        description: 'Android app for on-device batik motif recognition, built with Flutter and TensorFlow Lite.',
      },
      idLang: {
        description: 'Aplikasi Android untuk pengenalan motif batik on-device, dibangun dengan Flutter dan TensorFlow Lite.',
      },
    },
  ],
  capabilities: [
    {
      key:   'pm',
      area:  { en: 'PM Competencies', id: 'Kompetensi PM' },
      items: [
        'Project Planning', 'Scope Management', 'Stakeholder Management',
        'Risk & Issue Tracking', 'Document Control (SOP)', 'Meeting Facilitation',
        'Status Reporting', 'Quality Gates & Acceptance', 'Test & Release Coordination',
        'Requirements Gathering', 'Team Leadership',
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
        'Laravel', 'PHP', 'Filament', 'MySQL', 'PostgreSQL', 'Java',
        'Flutter', 'Dart', 'Python', 'Tailwind CSS', 'Vite',
        'TensorFlow Lite', 'OpenCV', 'Firebase', 'Docker Compose', 'GitHub Actions', 'Git',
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
      year:         'Planned',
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

};
