# Hosting di Vercel Hobby + Neon Free, DNS di Cloudflare (Rp0/bulan)

> Diputuskan 2 Des 2026, dicatat 9 Des 2026. ADR ini menggantikan seluruh [ADR-0005](0005-vps-bersama-waregos-lewat-cloudflare-tunnel.md) dan bagian hosting [ADR-0003](0003-typescript-self-hosted-di-vps.md) (server, Docker Compose di produksi, backup VPS). Keputusan bahasa, OCR di laptop, dan monorepo TypeScript di ADR-0003 tetap berlaku.

VPS Biznet Gio yang dipakai bersama Waregos (ADR-0005) terasa terlalu mahal untuk proyek tanpa pemasukan, dan tidak akan diperpanjang. TahuHak adalah proyek **non-profit tanpa tombol donasi**, jadi anggaran hosting-nya **Rp0 per bulan**. Biaya yang tersisa hanya domain `tahuhak.id`.

## Keputusan

1. **Web Next.js berjalan di Vercel Hobby.** Hobby hanya untuk penggunaan pribadi dan non-komersial. TahuHak memenuhi syarat itu selama tetap tanpa iklan, tanpa donasi, dan tanpa layanan berbayar. Kalau suatu saat ada pemasukan, keputusan ini harus ditinjau ulang.
2. **Postgres berjalan di Neon Free**, satu proyek untuk TahuHak. Skema dan migrasi tetap lewat Drizzle.
3. **DNS domain dikelola di Cloudflare**, dan domain dibeli lewat Cloudflare dengan harga standar. Cloudflare Tunnel dan cloudflared tidak dipakai lagi.
4. **TahuHak tidak bergantung pada VPS Biznet Gio maupun jadwal cutover Waregos.** Tidak ada kontainer, jaringan, atau volume TahuHak di server itu.
5. **Tetap seperti ADR-0005:** tidak ada model lokal di produksi, jadi Penerjemah memakai Padanan Istilah + full-text search (ADR-0004). Ingestion dan OCR tetap dijalankan di laptop pengembang, lalu hasilnya diimpor ke Neon.
6. **Docker Compose hanya untuk pengembangan lokal** (`docker-compose.dev.yml`), tidak untuk produksi.
7. Detail deploy (variabel lingkungan, region Neon, cara impor data, backup) dikerjakan di tiket deploy #19 versi Vercel + Neon.

## Batas free tier yang relevan (dicek 9 Des 2026)

| Layanan | Batas | Dampak ke TahuHak |
|---|---|---|
| Neon Free | 1 GB penyimpanan per proyek | Cukup untuk Topik PHK. Perlu diukur ulang sebelum ingest semua Perda (lihat Consequences) |
| Neon Free | 100 CU-jam per proyek per bulan, compute tidur setelah 5 menit tanpa aktivitas | Permintaan pertama setelah sepi kena cold start |
| Neon Free | Riwayat pemulihan 6 jam | Bukan pengganti backup |
| Vercel Hobby | Function maksimal 300 detik, 4 CPU-jam Active CPU per bulan | Cukup karena Jawaban dirakit, bukan dikarang LLM |
| Vercel Hobby | Runtime log disimpan 1 jam | Lihat bagian privasi |

Sumber: https://neon.com/docs/introduction/free-plan dan https://vercel.com/docs/plans/hobby. Angka free tier bisa berubah, jadi cek lagi sebelum rilis publik.

## Privasi (ADR-0002)

Vercel dan Neon menjadi **pemroses** data. TLS sekarang berakhir di Vercel, jadi isi permintaan, termasuk Pertanyaan Pengguna, terbaca di sana. Syarat ADR-0002 tetap berlaku dengan penyesuaian berikut:

- Kode aplikasi tidak boleh menulis isi Pertanyaan Pengguna ke log (`console.log` atau sejenisnya), karena runtime log Vercel ikut menyimpannya.
- Vercel dan Neon disebut sebagai pemroses di Kebijakan Privasi, termasuk lokasi datanya bila di luar Indonesia.
- Alasan ADR-0003 menolak Vercel ("menambah satu tempat lagi yang menyimpan log request") diterima sebagai risiko demi biaya Rp0, dengan dua syarat di atas sebagai pengamannya.

## Considered Options

- **Tetap di VPS Biznet Gio bersama Waregos (ADR-0005):** ditolak. Biayanya bulanan, VPS tidak diperpanjang, dan kegagalan TahuHak tidak perlu lagi dijaga agar tidak menyentuh Waregos.
- **VPS sendiri (Hostinger KVM 2, rencana awal ADR-0003):** ditolak karena berbayar.
- **Supabase Free:** tidak diambil. Alasan di ADR-0003 (500 MB, proyek di-pause bila tidak aktif) masih berlaku, dan Better Auth + Drizzle tidak butuh fitur tambahan Supabase.

## Consequences

- Batas 1 GB Neon Free adalah risiko utama untuk tahap Perda (keputusan produk #5: semua Perda Sulsel dan Makassar). Ukuran database diukur setelah slice PHK, lalu diputuskan sebelum ingest Perda: memangkas yang disimpan, memecah proyek, atau naik paket.
- Rencana "cron malam di VPS" untuk pembaruan data (`docs/keputusan-produk.md`) tidak punya tempat lagi. Penjadwalnya diputuskan di tiket tersendiri.
- Backup `pg_dump` berkala ke penyimpanan di luar Neon tetap tanggung jawab pengembang.
- Preview deploy otomatis per PR sekarang tersedia dari Vercel.
- Uptime dan pembaruan keamanan server tidak lagi diurus pengembang, tapi TahuHak ikut berhenti bila kuota free tier habis sampai periode berikutnya.
