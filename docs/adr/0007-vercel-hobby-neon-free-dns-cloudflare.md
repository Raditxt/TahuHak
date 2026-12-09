# Hosting di Vercel Hobby + Neon Free, DNS di Cloudflare (Rp0/bulan)

> Diputuskan 2 Des 2026, dicatat 9 Des 2026. ADR ini menggantikan seluruh [ADR-0005](0005-vps-bersama-waregos-lewat-cloudflare-tunnel.md) dan bagian hosting [ADR-0003](0003-typescript-self-hosted-di-vps.md): server VPS, Docker Compose di produksi, Anggaran sumber daya, backup dan uptime di Consequences, serta penolakan Vercel di Considered Options. Yang tetap berlaku dari ADR-0003: TypeScript penuh dalam monorepo pnpm, OCR di laptop, dan penolakan ingestion Python.

VPS Biznet Gio yang dipakai bersama Waregos (ADR-0005) terasa terlalu mahal untuk proyek tanpa pemasukan, dan tidak akan diperpanjang. TahuHak adalah proyek **non-profit tanpa tombol donasi**, jadi anggaran hosting-nya **Rp0 per bulan**. Biaya yang tersisa hanya domain `tahuhak.id`.

## Keputusan

1. **Web Next.js berjalan di Vercel Hobby.** Hobby dimaksudkan untuk penggunaan pribadi dan non-komersial, dan TahuHak yang non-profit tanpa donasi masuk ke situ. Batas "komersial" menurut syarat layanan Vercel dicek ulang sebelum rilis publik, dan keputusan ini ditinjau ulang bila TahuHak suatu saat punya pemasukan.
2. **Postgres berjalan di Neon Free**, satu proyek untuk TahuHak. Skema dan migrasi tetap lewat Drizzle.
3. **DNS dikelola di Cloudflare, mode DNS only (proxy mati).** Cloudflare Registrar tidak menjual `.id`, jadi `tahuhak.id` dibeli di registrar `.id`, lalu nameserver-nya diarahkan ke Cloudflare. Kapan domain dibeli tetap mengikuti `docs/keputusan-produk.md` (sebelum rilis publik). Karena proxy mati, Cloudflare tidak berada di jalur permintaan. Cloudflare Tunnel dan cloudflared tidak dipakai lagi.
4. **TahuHak tidak bergantung pada VPS Biznet Gio maupun jadwal cutover Waregos.** Tidak ada kontainer, jaringan, atau volume TahuHak di server itu.
5. **Tetap seperti ADR-0005:** tidak ada model lokal di produksi, jadi Penerjemah memakai Padanan Istilah + full-text search (ADR-0004). Ingestion dan OCR tetap dijalankan di laptop pengembang, lalu hasilnya diimpor ke Neon.
6. **Docker Compose hanya untuk pengembangan lokal** (`docker-compose.dev.yml`), tidak untuk produksi.
7. Detail deploy (variabel lingkungan, region Neon, cara impor data, backup) dikerjakan di tiket deploy #19, yang judul dan isinya perlu disesuaikan dengan ADR ini.

## Batas free tier yang relevan (dicek 9 Des 2026)

| Layanan | Batas | Dampak ke TahuHak |
|---|---|---|
| Neon Free | 1 GB penyimpanan per proyek | Belum diukur. Lihat Consequences |
| Neon Free | 100 CU-jam per proyek per bulan, compute tidur setelah 5 menit tanpa aktivitas | Permintaan pertama setelah sepi kena cold start |
| Neon Free | Riwayat pemulihan 6 jam, maksimal 1 GB perubahan | Bukan pengganti backup |
| Neon Free | Egress publik 5 GB per proyek per bulan | Impor dan `pg_dump` ikut dihitung |
| Vercel Hobby | Function maksimal 300 detik, 4 jam Active CPU per bulan | Belum diukur. Jawaban dirakit tanpa LLM, jadi diharapkan ringan |
| Vercel Hobby | Runtime log disimpan 1 jam | Lihat bagian privasi |
| Vercel Hobby | Kuota terlampaui: fitur berhenti sampai 30 hari berlalu, dan tim Hobby yang di-pause tidak aktif sendiri | Lihat Consequences |

Sumber: https://neon.com/docs/introduction/plans, https://vercel.com/docs/plans/hobby, dan https://vercel.com/docs/limits/fair-use-guidelines. Angka free tier bisa berubah, jadi cek lagi sebelum rilis publik.

## Privasi (ADR-0002)

Vercel dan Neon menjadi **pemroses** data. TLS sekarang berakhir di Vercel, jadi isi permintaan, termasuk Pertanyaan Pengguna, terbaca di sana. Syarat ADR-0002 tetap berlaku dengan penyesuaian berikut:

- **Pertanyaan Pengguna hanya dikirim lewat body POST**, tidak pernah lewat path atau query string, karena runtime log Vercel mencatat URL permintaan.
- Kode aplikasi tidak boleh menulis isi Pertanyaan Pengguna ke log (`console.log` atau sejenisnya), karena runtime log Vercel ikut menyimpannya.
- Vercel dan Neon disebut sebagai pemroses di Kebijakan Privasi, termasuk lokasi datanya bila di luar Indonesia. Cloudflare tidak lagi disebut sebagai pemroses transit selama proxy-nya mati (keputusan 3).
- Memilih Vercel berarti menerima risiko yang dulu menjadi alasan ADR-0003 menolaknya ("menambah satu tempat lagi yang menyimpan log request"). Risiko itu ditukar dengan biaya Rp0, dan dua syarat pertama di atas menjadi pengamannya.

## Considered Options

- **Tetap di VPS Biznet Gio bersama Waregos (ADR-0005):** ditolak. Biayanya bulanan dan VPS tidak diperpanjang.
- **VPS sendiri (Hostinger KVM 2, rencana awal ADR-0003):** ditolak karena berbayar.
- **Supabase Free:** tidak diambil. Alasan di ADR-0003 (500 MB, proyek di-pause bila tidak aktif) masih berlaku, dan Better Auth + Drizzle tidak butuh fitur tambahan Supabase.
- **Proxy Cloudflare menyala (awan oranye):** tidak diambil. Cloudflare akan kembali menjadi pemroses transit yang bisa membaca isi permintaan, sementara Vercel sudah menyediakan HTTPS dan mitigasi DDoS.

## Consequences

- Ukuran database belum diukur. ADR-0006 meng-ingest UU 27/2026 seluruhnya dan tetap menyimpan UU 13/2003, UU 6/2023, dan PP 35/2021, sehingga ukuran slice PHK perlu dicek terhadap batas 1 GB saat deploy (#19). Untuk tahap Perda (keputusan produk #5: semua Perda Sulsel dan Makassar), keputusan diambil sebelum ingest: memangkas yang disimpan, memecah proyek, atau naik paket.
- Rencana "cron malam di VPS" untuk pembaruan data (`docs/keputusan-produk.md`) tidak punya tempat lagi. Penjadwalnya diputuskan di tiket tersendiri.
- Backup `pg_dump` berkala ke penyimpanan di luar Neon tetap tanggung jawab pengembang. Caranya diatur di #19.
- Preview deploy otomatis per PR sekarang tersedia dari Vercel.
- Uptime dan pembaruan keamanan server tidak lagi diurus pengembang. Sebagai gantinya, TahuHak bisa berhenti bila kuota free tier habis. Di Vercel, fitur yang kuotanya habis baru bisa dipakai lagi setelah 30 hari, dan tim yang di-pause harus dipulihkan manual.
