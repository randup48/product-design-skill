# Mode fondasi

Urutan ini mengikuti pertanyaan yang memang harus dijawab lebih dulu: tidak ada gunanya memilih warna tombol sebelum tahu tugas apa yang
paling sering dilakukan. Bagian yang ditandai **Tanya** adalah titik berhenti untuk meminta keputusan user (AskUserQuestion, 2–3 pilihan
dengan rekomendasi).

## 1. Masalah & pengguna

Tulis 1–3 **job story** (Intercom): situasi, motivasi, hasil. Fokus pada situasi dan hasil, bukan fitur.

```
Saat <situasi nyata>, saya ingin <motivasi>, supaya <hasil yang dirasakan>.
```

Contoh (pengelola catatan, fiktif):
- Saat menemukan artikel bagus di tengah kerja, saya ingin menyimpannya tanpa berhenti, supaya bisa dibaca nanti.
- Saat butuh catatan lama, saya ingin menemukannya dalam beberapa detik, supaya tidak mengulang riset.

Tambahkan satu baris **siapa & situasi pakai**: di meja kerja atau di HP, sering atau sesekali, sekilas atau lama.
**Tanya** kalau pengguna atau situasinya tidak jelas.

## 2. Prinsip produk

Satu kalimat yang menentukan apa yang harus terasa paling mudah, dan biasanya juga apa yang dikorbankan.
Contoh: "Menyimpan tanpa usaha, menemukan lagi terasa menyenangkan." Prinsip ini dipakai sebagai alasan pertama di setiap keputusan.
**Tanya**: tawarkan 2–3 rumusan, user memilih.

## 3. Tugas utama

| Tugas | Frekuensi | Target langkah | Catatan |
|---|---|---|---|
| <dari job story> | sering / kadang / jarang | angka | apa yang diisi otomatis, apa yang ditunda |

Tugas tersering mendapat langkah paling sedikit dan posisi paling mudah dijangkau (Fitts, Pareto).

## 4. Arsitektur informasi

Arsitektur informasi (IA) adalah tulang struktur: isi apa saja, dikelompokkan bagaimana, diberi nama apa. Navigasi adalah komponen layar yang
mewujudkannya; tentukan IA dulu, baru navigasinya (NN/g).
1. **Inventaris**: daftar semua jenis isi dan fungsi.
2. **Kelompokkan** menurut cara pengguna berpikir (model mental), bukan struktur database.
3. **Beri nama** dengan kata pengguna.
4. **Peta app** sebagai pohon; cek dengan ui-polish `alur.md` (nama jelas, pengelompokan masuk akal, jalan pintas untuk yang tersering).
**Tanya** kalau ada lebih dari satu pengelompokan yang masuk akal.

## 5. Alur tugas utama

Untuk tiap tugas utama, tabel langkah dan state:

| Langkah | Pengguna melakukan | Sistem menampilkan | Kalau kosong | Kalau gagal | Kalau lambat |
|---|---|---|---|---|---|

- Setiap aksi punya umpan balik (heuristik 1). Di atas 1 detik: tanda proses; di atas 10 detik: progres + bisa dibatalkan.
- Aksi yang bisa dipulihkan pakai "Urungkan", bukan dialog konfirmasi (heuristik 3 dan 5).
- Tunda pilihan yang tidak wajib sampai sesudah aksi (progressive disclosure, maksimal 2 tingkat).

## 6. Hierarki per layar

Untuk tiap layar: **satu fokus** (apa yang dilihat dalam 3 detik), **aksi utama** (satu), **yang ditenangkan** (dan kenapa).
Alat hierarki: skala (maksimal 3 ukuran yang berbeda nyata), warna & kontras, pengelompokan (kedekatan, wilayah bersama). Tes: blur atau
sipitkan mata pada screenshot, yang tetap terlihat harus hal terpenting.

## 7. Sistem desain secukupnya

- **Token bertingkat** (Material 3): *referensi* (nilai mentah: palet, skala ukuran, spasi) → *sistem* (makna: `--accent`, `--danger`,
  `--surface`, `--text-2`) → *komponen* (`--button-bg`). Komponen hanya membaca token sistem.
- **Skala**: spasi kelipatan 4 (4, 8, 12, 16, 24, 32, 48); tipografi 3–4 ukuran; radius 2–3 nilai.
- **Komponen**: daftar hanya yang dipakai tugas utama. Atomic design sebagai cara berpikir (atom → molekul → organisme → template →
  halaman), bukan urutan kerja: komponen selalu dicek di dalam halaman nyata.
- **State tiap komponen**: default, hover, fokus, aktif, nonaktif, memuat, berhasil, gagal, kosong (rinciannya di ui-polish `interaksi.md`).

## 8. Kartu

Isi kartu arah desain (ui-polish `reference/arah-desain.md`) dan kartu suara (copywriter-human `reference/suara.md`). Keduanya disimpan di
`docs/design.md` bersama bagian 1–7.

## 9. Keputusan

Pilihan yang mahal diubah nanti atau sempat diperdebatkan (pola navigasi, struktur menu, cara simpan, tema gelap/terang, bahasa, kepadatan)
dicatat sebagai keputusan di `docs/keputusan/`. Pilihan kecil yang mengikuti aturan tetap tidak perlu dicatat.

## Bentuk `docs/design.md`

```
# Arah desain <app>
## Prinsip
## Pengguna & job story
## Tugas utama            (tabel)
## Peta app               (pohon)
## Alur tugas utama       (tabel per tugas)
## Hierarki layar utama   (tabel: layar · fokus · aksi utama · yang ditenangkan)
## Sistem desain          (token & komponen)
## Kartu arah desain      (blok kode)
## Suara tulisan          (blok kode)
## Keputusan              (daftar tautan ke docs/keputusan/)
```
