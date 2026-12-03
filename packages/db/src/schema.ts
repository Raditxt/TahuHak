import { boolean, date, integer, pgEnum, pgTable, real, serial, text, timestamp, unique } from "drizzle-orm/pg-core";

export const asalTeks = pgEnum("asal_teks", ["digital", "ocr"]);
export const penilaianTeks = pgEnum("penilaian_teks", ["digital", "ocr-layak", "perlu-ocr"]);
export const bagianPasal = pgEnum("bagian_pasal", ["batang", "lampiran"]);

export const peraturan = pgTable(
  "peraturan",
  {
    id: serial("id").primaryKey(),
    jenis: text("jenis").notNull(), 
    nomor: text("nomor").notNull(),
    tahun: integer("tahun").notNull(),
    judul: text("judul").notNull(),
    asalTeks: asalTeks("asal_teks").notNull(),
    tanggalDiundangkan: date("tanggal_diundangkan"),
    tanggalBerlaku: date("tanggal_berlaku"),
  },
  (t) => [unique().on(t.jenis, t.nomor, t.tahun)],
);

export const berkasSumber = pgTable("berkas_sumber", {
  id: serial("id").primaryKey(),
  peraturanId: integer("peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
  url: text("url").notNull(),
  halamanDetail: text("halaman_detail"),
  diambilPada: timestamp("diambil_pada", { withTimezone: true }).notNull(),
  sha256: text("sha256").notNull().unique(),
  path: text("path").notNull(),
  ukuran: integer("ukuran").notNull(),
  penilaianTeks: penilaianTeks("penilaian_teks"),
  kataAnehPer1000: real("kata_aneh_per_1000"),
});

export const pasal = pgTable(
  "pasal",
  {
    id: serial("id").primaryKey(),
    peraturanId: integer("peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
    bagian: bagianPasal("bagian").notNull().default("batang"),
    nomor: text("nomor").notNull(), 
    urutan: integer("urutan").notNull(),
    sisipan: boolean("sisipan").notNull().default(false),
  },
  (t) => [unique().on(t.peraturanId, t.bagian, t.nomor)],
);

export const versiPasal = pgTable(
  "versi_pasal",
  {
    id: serial("id").primaryKey(),
    pasalId: integer("pasal_id").notNull().references(() => pasal.id, { onDelete: "cascade" }),
    sumberPeraturanId: integer("sumber_peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
    rujukan: text("rujukan").notNull(),
    halaman: integer("halaman").array().notNull(),
    asalTeks: asalTeks("asal_teks").notNull(),
    perluTinjauan: boolean("perlu_tinjauan").notNull().default(false),
  },
  (t) => [unique().on(t.pasalId, t.sumberPeraturanId)],
);

export const ayat = pgTable("ayat", {
  id: serial("id").primaryKey(),
  versiPasalId: integer("versi_pasal_id").notNull().references(() => versiPasal.id, { onDelete: "cascade" }),
  urutan: integer("urutan").notNull(),
  nomor: text("nomor"), 
  teks: text("teks").notNull(),
});

export const penjelasan = pgTable("penjelasan", {
  id: serial("id").primaryKey(),
  versiPasalId: integer("versi_pasal_id").notNull().unique().references(() => versiPasal.id, { onDelete: "cascade" }),
  teks: text("teks").notNull(),
});

export const jenisTinjauan = pgEnum("jenis_tinjauan", [
  "pasal-loncat",
  "ayat-tidak-urut",
  "penjelasan-tak-tertaut",
  "penjelasan-tidak-ditemukan",
  "judul-pasal-ditebak",
  "perubahan-tak-dikenali", // pola tidak dikenali, mis. judul BAB/Bagian/Paragraf diubah
  "penjelasan-diubah", // apakah Penjelasan punya versi belum diputuskan
  "sisip-bab", // sisip BAB sekaligus Pasal; aturan penerapannya menunggu Peraturan sasarannya diingest
  "angka-tidak-urut",
  "judul-isi-beda", // judul Pasal di isi kutipan tidak sama dengan Pasal sasaran di kalimat pembuka
  "ocr-ragu",
]);

export const catatanTinjauan = pgTable("catatan_tinjauan", {
  id: serial("id").primaryKey(),
  peraturanId: integer("peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
  versiPasalId: integer("versi_pasal_id").references(() => versiPasal.id, { onDelete: "cascade" }),
  jenis: jenisTinjauan("jenis").notNull(),
  pesan: text("pesan").notNull(),
});

export const jenisRelasi = pgEnum("jenis_relasi", ["mengubah"]);

export const relasiPeraturan = pgTable(
  "relasi_peraturan",
  {
    id: serial("id").primaryKey(),
    sumberPeraturanId: integer("sumber_peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
    sasaranPeraturanId: integer("sasaran_peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
    jenis: jenisRelasi("jenis").notNull(),
  },
  (t) => [unique().on(t.sumberPeraturanId, t.sasaranPeraturanId, t.jenis)],
);

export const jenisPerubahan = pgEnum("jenis_perubahan", ["ubah", "sisip", "hapus"]);
export const cakupanPerubahan = pgEnum("cakupan_perubahan", ["pasal-utuh", "ayat-saja"]);


export const catatanPerubahan = pgTable(
  "catatan_perubahan",
  {
    id: serial("id").primaryKey(),
    pasalId: integer("pasal_id").notNull().references(() => pasal.id, { onDelete: "cascade" }),
    pengubahPeraturanId: integer("pengubah_peraturan_id").notNull().references(() => peraturan.id, { onDelete: "cascade" }),
    versiPasalId: integer("versi_pasal_id").references(() => versiPasal.id, { onDelete: "cascade" }),
    rujukan: text("rujukan").notNull(), // "Lampiran, Pasal 81 angka 47"
    halaman: integer("halaman").array().notNull(),
    jenis: jenisPerubahan("jenis").notNull(),
    cakupan: cakupanPerubahan("cakupan").notNull(),
    ayatTerdampak: text("ayat_terdampak").array().notNull(),
  },
  (t) => [unique().on(t.pasalId, t.pengubahPeraturanId, t.rujukan)],
);

export const ayatPerubahan = pgTable("ayat_perubahan", {
  id: serial("id").primaryKey(),
  catatanPerubahanId: integer("catatan_perubahan_id").notNull().references(() => catatanPerubahan.id, { onDelete: "cascade" }),
  urutan: integer("urutan").notNull(),
  nomor: text("nomor"),
  teks: text("teks").notNull(),
});

export const statusPasalEnum = pgEnum("status_pasal_enum", ["berlaku", "diubah", "dihapus", "dibatalkan-mk"]);
export const jenisDasar = pgEnum("jenis_dasar", ["teks-peraturan", "relasi-sumber", "label-sumber"]);

export const statusPasal = pgTable("status_pasal", {
  id: serial("id").primaryKey(),
  pasalId: integer("pasal_id").notNull().unique().references(() => pasal.id, { onDelete: "cascade" }),
  status: statusPasalEnum("status").notNull(),
  dasarJenis: jenisDasar("dasar_jenis").notNull(),
  dasarRujukan: text("dasar_rujukan").notNull(), // "Lampiran, Pasal 81 angka 46"
  dasarPeraturanId: integer("dasar_peraturan_id").references(() => peraturan.id, { onDelete: "cascade" }),
  terverifikasi: boolean("terverifikasi").notNull(),
});
