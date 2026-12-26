# TahuHak

Bahasa domain TahuHak: membantu warga menemukan Pasal yang relevan dengan masalah sehari-hari, sebagai pengetahuan awal (bukan nasihat hukum).

## Peraturan dan isinya

**Peraturan**:
Satu produk hukum tertulis resmi (UUD, UU, Perppu, PP, Perpres, Permen, Perda) yang dikenali dari jenis, nomor, dan tahunnya.
_Avoid_: regulasi, dokumen, produk hukum

**Pasal**:
Satuan isi Peraturan yang menjadi satuan kutipan TahuHak; bisa terdiri atas beberapa Ayat.
_Avoid_: artikel, ketentuan

**Pasal Sisipan**:
Pasal bernomor dengan huruf (mis. Pasal 5A) yang disisipkan ke sebuah Peraturan oleh Peraturan Pengubah.

**Lampiran**:
Bagian resmi yang dilampirkan pada sebuah Peraturan dan tidak terpisahkan darinya. Lampiran bisa memuat Peraturan lain secara utuh: Lampiran UU 6/2023 adalah teks Perppu 2/2022. Pasal di Lampiran disimpan sebagai Pasal milik Peraturan itu, dengan rujukan "Lampiran, Pasal N".

**Asal Teks**:
Cara teks sebuah Pasal diperoleh: **digital** (dari lapisan teks PDF resmi) atau **OCR** (dibaca mesin dari hasil scan, mungkin ada salah baca). Teks OCR selalu disertai tautan ke PDF resmi.

**OCR, diperiksa manual**:
Label pada sebuah Pasal ber-Asal Teks OCR yang teksnya sudah dibaca pengembang berdampingan dengan PDF resmi, dengan koreksinya tercatat di repo dan diterapkan saat ingest. Asal Teks-nya tetap OCR dan tetap disertai tautan ke PDF resmi. Label ini menyatakan pemeriksaan, bukan jaminan bebas salah.
_Avoid_: terverifikasi, teks resmi

**Penjelasan**:
Bagian resmi sebuah Peraturan (Penjelasan Umum dan Penjelasan Pasal demi Pasal) yang ditulis pembentuk peraturan.
_Avoid_: memakai kata ini untuk teks buatan AI

**Uraian Awam**:
Teks bahasa sehari-hari buatan AI, diperiksa pengembang, yang menerangkan maksud sebuah Pasal. Bukan bagian dari Peraturan.
_Avoid_: penjelasan, tafsiran, ringkasan

## Status dan perubahan

**Status Peraturan**:
Keadaan sebuah Peraturan secara keseluruhan: berlaku, dicabut, atau belum berlaku.

**Status Pasal**:
Keadaan sebuah Pasal: berlaku, diubah, dihapus, dicabut, atau dibatalkan MK. Bisa berbeda dari Status Peraturan-nya (mis. Peraturan berlaku tetapi satu Pasal-nya dibatalkan MK). "Dibatalkan MK" hanya dipakai bila **seluruh** Pasal dibatalkan; pembatalan satu Ayat atau frasa menjadi Catatan Putusan MK. Pasal Sisipan berstatus berlaku dengan Dasar Status teks Peraturan Pengubah penyisipnya. "Dicabut" dipakai untuk Pasal yang dinyatakan tidak berlaku oleh ketentuan pencabutan di Peraturan lain, sementara Peraturan-nya sendiri tetap berlaku (mis. Pasal 81 Lampiran UU 6/2023, dicabut Pasal 311 huruf b UU 27/2026). Bila seluruh Peraturan dicabut, Status Pasal-nya tidak ikut diganti: yang dicabut adalah Status Peraturan.

**Diubah**:
Istilah hukum untuk isi Peraturan yang direvisi oleh Peraturan Pengubah. Berbeda dari **dicabut** (seluruh Peraturan, atau Pasal tertentu, dinyatakan tidak berlaku oleh ketentuan pencabutan di Peraturan lain), **dihapus** (Pasal atau Ayat ditiadakan oleh Peraturan Pengubah), dan **dibatalkan** (dinyatakan tidak mengikat oleh putusan pengadilan).
_Avoid_: direvisi

**Versi Pasal**:
Bunyi sebuah Pasal persis seperti tertulis di satu Peraturan sumber. Pasal yang pernah diubah punya beberapa Versi Pasal; yang paling baru adalah **Versi Terkini**.
_Avoid_: teks konsolidasi, teks gabungan

**Catatan Perubahan**:
Keterangan pada sebuah Pasal yang menunjukkan Ayat mana yang diubah, oleh Peraturan Pengubah mana, dan sejak kapan. Bila Peraturan Pengubah hanya menulis ulang Ayat yang berubah, catatan ini memuat bunyi Ayat baru; teksnya tidak disambung ke bunyi lama.

