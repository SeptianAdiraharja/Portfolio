/**
 * Data daftar proyek untuk ditampilkan di Project Section.
 * Memisahkan data dari komponen utama untuk mempermudah maintenance.
 */
export const PROJECTS_DATA = [
  {
    title: "Sistem Inventaris UPTD",
    description:
      "Sistem manajemen logistik barang masuk/keluar untuk instansi pemerintah. Dilengkapi dengan laporan otomatis dan manajemen user.",
    techStack: ["Laravel", "vite", "MySQL", "Bootstrap", "UML"],
    githubUrl: "https://github.com/SeptianAdiraharja/Inventory_simba",
    image: "/images/upelkes.png", // Pastikan path benar
    category: "Web System",
  },
  {
    title: "Dimsum Mybe Ordering",
    description:
      "Platform e-commerce kuliner dengan sistem notifikasi real-time dan manajemen pesanan dapur yang responsif.",
    techStack: ["Laravel", "Vite", "Reverb", "Bootstrap"],
    githubUrl: "https://github.com/SeptianAdiraharja/Dimsum-Mybe",
    image: "/images/Dimsum.png",
    category: "Web System",
  },
  {
    title: "Jojo Futsal",
    description: "Aplikasi Pemesanan Lapangan Futsal Berbasis Web.",
    techStack: ["React", "Vite", "Tailwind"],
    githubUrl: "https://github.com/username/sign-language-ai",
    image: "/images/jojoFutsal.png",
    category: "Frontend",
  },
  {
    title: "Sistem Bakat Siswa SAW",
    description:
      "Sistem Pendukung Keputusan (SPK) untuk menentukan minat bakat siswa berdasarkan kriteria pembobotan SAW.",
    techStack: ["Laravel", "vite", "Bootstrap", "MySQL"],
    githubUrl: "https://github.com/SeptianAdiraharja/Talentas-Siswa",
    image: "/images/Talenta-Siswa.png",
    category: "Web System",
  },
  {
    title: "Book Library",
    description: "Platform Peminjaman Buku (Fokus pada Tampilan).",
    techStack: ["React", "Laravel", "vite", "Tailwind", "MySQL"],
    githubUrl: "https://github.com/SeptianAdiraharja/Talentas-Siswa",
    image: "/images/Book-library.png",
    category: "Frontend",
  },
];
