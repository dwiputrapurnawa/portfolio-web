import type { Metadata } from "next";
import { getPortfolioMetadata } from "./metadata";
import type { Locale } from "./dictionaries";

export const banyuatisPaths = {
  id: "/proyek/erp-kopi-banyuatis",
  en: "/en/projects/erp-kopi-banyuatis",
};

const id = {
  metadata: {
    title: "ERP Kopi Banyuatis | Demo Retur Penjualan",
    description: "Coba demo retur penjualan ERP Kopi Banyuatis dan tantangan cari bug. Pelajari cara antrean jurnal mengirim transaksi ke Akunta.",
  },
  queueNote: {
    label: "Catatan teknis",
    title: "Kenapa jurnal ERP diproses lewat antrean?",
    intro: "Saat Akunta sedang bermasalah, pengguna tetap bisa menyimpan transaksi di ERP. Pengiriman jurnal berjalan terpisah melalui proses terjadwal.",
    steps: [
      ["Transaksi ERP", "Simpan transaksi"],
      ["Antrean jurnal", "Tunggu proses terjadwal"],
      ["Akunta", "Terima dan catat jurnal"],
    ],
    retry: "Jika pengiriman gagal, status dan rincian kesalahan bisa diperiksa di transaksi yang sama. Pengguna bisa mencoba ulang sinkronisasi dari sana."
  },
  label: "Studi kasus",
  link: "Lihat studi kasus",
  back: "Kembali ke proyek",
  challenge: "Coba tantangan cari bug",
  summary: "Menghubungkan transaksi ERP Kopi Banyuatis dengan Akunta lewat antrean jurnal dan status sinkronisasi yang bisa dipantau pengguna.",
  sections: [
    {
      title: "Konteks proyek",
      paragraphs: [
        "ERP Kopi Banyuatis menangani pembelian, penjualan, dan persediaan. Transaksi seperti faktur penjualan, pembayaran piutang, dan retur juga perlu dicatat di Akunta. Proses pencatatan di ERP perlu tetap bisa berjalan saat layanan akuntansi belum tersedia.",
      ],
    },
    {
      title: "Kontribusi saya",
      paragraphs: [
        "Saya menangani modul pembelian, penjualan, dan akunting. Pada integrasi Akunta, saya mengerjakan sinkronisasi saldo awal utang pemasok, penerbitan jurnal penjualan, pembayaran piutang, dan jurnal retur penjualan.",
        "Saya juga menambahkan status jurnal, riwayat sinkronisasi, dan rincian kegagalan di layar transaksi. Pengguna bisa mencoba ulang sinkronisasi yang gagal dari modul terkait.",
      ],
    },
    {
      title: "Keputusan teknis",
      highlight: true,
      paragraphs: [
        "Saat ERP menyimpan transaksi, data yang perlu dikirim ke Akunta dicatat dalam antrean. Proses terjadwal mengirimkannya secara terpisah, sehingga pengguna tidak perlu menunggu respons Akunta untuk menyimpan transaksi di ERP.",
        "Untuk penerbitan jurnal penjualan, proses mengunci baris faktur dan antrean selama pemrosesan. Jika ID jurnal dari Akunta sudah tersimpan, ID itu digunakan kembali untuk menghindari penerbitan ganda.",
      ],
    },
    {
      title: "Apa yang bisa dilakukan pengguna",
      paragraphs: [
        "Dari layar retur penjualan, pengguna dapat melihat status penerbitan, membuka rincian jurnal, dan memeriksa riwayat sinkronisasi. Jika pengiriman gagal, pengguna dapat mencoba ulang dari transaksi yang sama.",
      ],
    },
  ],
};

const en: typeof id = {
  metadata: {
    title: "Kopi Banyuatis ERP | Sales Return Demo",
    description: "Try the Kopi Banyuatis ERP sales return demo and bug challenge. See how a journal queue sends sales return entries to Akunta.",
  },
  queueNote: {
    label: "Technical note",
    title: "Why does the ERP queue journal entries?",
    intro: "When Akunta is unavailable, users can still save transactions in the ERP. A scheduled job sends the journal entries separately.",
    steps: [
      ["ERP transaction", "Save the transaction"],
      ["Journal queue", "Wait for the scheduled job"],
      ["Akunta", "Receive and post the journal"],
    ],
    retry: "If a sync fails, users can check the status and error details on the same transaction and retry the sync from there."
  },
  label: "Case study",
  link: "View case study",
  back: "Back to projects",
  challenge: "Try the bug challenge",
  summary: "Connecting Kopi Banyuatis ERP transactions to Akunta through a journal queue, with sync status visible to users.",
  sections: [
    {
      title: "Project context",
      paragraphs: [
        "Kopi Banyuatis uses its ERP for purchasing, sales, and inventory. Sales invoices, receivables payments, and returns also need to be recorded in Akunta. Users needed to keep recording transactions in the ERP when the accounting service was unavailable.",
      ],
    },
    {
      title: "My contribution",
      paragraphs: [
        "I worked on purchasing, sales, and accounting. For the Akunta integration, I worked on syncing supplier opening balances, publishing sales journals, syncing receivables payments, and posting sales return journals.",
        "I also added journal status, sync history, and failure details to transaction screens. Users can retry failed syncs from the relevant module.",
      ],
    },
    {
      title: "Technical decisions",
      highlight: true,
      paragraphs: [
        "When the ERP saves a transaction, it queues the data for Akunta. A scheduled process sends it separately, so users can save transactions without waiting for a response from Akunta.",
        "When publishing a sales journal, the worker locks the invoice and queue records during processing. If the ERP already has an Akunta journal ID, it reuses that ID to avoid issuing a duplicate.",
      ],
    },
    {
      title: "What users can do",
      paragraphs: [
        "From the sales return screen, users can check posting status, open journal details, and review sync history. If a sync fails, they can retry it from the same transaction.",
      ],
    },
  ],
};

export const banyuatisCaseStudy = { id, en };

export function getBanyuatisMetadata(locale: Locale): Metadata {
  return {
    ...getPortfolioMetadata(locale),
    ...banyuatisCaseStudy[locale].metadata,
    alternates: {
      canonical: banyuatisPaths[locale],
      languages: { ...banyuatisPaths, "x-default": banyuatisPaths.id },
    },
  };
}
