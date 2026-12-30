export type Locale = "id" | "en";

const id = {
  "metadata": {
    "title": "Ida Bagus Dwi Putra Purnawa | Web Developer ERP di Bali",
    "description": "Portofolio Dwi Putra, web developer di Bali. Lihat proyek ERP yang saya tangani, dari modul pembelian dan penjualan hingga integrasi akuntansi."
  },
  "skip": "Langsung ke konten",
  "hero": {
    "description": "Saya mengembangkan modul pembelian, penjualan, dan akuntansi untuk sistem ERP.",
    "projects": "Lihat proyek",
    "experience": "Pengalaman",
    "download": "Unduh CV",
    "stack": "Stack utama",
    "location": "Berbasis di Bali, Indonesia",
    "portrait": "Foto Ida Bagus Dwi Putra Purnawa"
  },
  "cv": {
    "description": "Pilih bahasa CV yang ingin diunduh.",
    "close": "Tutup"
  },
  "nav": {
    "label": "Navigasi utama",
    "home": "Dwi Putra, beranda",
    "projects": "Proyek",
    "about": "Tentang",
    "experience": "Pengalaman",
    "theme": "Ganti tema",
    "contact": "Kontak"
  },
  "projects": {
    "heading": "Proyek pilihan",
    "scope": "Lingkup proyek",
    "contributions": {
      "label": "Kontribusi",
      "banyuatis": ["Pembelian", "Penjualan", "Integrasi akuntansi"],
      "ngewedang": ["Pembelian bahan dan produk ritel", "Uang muka, pembayaran faktur, dan retur", "Integrasi akuntansi"],
      "farm": ["Otomatisasi administrasi", "Pengolahan data", "Pelaporan harian"]
    },
    "illustration": {
      "receipt": "Retur",
      "invoice": "Faktur",
      "deposit": "Uang muka",
      "balance": "Sisa tagihan",
      "report": "Laporan harian",
      "records": "48 catatan",
      "days": ["Sn", "Sl", "Rb", "Km", "Jm", "Sb", "Mg"],
      "returnsAlt": "Struk retur Rp150.000 terhubung ke dua jurnal dengan nilai yang sama.",
      "invoiceAlt": "Faktur Rp1.000.000 dengan uang muka Rp300.000 dan sisa tagihan Rp700.000.",
      "reportAlt": "Grafik jumlah catatan harian dari Senin sampai Minggu, total 48 catatan."
    },
    "role": "Peran",
    "technology": "Teknologi",
    "banyuatis": "Saya menangani pembelian, penjualan, dan akunting, termasuk pergerakan stok dan integrasi ke sistem akuntansi.",
    "ngewedang": "Saya mengintegrasikan pembelian bahan dan produk ritel dengan akuntansi, termasuk uang muka, pembayaran faktur, dan retur.",
    "farm": "Aplikasi ini mengotomatiskan administrasi, pengolahan data, dan pelaporan harian untuk operasional sarana ternak.",
    "farmTitle": "Sistem Operasional Sarana Ternak",
    "tags": {
      "purchasing": "Pembelian",
      "sales": "Penjualan",
      "accounting": "Akunting",
      "automation": "Otomatisasi",
      "reporting": "Pelaporan"
    }
  },
  "about": {
    "heading": "Tentang saya.",
    "description": "Saya bekerja sebagai web developer di Bali. Dalam proyek ERP, saya mengerjakan antarmuka, logika transaksi, dan integrasi akuntansi.",
    "specialties": [
      {
        "title": "Aplikasi bisnis",
        "description": "ERP, sistem operasional, dan aplikasi web."
      },
      {
        "title": "Frontend",
        "description": "React, Next.js, TypeScript, dan Tailwind CSS."
      },
      {
        "title": "Backend & integrasi",
        "description": "PHP, Laravel, CodeIgniter, Node.js, dan MySQL."
      }
    ]
  },
  "experience": {
    "heading": "Pengalaman.",
    "developer": {
      "role": "Web Developer",
      "period": "Feb 2024 – sekarang",
      "description": "Mengembangkan sistem ERP, situs web, dan aplikasi operasional perusahaan."
    },
    "qa": {
      "role": "Quality Assurance Engineer (Magang)",
      "period": "Okt 2021 – Jan 2022",
      "description": "Menguji aplikasi web dan mobile, mendokumentasikan bug, dan menyusun laporan pengujian."
    }
  },
  "certificates": {
    "heading": "Sertifikasi.",
    "bnsp": "Sertifikat Kompetensi BNSP – Software Development",
    "expired": "Kedaluwarsa"
  },
  "contact": {
    "heading": "Hubungi saya",
    "description": "Punya proyek web atau ERP yang ingin dibahas? Kirim pesan lewat formulir ini.",
    "name": "Nama",
    "email": "Email",
    "message": "Pesan",
    "sending": "Mengirim…",
    "send": "Kirim pesan",
    "success": "Pesan berhasil dikirim.",
    "close": "Tutup",
    "error": "Pesan gagal dikirim. Silakan coba lagi atau hubungi saya lewat email."
  },
  "backToTop": "Kembali ke atas"
};

