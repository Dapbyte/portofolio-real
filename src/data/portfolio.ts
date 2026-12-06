export type Lang = "en" | "id";

export interface SkillItem {
  id: string;
  name: string;
  sub: string;
  pct: number;
  color: string;
  glow: string;
  pillBg: string;
  pillText: string;
}

export interface TechBadgeItem {
  id: string;
  name: string;
  role: string;
}

export interface ProjectItem {
  title: string;
  period: string;
  role: string;
  tags: string[];
  img: string;
  images: string[];
  repoUrl?: string;
  liveUrl?: string;
  desc: { en: string; id: string };
  highlights: { en: string[]; id: string[] };
  techStack: TechBadgeItem[];
}

export interface GalleryItem {
  title: string;
  cat: string;
  img: string;
  w: number;
  h: number;
}

export interface ExperienceItem {
  period: string;
  role: { en: string; id: string };
  org: string;
  desc: { en: string; id: string };
  tags: string[];
}

export const CONTACT_INFO = {
  email: "mdaffaa33@gmail.com",
  phone: "+62 814 1344 3989",
  github: "https://github.com/Dapbyte",
  // githubRepos: "https://github.com/Dapbyte?tab=repositories",
  linkedin: "https://www.linkedin.com/in/daffa-arrafi/",
  instagram: "https://www.instagram.com/daffa.arffi/",
  location: "Surabaya, Indonesia",
};

export const I18N = {
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.gallery": "Gallery",
    "nav.experience": "Experience",
    "nav.contact": "Contact me",
    "hero.b1": "Fullstack & ML engineer",
    "hero.m1": " building web platforms and computer vision systems, ",
    "hero.b2": "sharp in logic, ready to ship.",
    "about.h1": "I\u2019m Daffa, thriving on learning by doing, and a",
    "about.h2": " fast learner.",
    "about.p1":
      'Informatics student at UPN "Veteran" Jawa Timur (Class of 2024, GPA 3.93/4.00) building end-to-end web platforms with React, TypeScript, Laravel 13, PHP MVC, MySQL, TiDB, and Firebase, including a self-initiated real-time timekeeping system for a 43-member event committee.',
    "about.p2":
      "Also engineering applied computer vision and autonomous drone control systems using YOLO, OpenCV, and C++17 (ROS 2) validated in Gazebo on Ubuntu 22.04.",
    "about.cta1": "View projects",
    "about.cta2": "Contact me",
    "meta.roleL": "ROLE",
    "meta.eduL": "EDUCATION",
    "meta.eduV": 'UPN "Veteran" Jawa Timur · GPA 3.93/4.00',
    "meta.locL": "LOCATION",
    "meta.statL": "STATUS",
    "meta.focL": "FOCUS",
    "meta.statV": "Open to internship",
    "meta.focV": "Fullstack Web, Computer Vision & Robotics",
    "skills.h1": "Skills &",
    "skills.h2": " Tools",
    "skills.sub":
      "Core stack I use across full-stack web engineering, databases, DevOps, and applied computer vision.",
    "proj.h1": "My Latest",
    "proj.h2": " Projects",
    "proj.all": "View All Repos",
    "proj.tabBg": "Background",
    "proj.tabTech": "Tech Stack",
    "proj.repo": "GitHub Repo",
    "proj.live": "Visit Project",
    "proj.close": "Close",
    "gal.h1": "Visual",
    "gal.h2": " Gallery",
    // "gal.sub":
    //   "Curated creative pieces, 3D visual experiments, and behind-the-scenes moments.",
    "exp.h1": "Experience &",
    "exp.h2": " Organizations",
    "exp.sub":
      "Campus leadership and robotics engineering teams that shaped how I build and collaborate.",
    "foot.h1": "Have a project in mind?",
    "foot.h2": "Let's talk.",
    "foot.sub":
      "Open to internships, full-stack collaborations, or discussing web engineering & applied AI.",
    "foot.top": "Back to top",
  },
  id: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.skills": "Skill",
    "nav.projects": "Project",
    "nav.gallery": "Gallery",
    "nav.experience": "Experience",
    "nav.contact": "Contact me",
    "hero.b1": "Fullstack & ML engineer",
    "hero.m1": " yang membangun platform web dan sistem computer vision, ",
    "hero.b2": "tajam di logika, siap digunakan.",
    "about.h1": "Saya Daffa, bertumbuh lewat learning by doing, dan",
    "about.h2": " cepat beradaptasi.",
    "about.p1":
      'Mahasiswa Informatika UPN "Veteran" Jawa Timur (Angkatan 2024, IPK 3.93/4.00) yang membangun platform web full-stack dengan React, TypeScript, Laravel 13, PHP MVC, MySQL, TiDB, dan Firebase, termasuk sistem pencatat waktu real-time untuk kepanitiaan 43 anggota.',
    "about.p2":
      "Juga mengembangkan computer vision dan kontrol drone otonom menggunakan YOLO, OpenCV, serta C++17 (ROS 2) yang divalidasi di Gazebo pada Ubuntu 22.04.",
    "about.cta1": "Lihat proyek",
    "about.cta2": "Hubungi saya",
    "meta.roleL": "PERAN",
    "meta.eduL": "PENDIDIKAN",
    "meta.eduV": 'UPN "Veteran" Jawa Timur · IPK 3.93/4.00',
    "meta.locL": "LOKASI",
    "meta.statL": "STATUS",
    "meta.focL": "FOKUS",
    "meta.statV": "Terbuka untuk magang",
    "meta.focV": "Fullstack Web, Computer Vision & Robotika",
    "skills.h1": "Skill &",
    "skills.h2": " Tools",
    "skills.sub":
      "Teknologi inti yang saya gunakan untuk rekayasa web full-stack, basis data, DevOps, dan computer vision.",
    "proj.h1": "Proyek",
    "proj.h2": " Terbaru",
    "proj.all": "Lihat Semua Repo",
    "proj.tabBg": "Latar Belakang",
    "proj.tabTech": "Tech Stack",
    "proj.repo": "Repo GitHub",
    "proj.live": "Buka Proyek",
    "proj.close": "Tutup",
    "gal.h1": "Galeri",
    "gal.h2": " Visual",
    // "gal.sub":
    //   "Karya kreatif terkurasi, eksperimen visual 3D, dan momen di balik layar.",
    "exp.h1": "Pengalaman &",
    "exp.h2": " Organisasi",
    "exp.sub":
      "Kepemimpinan kampus dan tim rekayasa robotika yang membentuk cara saya membangun dan berkolaborasi.",
    "foot.h1": "Punya ide proyek?",
    "foot.h2": "Mari berdiskusi.",
    "foot.sub":
      "Terbuka untuk kesempatan magang, kolaborasi full-stack, atau diskusi seputar web engineering dan AI.",
    "foot.top": "Kembali ke atas",
  },
} as const;

