// Penentu Status Pasal (#10): Catatan Perubahan (dan Putusan MK) → Status Pasal beserta Dasar Status.
//
// Keterbatasan "sejak kapan": perubahan Pasal 81 Lampiran UU 6/2023 dihitung sejak tanggal berlaku UU 6/2023 (keputusan di
// komentar #10). Teks Perppu 2/2022 di Lampiran itu sebenarnya sudah berlaku sejak Perppu-nya diundangkan; Perppu belum
// menjadi Peraturan tersendiri di database.
import { and, asc, eq, inArray } from "drizzle-orm";
import { schema, type Db } from "@tahuhak/db";

type Tx = Parameters<Parameters<Db["transaction"]>[0]>[0];
const s = schema;

export type CatatanUntukStatus = Pick<typeof s.catatanPerubahan.$inferSelect, "jenis" | "cakupan" | "rujukan" | "pengubahPeraturanId">;
/** Putusan MK yang membatalkan seluruh Pasal. Pembatalan sebagian menjadi Catatan Putusan MK dan tidak masuk ke sini (GLOSSARY). */
export type PutusanMk = { rujukan: string };
export type HasilStatusPasal = {
  status: "berlaku" | "diubah" | "dihapus" | "dibatalkan-mk";
  /** peraturanId null: dasarnya Putusan MK, bukan Peraturan. */
  dasar: { jenis: "teks-peraturan" | "relasi-sumber" | "label-sumber"; rujukan: string; peraturanId: number | null };
  terverifikasi: boolean;
};

/** `asal`: Pasal itu di Peraturan-nya sendiri. `catatan`: urut dari perubahan terlama ke terbaru. */
export function tentukanStatusPasal(asal: { peraturanId: number; rujukan: string }, catatan: CatatanUntukStatus[], putusanMk?: PutusanMk): HasilStatusPasal {
  const dariTeks = (status: HasilStatusPasal["status"], rujukan: string, peraturanId: number | null): HasilStatusPasal => ({
    status,
    dasar: { jenis: "teks-peraturan", rujukan, peraturanId },
    terverifikasi: true,
  });
  if (putusanMk) return dariTeks("dibatalkan-mk", putusanMk.rujukan, null);
  const hapus = catatan.findLast((c) => c.jenis === "hapus" && c.cakupan === "pasal-utuh");
  if (hapus) return dariTeks("dihapus", hapus.rujukan, hapus.pengubahPeraturanId);
  // Pasal Sisipan yang belum disentuh perubahan lain: baru, bukan diubah.
  const [pertama] = catatan;
  if (catatan.length === 1 && pertama!.jenis === "sisip" && pertama!.cakupan === "pasal-utuh") return dariTeks("berlaku", pertama!.rujukan, pertama!.pengubahPeraturanId);
  const ubah = catatan.at(-1);
  if (ubah) return dariTeks("diubah", ubah.rujukan, ubah.pengubahPeraturanId);
  // Belum terverifikasi: data Putusan MK dan relasi belum lengkap, jadi tidak adanya catatan belum membuktikan apa-apa.
  return { ...dariTeks("berlaku", asal.rujukan, asal.peraturanId), terverifikasi: false };
}

/** Hitung ulang Status semua Pasal milik Peraturan-Peraturan ini dari Catatan Perubahan yang ada di database. */
export async function perbaruiStatusPasal(tx: Tx, peraturanIds: number[]) {
  const pasal = await tx.select().from(s.pasal).where(inArray(s.pasal.peraturanId, peraturanIds));
  if (!pasal.length) return;
  const catatan = await tx
    .select({
      pasalId: s.catatanPerubahan.pasalId,
      jenis: s.catatanPerubahan.jenis,
      cakupan: s.catatanPerubahan.cakupan,
      rujukan: s.catatanPerubahan.rujukan,
      pengubahPeraturanId: s.catatanPerubahan.pengubahPeraturanId,
    })
    .from(s.catatanPerubahan)
    .innerJoin(s.pasal, and(eq(s.pasal.id, s.catatanPerubahan.pasalId), inArray(s.pasal.peraturanId, peraturanIds)))
    .innerJoin(s.peraturan, eq(s.peraturan.id, s.catatanPerubahan.pengubahPeraturanId))
    .orderBy(asc(s.peraturan.tanggalBerlaku), asc(s.catatanPerubahan.id));
  const perPasal = new Map<number, CatatanUntukStatus[]>(pasal.map((p) => [p.id, []]));
  for (const c of catatan) perPasal.get(c.pasalId)!.push(c);
  await tx.delete(s.statusPasal).where(inArray(s.statusPasal.pasalId, pasal.map((p) => p.id)));
  await tx.insert(s.statusPasal).values(
    pasal.map((p) => {
      const rujukan = p.bagian === "lampiran" ? `Lampiran, Pasal ${p.nomor}` : `Pasal ${p.nomor}`;
      const h = tentukanStatusPasal({ peraturanId: p.peraturanId, rujukan }, perPasal.get(p.id)!);
      return { pasalId: p.id, status: h.status, dasarJenis: h.dasar.jenis, dasarRujukan: h.dasar.rujukan, dasarPeraturanId: h.dasar.peraturanId, terverifikasi: h.terverifikasi };
    }),
  );
}
