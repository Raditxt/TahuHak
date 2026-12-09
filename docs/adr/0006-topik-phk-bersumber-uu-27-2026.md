# Topik PHK bersumber UU 27/2026, aturan lama disimpan sebagai dicabut

> Diputuskan lewat grilling re-plan slice PHK, 9 Des 2026. Bunyi Pasal dicek pengembang dari PDF Kemnaker (176 hal., teks berupa gambar): https://jdih.kemnaker.go.id/peraturan/detail/3126/undang-undang-nomor-27-tahun-2026

Spec #3 berasumsi UU Pelindungan Ketenagakerjaan baru berlaku sekitar akhir 2027, sehingga aturan PHK yang berlaku tetap UU 13/2003 sebagaimana diubah UU 6/2023 ditambah PP 35/2021. Asumsi itu keliru. UU 27/2026 berlaku **28 Okt 2026** (Pasal 313). Pasal 311 mencabut UU 13/2003 seluruhnya serta Pasal 80a dan Pasal 81 Lampiran UU 6/2023. Angka "akhir 2027" kemungkinan berasal dari Pasal 312, yaitu batas PP baru paling lambat 28 Okt 2027.

## Keputusan

1. **Pasal kandidat Topik PHK diambil dari UU 27/2026**, ditambah Pasal PP 35/2021 yang masih berlaku. Jawaban hanya memakai Pasal dari Peraturan yang berlaku (ADR-0004).
2. **PP 35/2021 tetap berlaku sepanjang tidak bertentangan** dengan UU 27/2026 (Pasal 310b). Pasal mana yang bertentangan dinilai manusia dalam tiket `[HUMAN]` tersendiri. Mesin tidak menebaknya.
3. **UU 13/2003, UU 6/2023, dan PP 35/2021 yang sudah diingest tetap disimpan.** UU 13/2003 berstatus dicabut dengan Dasar Status Pasal 311 UU 27/2026. Pasal 81 Lampiran UU 6/2023 dicabut dengan Dasar Status Pasal 311 huruf b. Riwayat Versi Pasal hasil Parser Perubahan tetap disimpan, karena masih dipakai untuk perkara yang tunduk pada Pasal 300.
4. **Kasus lama hanya dilayani lewat pemberitahuan di Topik**, bukan Topik kurasi tersendiri. Pemicunya bunyi Pasal 300: gugatan yang **sudah didaftarkan ke PHI** sebelum UU 27/2026 berlaku diperiksa dengan UU 13/2003 jo. UU 6/2023. Pemicunya bukan tanggal PHK. Pemberitahuan menautkan ke halaman Pasal lama. Orang yang di-PHK sebelum 28 Okt 2026 tetapi belum menggugat diarahkan ke bantuan hukum.
5. Pemberitahuan itu **tidak boleh berbunyi pasti** untuk PHK sebelum 28 Okt 2026 yang belum digugat. UU 27/2026 tidak mengaturnya secara tegas, dan menyimpulkannya berarti menafsir. Pasal 304 (pengawasan dan penyidikan pidana) tidak masuk pemberitahuan Topik ini.

6. **Status Pasal-Pasal UU 13/2003 tidak diganti.** Yang menjadi "dicabut" adalah Status Peraturan-nya. Pencarian dan Jawaban hanya memakai Versi Terkini dari Peraturan berstatus berlaku. Pasal 81 Lampiran UU 6/2023 berstatus Pasal "dicabut" (GLOSSARY).
7. **Pasal PP 35/2021 berstatus berlaku dengan Dasar Status Pasal 310b UU 27/2026**, ditambah catatan "berlaku sepanjang tidak bertentangan dengan UU 27/2026". Mengingat PP 35/2021 menyebut UU 13/2003, jadi Pasal 310b menjangkaunya langsung, tanpa perlu rantai lewat Pasal 184 huruf b Lampiran UU 6/2023. Pasal yang dinilai bertentangan tidak diberi status baru. Pasal itu hanya dikeluarkan dari Pasal kandidat Topik, dan alasannya dicatat per Pasal di file konten repo. Tafsir pengembang tidak dijadikan Status.
8. **Cakupan Topik PHK:**
   - Bab PHK UU 27/2026, termasuk hak akibat PHK dan penyelesaian perselisihan;
   - ketentuan pidana atau sanksi yang terkait hak akibat PHK;
   - Pasal PP 35/2021 yang lolos penilaian;
   - Pasal 300 UU 27/2026 untuk pemberitahuan.

   Bila setelah OCR ternyata penyelesaian perselisihan masih diatur UU 2/2004, UU 2/2004 ikut diingest.
9. **Putusan MK untuk slice ini hanya dicek atas UU 27/2026.** Kurasi amar atas UU 13/2003 dan UU 6/2023 ditunda. Halaman Pasal lama memuat tautan statis ke Putusan 168/PUU-XXI/2023.
10. **Perppu 2/2022 tidak dijadikan Peraturan tersendiri.** "Sejak kapan" perubahan oleh Pasal 81 Lampiran tetap memakai tanggal berlaku UU 6/2023, dan keterbatasan ini dibiarkan tercatat di `apps/ingest/src/status.ts`. Sekarang nilainya hanya untuk perkara Pasal 300, sehingga tidak sebanding dengan biaya memodelkan relasi "ditetapkan menjadi UU".
11. **Tinjauan manual teks Pasal 81 Lampiran ditinggalkan.** Halaman Pasal lama tampil apa adanya dengan label OCR dan tautan PDF resmi.

12. **Pencabutan oleh Pasal 311 dicatat lewat file kurasi di repo**, tidak diurai parser. File itu menyebut Peraturan atau Pasal sasaran dan Pasal pencabutnya, lalu dimuat saat ingest untuk mengisi Relasi Peraturan "mencabut" serta Status dan Dasar Status. Parser pencabutan otomatis ditunda sampai ingest Perda, karena di sana pencabutan jauh lebih banyak.
13. **UU 27/2026 di-OCR dan diingest seluruhnya.** Tinjauan manual hanya untuk Bab PHK dan Bab Penutup. Pasal lain tampil dengan label OCR.

## Considered Options

- **Tetap di UU 13/2003 + Lampiran UU 6/2023 + PP 35/2021, dengan UU 27/2026 hanya sebagai pemberitahuan**: ditolak. Jawaban akan mengutip Peraturan yang sudah dicabut sebagai aturan yang berlaku.
- **Topik kurasi tersendiri untuk kasus lama**: ditolak untuk slice ini. Pekerjaan tinjauan teks dan Uraian Awam jadi dua kali lipat, padahal kasus yang tercakup Pasal 300 sempit.
- **Membuang data UU 13/2003**: ditolak. Halaman Pasal lama dibutuhkan untuk pemberitahuan Pasal 300, dan pola menyimpan Peraturan dicabut sudah dipakai untuk Perda (keputusan produk #5).

## Consequences

- UU 27/2026 harus diingest. Teksnya berupa gambar, jadi perlu OCR di laptop (ADR-0003), dan Pasal kandidat ditinjau manual.
- Bagian "Further Notes" spec #3 tentang UU Pelindungan Ketenagakerjaan ("belum berlaku", "sampai sekitar akhir 2027") tidak berlaku lagi.
- AC #10 "Peraturan belum berlaku tanpa isi" kehilangan kasus pemicunya.
- Begitu PP baru terbit (paling lambat 28 Okt 2027, Pasal 312), Pasal PP 35/2021 di Topik harus ditinjau ulang.
