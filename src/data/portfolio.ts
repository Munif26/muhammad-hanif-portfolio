export const personalInfo = {
  name: "Muhammad Hanif",
  nickname: "Hanif / Munif",
  githubUsername: "Munif26",
  major: "Teknik Informatika",
  university: "Universitas Trunodjoyo Madura",
  semester: 8,
  // ipk: "3.17",
  // totalSKS: 115,
  // totalCourses: 40,
  role: "Informatics Engineering Student & Digital Content Creator",
  email: "muuhammadhaaniif26@gmail.com",
  emailAlt: "muhammadhanif110806x@gmail.com",
  phone: "0822-4551-3448",
  phoneAlt: "082245513448",
  address: "Dsn. Gayam, Ds. Miyono, RT.08/RW.02, Kec. Sekar, Kab. Bojonegoro, Jawa Timur",
  instagram: "@keluardarilupa",
  socialLinks: {
    instagram: "https://www.instagram.com/muhmmd_haniif?jplx=MXRzY3VqZ2hqYmZ5Yg==",
    tiktok: "https://www.tiktok.com/@muhmmd_haniif?_r=1&_t=ZS-9Bz7bGDetWe",
    facebook: "https://www.facebook.com/share/1ER1oZa76w/",
    linkedin: "https://www.linkedin.com/in/muhammad-hanif-6240793b3/",
  },
  github: "https://github.com/Munif26",
  streamlit: "https://share.streamlit.io/user/munif26",
  location: "Bojonegoro, Indonesia",
  tagline: "Berkarya melalui kreativitas, berinovasi dengan teknologi, dan bertumbuh melalui pengalaman serta kepemimpinan.",
  bio: "Mahasiswa Teknik Informatika di Universitas Trunodjoyo Madura yang passionate di bidang pengembangan web, data science, dan konten digital. Aktif dalam berbagai organisasi kampus dan memiliki pengalaman luas sebagai content creator, editor video, dan pengembang aplikasi berbasis Streamlit.",
};

export const skills = {
  creative: [
    "Manajemen Konten Instagram",
    "Editing Video (CapCut)",
    "Live Streaming & Recording (OBS Studio)",
    "Desain Grafis (Canva, Pixellab)",
    "Desain Logo & Konten Media Sosial",
    "Videografi & Storytelling Konten",
    "Social Media Marketing",
  ],
  technical: [
    "HTML / CSS",
    "Python (Streamlit, Data Science)",
    "Analisis Data & Machine Learning",
    "Web Development (Dasar Pemrograman Web)",
    "Basis Data",
    "Sertifikasi BNSP (Sosial Media Marketing)",
  ],
  tools: ["Canva", "Pixellab", "CapCut", "OBS Studio", "GitHub", "Streamlit", "VS Code", "Figma"],
};

export const githubProjects = [
  {
    name: "PPW",
    description: "Proyek Pembelajaran Web - Aplikasi web menggunakan Streamlit",
    url: "https://github.com/Munif26/PPW",
    tech: ["Python", "Streamlit", "HTML/CSS"],
    appUrl: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "proyeksainsdata",
    description: "Proyek Sains Data - Deteksi Penyakit Tiroid & Klasifikasi Time Series Gerakan Tangan",
    url: "https://github.com/Munif26/proyeksainsdata",
    tech: ["Python", "Machine Learning", "Data Science"],
    appUrl: "https://munif26.github.io/proyeksainsdata/proyek_ujian_tengah_semester_psd.html",
  },
  {
    name: "uas-sains-data-semg",
    description: "UAS Sains Data - Klasifikasi sinyal sEMG menggunakan dataset SEMGHandMovementCh2",
    url: "https://github.com/Munif26/uas-sains-data-semg",
    tech: ["Python", "sEMG", "Time Series Classification"],
    appUrl: "https://munif26.github.io/proyeksainsdata/ujianakhursemesterpsd00.html",
  },
  {
    name: "Proyek_Kayangan_Api",
    description: "API untuk proyek Kayangan - sistem informasi berbasis API",
    url: "https://github.com/Munif26/Proyek_Kayangan_Api",
    tech: ["API", "Backend Development"],
    appUrl: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "simkas-pondok-pesantren",
    description: "Sistem Informasi Manajemen Pondok Pesantren - Aplikasi manajemen pesantren",
    url: "https://github.com/Munif26/simkas-pondok-pesantren",
    tech: ["Web Development", "Information System"],
  },
  {
    name: "kirin-bakery",
    description: "Aplikasi sistem informasi untuk toko roti / bakery",
    url: "https://github.com/Munif26/kirin-bakery",
    tech: ["Web Development", "Business Application"],
  },
  {
    name: "timeseries-audio-recognition-proyeksd",
    description: "Proyek pengenalan audio menggunakan time series analysis",
    url: "https://github.com/Munif26/timeseries-audio-recognition-proyeksd",
    tech: ["Python", "Audio Recognition", "Time Series"],
  },
  {
    name: "UAS-INFORMATION-RETERIVAL",
    description: "UAS Information Retrieval - Sistem pencarian dan pengambilan informasi",
    url: "https://github.com/Munif26/UAS-INFORMATION-RETERIVAL",
    tech: ["Python", "Information Retrieval", "NLP"],
  },
];

