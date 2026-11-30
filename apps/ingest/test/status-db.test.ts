// Seam A: setelah ingest, setiap Pasal punya Status Pasal dan Dasar Status (#10). Tes hanya membaca database.
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { schema, type Db } from "@tahuhak/db";
import { ingest, type SumberMeta } from "../src/ingest.ts";
import { DIR_DATA_TES, buatPdf, dbTes, fetchTiruan, muatSumber, unduhFixture } from "./bantu.ts";
import { bacaStatus } from "./isi-db.ts";

let db: Db;
let tutup: () => Promise<void>;

beforeAll(async () => {
  ({ db, tutup } = await dbTes());
});
afterAll(() => tutup?.());

const jalankan = (meta: SumberMeta, pdf: Uint8Array) => ingest(meta, { db, fetch: fetchTiruan({ [meta.url]: pdf }), dirData: DIR_DATA_TES, jedaMs: [0, 0] });

describe("UU 13/2003 setelah diubah UU 6/2023", () => {
  const uu13 = muatSumber("uu-13-2003");
  const uu6 = muatSumber("uu-6-2023");
  const statusPasal = async (nomor: string) => (await bacaStatus(db, "UU", "13", 2003)).find((x) => x.nomor === nomor);

  beforeAll(async () => {
    await jalankan(uu13, await unduhFixture(uu13));
    await jalankan(uu6, await unduhFixture(uu6));
  });

  it("Pasal 155 dihapus, Dasar Status Lampiran UU 6/2023 Pasal 81 angka 46", async () => {
    expect(await statusPasal("155")).toEqual({
      bagian: "batang",
      nomor: "155",
      status: "dihapus",
      dasar: { jenis: "teks-peraturan", peraturan: "UU 6/2023", rujukan: "Lampiran, Pasal 81 angka 46" },
      terverifikasi: true,
    });
  });

  it("Pasal 156 diubah, Dasar Status teks Lampiran", async () => {
    expect(await statusPasal("156")).toMatchObject({
      status: "diubah",
      dasar: { jenis: "teks-peraturan", peraturan: "UU 6/2023", rujukan: "Lampiran, Pasal 81 angka 47" },
    });
  });

  it("Pasal Sisipan 154A berlaku, Dasar Status teks Lampiran yang menyisipkannya", async () => {
    expect(await statusPasal("154A")).toEqual({
      bagian: "batang",
      nomor: "154A",
      status: "berlaku",
      dasar: { jenis: "teks-peraturan", peraturan: "UU 6/2023", rujukan: "Lampiran, Pasal 81 angka 45" },
      terverifikasi: true,
    });
  });

  it("\"sejak kapan\" perubahan Pasal 81 Lampiran: tanggal berlaku UU 6/2023", async () => {
    const peraturan = await db.select().from(schema.peraturan);
    expect(peraturan.find((p) => p.jenis === "UU" && p.nomor === "6")?.tanggalBerlaku).toBe("2023-03-31");
  });

  it("Pasal 2 tidak disentuh: berlaku, belum terverifikasi, Dasar Status UU 13/2003 sendiri", async () => {
    expect(await statusPasal("2")).toMatchObject({ status: "berlaku", dasar: { jenis: "teks-peraturan", peraturan: "UU 13/2003", rujukan: "Pasal 2" }, terverifikasi: false });
  });

  it("Pasal milik Peraturan Pengubah sendiri juga punya Status", async () => {
    const status = await bacaStatus(db, "UU", "6", 2023);
    expect(status.find((x) => x.bagian === "lampiran" && x.nomor === "81")).toMatchObject({
      status: "berlaku",
      dasar: { peraturan: "UU 6/2023", rujukan: "Lampiran, Pasal 81" },
    });
  });

  it("status semua Pasal sama dengan snapshot yang sudah ditinjau", async () => {
    const isi = await bacaStatus(db, "UU", "13", 2003);
    await expect(JSON.stringify(isi, null, 2) + "\n").toMatchFileSnapshot("__snapshots__/uu-13-2003-status.json");
  });

  it("ingest ulang UU 13/2003 tidak mengubah Status", async () => {
    const sebelum = await bacaStatus(db, "UU", "13", 2003);
    await jalankan(uu13, await unduhFixture(uu13));
    expect(await bacaStatus(db, "UU", "13", 2003)).toEqual(sebelum);
  });
});

