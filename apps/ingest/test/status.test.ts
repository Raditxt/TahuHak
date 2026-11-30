// Penentu Status Pasal (#10): fungsi murni, tanpa database.
import { describe, expect, it } from "vitest";
import { tentukanStatusPasal, type CatatanUntukStatus } from "../src/status.ts";

const asal = { peraturanId: 13, rujukan: "Pasal 155" };
const catatan = (jenis: CatatanUntukStatus["jenis"], cakupan: CatatanUntukStatus["cakupan"], rujukan = "Lampiran, Pasal 81 angka 46"): CatatanUntukStatus => ({
  jenis,
  cakupan,
  rujukan,
  pengubahPeraturanId: 6,
});
const teks = (rujukan: string, peraturanId: number | null) => ({ jenis: "teks-peraturan", rujukan, peraturanId });

describe("tentukanStatusPasal", () => {
  it("tanpa Catatan Perubahan: berlaku, belum terverifikasi, Dasar Status Peraturan itu sendiri", () => {
    expect(tentukanStatusPasal(asal, [])).toEqual({ status: "berlaku", dasar: teks("Pasal 155", 13), terverifikasi: false });
  });

  it("hapus pasal-utuh: dihapus, Dasar Status teks Peraturan Pengubah", () => {
    expect(tentukanStatusPasal(asal, [catatan("hapus", "pasal-utuh")])).toEqual({
      status: "dihapus",
      dasar: teks("Lampiran, Pasal 81 angka 46", 6),
      terverifikasi: true,
    });
  });

  it.each([
    ["ubah", "pasal-utuh"],
    ["ubah", "ayat-saja"],
    ["sisip", "ayat-saja"],
    // Hanya Ayat yang ditiadakan; Pasal-nya masih ada.
    ["hapus", "ayat-saja"],
  ] as const)("%s %s: diubah", (jenis, cakupan) => {
    expect(tentukanStatusPasal(asal, [catatan(jenis, cakupan)])).toEqual({
      status: "diubah",
      dasar: teks("Lampiran, Pasal 81 angka 46", 6),
      terverifikasi: true,
    });
  });

  it("Pasal Sisipan: berlaku, Dasar Status teks Peraturan Pengubah yang menyisipkannya", () => {
    expect(tentukanStatusPasal(asal, [catatan("sisip", "pasal-utuh")])).toEqual({
      status: "berlaku",
      dasar: teks("Lampiran, Pasal 81 angka 46", 6),
      terverifikasi: true,
    });
  });

  it.each([
    ["ubah", "pasal-utuh", "diubah"],
    ["sisip", "ayat-saja", "diubah"],
    ["hapus", "pasal-utuh", "dihapus"],
  ] as const)("Pasal Sisipan yang kemudian disentuh %s %s: %s", (jenis, cakupan, status) => {
    const hasil = tentukanStatusPasal(asal, [catatan("sisip", "pasal-utuh", "Pasal 1 angka 1"), catatan(jenis, cakupan, "Pasal 2 angka 9")]);
    expect(hasil).toEqual({ status, dasar: teks("Pasal 2 angka 9", 6), terverifikasi: true });
  });

  it("ubah lalu hapus: dihapus, Dasar Status dari penghapusannya", () => {
    const hasil = tentukanStatusPasal(asal, [catatan("ubah", "pasal-utuh", "Pasal 1 angka 1"), catatan("hapus", "pasal-utuh", "Pasal 2 angka 9")]);
    expect(hasil).toEqual({ status: "dihapus", dasar: teks("Pasal 2 angka 9", 6), terverifikasi: true });
  });

  it("diubah beberapa kali: Dasar Status dari perubahan terakhir", () => {
    const hasil = tentukanStatusPasal(asal, [catatan("ubah", "pasal-utuh", "Pasal 1 angka 1"), catatan("ubah", "ayat-saja", "Pasal 2 angka 9")]);
    expect(hasil).toEqual({ status: "diubah", dasar: teks("Pasal 2 angka 9", 6), terverifikasi: true });
  });

  it("Putusan MK yang membatalkan seluruh Pasal: dibatalkan-mk, Dasar Status putusannya", () => {
    const hasil = tentukanStatusPasal(asal, [catatan("ubah", "pasal-utuh")], { rujukan: "Putusan MK (contoh)" });
    expect(hasil).toEqual({ status: "dibatalkan-mk", dasar: teks("Putusan MK (contoh)", null), terverifikasi: true });
  });
});