const en: typeof id = {
  "metadata": {
    "title": "Ida Bagus Dwi Putra Purnawa | ERP Web Developer in Bali",
    "description": "Explore Dwi Putra’s portfolio. I’m a Bali-based web developer working on ERP purchasing and sales modules, business applications, and accounting integrations."
  },
  "skip": "Skip to content",
  "hero": {
    "description": "I develop purchasing, sales, and accounting modules for ERP systems.",
    "projects": "View projects",
    "experience": "Experience",
    "download": "Download CV",
    "stack": "Core technology stack",
    "location": "Based in Bali, Indonesia",
    "portrait": "Portrait of Ida Bagus Dwi Putra Purnawa"
  },
  "cv": {
    "description": "Choose a language to download the PDF.",
    "close": "Close"
  },
  "nav": {
    "label": "Main navigation",
    "home": "Dwi Putra, home",
    "projects": "Projects",
    "about": "About",
    "experience": "Experience",
    "theme": "Switch theme",
    "contact": "Contact"
  },
  "projects": {
    "heading": "Selected projects",
    "scope": "Project scope",
    "contributions": {
      "label": "Contributions",
      "banyuatis": ["Purchasing", "Sales", "Accounting integration"],
      "ngewedang": ["Materials and retail purchasing", "Down payments, invoice payments, and returns", "Accounting integration"],
      "farm": ["Administrative automation", "Data processing", "Daily reporting"]
    },
    "illustration": {
      "receipt": "Return",
      "invoice": "Invoice",
      "deposit": "Deposit",
      "balance": "Balance",
      "report": "Daily report",
      "records": "48 records",
      "days": ["M", "T", "W", "T", "F", "S", "S"],
      "returnsAlt": "A return receipt for IDR 150,000 linked to two journal entries for the same amount.",
      "invoiceAlt": "An invoice for IDR 1,000,000 with a deposit of IDR 300,000 and an outstanding balance of IDR 700,000.",
      "reportAlt": "Daily record counts from Monday to Sunday, totaling 48 records."
    },
    "role": "Role",
    "technology": "Tech stack",
    "banyuatis": "I worked on purchasing, sales, and accounting, including stock movements and integration with the accounting system.",
    "ngewedang": "I integrated purchasing for materials and retail products with accounting, including down payments, invoice payments, and purchase returns.",
    "farm": "This application automates administrative tasks, data processing, and daily reporting for livestock operations.",
    "farmTitle": "Livestock Operations System",
    "tags": {
      "purchasing": "Purchasing",
      "sales": "Sales",
      "accounting": "Accounting",
      "automation": "Automation",
      "reporting": "Reporting"
    }
  },
  "about": {
    "heading": "About me.",
    "description": "I’m a web developer based in Bali. On ERP projects, I work on user interfaces, transaction logic, and accounting integrations.",
    "specialties": [
      {
        "title": "Business applications",
        "description": "ERP, operations systems, and web applications."
      },
      {
        "title": "Frontend",
        "description": "React, Next.js, TypeScript, and Tailwind CSS."
      },
      {
        "title": "Backend & integrations",
        "description": "PHP, Laravel, CodeIgniter, Node.js, and MySQL."
      }
    ]
  },
  "experience": {
    "heading": "Experience.",
    "developer": {
      "role": "Web Developer",
      "period": "Feb 2024 – present",
      "description": "Developed ERP systems, websites, and applications for business operations."
    },
    "qa": {
      "role": "Quality Assurance Engineer (Intern)",
      "period": "Oct 2021 – Jan 2022",
      "description": "Tested web and mobile applications, documented bugs, and prepared test reports."
    }
  },
  "certificates": {
    "heading": "Certifications.",
    "bnsp": "BNSP Competency Certificate – Software Development",
    "expired": "Expired"
  },
  "contact": {
    "heading": "Contact me",
    "description": "Have a web or ERP project in mind? Send me a message.",
    "name": "Name",
    "email": "Email",
    "message": "Message",
    "sending": "Sending…",
    "send": "Send message",
    "success": "Your message was sent.",
    "close": "Close",
    "error": "Your message could not be sent. Please try again or contact me by email."
  },
  "backToTop": "Back to top"
};

const dictionaries = { id, en };

export type Dictionary = typeof id;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
