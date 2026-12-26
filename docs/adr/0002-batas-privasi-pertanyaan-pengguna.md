# Batas privasi Pertanyaan Pengguna

Keputusan produk #11 ("tidak disimpan sama sekali") dirumuskan ulang agar bisa dipenuhi secara teknis, karena penyedia LLM, log server, dan penghitungan kuota tak terhindarkan menyentuh data permintaan. Aturannya:

- TahuHak tidak menulis Pertanyaan Pengguna ke database, log aplikasi, maupun analitik miliknya.
- Penyedia LLM hanya yang menjamin input tidak dipakai untuk pelatihan dan retensinya minimal. Tingkat gratis yang melatih model dengan input dilarang.
- Kuota tanpa login dihitung dari hash IP harian yang dibuang setelah 24 jam.
- Pengecualian sempit: kalau sebuah Pertanyaan Pengguna tidak menemukan Pasal apa pun, sebagian kata kuncinya boleh disimpan untuk memperkaya Padanan Istilah. Ceritanya tidak pernah disimpan. Penyaringannya dua tahap:
  1. Nama diri, angka, dan segala bentuk nomor (telepon, NIK, rekening, nomor perkara, plat kendaraan) dibuang.
  2. Dari sisanya, hanya token yang cocok dengan Padanan Istilah atau kamus kata umum bahasa Indonesia yang disimpan. Token lain dibuang.
- **Diperbarui 26 Des 2026 mengikuti [ADR-0007](0007-vercel-hobby-neon-free-dns-cloudflare.md):** Vercel dan Neon adalah **pemroses** data, dan isi permintaan terbaca di Vercel. Syaratnya, Pertanyaan Pengguna hanya dikirim lewat body POST (tidak lewat path atau query string), kode aplikasi tidak menulis isinya ke log karena runtime log disimpan Vercel, dan Vercel serta Neon disebut sebagai pemroses di Kebijakan Privasi, termasuk lokasi datanya bila di luar Indonesia. Cloudflare hanya mengurus DNS dan tidak berada di jalur permintaan selama proxy-nya mati. Sebelumnya Cloudflare diterima sebagai pemroses transit lewat Cloudflare Tunnel (ADR-0005).
- Laporan Kesalahan boleh disimpan karena dikirim pengguna dengan sadar. Formulirnya memperingatkan agar tidak menulis data pribadi.

Rumusan ini menjadi dasar Kebijakan Privasi dan DPIA. Setiap pilihan vendor (LLM, hosting, logging) harus lolos aturan ini.