export const streamlitApps = [
  {
    name: "Proyek Kayangan API",
    file: "proyek_kayangan_api · main · app.py",
    url: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "Mushroom Classification",
    file: "mushroom-streamlit · main · app.py",
    url: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "PPW - Pembelajaran Web",
    file: "ppw · main · tugas/app.py",
    url: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "Time Series Audio Recognition",
    file: "timeseries-audio-recognition-proyeksd · main · app (1).py",
    url: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "Pengenalan Audio Waktu",
    file: "proyek-proyek-pengenalan-audio-waktu · utama · streamlit_app.py",
    url: "https://share.streamlit.io/user/munif26",
  },
  {
    name: "UAS Sains Data sEMG",
    file: "uas-sains-data-semg · utama · aplikasi1.py",
    url: "https://share.streamlit.io/user/munif26",
  },
];

export interface DesignWork {
  title: string;
  category: string;
  image: string;
  description?: string;
  tools?: string[];
}

export const designWorks: DesignWork[] = [
  { title: "Desain Ucapan 1", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%201.png" },
  { title: "Desain Ucapan 2", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%202.png" },
  { title: "Desain Ucapan 3", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%203.png" },
  { title: "Desain Ucapan 4", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%204.png" },
  { title: "Desain Ucapan 5", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%205.png" },
  { title: "Desain Ucapan 6", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%206.png" },
  { title: "Desain Ucapan 7", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%207.png" },
  { title: "Desain Ucapan 8", category: "Ucapan", image: "/images/designs/1.%20design%20ucapan%208.png" },
  { title: "Banner 1", category: "Banner", image: "/images/designs/2.%20banner%201.png" },
  { title: "Banner 2", category: "Banner", image: "/images/designs/2.%20banner%202.png" },
  { title: "Banner 3", category: "Banner", image: "/images/designs/2.%20banner%203.png" },
  { title: "Banner 4", category: "Banner", image: "/images/designs/2.%20banner%204.png" },
  { title: "Banner 5", category: "Banner", image: "/images/designs/2.%20banner%205.png" },
  { title: "Sertifikat 1", category: "Sertifikat", image: "/images/designs/3.%20sertifikat%201.png" },
  { title: "Sertifikat 2", category: "Sertifikat", image: "/images/designs/3.%20sertifikat%202.png" },
  { title: "Sertifikat 3", category: "Sertifikat", image: "/images/designs/3.%20sertifikat%203.png" },
  { title: "Medali 1", category: "Medali", image: "/images/designs/4.%20medali%201.png" },
  { title: "Medali 2", category: "Medali", image: "/images/designs/4.%20medali%202.png" },
  { title: "Desain Kaos 1", category: "Kaos", image: "/images/designs/5.%20kaos%201.png" },
  { title: "Desain Kaos 2", category: "Kaos", image: "/images/designs/5.%20kaos%202.jpeg" },
  { title: "Desain Kaos 3", category: "Kaos", image: "/images/designs/5.%20kaos%203.jpeg" },
  { title: "Desain Kegiatan 1", category: "Kegiatan", image: "/images/designs/6.%20kegiatan%201.png" },
  { title: "Desain Kegiatan 2", category: "Kegiatan", image: "/images/designs/6.%20kegiatan%202.png" },
  { title: "Desain Kegiatan 3", category: "Kegiatan", image: "/images/designs/6.%20kegiatan%203.png" },
  { title: "Poster 1", category: "Poster", image: "/images/designs/7.%20poster%201.png" },
  { title: "Poster 2", category: "Poster", image: "/images/designs/7.%20poster%202.png" },
  { title: "ID Card 1", category: "ID Card", image: "/images/designs/8.%20id%20card%201.png" },
  { title: "ID Card 2", category: "ID Card", image: "/images/designs/8.%20id%20card%202.png" },
  { title: "Lanyard 1", category: "Lanyard", image: "/images/designs/9.%20lanyard%201.png" },
  { title: "Logo 1", category: "Logo", image: "/images/designs/10.%20logo%201.png" },
  { title: "Logo 2", category: "Logo", image: "/images/designs/10.%20logo%202.jpeg" },
];

export const organizations = [
  { name: "OSIS SMPN 1 Sekar", period: "MB 2018-2019", role: "Sekretaris 2" },
  { name: "OSIS SMPN 1 Sekar", period: "MB 2019-2020", role: "Bendahara 1" },
  { name: "DKG SMPN 1 Sekar", period: "MB 2018-2019", role: "Sekretaris 2" },
  { name: "OSIS SMAN 1 Dander", period: "MB 2020-2021", role: "Seksi Seni" },
  { name: "OSIS SMAN 1 Dander", period: "MB 2021-2022", role: "Seksi Keagamaan" },
  { name: "Pramuka Bantara", period: "MB 2020-2021", role: "Bidang Pengabdian Masyarakat" },
  { name: "Pramuka Laksana", period: "MB 2021-2022", role: "Bidang Pengabdian Masyarakat" },
  { name: "PMR SMAN 1 Dander", period: "MB 2021-2022", role: "Anggota" },
  { name: "Saka Bhayangkara Polres Bojonegoro", period: "MB 2020-2021", role: "Anggota" },
  { name: "DKR Sekar", period: "MB 2021-2022", role: "Anggota" },
  { name: "DKR Dander", period: "MB 2022-2023", role: "Seksi Bidang Kegiatan Kepramukaan" },
  { name: "Pramuka Garuda Kabupaten Bojonegoro", period: "Tahun 2023", role: "Pramuka Garuda" },
  { name: "UKM Pagar Nusa Universitas Trunodjoyo", period: "2024", role: "Anggota Bidang Informasi dan Organisasi" },
  { name: "Himpunan Mahasiswa Teknik Informatika (HIMATIF)", period: "2024", role: "Anggota Departemen Komunikasi dan Informasi" },
  { name: "Community of Bojonegoro Student (COBS) UTM", period: "2025", role: "Anggota Departemen Komunikasi dan Informasi" },
  { name: "UKM Pagar Nusa Universitas Trunodjoyo", period: "2025", role: "Wakil Ketua Umum 2" },
  { name: "UKM Pagar Nusa Universitas Trunodjoyo", period: "2026", role: "Ketua Umum" },
  { name: "Pondok Pesantren Mahasiswa Darut Thalibin", period: "Aktif", role: "Sekretaris Umum Pondok Putra" },
];

interface WorkExperience {
  title: string;
  organization: string;
  year: string;
  description: string;
  documentation?: string[];
}

export const workExperiences: WorkExperience[] = [
  {
    title: "Fasilitator Desa Sejahtera Astra",
    organization: "Kampung Tempe Sukomanunggal, Surabaya",
    year: "2025",
    description: "Memfasilitasi program pemberdayaan masyarakat di Kampung Tempe Sukomanunggal",
    documentation: [
      "/images/experiences/Dokumentasi%20Visitasi%202%20KBA%20Kampung%20Tempe%20Sukomanunggal%209.jpg",
      "/images/experiences/Dokumentasi%20Visitasi%202%20KBA%20Kampung%20Tempe%20Sukomanunggal%2010.jpg",
      "/images/experiences/KOORDINASI%20PENYERAHAN%20DANA%204%20PILAR.jpg",
      "/images/experiences/PENYERAHAN%20DANA%204%20PILAR.jpg",
      "/images/experiences/Serah%20Terima%20Alat%20di%20Beberapa%20Pilar%202.jpeg",
      "/images/experiences/Serah%20Terima%20Alat%20di%20Beberapa%20Pilar%203(6).jpeg",
      "/images/experiences/Serah%20Terima%20Alat%20di%20Beberapa%20Pilar(1).jpeg",
      "/images/experiences/VISITASI%20BULANAN%20.jpg",
      "/images/experiences/VISITASI%20BULANAN%203.jpg",
      "/images/experiences/VISITASI%20BULANAN.jpg",
    ],
  },
  {
    title: "Ketua Pelaksana Kejuaraan Pencak Silat",
    organization: "Trunodjoyo Cup 3 se-Jawa Timur",
    year: "2025",
    description: "Bertanggung jawab penuh atas pelaksanaan kejuaraan pencak silat tingkat Jawa Timur",
  },
  {
    title: "Penanggung Jawab Kejuaraan Pencak Silat",
    organization: "Trunodjoyo Cup 4 se-Jawa Timur",
    year: "2026",
    description: "Menjadi penanggung jawab utama kejuaraan pencak silat tingkat Jawa Timur",
  },
  {
    title: "Diklat Pelatih Pagar Nusa",
    organization: "Pagar Nusa Jawa Timur",
    year: "2025",
    description: "Mengikuti pendidikan dan pelatihan sebagai pelatih Pencak Silat Pagar Nusa tingkat Jawa Timur",
  },
];

export const achievements = [
  {
    title: "Bronze Medal - Essay Nasional",
    event: "Bandung Essay Competition",
    category: "Pariwisata & Budaya",
    essayTitle: "Dari Tradisi ke Transformasi: Peran Pemuda dalam Revitalisasi Saronen Madura Berbasis Aplikasi Digital untuk Masa Depan Pariwisata Budaya Indonesia.",
    certificates: [
      { label: "Finalis", image: "/images/achievements/FINALIS%20BANDUNG.png" },
      { label: "Juara", image: "/images/achievements/JUARA%20BANDUNG.png" },
    ],
    eventPhotos: [
      "/images/achievements/FOTO%20BANDUNG%201.jpeg",
      "/images/achievements/FOTO%20BANDUNG%202.jpeg",
    ],
    location: "Bandung",
    year: "2026",
    icon: "medal",
  },
  {
    title: "Bronze Medal - Essay Nasional",
    event: "SORE Competition 2",
    category: "Teknologi",
    essayTitle: "MEDISCHECK.AI: “Transformasi Digital Kesehatan Berbasis Edge Computing guna Mewujudkan Pemerataan Pertolongan Pertama di Wilayah 3T Indonesia.”",
    certificates: [
      { label: "Finalis", image: "/images/achievements/FINALIS%20YOGYAKARTA.jpeg" },
      { label: "Juara", image: "/images/achievements/JUARA%20YOGYAKARTA.jpeg" },
    ],
    eventPhotos: [
      "/images/achievements/FOTO%20YOGYA%201.jpeg",
      "/images/achievements/FOTO%20YOGYA%202.jpeg",
    ],
    location: "Yogyakarta",
    year: "2026",
    icon: "medal",
  },
];

export const education = [
  {
    level: "SD",
    school: "SDN Miyono II",
    location: "Kec. Sekar, Kab. Bojonegoro",
  },
  {
    level: "SMP",
    school: "SMPN 1 Sekar",
    location: "Kec. Sekar, Kab. Bojonegoro",
  },
  {
    level: "SMA",
    school: "SMAN 1 Dander",
    location: "Jurusan MIPA (Matematika dan IPA)",
    detail: "Kec. Dander, Kab. Bojonegoro",
  },
  {
    level: "Perguruan Tinggi",
    school: "Universitas Trunodjoyo Madura",
    location: "Program Studi Teknik Informatika",
    // detail: "Semester 8 | IPK: 3.17 | 115 SKS",
  },
];

export const courses = [
  { code: "IF2212", name: "Matematika Teknik", sks: 2, grade: "A", semester: "Gasal 2023" },
  { code: "IF2211", name: "Pengantar Teknologi Informasi", sks: 3, grade: "A", semester: "Gasal 2023" },
  { code: "IF2215", name: "Metode Statistika", sks: 3, grade: "A", semester: "Genap 2023" },
  { code: "IF2213", name: "Algoritma & Dasar Pemrograman", sks: 4, grade: "B", semester: "Genap 2023" },
  { code: "IF2214", name: "Struktur Data", sks: 4, grade: "A", semester: "Gasal 2024" },
  { code: "IF2222", name: "Jaringan Komputer 1", sks: 4, grade: "B+", semester: "Gasal 2024" },
  { code: "IF2221", name: "Basis Data 1", sks: 3, grade: "B+", semester: "Genap 2024" },
  { code: "IF2224", name: "Penambangan Data", sks: 3, grade: "A", semester: "Genap 2024" },
  { code: "IF2230", name: "Pembelajaran Mesin", sks: 3, grade: "B+", semester: "Gasal 2025" },
  { code: "IF2231", name: "Proyek Sains Data", sks: 3, grade: "B", semester: "Gasal 2025" },
  { code: "IF2245", name: "Rekayasa Multimedia", sks: 3, grade: "A", semester: "Gasal 2025" },
  { code: "IF2256", name: "Komputasi Numerik", sks: 3, grade: "A", semester: "Gasal 2025" },
  { code: "IF2225", name: "Rekayasa Perangkat Lunak", sks: 3, grade: "A", semester: "Genap 2025" },
  { code: "IF2269", name: "Kecerdasan Bisnis", sks: 3, grade: "A", semester: "Genap 2025" },
  { code: "IF2286", name: "Informatika Pariwisata", sks: 3, grade: "A", semester: "Genap 2025" },
  { code: "IF2264", name: "Biomedika", sks: 3, grade: "A", semester: "Genap 2025" },
  { code: "IF2267", name: "Internet of Things", sks: 3, grade: "B+", semester: "Genap 2025" },
];

export const contentCreation = {
  instagram: {
    handle: "@keluardarilupa",
    url: "https://www.instagram.com/keluardarilupa/",
    description: "Pemegang dan editor akun. Mengelola desain feed dan reels, menjaga kualitas visual dan konsistensi konten.",
    tagline: "#katakita - Kata mereka. Untuk kita. Keluar dari lupa.",
    stats: { posts: 52, followers: 284, following: 1 },
    role: "Pemegang & Editor Akun Instagram",
    tasks: [
      "Membuat dan mengedit konten visual berbasis Android",
      "Mengelola desain feed dan video pendek (reels)",
      "Meningkatkan kualitas visual dan konsistensi konten",
    ],
  },
  youtubeLinks: [
    "https://youtu.be/eV7brAnvJMs",
    "https://youtu.be/4Mbk7Rh0uqU",
    "https://youtu.be/5hw9r2nMCPk",
    "https://youtu.be/8ZNAeKQ632k",
    "https://youtu.be/879Vf7JIpVc",
    "https://youtu.be/sH59LVh5Ui0",
    "https://youtu.be/nGISxpc9Bc",
  ],
  podcastLinks: [
    { name: "Podcast UKM Pagar Nusa UTM", url: "https://youtu.be/CROWU8bo04E", role: "Editor & Kameramen" },
    { name: "Podcast Pondok Pesantren Darut Thalibin", url: "https://youtu.be/bQ_v7LAgAl4", role: "Kameramen" },
  ],
  ppgRole: "Editor dan videografer untuk video pembelajaran guru yang mengikuti Program Pendidikan Profesi Guru. Tujuh video, pilih nomornya.",
};

export const hobbies = ["Menggambar", "Bersepeda", "Desain Grafis", "Content Creation", "Membaca", "Olahraga"];

export const navLinks = [
  { name: "Beranda", to: "/" },
  { name: "Tentang", to: "/about" },
  { name: "Keahlian", to: "/skills" },
  { name: "Proyek", to: "/projects" },
  { name: "Desain", to: "/designs" },
  { name: "Pengalaman", to: "/experience" },
  { name: "Prestasi", to: "/achievements" },
  { name: "Pendidikan", to: "/education" },
  { name: "Kontak", to: "/contact" },
];