describe("PDF buatan tes", () => {
  const sasaran: SumberMeta = { id: "tes-sasaran", jenis: "UU", nomor: "99", tahun: 2098, judul: "Tes Sasaran", url: "https://contoh.test/sasaran.pdf" };
  const pengubah = (nomor: string, tanggalBerlaku?: string): SumberMeta => ({
    id: `tes-pengubah-${nomor}`,
    jenis: "UU",
    nomor,
    tahun: 2098,
    judul: "Tes Pengubah",
    url: `https://contoh.test/pengubah-${nomor}.pdf`,
    tanggalBerlaku,
  });
  const pdfSasaran = () => buatPdf([["UNDANG-UNDANG REPUBLIK INDONESIA", "Pasal 1", "Pasal satu lama.", "Pasal 2", "Pasal dua."]]);
  // Parser Perubahan hanya mengenali Pasal Pengubah di Lampiran. `tanda` membedakan isi PDF, karena sha256 berkas unik.
  const pdfPengubah = (tanda: string, angka: string[] = []) =>
    buatPdf([
      ["UNDANG-UNDANG REPUBLIK INDONESIA", "Pasal 1", `Lampiran ${tanda} merupakan bagian tidak terpisahkan.`, "Pasal 2", "Undang-Undang ini mulai berlaku."],
      [
        "LAMPIRAN",
        "UNDANG-UNDANG REPUBLIK INDONESIA",
        "Pasal 1",
        ...(angka.length
          ? ["Beberapa ketentuan dalam Undang-Undang Nomor 99 Tahun 2098 tentang Tes Sasaran", "diubah sebagai berikut:", ...angka]
          : ["Tidak mengubah Peraturan lain."]),
      ],
    ]);
  const UBAH = ["1. Ketentuan Pasal 1 diubah sehingga berbunyi sebagai berikut:", "Pasal 1", "Pasal satu baru."];
  const pasal1 = async () => (await bacaStatus(db, "UU", "99", 2098)).find((x) => x.nomor === "1");

  beforeEach(async () => {
    await db.execute(sql`truncate peraturan restart identity cascade`);
    await jalankan(sasaran, await pdfSasaran());
  });

  it("Status kembali berlaku bila Peraturan Pengubah diingest ulang dan tidak lagi menyentuh Pasal itu", async () => {
    await jalankan(pengubah("98"), await pdfPengubah("a", UBAH));
    expect(await pasal1()).toMatchObject({ status: "diubah" });
    await jalankan(pengubah("98"), await pdfPengubah("b"));
    expect(await pasal1()).toMatchObject({ status: "berlaku", dasar: { peraturan: "UU 99/2098" } });
  });

  it("Dasar Status dari perubahan dengan tanggal berlaku terbaru, apa pun urutan ingest-nya", async () => {
    await jalankan(pengubah("98", "2098-12-01"), await pdfPengubah("a", UBAH));
    await jalankan(pengubah("97", "2098-06-01"), await pdfPengubah("b", UBAH));
    expect(await pasal1()).toMatchObject({ status: "diubah", dasar: { peraturan: "UU 98/2098" } });
  });

  it("tanggal diundangkan dan berlaku disimpan; TODO atau kosong menjadi null", async () => {
    const tanggal = async () => (await db.select().from(schema.peraturan)).map((p) => [p.tanggalDiundangkan, p.tanggalBerlaku]);
    expect(await tanggal()).toEqual([[null, null]]);
    await jalankan({ ...sasaran, tanggalDiundangkan: "2098-01-02", tanggalBerlaku: "2098-01-03" }, await pdfSasaran());
    expect(await tanggal()).toEqual([["2098-01-02", "2098-01-03"]]);
    await jalankan({ ...sasaran, tanggalDiundangkan: "2098-01-02", tanggalBerlaku: "TODO" }, await pdfSasaran());
    expect(await tanggal()).toEqual([["2098-01-02", null]]);
  });
});
