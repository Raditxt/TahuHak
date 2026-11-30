CREATE TYPE "public"."jenis_dasar" AS ENUM('teks-peraturan', 'relasi-sumber', 'label-sumber');--> statement-breakpoint
CREATE TYPE "public"."status_pasal_enum" AS ENUM('berlaku', 'diubah', 'dihapus', 'dibatalkan-mk');--> statement-breakpoint
CREATE TABLE "status_pasal" (
	"id" serial PRIMARY KEY NOT NULL,
	"pasal_id" integer NOT NULL,
	"status" "status_pasal_enum" NOT NULL,
	"dasar_jenis" "jenis_dasar" NOT NULL,
	"dasar_rujukan" text NOT NULL,
	"dasar_peraturan_id" integer,
	"terverifikasi" boolean NOT NULL,
	CONSTRAINT "status_pasal_pasal_id_unique" UNIQUE("pasal_id")
);
--> statement-breakpoint
ALTER TABLE "peraturan" ADD COLUMN "tanggal_diundangkan" date;--> statement-breakpoint
ALTER TABLE "peraturan" ADD COLUMN "tanggal_berlaku" date;--> statement-breakpoint
ALTER TABLE "status_pasal" ADD CONSTRAINT "status_pasal_pasal_id_pasal_id_fk" FOREIGN KEY ("pasal_id") REFERENCES "public"."pasal"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "status_pasal" ADD CONSTRAINT "status_pasal_dasar_peraturan_id_peraturan_id_fk" FOREIGN KEY ("dasar_peraturan_id") REFERENCES "public"."peraturan"("id") ON DELETE cascade ON UPDATE no action;