export type I18nKey = keyof typeof I18N.en;

export const SKILLS: SkillItem[] = [
  {
    id: "laravel",
    name: "Laravel 13",
    sub: "RESTful APIs & RBAC",
    pct: 90,
    color: "#EF4444",
    glow: "#F87171",
    pillBg: "#FEF2F2",
    pillText: "#DC2626",
  },
  {
    id: "php",
    name: "PHP",
    sub: "Native MVC & PDO",
    pct: 90,
    color: "#6366F1",
    glow: "#818CF8",
    pillBg: "#EEF2FF",
    pillText: "#4F46E5",
  },
  {
    id: "react",
    name: "React & TS",
    sub: "TypeScript & Next.js",
    pct: 88,
    color: "#38BDF8",
    glow: "#7DD3FC",
    pillBg: "#F0F9FF",
    pillText: "#0284C7",
  },
  {
    id: "javascript",
    name: "JavaScript",
    sub: "Frontend & Apps Script",
    pct: 88,
    color: "#EAB308",
    glow: "#FDE047",
    pillBg: "#FEFCE8",
    pillText: "#CA8A04",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    sub: "Responsive UI System",
    pct: 90,
    color: "#06B6D4",
    glow: "#22D3EE",
    pillBg: "#ECFEFF",
    pillText: "#0891B2",
  },
  {
    id: "mysql",
    name: "MySQL & TiDB",
    sub: "Relational DB & PDO",
    pct: 88,
    color: "#0284C7",
    glow: "#38BDF8",
    pillBg: "#EFF6FF",
    pillText: "#0369A1",
  },
  {
    id: "python",
    name: "Python",
    sub: "YOLO, PyTorch & OpenCV",
    pct: 88,
    color: "#3B82F6",
    glow: "#60A5FA",
    pillBg: "#EFF6FF",
    pillText: "#2563EB",
  },
  {
    id: "cpp",
    name: "C / C++17",
    sub: "ROS 2, Gazebo & Drone Control",
    pct: 82,
    color: "#475569",
    glow: "#94A3B8",
    pillBg: "#F1F5F9",
    pillText: "#334155",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "PANTERA \u2013 Archive & Payment Term Monitoring",
    period: "Oct 2026 \u2014 Dec 2026",
    role: "Full Stack Developer",
    tags: ["Laravel 13", "React", "TypeScript", "MySQL", "Docker"],
    img: "/images/projects/pantera.jpg",
    images: ["/images/projects/pantera.jpg"],
    repoUrl: "https://github.com/Dapbyte/PANTERA",
    liveUrl: "https://pantera-delta.vercel.app",
    desc: {
      en: "Centralized archive management and early warning system proposed for PT Djasipa Mitra Perkasa to monitor project payment terms, SP2D tracking, and mitigate delivery risks.",
      id: "Sistem manajemen arsip terpusat dan early warning untuk PT Djasipa Mitra Perkasa guna memantau termin pembayaran proyek, pelacakan SP2D, dan mitigasi risiko.",
    },
    highlights: {
      en: [
        "Built frontend interfaces and backend REST APIs with React, TypeScript, Laravel, and MySQL.",
        "Implemented RBAC for Director, Finance, and Field Admin plus material request & approval workflows.",
        "Developed S-Curve progress tracking, SP2D verification, Excel exports, and Docker Compose setup.",
      ],
      id: [
        "Membangun antarmuka React TypeScript dan REST API Laravel serta MySQL.",
        "Menerapkan RBAC untuk Director, Finance, dan Field Admin beserta alur persetujuan material.",
        "Menyediakan tracking S-Curve, verifikasi SP2D, ekspor Excel, dan konfigurasi Docker Compose.",
      ],
    },
    techStack: [
      { id: "react", name: "React", role: "Frontend UI" },
      { id: "typescript", name: "TypeScript", role: "Type Safety" },
      { id: "laravel", name: "Laravel 13", role: "REST API & RBAC" },
      { id: "mysql", name: "MySQL", role: "Relational DB" },
      { id: "docker", name: "Docker Compose", role: "Containerized Env" },
    ],
  },
  {
    title: "INCEPTION Timekeeper \u2013 Real-Time Event Control",
    period: "Aug 2026 \u2014 Nov 2026",
    role: "Full Stack Developer",
    tags: ["Firebase", "Apps Script", "Google Sheets", "JavaScript"],
    img: "/images/projects/calo.jpg",
    images: ["/images/projects/calo.jpg"],
    desc: {
      en: "Synchronized web-and-spreadsheet timekeeping platform built to eliminate manual timestamp bottlenecks across five concurrent event rooms during INCEPTION 2026.",
      id: "Sistem pencatatan waktu real-time berbasis web dan Google Sheets untuk menghilangkan hambatan input manual di lima ruang acara paralel selama INCEPTION 2026.",
    },
    highlights: {
      en: [
        "Built real-time monitoring and remote-control dashboard using Firebase Realtime Database.",
        "Automated START, STOP, STOP ALL controls and agenda transitions via Google Apps Script.",
        "Deployed for Technical Meeting (20 agendas) and Final Day (50 agendas + 4 breakout rooms) with LockService concurrency safety.",
      ],
      id: [
        "Membangun dashboard monitoring dan remote-control real-time dengan Firebase Realtime Database.",
        "Mengotomatiskan kontrol START, STOP, STOP ALL, dan transisi agenda via Google Apps Script.",
        "Digunakan saat Technical Meeting (20 agenda) dan Final Day (50 agenda + 4 breakout room) dengan LockService.",
      ],
    },
    techStack: [
      { id: "firebase", name: "Firebase RTDB", role: "Realtime Sync" },
      { id: "javascript", name: "Google Apps Script", role: "Automation" },
      { id: "sheets", name: "Google Sheets", role: "Live Schedule" },
      { id: "tailwind", name: "Tailwind CSS", role: "Dashboard UI" },
    ],
  },
  {
    title: "SkyWay's Drone \u2013 Autonomous KRTI VTOL Vision",
    period: "May 2026 \u2014 Aug 2026",
    role: "Machine Learning Engineer",
    tags: ["YOLO26", "C++17", "Python", "Jetson Nano"],
    img: "/images/projects/orbit.jpg",
    images: ["/images/projects/orbit.jpg"],
    desc: {
      en: "Autonomous obstacle gate detection and GPS-denied flight control system for Veteran Robotics Dirgasena team competing in KRTI VTOL.",
      id: "Sistem deteksi gerbang rintangan otonom dan kontrol terbang tanpa GPS untuk tim Veteran Robotics Dirgasena pada kompetisi KRTI divisi VTOL.",
    },
    highlights: {
      en: [
        "Trained and integrated YOLO26 orange gate detection with onboard camera on NVIDIA Jetson Nano.",
        "Engineered a 20 Hz closed-loop P-velocity controller in C++17 for station-keeping and visual centering.",
        "Implemented autonomous arming, takeoff, visual hovering, and timeout fail-safe landing.",
      ],
      id: [
        "Melatih dan mengintegrasikan deteksi gerbang oranye YOLO26 pada kamera onboard NVIDIA Jetson Nano.",
        "Merancang kontroler P-velocity closed-loop 20 Hz dalam C++17 untuk station-keeping dan centering.",
        "Menerapkan auto-arming, takeoff, visual hovering, dan fail-safe landing saat sinyal hilang.",
      ],
    },
    techStack: [
      { id: "python", name: "Python & YOLO26", role: "Gate Detection" },
      { id: "cpp", name: "C++17", role: "20 Hz Control Loop" },
      { id: "opencv", name: "OpenCV", role: "Frame Pipeline" },
      { id: "jetson", name: "NVIDIA Jetson Nano", role: "Edge Inference" },
    ],
  },
  {
    title: "TraceOn \u2013 Workspace To-Do Monitoring",
    period: "May 2026 \u2014 Jun 2026",
    role: "Full Stack Developer",
    tags: ["PHP MVC", "MySQL", "PDO", "JavaScript"],
    img: "/images/projects/traceon.jpg",
    images: ["/images/projects/traceon.jpg"],
    repoUrl: "https://github.com/Dapbyte/TraceOn-Native",
    desc: {
      en: "Native full-stack workspace task monitoring web application built with custom PHP MVC architecture, role management, and transactional PDO safety.",
      id: "Aplikasi web pemantauan tugas berbasis workspace yang dibangun dengan arsitektur PHP MVC native, manajemen peran, dan transaksi PDO yang aman.",
    },
    highlights: {
      en: [
        "Built workspace, card, and to-do item CRUD with role-based access control and secure sessions.",
        "Implemented progress tracking and activity logs for team monitoring.",
        "Integrated MySQL using PDO prepared statements and atomic transaction management.",
      ],
      id: [
        "Membangun fitur workspace, kartu, dan to-do dengan kontrol akses berbasis peran serta sesi aman.",
        "Menyediakan pelacakan progres dan log aktivitas untuk pemantauan tim.",
        "Mengintegrasikan MySQL dengan PDO prepared statements dan manajemen transaksi atomik.",
      ],
    },
    techStack: [
      { id: "php", name: "PHP Native MVC", role: "Backend Architecture" },
      { id: "mysql", name: "MySQL & PDO", role: "Prepared Statements" },
      { id: "javascript", name: "JavaScript", role: "Interactive DOM" },
      { id: "tailwind", name: "HTML / CSS", role: "Responsive Layout" },
    ],
  },
  {
    title: "Abhipraya SAR Robot \u2013 Victim Detection (KRSRI)",
    period: "Mar 2025 \u2014 Jul 2025",
    role: "Machine Learning Engineer",
    tags: ["YOLOv8", "PyTorch", "Roboflow", "Python"],
    img: "/images/projects/pantera.jpg",
    images: ["/images/projects/pantera.jpg"],
    desc: {
      en: "End-to-end computer vision pipeline for detecting orange 3D-printed SAR victim mannequins across four conditions for the Indonesian SAR Robot Contest.",
      id: "Pipeline computer vision end-to-end untuk mendeteksi manekin korban SAR oranye 3D dalam empat kondisi pada Kontes Robot SAR Indonesia (KRSRI).",
    },
    highlights: {
      en: [
        "Converted robot video footage into annotated image datasets via VLC and Roboflow.",
        "Trained and evaluated YOLOv8s and YOLOv8x models using Ultralytics.",
        "Achieved peak validation mAP@50 of 97.20% and mAP@50-95 of 87.58% with YOLOv8s.",
      ],
      id: [
        "Mengolah rekaman video robot menjadi dataset beranotasi menggunakan VLC dan Roboflow.",
        "Melatih serta mengevaluasi model deteksi objek YOLOv8s dan YOLOv8x dengan Ultralytics.",
        "Mencapai puncak validasi mAP@50 sebesar 97.20% dan mAP@50-95 sebesar 87.58% pada YOLOv8s.",
      ],
    },
    techStack: [
      { id: "python", name: "Python", role: "Training Pipeline" },
      { id: "pytorch", name: "PyTorch / Ultralytics", role: "YOLOv8s & YOLOv8x" },
      { id: "roboflow", name: "Roboflow", role: "Dataset & Augmentation" },
      { id: "opencv", name: "OpenCV", role: "Camera Integration" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "JUN 2026 \u2014 NOV 2026",
    role: {
      en: "Deputy Executive Chairperson",
      id: "Wakil Ketua Pelaksana",
    },
    org: "INCEPTION \u2014 Informatics Study Program",
    desc: {
      en: "Deputized for the chairperson over a 43-member committee of 6 divisions and 4 competition PICs, coordinating schedules, resolving event-day issues, and monitoring work program progress.",
      id: "Mendampingi ketua pelaksana untuk kepanitiaan 43 anggota yang terdiri dari 6 divisi dan 4 PIC lomba, mengkoordinasikan jadwal, menyelesaikan kendala hari-H, dan memantau progres program kerja.",
    },
    tags: ["Leadership", "Operations", "Coordination"],
  },
  {
    period: "MAY 2026 \u2014 AUG 2026",
    role: {
      en: "Machine Learning Engineer",
      id: "Machine Learning Engineer",
    },
    org: "Support Team \u2014 Veteran Robotics, SkyWay Dirgasena",
    desc: {
      en: "Contributed to the KRTI VTOL entry in a two-person machine learning sub-division, building ROS 2 flight control software, ArUco checkpoint detection, and supporting YOLO26 dataset annotation and training.",
      id: "Berkontribusi pada divisi KRTI VTOL dalam sub-divisi machine learning beranggotakan dua orang, membangun kontrol terbang ROS 2, deteksi marker ArUco, serta anotasi dan pelatihan YOLO26.",
    },
    tags: ["ROS 2", "C++17", "OpenCV", "YOLO26"],
  },
  {
    period: "JUN 2025 \u2014 AUG 2025",
    role: {
      en: "Head of Equipment Division",
      id: "Kepala Divisi Perlengkapan",
    },
    org: "Student Orientation Week (PEMABA) \u2014 Informatics",
    desc: {
      en: "Led the Equipment Division, coordinating procurement, inventory tracking, distribution of supplies, and managing division members so event-day logistics ran smoothly.",
      id: "Memimpin Divisi Perlengkapan dalam pengadaan, pelacakan inventaris, distribusi kebutuhan acara, dan pengelolaan anggota divisi agar logistik hari-H berjalan lancar.",
    },
    tags: ["Logistics", "Inventory", "Teamwork"],
  },
  {
    period: "MAR 2025 \u2014 JUL 2025",
    role: {
      en: "Machine Learning Engineer",
      id: "Machine Learning Engineer",
    },
    org: "Support Team \u2014 Veteran Robotics, Abhipraya Rakhasena",
    desc: {
      en: "Collaborated with the machine learning team to detect 3D-printed SAR victim mannequins across poses and conditions, contributing to dataset preparation, YOLOv8 training, and laptop detection testing.",
      id: "Berkolaborasi dalam tim machine learning untuk mendeteksi manekin korban SAR 3D pada berbagai pose dan kondisi, mencakup penyiapan dataset, pelatihan YOLOv8, dan pengujian deteksi di laptop.",
    },
    tags: ["YOLOv8", "Roboflow", "Python", "Computer Vision"],
  },
];
