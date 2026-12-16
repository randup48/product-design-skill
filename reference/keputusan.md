# Catatan keputusan desain

Diadaptasi dari *Architecture Decision Record* (Martin Fowler) dan *design system decision record* (Thoughtworks Radar): keputusan, konteks,
pilihan yang dipertimbangkan, alasan, akibat. Tujuannya supaya keputusan tidak diperdebatkan ulang setiap sesi, dan orang (atau sesi Claude)
berikutnya tahu kenapa app seperti ini.

## Aturan
- Satu file per keputusan: `docs/keputusan/NNN-judul-singkat.md` (nomor urut, judul menyebut keputusannya).
- ≤ 1 halaman, yang terpenting di atas.
- **Pilihan minimal dua**, masing-masing dengan plus dan minus. Tanpa pilihan, alasannya tidak lengkap.
- Alasan merujuk sumber yang sah (lihat SKILL.md Aturan 1) dan menyebut akibat konkretnya.
- Status: **diusulkan** → **dipakai** → **digantikan oleh NNN**. Keputusan yang sudah dipakai tidak diedit; buat yang baru.
- Tautkan bahan pendukung (screenshot, data), jangan ditempel utuh.
- Daftar semua keputusan ada di bagian *Keputusan* di `docs/design.md`.

## Templat

```markdown
# NNN. <Keputusan dalam satu kalimat>

Status: dipakai · Tanggal: YYYY-MM-DD · Yakin: tinggi | sedang | rendah

## Konteks
<Masalah atau situasi yang memaksa keputusan. 2–4 kalimat.>

## Pilihan
| Pilihan | Plus | Minus |
|---|---|---|
| A. ... | ... | ... |
| B. ... | ... | ... |

## Keputusan
<Pilihan yang diambil.>

## Alasan
- <Prinsip produk / tugas utama / hukum UX / heuristik / data, dengan akibat konkret>

## Akibat
- <Apa yang jadi lebih mudah, apa yang dikorbankan, apa yang perlu diawasi>
```

## Contoh (app catatan, fiktif)

```markdown
# 003. Catatan baru langsung tersimpan tanpa tombol Simpan

Status: dipakai · Tanggal: 2026-12-17 · Yakin: tinggi

## Konteks
Tugas tersering adalah mencatat cepat di tengah kerja. Di versi awal, catatan baru butuh 3 langkah (Tambah → ketik → Simpan),
dan catatan hilang kalau tab tertutup sebelum Simpan.

## Pilihan
| Pilihan | Plus | Minus |
|---|---|---|
| A. Tombol Simpan seperti sekarang | jelas kapan tersimpan | 3 langkah; bisa hilang |
| B. Simpan otomatis setiap berhenti mengetik 1 detik | 2 langkah; tidak pernah hilang | perlu penanda "tersimpan" yang jujur |

## Keputusan
B.

## Alasan
- Prinsip produk: menyimpan tanpa usaha.
- Fitts & Pareto: tugas tersering kehilangan satu langkah dan satu target klik.
- Heuristik 1: status ditampilkan sebagai "Tersimpan" di kepala catatan, jadi tetap jujur.

## Akibat
- Tidak ada dialog "Buang perubahan?" untuk catatan.
- Perlu menangani gagal simpan (offline): penanda berubah jadi "Belum tersimpan, mencoba lagi".
```