**Peraturan Pengubah**:
Peraturan yang mengubah, menghapus, atau menyisipkan Pasal di Peraturan lain.

**Peraturan sasaran**:
Peraturan yang isinya diubah, dihapus, atau disisipi oleh sebuah Peraturan Pengubah (mis. UU 13/2003 bagi UU 6/2023).
_Avoid_: peraturan induk, peraturan lama

**Pasal Pengubah**:
Pasal di Peraturan Pengubah yang memuat perubahan atas satu Peraturan sasaran, dibuka dengan kalimat yang menyebut Peraturan itu (mis. Pasal 81 Lampiran UU 6/2023 untuk UU 13/2003).
_Avoid_: pasal perubahan, pasal omnibus

**angka perubahan**:
Satu butir bernomor urut di dalam Pasal Pengubah yang menyatakan satu tindakan (ubah, sisip, atau hapus) atas Pasal atau Ayat Peraturan sasaran, diikuti bunyi barunya bila ada (mis. "47. Ketentuan Pasal 156 diubah …"). Berbeda dari butir bernomor di dalam bunyi Pasal yang dikutip.
_Avoid_: butir perubahan, poin

**Relasi Peraturan**:
Hubungan tercatat antara dua Peraturan, mis. Peraturan Pengubah **mengubah** Peraturan sasaran.

**Dasar Status**:
Bukti yang menjadi landasan sebuah Status, beserta tanggalnya. Urutan kekuatannya: teks Peraturan atau Putusan MK (terkuat), lalu metadata relasi di sumber, lalu label status di sumber (terlemah). Status yang hanya didasarkan pada label sumber disebut belum diverifikasi.
_Avoid_: sumber status

**Putusan MK**:
Putusan Mahkamah Konstitusi atas pengujian UU/Perppu, yang menjadi Dasar Status Pasal atau melahirkan Catatan Putusan MK. Bukan isi jawaban.

**Catatan Putusan MK**:
Keterangan yang wajib tampil pada Pasal atau Peraturan yang dibatalkan MK hanya sebagian (ayat atau frasa), atau dinyatakan konstitusional/inkonstitusional bersyarat. Catatan ini tidak mengubah Status Pasal.
_Avoid_: status bersyarat

## Pengguna dan konten

**Topik**:
Satu situasi masalah sehari-hari dalam bahasa warga (mis. "Di-PHK, pesangon berapa?") yang menjadi pintu masuk terkurasi. Topik adalah unit yang dipilih saat menerjemahkan Pertanyaan Pengguna. Satu Topik bisa masuk lebih dari satu Kategori.
_Avoid_: sub-situasi, kartu, tema

**Kategori**:
Kelompok Topik untuk navigasi, disusun dari data aduan publik dan divalidasi warga (mis. "Kerja: PHK, pesangon, THR & upah"). Hubungannya banyak-ke-banyak dengan Topik: contohnya Topik "Dimintai uang tidak resmi" (pungli) ada di Kategori #5 Polisi & korban kejahatan, #9 Layanan publik, dan #10 Aturan kota.
_Avoid_: memakai "topik" untuk kelompok

**Padanan Istilah**:
Pasangan kurasi antara kata sehari-hari dan istilah hukum (mis. "dipecat" → "pemutusan hubungan kerja"), dipakai untuk menerjemahkan Pertanyaan Pengguna menjadi kata kunci pencarian.
_Avoid_: sinonim, kamus

**Penerjemah**:
Bagian TahuHak yang mengubah Pertanyaan Pengguna menjadi kata kunci hukum dan memilih paling banyak satu Topik yang cocok. Bila tidak ada Topik yang cocok, kata kuncinya tetap dipakai untuk mencari Pasal. Penerjemah tidak menulis isi Jawaban.
_Avoid_: AI, chatbot, penerjemah bahasa

**Jawaban**:
Rakitan Pasal yang relevan beserta teks, Uraian Awam, Status, Catatan Putusan MK, dan langkah selanjutnya dari Topik, ditambah disclaimer. Seluruh isinya sudah diperiksa sebelumnya; tidak ada kalimat hukum yang dikarang saat itu.
_Avoid_: jawaban AI

**Pertanyaan Pengguna**:
Pertanyaan atau cerita bebas yang diketik pengguna ke AI. Tidak pernah disimpan oleh TahuHak.
_Avoid_: query, prompt, chat

**Laporan Kesalahan**:
Laporan yang sengaja dikirim pengguna tentang Pasal, Status, atau Uraian Awam yang keliru.
_Avoid_: issue (issue adalah tiket GitHub yang dibuat pengembang dari Laporan Kesalahan yang valid)
