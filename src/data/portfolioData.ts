import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Athaulla Hafizh',
    email: 'athaullahafizh@gmail.com',
    // TODO: replace each per-file Drive link once the Frontend & Full-Stack PDFs are uploaded.
    resume: {
      en: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
      id: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
    },
    resumes: [
      {
        id: 'pm',
        title: { en: 'Project Coordinator', id: 'Koordinator Proyek' },
        subtitle: {
          en: 'Program delivery, stage gates, risk tracking & quality assurance',
          id: 'Koordinasi program, stage gate, pelacakan risiko & kontrol mutu',
        },
        links: {
          // TODO: replace with direct Google Drive file URL for Project Coordinator EN / ID PDFs
          en: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
          id: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
        },
      },
      {
        id: 'frontend',
        title: { en: 'Frontend Developer', id: 'Pengembang Frontend' },
        subtitle: {
          en: 'React, TypeScript, Tailwind CSS, Blade, accessibility & UI systems',
          id: 'React, TypeScript, Tailwind CSS, Blade, aksesibilitas & sistem UI',
        },
        links: {
          // TODO: replace with direct Google Drive file URL for Frontend EN / ID PDFs
          en: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
          id: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
        },
      },
      {
        id: 'fullstack',
        title: { en: 'Full-Stack Developer', id: 'Pengembang Full-Stack' },
        subtitle: {
          en: 'Laravel, Filament, Flutter, React, MySQL, PostgreSQL & Docker',
          id: 'Laravel, Filament, Flutter, React, MySQL, PostgreSQL & Docker',
        },
        links: {
          // TODO: replace with direct Google Drive file URL for Full-Stack EN / ID PDFs
          en: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
          id: 'https://drive.google.com/drive/folders/1TEQkw_c4-IkZZ1w-0VKEo9w33Mt8_yRt?usp=sharing',
        },
      },
    ],
    photo: '/src/assets/profile.webp',
    social: {
      linkedin: 'https://www.linkedin.com/in/athaullahafizh/',
      github: 'https://github.com/athfizh',
      instagram: 'https://www.instagram.com/athfizh',
    },
    en: {
      role: 'Project Coordinator, Frontend & Full-Stack Developer',
      availability: 'Open for Project Coordinator, Frontend, or Full-Stack internship roles, onsite or hybrid',
      tagline: 'I coordinate program and software execution, and build web and mobile products using React, TypeScript, Laravel, Filament, and Flutter.',
    },
    id: {
      role: 'Koordinator Proyek, Pengembang Frontend & Full-Stack',
      availability: 'Terbuka untuk posisi magang Project Coordinator, Frontend, atau Full-Stack, onsite atau hybrid',
      tagline: 'Saya mengoordinasikan jalannya program dan proyek perangkat lunak, sekaligus membangun aplikasi web dan mobile dengan React, TypeScript, Laravel, Filament, dan Flutter.',
    },
  },

  ui: {
    en: {
      nav: [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Case Studies', href: '#case-studies' },
        { label: 'Toolkit', href: '#skills' },
        { label: 'Recognition', href: '#awards' },
        { label: 'Contact', href: '#contact' },
      ],
      filters: {
        caseLabel: 'Filter case studies by track',
        projectLabel: 'Filter projects by platform',
        all: 'All',
        coordination: 'Coordination',
        engineering: 'Engineering',
        web: 'Web',
        mobile: 'Mobile',
        desktop: 'Desktop',
        empty: 'No items in this category yet.',
      },
      sections: {
        impactLabel: 'Impact',
        impactTitle: 'Scale I work at',
        experienceLabel: 'Experience',
        experienceTitle: 'Roles & Experience',
        caseLabel: 'Case Studies',
        caseTitle: 'How I deliver',
        awardsLabel: 'Recognition',
        awardsTitle: 'Awards',
        projectsLabel: 'Technical',
        inProgressWork: 'In progress',
        projectsTitle: 'Projects & Technical Evidence',
        skillsLabel: 'Toolkit',
        skillsTitle: 'Competencies, Tools & Technical Literacy',
        capabilities: 'PM Competencies',
        tools: 'PM Tools',
        technical: 'Technical Literacy',
        certifications: 'Certifications',
        inProgress: 'Planned',
        nextUp: 'Next up',
        education: 'Education',
        gpa: 'GPA',
        currently: 'Currently',
        languages: 'Languages',
        artifacts: 'Deliverables',
        context: 'Context',
        scope: 'Scope',
        approach: 'Approach',
        risks: 'Risks & mitigations',
        results: 'Results',
        reflection: 'Reflection',
        contactHeading: 'Available for Project Coordinator, Frontend, and Full-Stack internship roles.',
        contactTagline: 'Onsite, hybrid, or remote.',
      },
      actions: {
        cv: 'Download CV',
        copyEmail: 'Copy Email',
        copied: 'Email copied to clipboard',
        preview: 'Preview',
        verify: 'Verify',
        viewLive: 'View Live',
        viewCode: 'GitHub',
        cmdPlaceholder: 'Type a command or search a section',
        noCmdResults: 'No matching commands.',
        cvModalTitle: 'Select CV Track',
        cvModalSubtitle: 'Choose the role-focused CV and language version (PDF on Google Drive).',
      },
    },
    id: {
      nav: [
        { label: 'Tentang', href: '#about' },
        { label: 'Pengalaman', href: '#experience' },
        { label: 'Studi Kasus', href: '#case-studies' },
        { label: 'Perangkat', href: '#skills' },
        { label: 'Penghargaan', href: '#awards' },
        { label: 'Kontak', href: '#contact' },
      ],
      filters: {
        caseLabel: 'Filter studi kasus berdasarkan fokus',
        projectLabel: 'Filter proyek berdasarkan platform',
        all: 'Semua',
        coordination: 'Koordinasi',
        engineering: 'Rekayasa Teknis',
        web: 'Web',
        mobile: 'Mobile',
        desktop: 'Desktop',
        empty: 'Belum ada item pada kategori ini.',
      },
      sections: {
        impactLabel: 'Ringkasan',
        impactTitle: 'Capaian utama',
        experienceLabel: 'Pengalaman',
        experienceTitle: 'Pengalaman & Peran',
        caseLabel: 'Studi Kasus',
        caseTitle: 'Cara saya mengeksekusi proyek',
        awardsLabel: 'Penghargaan',
        awardsTitle: 'Prestasi',
        projectsLabel: 'Teknis',
        inProgressWork: 'Sedang dikerjakan',
        projectsTitle: 'Proyek & Implementasi Teknis',
        skillsLabel: 'Perangkat',
        skillsTitle: 'Kompetensi, Alat & Literasi Teknis',
        capabilities: 'Kompetensi PM',
        tools: 'Alat PM',
        technical: 'Literasi Teknis',
        certifications: 'Sertifikasi',
        inProgress: 'Rencana',
        nextUp: 'Berikutnya',
        education: 'Pendidikan',
        gpa: 'IPK',
        currently: 'Fokus Saat Ini',
        languages: 'Bahasa',
        artifacts: 'Artefak & Luaran',
        context: 'Konteks',
        scope: 'Cakupan',
        approach: 'Langkah Eksekusi',
        risks: 'Risiko & Mitigasi',
        results: 'Hasil',
        reflection: 'Refleksi',
        contactHeading: 'Terbuka untuk posisi magang Project Coordinator, Frontend, dan Full-Stack.',
        contactTagline: 'Onsite, hybrid, atau remote.',
      },
      actions: {
        cv: 'Unduh CV',
        copyEmail: 'Salin Email',
        copied: 'Alamat email disalin',
        preview: 'Lihat Foto',
        verify: 'Verifikasi',
        viewLive: 'Buka Situs',
        viewCode: 'GitHub',
        cmdPlaceholder: 'Ketik perintah atau cari bagian',
        noCmdResults: 'Perintah tidak ditemukan.',
        cvModalTitle: 'Pilih Versi CV',
        cvModalSubtitle: 'Pilih fokus peran dan bahasa CV yang ingin dibuka (PDF di Google Drive).',
      },
    },
  },

  about: {
    philosophy: 'Wong Liyo Ngerti Opo.',
    en: {
      bio: [
        'I work across two complementary tracks: project coordination and hands-on software development. On the coordination track, I define scope, monitor progress, and keep operational documents organized so approvals stay on schedule. I built this habit during my 2026/2027 term as HMTI chairman, setting up a unified workflow for 10 programs across 5 departments and 60+ members.',
        'On the engineering track, I build web and mobile applications. I implemented modules for the Tulusbesar village system, built Filament panels and interfaces for MAGANGIN, contributed to the Kenali Batikmu Android app, and helped develop SehatSync, which placed third in the Smart City category at INTERKOM 2025. Writing production code helps me assess technical plans realistically, alongside maintaining automated tests and CI pipelines.',
      ],
      philosophyTranslation: 'A Javanese proverb about staying humble and keeping focus.',
      currentFocus: [
        'Publishing charters, WBS, risk registers, and quality gates from coordinated programs',
        'Preparing the Google Project Management Certificate',
        'Open to Project Coordinator, Frontend, and Full-Stack internship roles',
      ],
      education: {
        degree: 'D-IV Informatics Engineering (Applied Bachelor)',
        institution: 'Politeknik Negeri Malang (Polinema)',
        gpa: '3.86 / 4.00',
        period: 'Aug 2024 to Present',
      },
    },
    id: {
      bio: [
        'Saya bekerja di dua peran yang saling melengkapi: koordinasi proyek dan pengembangan perangkat lunak secara langsung. Di sisi koordinasi, saya menyusun cakupan kerja, memantau progres, dan merapikan dokumen operasional agar proses persetujuan berjalan tepat waktu. Pola kerja ini saya terapkan saat menjabat Ketua Umum HMTI 2026/2027 untuk 10 program kerja di 5 departemen dengan 60+ anggota.',
        'Di sisi rekayasa perangkat lunak, saya membangun aplikasi web dan mobile. Saya menulis modul untuk Sistem Informasi Desa Tulusbesar, mengerjakan panel Filament dan antarmuka MAGANGIN, berkontribusi pada aplikasi Android Kenali Batikmu, serta ikut merancang SehatSync yang meraih Juara 3 kategori Smart City di INTERKOM 2025. Terbiasa menulis kode produksi membantu saya menilai rencana teknis secara realistis, termasuk menjaga tes otomatis dan pipeline CI.',
      ],
      philosophyTranslation: 'Pepatah Jawa tentang rendah hati dan menjaga fokus.',
      currentFocus: [
        'Menerbitkan charter, WBS, risk register, dan quality gate dari program yang dikoordinasikan',
        'Menyiapkan sertifikasi Google Project Management',
        'Terbuka untuk posisi magang Project Coordinator, Frontend, dan Full-Stack',
      ],
      education: {
        degree: 'D-IV Teknik Informatika (Sarjana Terapan)',
        institution: 'Politeknik Negeri Malang (Polinema)',
        gpa: '3,86 / 4,00',
        period: 'Agu 2024 - Sekarang',
      },
    },
  },

  impact: {
    en: [
      { value: '6', label: 'Projects delivered' },
      { value: '6', label: 'Certifications' },
      { value: '2', label: 'Competition awards' },
      { value: '3.86', label: 'GPA / 4.00' },
    ],
    id: [
      { value: '6', label: 'Proyek diselesaikan' },
      { value: '6', label: 'Sertifikasi' },
      { value: '2', label: 'Penghargaan kompetisi' },
      { value: '3,86', label: 'IPK / 4,00' },
    ],
  },

  panel: {
    en: {
      title: 'How I run a project',
      status: 'Open',
      rows: [
        { key: 'plan', val: 'Agree on the scope, write it down, then lock it' },
        { key: 'meetings', val: 'Fixed weekly sync with written minutes' },
        { key: 'status', val: 'One shared tracker updated by each task owner' },
        { key: 'gate', val: 'Every stage advances on evidence, not verbal updates' },
        { key: 'risk', val: 'Log risks early and assign a clear owner' },
        { key: 'handover', val: 'Plan documentation and handover from day one' },
      ],
      foot: 'Updated Dec 2026',
    },
    id: {
      title: 'Cara saya mengelola proyek',
      status: 'Terbuka',
      rows: [
        { key: 'rencana', val: 'Sepakati cakupan, tuliskan, lalu kunci' },
        { key: 'rapat', val: 'Sinkronisasi rutin tiap minggu, lengkap dengan notulen' },
        { key: 'status', val: 'Satu tracker terpusat, diperbarui oleh pemilik tugas' },
        { key: 'validasi', val: 'Tiap tahap butuh bukti nyata, bukan sekadar laporan lisan' },
        { key: 'risiko', val: 'Catat risiko sejak awal dan tunjuk penanggung jawabnya' },
        { key: 'serah', val: 'Dokumentasi dan serah terima disiapkan sejak awal' },
      ],
      foot: 'Diperbarui Des 2026',
    },
  },

  // Ordered strictly newest / ongoing first -> oldest
  experiences: [
    {
      id: 'exp-1',
      category: { en: 'Program Coordination', id: 'Koordinasi Program' },
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      en: {
        role: 'Chairman',
        organization: 'Student Association of Information Technology (HMTI) - Polinema',
        description: 'Established and ran the workflow for 10 programs across 5 departments using stage gates, a single monitoring tracker, document SOPs, and a fixed coordination schedule.',
        highlights: [
          'Led 5 departments and 60+ active members across 10 programs and 30+ agendas.',
          'Built the operational workflow: proposal and LPJ stage gates, one monitoring tracker, a document SOP, and a standard evaluation template.',
          'Required verifiable evidence at each stage gate so no program moved forward on verbal updates alone.',
          'Completed the proposal stage for all 10 programs; early-cycle programs have been executed while evaluation reports remain ongoing.',
          'Managed three funding streams: campus DIPA, reserve fund, and self-funded contributions.',
          'Ran three planning alignments and two evaluation sessions covering scope, schedule, progress, and outcomes.',
          'Coordinated joint activities across 60+ members, class delegates, partner communities (WRI, ITDEC), and alumni.',
        ],
      },
      idLang: {
        role: 'Ketua Umum',
        organization: 'Himpunan Mahasiswa Teknologi Informasi (HMTI) - Polinema',
        description: 'Menyusun dan menjalankan alur kerja untuk 10 program di 5 departemen memakai stage gate, satu tracker pemantauan, SOP dokumen, dan jadwal koordinasi tetap.',
        highlights: [
          'Memimpin 5 departemen dan 60+ anggota aktif pada 10 program kerja serta 30+ agenda.',
          'Membangun alur kerja operasional: stage gate proposal dan LPJ, satu tracker pemantauan, SOP dokumen, dan format evaluasi baku.',
          'Mewajibkan bukti tertulis di tiap stage gate sehingga tidak ada program yang berlanjut hanya bermodal laporan lisan.',
          'Menyelesaikan tahap proposal untuk seluruh 10 program; program siklus awal sudah terlaksana dan laporan evaluasi berjalan.',
          'Mengelola tiga jalur pendanaan: DIPA kampus, dana abadi, dan swadana.',
          'Menjalankan tiga rapat perencanaan dan dua sesi evaluasi yang membahas cakupan, jadwal, progres, dan capaian.',
          'Mengoordinasikan kegiatan bersama 60+ anggota, delegasi kelas, komunitas mitra (WRI, ITDEC), dan demisioner.',
        ],
      },
      images: [
        {
          src: '/src/assets/experiences/Ketua Umum HMTI.webp',
          caption: {
            en: 'Chairman of HMTI Polinema, 2026/2027 term',
            id: 'Ketua Umum HMTI Polinema periode 2026/2027',
          },
        },
      ],
    },
    {
      id: 'exp-3',
      category: { en: 'Full-Stack Development', id: 'Pengembangan Full-Stack' },
      period: { en: 'Aug 2026', id: 'Agu 2026' },
      en: {
        role: 'Full-Stack Developer',
        organization: 'Tulusbesar Village Information System (KKN)',
        description: 'Built modules for a village information system during a one-month community service program inside a shared team repository.',
        highlights: [
          'Implemented 13 Filament resources and 3 services (DOCX generation, Google Sheets sync, population sync) on an existing Laravel application.',
          'Built map-based location input, Google sign-in, and QR, PDF, and Word document generation.',
          'Containerized the application with Docker Compose so server builds matched local environments.',
          'Contributed to the production release running at tulusbesar.com.',
        ],
      },
      idLang: {
        role: 'Pengembang Full-Stack',
        organization: 'Sistem Informasi Desa Tulusbesar (KKN)',
        description: 'Membangun modul sistem informasi desa selama program pengabdian satu bulan di dalam repositori tim.',
        highlights: [
          'Membangun 13 resource Filament dan 3 service (pembuatan DOCX, sinkronisasi Google Sheets, sinkronisasi penduduk) pada aplikasi Laravel yang sudah ada.',
          'Membuat input lokasi berbasis peta, login Google, serta pembuatan dokumen QR, PDF, dan Word.',
          'Mengemas aplikasi dengan Docker Compose agar build di server konsisten dengan lingkungan lokal.',
          'Berkontribusi pada rilis produksi yang berjalan di tulusbesar.com.',
        ],
      },
      images: [
        {
          src: '/src/assets/projects/Tulusbesar.webp',
          caption: {
            en: 'Tulusbesar Village Information System launch coverage on tulusbesar.com (KKN Polinema)',
            id: 'Publikasi peluncuran Website tulusbesar.com bersama tim KKN TI Polinema',
          },
        },
      ],
    },
    {
      id: 'exp-4',
      category: { en: 'Cross-team Delivery', id: 'Kolaborasi Lintas Tim' },
      period: { en: 'Jun 2026', id: 'Jun 2026' },
      en: {
        role: 'Full-Stack Developer',
        organization: 'MAGANGIN Internship Platform',
        description: 'Built full-stack Filament admin modules, Eloquent model relations, and Blade interfaces inside a shared Laravel team repository.',
        highlights: [
          'Built CRUD resources for lecturers, mentors, internships/vacancies, and logbook access controls in Filament and Blade.',
          'Updated Eloquent relationships (HasManyThrough on Mitra) and role constraints across the Laravel back end.',
        ],
      },
      idLang: {
        role: 'Pengembang Full-Stack',
        organization: 'Platform Magang MAGANGIN',
        description: 'Membangun modul full-stack admin Filament, relasi model Eloquent, dan antarmuka Blade di repositori tim Laravel.',
        highlights: [
          'Membangun CRUD resource untuk dosen, mentor, lowongan magang, dan pembatasan akses logbook di Filament dan Blade.',
          'Memperbaiki relasi Eloquent (HasManyThrough pada model Mitra) serta aturan peran pada back end Laravel.',
        ],
      },
      images: [],
    },
    {
      id: 'exp-5',
      category: { en: 'Competition Research', id: 'Riset Kompetisi' },
      period: { en: 'Dec 2025', id: 'Des 2025' },
      en: {
        role: 'Project Researcher',
        organization: 'SehatSync (3rd Place, Smart City)',
        description: 'Designed a health-referral integration concept against a competition deadline, covering QR data transfer, UU PDP compliance, and SATUSEHAT interoperability.',
        highlights: [
          'Framed the referral-delay problem using Kabupaten Malang health facility constraints.',
          'Mapped compliance requirements against UU PDP and interoperability against SATUSEHAT.',
          'Presented the solution to an academic judging panel and placed third in the Smart City category.',
        ],
      },
      idLang: {
        role: 'Peneliti Proyek',
        organization: 'SehatSync (Juara 3, Smart City)',
        description: 'Merancang konsep integrasi rujukan kesehatan sesuai tenggat kompetisi, mencakup transfer data QR, kepatuhan UU PDP, dan interoperabilitas SATUSEHAT.',
        highlights: [
          'Merumuskan masalah keterlambatan rujukan berdasarkan kondisi layanan kesehatan Kabupaten Malang.',
          'Memetakan kepatuhan terhadap UU PDP dan interoperabilitas dengan sistem SATUSEHAT.',
          'Mempresentasikan solusi di hadapan dewan juri akademisi dan meraih Juara 3 kategori Smart City.',
        ],
      },
      images: [
        {
          src: '/src/assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.webp',
          caption: {
            en: '3rd Place, Smart City category, INTERKOM 2025 (SehatSync)',
            id: 'Juara 3 kategori Smart City, INTERKOM 2025 (SehatSync)',
          },
        },
      ],
    },
    {
      id: 'exp-2',
      category: { en: 'Event Coordination', id: 'Koordinasi Acara' },
      period: { en: 'Aug 2022 to Jan 2024', id: 'Agu 2022 - Jan 2024' },
      en: {
        role: 'Event Project Lead',
        organization: 'OSIS SMA Negeri 1 Malang',
        description: 'Coordinated student activity programs and handled administrative alignment with school leadership.',
        highlights: [
          'Executed "KTS Sinau Nang Desa 2022" as Event Executive Chairman, from initial planning through field execution.',
          'Served as the main liaison between student organizers and school administration to clear operational bottlenecks.',
        ],
      },
      idLang: {
        role: 'Ketua Pelaksana Acara',
        organization: 'OSIS SMA Negeri 1 Malang',
        description: 'Mengoordinasikan program kegiatan siswa dan menangani sinkronisasi administrasi bersama pihak sekolah.',
        highlights: [
          'Menjalankan "KTS Sinau Nang Desa 2022" sebagai Ketua Pelaksana, mulai dari tahap perencanaan hingga pelaksanaan lapangan.',
          'Menjadi penghubung utama antara pengurus siswa dan pihak sekolah untuk menyelesaikan kendala operasional.',
        ],
      },
      images: [
        {
          src: '/src/assets/experiences/Event Executive Chairman of KTS 2022.webp',
          caption: {
            en: 'Event Executive Chairman, KTS Sinau Nang Desa 2022',
            id: 'Ketua Pelaksana, KTS Sinau Nang Desa 2022',
          },
        },
      ],
    },
  ],

  // Ordered strictly newest / active first -> oldest
  caseStudies: [
    {
      id: 'cs-1',
      slug: 'delivery-process',
      category: 'coordination',
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      role: { en: 'Chairman (program owner)', id: 'Ketua Umum (penanggung jawab program)' },
      focus: ['Process design', 'Stage gates', 'Document control', 'Status reporting'],
      link: '',
      en: {
        title: 'Building a Delivery Process from Scratch',
        context: 'Ten programs in one term, five departments, 60+ members, and no central place to verify status. Proposals, letters, certificates, and reports moved across separate chats, so checking progress took multiple follow-ups.',
        scope: '10 programs, 5 departments, 30+ agendas across one cabinet term.',
        approach: [
          'Defined clear approval stages: proposal, execution, then evaluation report (LPJ).',
          'Set up one shared tracker recording the status of every program and document.',
          'Wrote a document SOP covering proposals, official letters, certificates, and archiving.',
          'Enforced evidence checks at each stage gate instead of relying on verbal updates.',
          'Established a fixed cadence: three planning alignments for scope/schedule and two progress evaluation sessions.',
        ],
        risks: [
          'Funding disbursement delays across campus DIPA and reserve funds.',
          'Document formatting gaps holding up administrative sign-off.',
          'Schedule drift when departments execute at different speeds.',
        ],
        artifacts: [
          'Proposal-to-LPJ stage-gate checklist',
          'Unified program monitoring tracker',
          'Document SOP & standardized evaluation template',
        ],
        results: [
          'Completed proposal approvals for all 10 programs.',
          'Early-cycle programs delivered; evaluation reports in progress.',
          'Program status tracked in one shared sheet instead of scattered chats.',
        ],
      },
      idLang: {
        title: 'Membangun Alur Eksekusi Program dari Nol',
        context: 'Sepuluh program kerja dalam satu periode, lima departemen, dan 60+ anggota sebelumnya belum memiliki satu tempat terpusat untuk memantau status. Proposal, surat, sertifikat, dan laporan tersebar di banyak chat terpisah.',
        scope: '10 program kerja, 5 departemen, dan 30+ agenda dalam satu periode kepengurusan.',
        approach: [
          'Menetapkan tahapan persetujuan yang jelas: proposal, pelaksanaan, lalu laporan pertanggungjawaban (LPJ).',
          'Membuat satu tracker terpusat untuk memantau status setiap program dan dokumen.',
          'Menyusun SOP dokumen untuk proposal, persuratan, sertifikat, dan pengarsipan.',
          'Mewajibkan bukti tertulis di setiap stage gate alih-alih mengandalkan laporan lisan.',
          'Menetapkan ritme koordinasi tetap: Rakor 1-3 untuk cakupan serta jadwal, dan Sharing 1-2 untuk evaluasi progres.',
        ],
        risks: [
          'Keterlambatan pencairan dana dari DIPA kampus maupun dana abadi.',
          'Kesalahan format dokumen yang menghambat tanda tangan administrasi.',
          'Pergeseran jadwal saat departemen bergerak dengan kecepatan berbeda.',
        ],
        artifacts: [
          'Checklist stage gate proposal hingga LPJ',
          'Tracker pemantauan program terpusat',
          'SOP dokumen & template evaluasi baku',
        ],
        results: [
          'Tahap proposal selesai untuk seluruh 10 program kerja.',
          'Program siklus awal telah terlaksana; penyusunan LPJ berjalan.',
          'Status program terpantau di satu tracker, bukan di chat terpisah.',
        ],
      },
    },
    {
      id: 'cs-5',
      slug: 'portfolio-react-architecture',
      category: 'engineering',
      period: { en: 'Dec 2026', id: 'Des 2026' },
      role: { en: 'Frontend & Full-Stack Engineer', id: 'Pengembang Frontend & Full-Stack' },
      focus: ['React 18 & TypeScript', 'Vite CSP (SHA-256)', 'Vitest & ESLint CI', 'HD WebP Pipeline'],
      link: 'https://github.com/athfizh/portofolio-athaulla-hafizh',
      en: {
        title: 'Re-architecting the Portfolio in React, TypeScript & CI',
        context: 'The earlier vanilla JavaScript setup re-rendered whole DOM blocks via innerHTML on language toggles and lacked type checking, linting, or automated tests before publishing to GitHub Pages.',
        scope: 'Migration to React 18 and strict TypeScript, CSP hardening, HD WebP conversion, automated UI tests, and GitHub Actions CI gates.',
        approach: [
          'Separated strict TypeScript configs for browser code (tsconfig.json) and Vite tooling (tsconfig.node.json).',
          'Centralized language (EN/ID), theme, toast, lightbox, command palette, and CV selector state in React Context.',
          'Retained the custom Vite build plugin injecting a SHA-256 Content-Security-Policy meta tag for inline JSON-LD.',
          'Converted photography to Q96 HD WebP (cutting hero profile.webp from 242.9 KB to 119.5 KB) with non-blocking Google Fonts.',
        ],
        risks: [
          'Asset paths breaking under the /portofolio-athaulla-hafizh/ GitHub Pages subpath.',
          'Double lossy compression blurring documentation images during format conversion.',
          'Silent regressions in mobile menu, modals, or theme toggles without automated checks.',
        ],
        artifacts: [
          'Modular React 18 + strict TypeScript codebase',
          'ESLint (react-hooks, jsx-a11y) + 14 Vitest checks',
          'GitHub Actions CI/CD workflow & 1200x630 OG card',
        ],
        results: [
          '14 Vitest & React Testing Library checks plus ESLint and tsc pass in CI before deploy.',
          'Hero photo weight cut by 50.8% at Q96 HD WebP with zero non-React runtime dependencies.',
          'Production build verified live at athfizh.github.io/portofolio-athaulla-hafizh.',
        ],
      },
      idLang: {
        title: 'Merancang Ulang Portofolio dengan React, TypeScript & CI',
        context: 'Versi vanilla JavaScript sebelumnya merender ulang seluruh blok DOM lewat innerHTML saat ganti bahasa, serta belum memiliki type checking, linter, maupun tes otomatis sebelum terbit ke GitHub Pages.',
        scope: 'Migrasi penuh ke React 18 dan TypeScript ketat, penguatan CSP, konversi aset HD WebP, tes UI otomatis, dan gate CI GitHub Actions.',
        approach: [
          'Memisahkan konfigurasi TypeScript ketat untuk kode browser (tsconfig.json) dan tooling Vite (tsconfig.node.json).',
          'Memusatkan state bahasa (EN/ID), tema, toast, lightbox, command palette, dan pemilih CV di React Context.',
          'Mempertahankan plugin Vite khusus yang menyuntikkan Content-Security-Policy SHA-256 untuk JSON-LD inline.',
          'Mengonversi foto ke HD WebP Q96 (memangkas profile.webp dari 242,9 KB menjadi 119,5 KB) serta memuat font secara non-blocking.',
        ],
        risks: [
          'Path aset gagal dimuat di bawah sub-path /portofolio-athaulla-hafizh/ pada GitHub Pages.',
          'Kompresi ganda membuat foto dokumentasi tampak buram saat konversi ke WebP.',
          'Regresi pada menu mobile, modal keyboard, atau toggle tema tanpa pengujian otomatis.',
        ],
        artifacts: [
          'Codebase modular React 18 + TypeScript ketat',
          'ESLint (react-hooks, jsx-a11y) + 14 tes Vitest',
          'Workflow CI/CD GitHub Actions & OG card 1200x630',
        ],
        results: [
          '14 tes Vitest & React Testing Library, ESLint, dan tsc lulus di CI sebelum deploy.',
          'Ukuran foto profil berkurang 50,8% pada kualitas HD WebP Q96 tanpa dependensi runtime tambahan.',
          'Build produksi terverifikasi aktif di athfizh.github.io/portofolio-athaulla-hafizh.',
        ],
      },
    },
    {
      id: 'cs-4',
      slug: 'quality-gate',
      category: 'engineering',
      period: { en: 'Aug 2026 to Dec 2026', id: 'Agu 2026 - Des 2026' },
      role: { en: 'Quality gate owner (Flutter track)', id: 'Penanggung jawab quality gate (track Flutter)' },
      focus: ['Acceptance criteria', 'Automated tests', 'CI pipeline', 'Release reporting'],
      link: 'https://github.com/athfizh/244107020030-mobile-course',
      en: {
        title: 'A Quality Gate for the Flutter Track',
        context: 'A 16-week Flutter track produced working features, yet style reviews alone could not catch regressions such as a broken login flow before demo time.',
        scope: 'Test strategy for Campus Notify: unit, widget, and integration tests plus a CI gate across 8 weekly modules.',
        approach: [
          'Wrote observable acceptance criteria (for example, an empty note title must be rejected with a clear validation message).',
          'Replaced live network and database calls with fake repositories so tests finish in two seconds offline.',
          'Covered three test layers: unit tests for validation/pagination, widget tests for form state, and an integration flow from login to saved note.',
          'Enforced analyze, format check, and test runs in CI before merges, building APK and AAB release artifacts.',
        ],
        risks: [
          'Treating coverage percentage as a vanity target that encourages assertion-free tests.',
          'Coupling tests to exact UI labels that break on minor copy edits.',
          'Ignoring flaky integration tests instead of isolating their root cause.',
        ],
        artifacts: [
          '65-test suite across unit, widget & integration layers',
          'GitHub Actions analyze/format/test CI pipeline',
          'Release APK & AAB build artifacts',
        ],
        results: [
          '65 automated tests passing with 67.52% measured coverage.',
          'CI green across 8 weekly projects with APK and AAB artifacts built in release week.',
          'Regressions fail the pipeline before reaching demos.',
        ],
      },
      idLang: {
        title: 'Quality Gate pada Track Flutter 16 Minggu',
        context: 'Track Flutter 16 minggu menghasilkan fitur yang berjalan, namun review gaya kode saja belum bisa mendeteksi regresi seperti alur login yang rusak sebelum demo.',
        scope: 'Strategi pengujian Campus Notify: unit, widget, dan integration test serta gate CI di 8 proyek mingguan.',
        approach: [
          'Menulis kriteria penerimaan secara terukur (misalnya judul catatan kosong wajib ditolak dengan pesan validasi yang jelas).',
          'Mengganti dependensi jaringan dan database dengan fake repository agar tes selesai dalam dua detik tanpa menyentuh data produksi.',
          'Mencakup tiga lapisan: unit test untuk validasi/paginasi, widget test untuk state form, serta integration test dari login hingga catatan tersimpan.',
          'Mewajibkan analyze, cek format, dan test di CI sebelum merge, serta membangun artefak APK dan AAB pada minggu rilis.',
        ],
        risks: [
          'Menjadikan persentase cakupan sebagai target semata sehingga memicu tes tanpa asersi.',
          'Mengikat tes terlalu ketat pada teks UI sehingga mudah gagal saat copy berubah.',
          'Membiarkan integration test yang flaky tanpa memperbaiki penyebabnya.',
        ],
        artifacts: [
          '65 tes otomatis pada level unit, widget & integrasi',
          'Pipeline CI GitHub Actions (analyze, format, test)',
          'Artefak rilis APK & AAB',
        ],
        results: [
          '65 tes otomatis lulus dengan cakupan terukur 67,52%.',
          'Pipeline CI hijau di 8 proyek mingguan beserta artefak rilis APK dan AAB.',
          'Regresi tertahan di pipeline sebelum masuk tahap demo.',
        ],
      },
    },
    {
      id: 'cs-2',
      slug: 'tulusbesar-village-system',
      category: 'engineering',
      period: { en: 'Aug 2026', id: 'Agu 2026' },
      role: { en: 'Full-Stack Developer', id: 'Pengembang Full-Stack' },
      focus: ['Laravel & Filament', 'Map input', 'Document generation', 'Docker'],
      link: 'https://tulusbesar.com/',
      en: {
        title: 'Tulusbesar Village Information System',
        context: 'Desa Tulusbesar needed a public information platform within a one-month community service window while village records, boundaries, and letter templates still lived on paper and spreadsheets.',
        scope: '13 Filament admin resources, 3 automation services, map input, Google OAuth, QR/PDF/Word output, and Docker packaging.',
        approach: [
          'Built 13 Filament resources and 3 services on top of the existing Laravel codebase.',
          'Integrated map-based location input and Google sign-in directly into the admin workflow.',
          'Implemented dynamic QR, PDF, and DOCX document generation from stored database records.',
          'Packaged the stack with Docker and Docker Compose so server environments matched local builds.',
        ],
        risks: [
          'Strict one-month delivery window while source records were still arriving on paper.',
          'Inconsistent field formats between physical ledgers and relational database schemas.',
          'Environment drift between local machines and the production host.',
        ],
        artifacts: [
          '13 Filament resources & 3 backend services',
          'Dynamic QR, PDF & DOCX generator modules',
          'Dockerfile & Docker Compose deployment setup',
        ],
        results: [
          'Deployed and running live in production at tulusbesar.com.',
          'Village staff can publish data and generate official documents directly from the admin panel.',
        ],
      },
      idLang: {
        title: 'Sistem Informasi Desa Tulusbesar',
        context: 'Desa Tulusbesar membutuhkan sistem informasi publik dalam waktu pengabdian satu bulan, sementara arsip data, batas wilayah, dan format surat masih tersebar di kertas dan spreadsheet.',
        scope: '13 resource admin Filament, 3 service otomasi, input lokasi peta, login Google, dokumen QR/PDF/Word, dan Docker.',
        approach: [
          'Membangun 13 resource Filament dan 3 service di atas codebase Laravel yang sudah berjalan.',
          'Menghubungkan input lokasi berbasis peta dan login Google langsung ke alur panel admin.',
          'Mengembangkan pembuatan dokumen QR, PDF, dan DOCX secara dinamis dari data tersimpan.',
          'Mengemas aplikasi dengan Docker dan Docker Compose agar build server sama dengan lingkungan lokal.',
        ],
        risks: [
          'Batas waktu satu bulan sementara data sumber masih berbentuk catatan kertas.',
          'Perbedaan format kolom antara arsip fisik dan skema basis data.',
          'Perbedaan perilaku aplikasi antara komputer lokal dan server produksi.',
        ],
        artifacts: [
          '13 resource Filament & 3 service backend',
          'Modul pembuat dokumen QR, PDF & DOCX dinamis',
          'Konfigurasi Dockerfile & Docker Compose',
        ],
        results: [
          'Berjalan aktif di lingkungan produksi pada tulusbesar.com.',
          'Perangkat desa dapat mempublikasikan data dan mencetak surat resmi langsung dari panel admin.',
        ],
      },
    },
    {
      id: 'cs-3',
      slug: 'sehatsync',
      category: 'coordination',
      period: { en: 'Dec 2025', id: 'Des 2025' },
      role: { en: 'Project Researcher', id: 'Peneliti Proyek' },
      focus: ['Deadline delivery', 'Risk & compliance', 'Solution presentation'],
      link: '',
      en: {
        title: 'SehatSync: Health Referral Integration',
        context: 'Patient referrals between primary clinics and hospitals in Kabupaten Malang faced delays from manual paperwork. A Smart City competition brief required a viable concept under a fixed deadline.',
        scope: 'QR-based patient referral transfer, UU PDP compliance mapping, SATUSEHAT alignment, and judging pitch.',
        approach: [
          'Scoped the manual referral bottleneck using regional health constraints before choosing technology.',
          'Mapped patient data fields against UU PDP data-protection requirements.',
          'Aligned the referral data model with SATUSEHAT interoperability standards prior to UI prototyping.',
          'Sequenced deliverables by risk: regulatory compliance first, prototype second, pitch deck last.',
        ],
        risks: [
          'Fixed competition deadline with zero schedule buffer.',
          'Regulatory missteps that could invalidate the health-data architecture.',
          'External API integration assumptions that could not be live-tested during the competition.',
        ],
        artifacts: [
          'UU PDP & SATUSEHAT data compliance mapping',
          'QR referral flow & interactive prototype',
          'Competition pitch deck & architecture brief',
        ],
        results: [
          'Awarded 3rd Place in the Smart City category at INTERKOM 2025.',
        ],
      },
      idLang: {
        title: 'SehatSync: Integrasi Rujukan Kesehatan',
        context: 'Rujukan pasien antara fasilitas kesehatan tingkat pertama dan rumah sakit di Kabupaten Malang kerap tertunda akibat berkas manual. Lomba Smart City menuntut konsep yang matang dalam tenggat tetap.',
        scope: 'Alur transfer data rujukan berbasis QR, pemetaan kepatuhan UU PDP, keselarasan SATUSEHAT, dan presentasi juri.',
        approach: [
          'Memetakan akar masalah keterlambatan rujukan berdasarkan kondisi faskes daerah sebelum menentukan teknologi.',
          'Memeriksa tiap field data pasien terhadap ketentuan perlindungan data UU PDP.',
          'Menyelaraskan model data dengan standar interoperabilitas SATUSEHAT sebelum membuat prototipe antarmuka.',
          'Mengurutkan kerja berdasarkan risiko: kepatuhan regulasi lebih dulu, prototipe kedua, lalu materi presentasi.',
        ],
        risks: [
          'Tenggat lomba yang tetap tanpa ruang perpanjangan waktu.',
          'Ketidakpatuhan regulasi data kesehatan yang dapat menggugurkan konsep.',
          'Asumsi integrasi API eksternal yang belum dapat diuji langsung selama kompetisi.',
        ],
        artifacts: [
          'Pemetaan kepatuhan data UU PDP & SATUSEHAT',
          'Alur rujukan QR & prototipe antarmuka',
          'Materi presentasi & ringkasan arsitektur sistem',
        ],
        results: [
          'Meraih Juara 3 kategori Smart City pada ajang INTERKOM 2025.',
        ],
      },
    },
  ],

  // Ordered strictly newest first -> oldest
  projects: [
    {
      id: '01',
      title: 'Kenali Batikmu',
      category: 'mobile',
      year: 'Dec 2026',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/Kenali-Batikmu/Kenali-Batikmu-Mobile',
      live: '',
      tech: ['Flutter', 'Dart', 'TensorFlow Lite', 'SQLite', 'Provider', 'Supabase'],
      en: {
        subtitle: 'Batik motif recognition and learning Android app',
        description: 'Android app for Indonesian batik recognition and learning, featuring on-device TensorFlow Lite scanning, offline SQLite catalog, practice quizzes, and curated video modules (v1.0.0 release).',
      },
      idLang: {
        subtitle: 'Aplikasi Android pengenalan dan edukasi motif batik',
        description: 'Aplikasi Android pengenalan dan edukasi motif batik Indonesia, dengan pemindaian TensorFlow Lite on-device, katalog offline SQLite, kuis latihan, dan modul video terkurasi (rilis v1.0.0).',
      },
      images: [
        {
          src: '/src/assets/projects/Kenali Batikmu.webp',
          caption: {
            en: 'Kenali Batikmu development team, JTI Politeknik Negeri Malang',
            id: 'Tim pengembang Kenali Batikmu, Jurusan Teknologi Informasi Polinema',
          },
        },
      ],
    },
    {
      id: '02',
      title: 'Campus Notify (16-week Flutter track)',
      category: 'mobile',
      year: 'Aug 2026 to Dec 2026',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/244107020030-mobile-course',
      live: '',
      tech: ['Flutter', 'Riverpod', 'SQLite', 'Firebase', 'GitHub Actions'],
      en: {
        subtitle: 'Mobile delivery with a measurable quality gate',
        description: 'Clean Architecture, offline-first SQLite, FCM, and Gemini SSE, backed by 65 automated tests (67.52% coverage) and a CI gate running analyze, format, and test across 8 projects.',
      },
      idLang: {
        subtitle: 'Aplikasi mobile dengan quality gate terukur',
        description: 'Clean Architecture, SQLite offline-first, FCM, dan Gemini SSE, didukung 65 tes otomatis (cakupan 67,52%) serta gate CI untuk analyze, format, dan test di 8 proyek.',
      },
      images: [],
    },
    {
      id: '03',
      title: 'Tulusbesar Village Information System',
      category: 'web',
      year: 'Aug 2026',
      status: { en: 'Live', id: 'Live' },
      github: 'https://github.com/athfizh/KKN-TulusBesar',
      live: 'https://tulusbesar.com/',
      tech: ['Laravel', 'Filament', 'MySQL', 'Docker'],
      en: {
        subtitle: 'Village information system, KKN',
        description: 'Village system with 13 Filament resources, 3 services, map input, Google sign-in, and QR, PDF, and Word generation. Running at tulusbesar.com.',
      },
      idLang: {
        subtitle: 'Sistem informasi desa, KKN',
        description: 'Sistem desa dengan 13 resource Filament, 3 service, input peta, login Google, serta pembuatan QR, PDF, dan Word. Berjalan di tulusbesar.com.',
      },
      images: [
        {
          src: '/src/assets/projects/Tulusbesar.webp',
          caption: {
            en: 'Tulusbesar Village Information System launch coverage on tulusbesar.com (KKN Polinema)',
            id: 'Publikasi peluncuran Website tulusbesar.com bersama tim KKN TI Polinema',
          },
        },
      ],
    },
    {
      id: '04',
      title: 'MAGANGIN',
      category: 'web',
      year: 'Jun 2026',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/magangin',
      live: '',
      tech: ['Laravel', 'Filament', 'Blade', 'Tailwind CSS', 'Vite'],
      en: {
        subtitle: 'Student internship platform, full-stack modules',
        description: 'Filament CRUD resources (lecturers, mentors, vacancies, logbooks), Mitra HasManyThrough model relations, and Blade interfaces for Polinema JTI internship workflows.',
      },
      idLang: {
        subtitle: 'Platform magang mahasiswa, modul full-stack',
        description: 'CRUD resource Filament (dosen, mentor, lowongan, logbook), relasi model HasManyThrough Mitra, serta antarmuka Blade untuk alur magang JTI Polinema.',
      },
      images: [],
    },
    {
      id: '05',
      title: 'KedaiKopi POS & Inventory',
      category: 'desktop',
      year: 'Dec 2025',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/KedaiKopiApp-CakBudibud',
      live: '',
      tech: ['Java 17', 'PostgreSQL', 'HikariCP', 'JFreeChart', 'Apache POI'],
      en: {
        subtitle: 'Desktop POS and inventory, single-owner build',
        description: 'Point-of-sale system (v2.0) with role-based access, automatic stock updates, 58mm receipt printing, Excel export, and chart analytics.',
      },
      idLang: {
        subtitle: 'POS dan inventori desktop, dikerjakan sendiri',
        description: 'Sistem kasir (v2.0) dengan akses berbasis peran, pembaruan stok otomatis, cetak struk 58mm, ekspor Excel, dan analitik grafik.',
      },
      images: [],
    },
    {
      id: '06',
      title: 'NCS Lab Website',
      category: 'web',
      year: 'Dec 2025',
      status: { en: 'Completed', id: 'Selesai' },
      github: 'https://github.com/athfizh/PBL-Lab-NCS',
      live: '',
      tech: ['PHP', 'PostgreSQL', 'Bootstrap'],
      en: {
        subtitle: 'Laboratory website, Project-Based Learning',
        description: 'Website for the Network and Cyber Security Lab, built to share research and teaching material as part of a semester project.',
      },
      idLang: {
        subtitle: 'Website laboratorium, Pembelajaran Berbasis Proyek',
        description: 'Website Laboratorium Network and Cyber Security untuk berbagi riset dan materi ajar sebagai bagian dari proyek semester.',
      },
      images: [
        {
          src: '/src/assets/experiences/PBL Semester 3.webp',
          caption: {
            en: 'NCS Lab website team, PBL semester 3',
            id: 'Tim website Lab NCS, PBL semester 3',
          },
        },
      ],
    },
  ],

  inProgress: [],

  capabilities: [
    {
      key: 'pm',
      area: { en: 'PM Competencies', id: 'Kompetensi PM' },
      items: [
        'Project Planning', 'Scope Management', 'Stakeholder Management',
        'Risk & Issue Tracking', 'Document Control (SOP)', 'Meeting Facilitation',
        'Status Reporting', 'Quality Gates & Acceptance', 'Test & Release Coordination',
        'Requirements Gathering', 'Team Leadership',
      ],
    },
    {
      key: 'tools',
      area: { en: 'PM Tools', id: 'Alat PM' },
      items: [
        'Google Workspace', 'Notion', 'Trello', 'GitHub Projects',
        'Spreadsheet trackers', 'Jira (learning)', 'Asana (learning)',
      ],
    },
    {
      key: 'technical',
      area: { en: 'Technical Literacy', id: 'Literasi Teknis' },
      items: [
        'React', 'TypeScript', 'Tailwind CSS', 'Vite', 'JavaScript',
        'Laravel', 'PHP', 'Filament', 'Blade', 'MySQL', 'PostgreSQL', 'SQLite', 'Supabase',
        'Flutter', 'Dart', 'Java', 'Python',
        'TensorFlow Lite', 'OpenCV', 'scikit-learn',
        'Firebase', 'Docker Compose', 'GitHub Actions', 'Vitest', 'Git',
      ],
    },
  ],

  // Ordered newest first, planned at bottom
  certifications: [
    {
      title: 'Engineer AI Agents with Agent Development Kit (ADK)',
      issuer: 'Google',
      year: 'Aug 2026',
      status: 'done',
      credentialId: '76b9b08e-e3a7-4240-9b8d-f41fbd46f87d',
      verify: 'https://www.credly.com/badges/76b9b08e-e3a7-4240-9b8d-f41fbd46f87d',
    },
    {
      title: 'Create Your First Gemini Enterprise Application',
      issuer: 'Google',
      year: 'Aug 2026',
      status: 'done',
      credentialId: '8005855d-3b45-4418-998b-543c8cf8e883',
      verify: 'https://www.credly.com/badges/8005855d-3b45-4418-998b-543c8cf8e883',
    },
    {
      title: 'Building LLM Applications With Prompt Engineering',
      issuer: 'NVIDIA',
      year: 'Nov 2025',
      status: 'done',
      credentialId: 'g-2IIRd1RO6ZWcYuaAXLtA',
      verify: 'https://learn.nvidia.com/certificates?id=g:2IRD18O6ZWCYuaAxL1A',
    },
    {
      title: 'Intensive Camp UI/UX Design',
      issuer: 'Special Skill Indonesia',
      year: 'Oct 2025',
      status: 'done',
      credentialId: 'SSB27B029',
      verify: 'https://specialskill.id/sertifikat',
    },
    {
      title: 'Machine Learning Bootcamp & Intensive Camp',
      issuer: 'Special Skill Indonesia',
      year: 'Sep 2025',
      status: 'done',
      credentialId: 'SSB2SP101 / SPECIAL/342b36/10092025/0043',
      verify: 'https://specialskill.id/sertifikat',
    },
    {
      title: 'Belajar Dasar Pemrograman Web',
      issuer: 'Dicoding Indonesia',
      year: 'Dec 2024',
      status: 'done',
      credentialId: 'KEXL7E3ERXG2',
      verify: 'https://dicoding.com/certificates/KEXL7E3ERXG2',
    },
    {
      title: 'Google Project Management Certificate',
      issuer: 'Google',
      year: 'Planned',
      status: 'planned',
      credentialId: '',
      verify: '',
    },
  ],

  // Ordered newest first
  awards: [
    {
      event: 'INTERKOM 2026',
      issuer: 'HMTI Polinema',
      date: { en: 'Jun 2026', id: 'Jun 2026' },
      en: {
        title: '2nd Place, English Speech',
        description: 'Second place in English Speech, judged on argument structure, delivery, and critical reasoning.',
      },
      idLang: {
        title: 'Juara 2, Pidato Bahasa Inggris',
        description: 'Juara 2 Pidato Bahasa Inggris, dinilai dari struktur argumen, penyampaian, dan penalaran kritis.',
      },
      images: [
        {
          src: '/src/assets/awards/Awarding Juara 2 Internal Competition Speech 2026.webp',
          caption: {
            en: '2nd Place, English Speech, INTERKOM 2026',
            id: 'Juara 2 Pidato Bahasa Inggris, INTERKOM 2026',
          },
        },
      ],
    },
    {
      event: 'INTERKOM 2025',
      issuer: 'HMTI Polinema',
      date: { en: 'Dec 2025', id: 'Des 2025' },
      en: {
        title: '3rd Place, Smart City',
        description: 'Third place in Smart City for SehatSync, a health referral concept with QR data transfer, UU PDP compliance, and SATUSEHAT interoperability.',
      },
      idLang: {
        title: 'Juara 3, Smart City',
        description: 'Juara 3 kategori Smart City untuk SehatSync, konsep rujukan kesehatan dengan transfer data QR, kepatuhan UU PDP, dan interoperabilitas SATUSEHAT.',
      },
      images: [
        {
          src: '/src/assets/awards/Awarding Juara 3 Internal Competition Smart City 2025.webp',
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
    { name: { en: 'English', id: 'Bahasa Inggris' }, level: { en: 'Professional working proficiency', id: 'Kemampuan kerja profesional' } },
  ],
};
