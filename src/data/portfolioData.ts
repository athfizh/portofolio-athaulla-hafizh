import type { PortfolioData } from '../types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Athaulla Hafizh',
    email: 'athaullahafizh@gmail.com',
    resumes: [
      {
        id: 'pm',
        title: { en: 'Project Coordinator / PM / PMO', id: 'Project Coordinator / PM / PMO' },
        subtitle: {
          en: 'Program delivery, stage gates, risk tracking & quality assurance',
          id: 'Koordinasi program, stage gate, pelacakan risiko & kontrol mutu',
        },
        url: 'https://drive.google.com/drive/folders/1ft_MKz0NeeUvh3rrYbGMeg_AlJ7kO4LI?usp=sharing',
        languagesLabel: { en: 'EN & ID PDFs', id: 'PDF EN & ID' },
      },
      {
        id: 'frontend',
        title: { en: 'Frontend Developer', id: 'Frontend Developer' },
        subtitle: {
          en: 'React, TypeScript, Tailwind CSS, Flutter & accessible UI systems',
          id: 'React, TypeScript, Tailwind CSS, Flutter & sistem antarmuka',
        },
        url: 'https://drive.google.com/drive/folders/1e_3aM_50YR-QqDtBSKhH_29b_ukd0TjU?usp=sharing',
        languagesLabel: { en: 'EN & ID PDFs', id: 'PDF EN & ID' },
      },
      {
        id: 'fullstack',
        title: { en: 'Full-Stack Developer', id: 'Full-Stack Developer' },
        subtitle: {
          en: 'Laravel, Filament, React, TypeScript, PostgreSQL & Docker',
          id: 'Laravel, Filament, React, TypeScript, PostgreSQL & Docker',
        },
        url: 'https://drive.google.com/drive/folders/17xKruR68uqnUq9LIc_KdseeGmMGYw9SS?usp=sharing',
        languagesLabel: { en: 'EN & ID PDFs', id: 'PDF EN & ID' },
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
        contactHeading: 'Available for Project Coordinator, Frontend, and Full-Stack internship roles.',
        contactTagline: 'Onsite, hybrid, or remote.',
      },
      actions: {
        cv: 'Download CV',
        copyEmail: 'Copy Email',
        preview: 'Preview',
        verify: 'Verify',
        viewLive: 'View Live',
        viewCode: 'GitHub',
        expandCase: 'Read breakdown',
        collapseCase: 'Hide breakdown',
        expandAll: 'Expand all',
        collapseAll: 'Collapse all',
        cmdPlaceholder: 'Type a command or search a section',
        noCmdResults: 'No matching commands.',
        cvModalTitle: 'Select CV Track',
        cvModalSubtitle: 'Choose a role track to open its Google Drive folder (EN & ID PDFs available inside).',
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
        contactHeading: 'Terbuka untuk posisi magang Project Coordinator, Frontend, dan Full-Stack.',
        contactTagline: 'Onsite, hybrid, atau remote.',
      },
      actions: {
        cv: 'Unduh CV',
        copyEmail: 'Salin Email',
        preview: 'Lihat Foto',
        verify: 'Verifikasi',
        viewLive: 'Buka Situs',
        viewCode: 'GitHub',
        expandCase: 'Lihat detail',
        collapseCase: 'Tutup detail',
        expandAll: 'Buka semua',
        collapseAll: 'Tutup semua',
        cmdPlaceholder: 'Ketik perintah atau cari bagian',
        noCmdResults: 'Perintah tidak ditemukan.',
        cvModalTitle: 'Pilih Versi CV',
        cvModalSubtitle: 'Pilih fokus peran untuk membuka folder Google Drive (tersedia PDF versi EN & ID).',
      },
    },
  },

  about: {
    philosophy: 'Wong Liyo Ngerti Opo.',
    en: {
      bio: [
        'Informatics Engineering undergraduate at Politeknik Negeri Malang working across engineering delivery and team coordination. Writing production code keeps my project schedules realistic, while structured planning keeps team releases predictable.',
        'My day-to-day focus spans frontend interfaces, full-stack Laravel and Flutter builds, automated test gates, and clear handoff documentation.',
      ],
      philosophyTranslation: 'A Javanese proverb about staying humble and keeping focus.',
      currentFocus: [
        'Publishing operational PM templates (WBS, risk register, quality gates)',
        'Completing the Google Project Management Certificate',
        'Available for PM, Frontend, or Full-Stack internships',
      ],
      education: {
        degree: 'D-IV Informatics Engineering (Applied Bachelor)',
        institution: 'Politeknik Negeri Malang (Polinema)',
        gpa: '3.85 / 4.00',
        period: 'Aug 2024 to Present',
      },
    },
    id: {
      bio: [
        'Mahasiswa Teknik Informatika Politeknik Negeri Malang yang bekerja di persimpangan koordinasi proyek dan rekayasa perangkat lunak. Menulis kode produksi membantu saya menyusun jadwal kerja yang realistis, sementara perencanaan terstruktur menjaga rilis tim tetap terarah.',
        'Fokus harian saya mencakup antarmuka frontend, pengembangan full-stack Laravel dan Flutter, pengujian otomatis, serta dokumentasi serah terima yang rapi.',
      ],
      philosophyTranslation: 'Pepatah Jawa tentang rendah hati dan menjaga fokus.',
      currentFocus: [
        'Menerbitkan template PM (WBS, risk register, quality gate)',
        'Menyelesaikan Google Project Management Certificate',
        'Terbuka untuk magang PM, Frontend, atau Full-Stack',
      ],
      education: {
        degree: 'D-IV Teknik Informatika (Sarjana Terapan)',
        institution: 'Politeknik Negeri Malang (Polinema)',
        gpa: '3,85 / 4,00',
        period: 'Agu 2024 - Sekarang',
      },
    },
  },

  impact: {
    en: [
      { value: '6', label: 'Projects delivered' },
      { value: '6', label: 'Certifications' },
      { value: '2', label: 'Competition awards' },
      { value: '3.85', label: 'GPA / 4.00' },
    ],
    id: [
      { value: '6', label: 'Proyek diselesaikan' },
      { value: '6', label: 'Sertifikasi' },
      { value: '2', label: 'Penghargaan kompetisi' },
      { value: '3,85', label: 'IPK / 4,00' },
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
      category: { en: 'Leadership & Governance', id: 'Kepemimpinan & Tata Kelola' },
      period: { en: 'Feb 2026 to Present', id: 'Feb 2026 - Sekarang' },
      en: {
        role: 'Chairman',
        organization: 'Student Association of Information Technology (HMTI) - Polinema',
        description: 'Lead executive oversight across 5 departments, 60+ active members, and an annual cabinet portfolio of 10 programs and 30+ agendas.',
        highlights: [
          'Manage budget alignment across three funding channels: campus DIPA, reserve fund, and self-funded initiatives.',
          'Represent the student association across department leadership, class delegates, partner communities (WRI, ITDEC), and alumni.',
          'Cleared proposal approvals for all 10 annual programs; early-cycle events have shipped while closing evaluations continue.',
        ],
      },
      idLang: {
        role: 'Ketua Umum',
        organization: 'Himpunan Mahasiswa Teknologi Informasi (HMTI) - Polinema',
        description: 'Memimpin tata kelola eksekutif atas 5 departemen, 60+ pengurus aktif, serta portofolio kerja tahunan berisi 10 program dan 30+ agenda.',
        highlights: [
          'Mengelola alokasi anggaran lintas tiga sumber pendanaan: DIPA kampus, dana abadi, dan swadana.',
          'Menjembatani koordinasi antara pimpinan jurusan, delegasi kelas, komunitas mitra (WRI, ITDEC), dan demisioner.',
          'Menuntaskan persetujuan proposal untuk seluruh 10 program tahunan; program siklus awal terlaksana dan evaluasi akhir berjalan.',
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
      category: { en: 'Full-Stack Delivery', id: 'Pengembangan Full-Stack' },
      period: { en: 'Aug 2026', id: 'Agu 2026' },
      en: {
        role: 'Full-Stack Developer',
        organization: 'Tulusbesar Village Information System (KKN)',
        description: 'Collaborated in a student engineering squad during a 1-month community service sprint with village officials to digitize public records.',
        highlights: [
          'Translated physical village office workflows directly with local staff into scoped admin modules.',
          'Shipped core back-office modules inside a shared team repository straight to production.',
        ],
      },
      idLang: {
        role: 'Pengembang Full-Stack',
        organization: 'Sistem Informasi Desa Tulusbesar (KKN)',
        description: 'Berkolaborasi dalam tim pengembang mahasiswa selama KKN 1 bulan bersama perangkat desa untuk mendigitalkan layanan administrasi publik.',
        highlights: [
          'Menerjemahkan alur kerja administrasi desa langsung bersama perangkat setempat menjadi modul sistem yang terukur.',
          'Mengirimkan modul inti panel admin di repositori tim bersama hingga rilis produksi.',
        ],
      },
      images: [],
    },
    {
      id: 'exp-4',
      category: { en: 'Team Engineering', id: 'Kolaborasi Tim' },
      period: { en: 'Jun 2026', id: 'Jun 2026' },
      en: {
        role: 'Full-Stack Developer',
        organization: 'MAGANGIN Internship Platform',
        description: 'Contributed full-stack Laravel modules inside a multi-developer team repository serving JTI Polinema internship operations.',
        highlights: [
          'Owned database relationship updates and role-scoped access guards for academic and industry mentors.',
          'Maintained clean pull-request integration with frontend Blade templates and shared migrations.',
        ],
      },
      idLang: {
        role: 'Pengembang Full-Stack',
        organization: 'Platform Magang MAGANGIN',
        description: 'Berkontribusi membangun modul full-stack Laravel di repositori tim untuk mendukung pengelolaan magang mahasiswa JTI Polinema.',
        highlights: [
          'Menangani pembaruan relasi model database dan pembatasan hak akses bagi dosen pembimbing serta mentor mitra.',
          'Menjaga integrasi pull request yang rapi antara template Blade dan migrasi skema tim.',
        ],
      },
      images: [],
    },
    {
      id: 'exp-5',
      category: { en: 'Product Research', id: 'Riset Produk' },
      period: { en: 'Dec 2025', id: 'Des 2025' },
      en: {
        role: 'Project Researcher',
        organization: 'SehatSync Health Referral Initiative',
        description: 'Conducted regional clinic bottleneck research in Kabupaten Malang and led technical architecture framing for INTERKOM 2025.',
        highlights: [
          'Identified manual paper referral delays between primary health clinics and hospitals.',
          'Authored the architecture pitch and presented the solution to academic judges.',
        ],
      },
      idLang: {
        role: 'Peneliti Proyek',
        organization: 'Inisiatif Rujukan SehatSync',
        description: 'Melakukan riset hambatan rujukan faskes di Kabupaten Malang dan memimpin perumusan arsitektur solusi untuk ajang INTERKOM 2025.',
        highlights: [
          'Memetakan titik tunda berkas rujukan manual antara fasilitas kesehatan tingkat pertama dan rumah sakit.',
          'Menyusun materi arsitektur serta mempresentasikan solusi di hadapan dewan juri.',
        ],
      },
      images: [],
    },
    {
      id: 'exp-2',
      category: { en: 'Event Coordination', id: 'Koordinasi Acara' },
      period: { en: 'Aug 2022 to Jan 2024', id: 'Agu 2022 - Jan 2024' },
      en: {
        role: 'Event Project Lead',
        organization: 'OSIS SMA Negeri 1 Malang',
        description: 'Directed student event execution and served as operational liaison with school administration.',
        highlights: [
          'Led "KTS Sinau Nang Desa 2022" as Event Executive Chairman from budgeting to on-site wrap-up.',
          'Cleared venue, safety, and scheduling approvals between student committees and school leadership.',
        ],
      },
      idLang: {
        role: 'Ketua Pelaksana Acara',
        organization: 'OSIS SMA Negeri 1 Malang',
        description: 'Mengawal eksekusi kegiatan siswa serta menjadi penghubung operasional antara panitia dan pimpinan sekolah.',
        highlights: [
          'Memimpin "KTS Sinau Nang Desa 2022" sebagai Ketua Pelaksana dari penyusunan anggaran hingga penutupan lapangan.',
          'Menyelesaikan perizinan lokasi, jadwal, dan logistik antara panitia siswa dan pihak sekolah.',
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
      role: { en: 'Process Designer', id: 'Perancang Alur Kerja' },
      focus: ['Stage gates', 'Document SOP', 'Tracker design'],
      link: '',
      diagram: {
        label: { en: 'Stage-Gate Delivery Flow', id: 'Alur Stage Gate Eksekusi' },
        nodes: [
          { title: { en: '01 Proposal Gate', id: '01 Gate Proposal' }, detail: { en: 'SOP & scope sign-off', id: 'SOP & pengesahan' } },
          { title: { en: '02 Shared Tracker', id: '02 Tracker Tunggal' }, detail: { en: 'Rakor 1-3 + evidence', id: 'Rakor 1-3 + bukti' }, highlight: true },
          { title: { en: '03 Execution', id: '03 Pelaksanaan' }, detail: { en: 'DIPA / reserve / self', id: 'DIPA / abadi / swadana' } },
          { title: { en: '04 LPJ Sign-Off', id: '04 Evaluasi LPJ' }, detail: { en: 'Sharing 1-2 archive', id: 'Arsip Sharing 1-2' } },
        ],
      },
      en: {
        title: 'Building a Delivery Process from Scratch',
        summary: 'Replaced scattered group-chat status updates with an evidence-backed proposal-to-LPJ stage gate.',
        outcomeHighlight: '10 programs tracked in 1 sheet',
        context: 'Without a central source of truth, proposals, letters, and reports moved across fragmented chats, making status checks slow and error-prone.',
        scope: 'Standardized workflow, document templates, and review cadence across 5 departments.',
        approach: [
          'Split execution into three gated checkpoints: proposal sign-off, event execution, and evaluation report (LPJ).',
          'Replaced verbal progress updates with mandatory written evidence inside one shared monitoring sheet.',
          'Locked a fixed governance cadence: three planning alignments (scope/dates) and two progress retrospectives.',
        ],
        risks: [
          'DIPA disbursement lag mitigated by sequencing early-cycle self-funded timelines ahead of campus grants.',
          'Format rejections prevented via standardized proposal, letter, and evaluation templates.',
        ],
        artifacts: [
          'Proposal-to-LPJ stage-gate checklist',
          'Unified monitoring tracker & document SOP',
        ],
        results: [
          '100% of annual program proposals signed off without lost files.',
          'Bottlenecks surface weekly in one tracker instead of manual chat follow-ups.',
        ],
      },
      idLang: {
        title: 'Membangun Alur Eksekusi Program dari Nol',
        summary: 'Mengganti laporan progres yang tersebar di banyak chat menjadi stage gate berbasis bukti dari proposal hingga LPJ.',
        outcomeHighlight: '10 program dalam 1 tracker',
        context: 'Tanpa pusat data tunggal, proposal, surat, dan laporan sebelumnya berpindah antar chat terpisah sehingga pengecekan status lambat dan rawan terlewat.',
        scope: 'Alur kerja baku, template dokumen, dan ritme evaluasi lintas 5 departemen.',
        approach: [
          'Membagi eksekusi menjadi tiga tahap berurutan: persetujuan proposal, pelaksanaan, dan laporan pertanggungjawaban (LPJ).',
          'Mengganti laporan lisan dengan bukti tertulis wajib di satu spreadsheet tracker terpusat.',
          'Menetapkan ritme tata kelola tetap: Rakor 1-3 (cakupan & jadwal) dan Sharing 1-2 (evaluasi progres).',
        ],
        risks: [
          'Keterlambatan pencairan DIPA dimitigasi dengan memajukan jadwal program swadana di siklus awal.',
          'Revisi format berulang dicegah lewat SOP dokumen dan template baku sejak hari pertama.',
        ],
        artifacts: [
          'Checklist stage gate proposal hingga LPJ',
          'Tracker pemantauan terpusat & SOP dokumen',
        ],
        results: [
          'Seluruh proposal program tahunan disetujui tanpa berkas tercecer.',
          'Hambatan tiap divisi terdeteksi lebih cepat di satu tabel kontrol.',
        ],
      },
    },
    {
      id: 'cs-5',
      slug: 'portfolio-react-architecture',
      category: 'engineering',
      period: { en: 'Dec 2026', id: 'Des 2026' },
      role: { en: 'Frontend Architect', id: 'Arsitek Frontend' },
      focus: ['React 18 + TS', 'SHA-256 CSP', 'Vitest CI'],
      link: 'https://github.com/athfizh/portofolio-athaulla-hafizh',
      diagram: {
        label: { en: 'Frontend & CI Pipeline', id: 'Arsitektur Frontend & CI' },
        nodes: [
          { title: { en: 'React 18 + TS', id: 'React 18 + TS' }, detail: { en: 'Strict dual tsconfig', id: 'Dual tsconfig ketat' } },
          { title: { en: 'AppContext UI', id: 'AppContext UI' }, detail: { en: 'EN/ID, URL sync, trap', id: 'EN/ID, URL, focus trap' }, highlight: true },
          { title: { en: 'Vite CSP Plugin', id: 'Plugin Vite CSP' }, detail: { en: 'SHA-256 + Q96 WebP', id: 'SHA-256 + WebP Q96' } },
          { title: { en: 'GitHub Actions', id: 'GitHub Actions' }, detail: { en: 'Lint, 22 tests, Pages', id: 'Lint, 22 tes, Pages' } },
        ],
      },
      en: {
        title: 'Re-architecting the Portfolio in React, TypeScript & CI',
        summary: 'Migrated innerHTML DOM mutations to typed React 18 architecture with CSP hashing, HD WebP, and CI gates.',
        outcomeHighlight: '22 tests passing · 50.8% lighter hero',
        context: 'The initial vanilla script rebuilt entire DOM trees with raw innerHTML on every language toggle and shipped without type safety or automated tests.',
        scope: 'Strict TypeScript architecture, accessible dialog/filter UX, asset optimization, and GitHub Actions deployment.',
        approach: [
          'Separated strict tsconfig.json (app) and tsconfig.node.json (Vite tooling) over shared React Context state.',
          'Authored a Vite build plugin that hashes inline JSON-LD into a strict SHA-256 Content-Security-Policy meta tag.',
          'Converted raw assets to Q92/Q96 HD WebP and enforced ESLint (jsx-a11y, react-hooks) plus Vitest before Pages deploy.',
        ],
        risks: [
          'GitHub Pages subpath (/portofolio-athaulla-hafizh/) mismatches caught via Vite base path resolution helper.',
          'Modal keyboard focus leaks solved via a shared Tab focus-trap and safe trigger restoration utility.',
        ],
        artifacts: [
          'Modular React 18 + strict TypeScript source',
          '22 Vitest checks + automated GitHub Actions pipeline',
        ],
        results: [
          'Zero lint errors, strict tsc pass, and 22/22 UI/data assertions green on every push.',
          'Hero portrait dropped from 242.9 KB to 119.5 KB at Q96 HD WebP.',
        ],
      },
      idLang: {
        title: 'Merancang Ulang Portofolio dengan React, TypeScript & CI',
        summary: 'Memigrasikan mutasi DOM innerHTML ke arsitektur React 18 bertipe ketat, CSP SHA-256, WebP HD, dan pipeline CI.',
        outcomeHighlight: '22 tes lulus · foto 50,8% lebih ringan',
        context: 'Versi vanilla JS sebelumnya merender ulang blok HTML mentah saat ganti bahasa dan belum memiliki type checking maupun tes otomatis.',
        scope: 'Arsitektur TypeScript ketat, UX dialog/filter aksesibel, optimasi aset, dan deploy otomatis ke GitHub Pages.',
        approach: [
          'Memisahkan tsconfig.json (aplikasi) dan tsconfig.node.json (tooling Vite) di atas state React Context terpusat.',
          'Membuat plugin Vite yang menghitung hash SHA-256 JSON-LD ke meta tag Content-Security-Policy ketat.',
          'Mengonversi foto ke WebP HD Q92/Q96 serta mewajibkan ESLint (jsx-a11y, react-hooks) dan Vitest sebelum rilis.',
        ],
        risks: [
          'Kegagalan path aset di subpath GitHub Pages dicegah lewat helper resolusi base path Vite.',
          'Kebocoran fokus keyboard pada modal ditangani lewat utilitas focus-trap Tab dan pemulihan fokus aman.',
        ],
        artifacts: [
          'Codebase modular React 18 + TypeScript ketat',
          '22 tes Vitest + workflow CI/CD GitHub Actions',
        ],
        results: [
          'Nol warning linter, lolos tsc ketat, dan 22/22 tes otomatis hijau pada setiap push.',
          'Ukuran foto profil turun dari 242,9 KB menjadi 119,5 KB pada kualitas HD WebP Q96.',
        ],
      },
    },
    {
      id: 'cs-4',
      slug: 'quality-gate',
      category: 'engineering',
      period: { en: 'Aug 2026 to Dec 2026', id: 'Agu 2026 - Des 2026' },
      role: { en: 'Quality Gate Owner', id: 'Penanggung Jawab Quality Gate' },
      focus: ['Unit/Widget/Integration', 'Fake Repos', 'GitHub Actions'],
      link: 'https://github.com/athfizh/244107020030-mobile-course',
      diagram: {
        label: { en: 'Offline Quality Gate Architecture', id: 'Arsitektur Quality Gate Offline' },
        nodes: [
          { title: { en: 'Flutter UI', id: 'UI Flutter' }, detail: { en: 'Forms + Riverpod state', id: 'Form + state Riverpod' } },
          { title: { en: 'Repo Contract', id: 'Kontrak Repo' }, detail: { en: 'Abstract data layer', id: 'Abstraksi sumber data' } },
          { title: { en: 'Fake Repos', id: 'Fake Repository' }, detail: { en: '65 tests in ~2s offline', id: '65 tes ~2 detik offline' }, highlight: true },
          { title: { en: 'CI Release Gate', id: 'Gate Rilis CI' }, detail: { en: 'Analyze -> APK / AAB', id: 'Analyze -> APK / AAB' } },
        ],
      },
      en: {
        title: 'Designing a 2-Second Offline CI Quality Gate for Flutter',
        summary: 'Built a three-layer automated test suite with fake repositories so regressions fail CI before demo builds.',
        outcomeHighlight: '65 tests · 67.52% coverage',
        context: 'Manual visual checks across an 8-module Flutter course could not catch silent regressions like broken auth or form validation before demos.',
        scope: 'Automated unit, widget, and integration tests plus release APK/AAB pipeline checks.',
        approach: [
          'Swapped live network and SQLite dependencies for deterministic fake repositories so suites finish offline in ~2 seconds.',
          'Structured coverage by risk: unit tests on validators/pagination, widget tests on forms, and end-to-end auth integration.',
          'Gated merges in GitHub Actions on flutter analyze, format verification, and test exit codes.',
        ],
        risks: [
          'Avoided vanity coverage by testing observable user validation states rather than internal widget tree details.',
          'Eliminated flaky network CI runs by isolating external APIs at repository interfaces.',
        ],
        artifacts: [
          '3-layer test suite (65 assertions)',
          'CI workflow gating APK & AAB build artifacts',
        ],
        results: [
          '65 automated tests passing at 67.52% measured coverage.',
          'Zero broken demo builds shipped across all 8 weekly milestones.',
        ],
      },
      idLang: {
        title: 'Merancang Quality Gate Offline 2 Detik untuk Flutter',
        summary: 'Membangun suite tes 3 lapis berbasis fake repository agar regresi langsung tertahan di CI sebelum build demo.',
        outcomeHighlight: '65 tes · cakupan 67,52%',
        context: 'Pengecekan manual pada 8 proyek mingguan Flutter tidak cukup untuk mendeteksi regresi seperti alur login atau validasi form yang rusak.',
        scope: 'Unit, widget, dan integration test otomatis beserta pengecekan pipeline rilis APK/AAB.',
        approach: [
          'Mengganti dependensi jaringan dan SQLite dengan fake repository deterministik agar seluruh tes selesai offline dalam ~2 detik.',
          'Memetakan tes sesuai risiko: unit test untuk validasi/paginasi, widget test untuk form, dan integrasi dari login ke penyimpanan.',
          'Mewajibkan flutter analyze, cek format, dan test di GitHub Actions sebelum merge.',
        ],
        risks: [
          'Menghindari tes kosmetik dengan menguji perilaku validasi yang tampak bagi pengguna, bukan struktur UI yang rapuh.',
          'Menghilangkan kegagalan CI acak akibat ketergantungan jaringan eksternal.',
        ],
        artifacts: [
          'Suite tes 3 lapis (65 kasus uji)',
          'Workflow CI penjaga artefak rilis APK & AAB',
        ],
        results: [
          '65 tes otomatis lulus dengan cakupan terukur 67,52%.',
          'Seluruh 8 proyek mingguan dan build rilis APK/AAB lolos tanpa regresi saat demo.',
        ],
      },
    },
    {
      id: 'cs-2',
      slug: 'tulusbesar-village-system',
      category: 'engineering',
      period: { en: 'Aug 2026', id: 'Agu 2026' },
      role: { en: 'Backend & Infra Lead', id: 'Pengembang Backend & Docker' },
      focus: ['Laravel + Filament', 'Schema Normalization', 'Docker Compose'],
      link: 'https://tulusbesar.com/',
      diagram: {
        label: { en: 'System & Deployment Architecture', id: 'Arsitektur Sistem & Deployment' },
        nodes: [
          { title: { en: 'Staff & OAuth', id: 'Perangkat & OAuth' }, detail: { en: 'Google sign-in + map', id: 'Login Google + peta' } },
          { title: { en: 'Laravel Core', id: 'Core Laravel' }, detail: { en: '13 Filament resources', id: '13 resource Filament' }, highlight: true },
          { title: { en: '3 Services', id: '3 Service Backend' }, detail: { en: 'DOCX, QR, PDF, Sheets', id: 'DOCX, QR, PDF, Sheets' } },
          { title: { en: 'Docker Host', id: 'Container Docker' }, detail: { en: 'MySQL -> tulusbesar.com', id: 'MySQL -> tulusbesar.com' } },
        ],
      },
      en: {
        title: 'Shipping Tulusbesar Village System in a 30-Day Window',
        summary: 'Normalized paper village ledgers into 13 Filament resources and containerized releases with Docker Compose.',
        outcomeHighlight: 'Live at tulusbesar.com in 30 days',
        context: 'Paper archives, map coordinates, and letter formats arrived piecemeal during a fixed one-month community service window.',
        scope: 'Database schema normalization, admin CRUD resources, automated letter export services, and container parity.',
        approach: [
          'Modeled 13 Filament admin resources and 3 dedicated backend services (DOCX export, Google Sheets sync, population sync).',
          'Embedded coordinate map picking and Google OAuth directly inside the staff dashboard to cut manual data entry.',
          'Packaged PHP/Laravel runtime in Docker Compose so staging builds behaved identically to the production host.',
        ],
        risks: [
          'Inconsistent field names in physical ledgers resolved early by locking relational schema validations.',
          'Environment drift between contributor laptops and server avoided with reproducible Dockerfiles.',
        ],
        artifacts: [
          '13 Filament resources & 3 export/sync services',
          'Dockerfile & Docker Compose production recipe',
        ],
        results: [
          'Launched on schedule and actively operated at tulusbesar.com.',
          'Village staff generate verified QR, PDF, and DOCX letters directly from stored records.',
        ],
      },
      idLang: {
        title: 'Merilis Sistem Desa Tulusbesar dalam 30 Hari',
        summary: 'Menormalisasi arsip kertas menjadi 13 resource Filament dan mengemas deployment lewat Docker Compose.',
        outcomeHighlight: 'Live di tulusbesar.com dalam 30 hari',
        context: 'Arsip fisik desa, data peta wilayah, dan template surat masuk bertahap selama masa KKN yang dibatasi tepat satu bulan.',
        scope: 'Normalisasi skema basis data, modul admin CRUD, service pembuatan surat otomatis, dan paritas server.',
        approach: [
          'Membangun 13 resource admin Filament serta 3 service terpisah (generator DOCX, sinkronisasi Google Sheets, dan sinkronisasi penduduk).',
          'Menyatukan input koordinat peta dan login Google di satu dashboard agar perangkat tidak perlu input ulang.',
          'Mengemas aplikasi dengan Docker Compose supaya lingkungan lokal pengembang sama persis dengan server produksi.',
        ],
        risks: [
          'Ketidakseragaman format buku catatan fisik ditangani sejak awal dengan aturan validasi skema relasional.',
          'Perbedaan versi PHP/ekstensi antar laptop tim dieliminasi memakai Dockerfile terpadu.',
        ],
        artifacts: [
          '13 resource Filament & 3 service otomasi',
          'Konfigurasi Dockerfile & Docker Compose produksi',
        ],
        results: [
          'Rilis tepat waktu dan beroperasi langsung di tulusbesar.com.',
          'Perangkat desa dapat mencetak surat QR, PDF, dan DOCX resmi langsung dari basis data.',
        ],
      },
    },
    {
      id: 'cs-3',
      slug: 'sehatsync',
      category: 'coordination',
      period: { en: 'Dec 2025', id: 'Des 2025' },
      role: { en: 'Architecture & Compliance Lead', id: 'Lead Arsitektur & Kepatuhan' },
      focus: ['UU PDP Mapping', 'SATUSEHAT Standard', 'Risk Sequencing'],
      link: '',
      diagram: {
        label: { en: 'Compliance-First Referral Flow', id: 'Alur Rujukan Berbasis Kepatuhan' },
        nodes: [
          { title: { en: 'Primary Clinic', id: 'Faskes Awal' }, detail: { en: 'Patient intake & triage', id: 'Data pasien & triase' } },
          { title: { en: 'UU PDP Audit', id: 'Audit UU PDP' }, detail: { en: 'Consent & field privacy', id: 'Persetujuan & privasi' }, highlight: true },
          { title: { en: 'SATUSEHAT Map', id: 'Skema SATUSEHAT' }, detail: { en: 'Interop payload alignment', id: 'Standar payload medis' } },
          { title: { en: 'QR Handoff', id: 'Transfer QR' }, detail: { en: 'Hospital intake ready', id: 'Siap diterima RS' } },
        ],
      },
      en: {
        title: 'SehatSync: Compliance-First Referral Design',
        summary: 'Sequenced regulatory mapping (UU PDP & SATUSEHAT) ahead of UI prototyping to clear a fixed competition deadline.',
        outcomeHighlight: '3rd Place · Smart City INTERKOM',
        context: 'Designing a healthcare referral concept under a fixed hackathon timeline risked building flashy UI on top of invalid patient-privacy assumptions.',
        scope: 'Patient referral data schema, UU PDP consent rules, SATUSEHAT alignment, and QR handoff prototype.',
        approach: [
          'Audited required patient referral attributes against Indonesia UU PDP data-protection rules before sketching screens.',
          'Aligned referral payload fields with SATUSEHAT interoperability conventions so clinic-to-hospital handoffs stay portable.',
          'Sequenced milestones strictly by risk: compliance matrix first, QR handoff flow second, jury pitch deck last.',
        ],
        risks: [
          'Production SATUSEHAT sandbox credentials unavailable during competition; mitigated by clearly separating verified schema specs from live API assumptions.',
          'Zero timeline buffer handled by locking scope to core emergency referral handoff only.',
        ],
        artifacts: [
          'UU PDP & SATUSEHAT field compliance matrix',
          'QR referral flow & interactive prototype',
        ],
        results: [
          'Awarded 3rd Place in Smart City at INTERKOM 2025.',
        ],
      },
      idLang: {
        title: 'SehatSync: Desain Rujukan Berbasis Kepatuhan',
        summary: 'Memprioritaskan pemetaan regulasi UU PDP dan SATUSEHAT sebelum membuat prototipe UI di tenggat kompetisi ketat.',
        outcomeHighlight: 'Juara 3 · Smart City INTERKOM',
        context: 'Merancang konsep rujukan pasien dalam tenggat lomba singkat berisiko menghasilkan UI menarik tetapi melanggar aturan privasi data medis.',
        scope: 'Skema data rujukan pasien, aturan persetujuan UU PDP, keselarasan SATUSEHAT, dan alur prototipe QR.',
        approach: [
          'Memeriksa setiap atribut data pasien terhadap ketentuan perlindungan data UU PDP sebelum merancang layar aplikasi.',
          'Menyelaraskan struktur payload dengan standar interoperabilitas SATUSEHAT agar data portabel antar faskes.',
          'Mengurutkan kerja berdasarkan risiko: matriks kepatuhan lebih dulu, alur QR kedua, lalu materi presentasi juri.',
        ],
        risks: [
          'Kredensial sandbox SATUSEHAT belum tersedia saat lomba; dimitigasi dengan memisahkan spesifikasi skema terverifikasi dan asumsi integrasi live.',
          'Tenggat tanpa ruang tunda dijaga dengan membatasi cakupan hanya pada alur inti transfer rujukan.',
        ],
        artifacts: [
          'Matriks kepatuhan field UU PDP & SATUSEHAT',
          'Alur transfer QR & prototipe interaktif',
        ],
        results: [
          'Meraih Juara 3 kategori Smart City di INTERKOM 2025.',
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
        description: 'Android batik recognition and education app featuring on-device TensorFlow Lite motif scanning, offline SQLite catalog, practice quizzes, and curated video modules (v1.0.0).',
      },
      idLang: {
        description: 'Aplikasi Android pengenalan dan edukasi batik Indonesia dengan pemindaian motif TensorFlow Lite on-device, katalog offline SQLite, kuis latihan, dan modul video terkurasi (v1.0.0).',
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
        description: 'Clean Architecture mobile application combining offline-first SQLite storage, Firebase Cloud Messaging alerts, and streaming Gemini AI assistant responses across 8 course modules.',
      },
      idLang: {
        description: 'Aplikasi mobile Clean Architecture dengan penyimpanan offline-first SQLite, notifikasi Firebase Cloud Messaging, serta asisten Gemini AI streaming di 8 modul kuliah.',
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
        description: 'Public portal and village administration dashboard featuring interactive regional mapping, Google OAuth sign-in, and automated QR, PDF, and DOCX letter generation.',
      },
      idLang: {
        description: 'Portal publik dan dashboard administrasi desa dengan pemetaan wilayah interaktif, login Google OAuth, serta generator dokumen QR, PDF, dan DOCX otomatis.',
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
        description: 'Campus internship management web platform connecting students, industry partners, lecturers, and mentors with structured vacancy matching and logbook approvals.',
      },
      idLang: {
        description: 'Platform web pengelolaan magang kampus yang menghubungkan mahasiswa, mitra industri, dosen, dan mentor lengkap dengan alur lowongan serta persetujuan logbook.',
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
        description: 'Desktop point-of-sale and stock system (v2.0) built single-handedly with role-based permissions, automatic inventory deduction, 58mm thermal receipts, Excel export, and sales charts.',
      },
      idLang: {
        description: 'Aplikasi kasir dan stok desktop (v2.0) yang dibangun mandiri dengan kontrol akses peran, pemotongan stok otomatis, cetak struk 58mm, ekspor Excel, dan grafik penjualan.',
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
        description: 'Web portal for the Network and Cyber Security Lab built to organize research publications and practicum resources in a semester PBL team.',
      },
      idLang: {
        description: 'Portal web Laboratorium Network and Cyber Security untuk mengelola publikasi riset dan materi praktikum sebagai bagian dari proyek PBL semester 3.',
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
        description: 'Recognized among HMTI internal entries for framing regional healthcare referral bottlenecks, architectural feasibility, and jury pitch delivery on SehatSync.',
      },
      idLang: {
        title: 'Juara 3, Smart City',
        description: 'Meraih peringkat 3 kategori Smart City atas ketajaman perumusan masalah layanan rujukan daerah, kelayakan arsitektur, dan presentasi juri untuk SehatSync.',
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
