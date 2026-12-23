# Dasar keputusan

Dari mana aturan di skill ini berasal, seberapa kuat buktinya, dan di mana batasnya. Saat menjelaskan keputusan ke user, sebut tingkatnya:
"standar bilang", "riset menunjukkan", atau "ini pendapat saya".

| Tingkat | Artinya | Sikap |
|---|---|---|
| **A** | standar atau dokumentasi resmi alatnya | ikuti; menyimpang butuh alasan tertulis |
| **B** | riset atau pengujian pengguna yang diterbitkan | ikuti kalau konteksnya mirip |
| **C** | panduan ahli atau sistem desain besar | bawaan yang baik, boleh kalah oleh kebutuhan app |
| **D** | pendapat atau pengalaman, **tanpa sumber** | tawarkan sebagai pilihan, jangan disebut aturan |

Sumber bertanda ✓ dicek 2026-12-23 lewat hasil pencarian (kutipan atau ringkasan halamannya, bukan seluruh isi). Tanpa ✓ = dari versi sebelumnya atau pengetahuan umum, belum dibuka ulang.

## Aturan yang punya dasar

| Aturan | Sumber | Tingkat | Batas / yang membantah |
|---|---|---|---|
| Miller: jangan membatasi menu jadi 7 | [Laws of UX](https://lawsofux.com/millers-law/) ✓ | B | kapasitas sekitar 4 potongan menurut Cowan (2001) |
| Orang cenderung melanjutkan tugas terputus | [Ghibellini & Meier 2025](https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html) ✓ | B | keunggulan ingatan (Zeigarnik) **tidak** ditemukan |
| Banyak pilihan tidak otomatis buruk | [Scheibehenne dkk. 2010](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf) ✓ | B | variasi antarstudi besar; ada keadaan yang memang membebani |
| Navigasi: jelas lebih penting dari jumlah klik | [NN/g](https://www.nngroup.com/articles/3-click-rule/) ✓ | B |  |
| Sepuluh heuristik | [NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/) | C | alat periksa, bukan pengganti uji pengguna |
| Batas 0,1 / 1 / 10 detik | [NN/g](https://www.nngroup.com/articles/response-times-3-important-limits/) | B |  |
| Progressive disclosure, maks dua tingkat | [NN/g](https://www.nngroup.com/articles/progressive-disclosure/) | C |  |
| IA dulu, baru navigasi | [NN/g](https://www.nngroup.com/articles/ia-vs-navigation/) | C |  |
| POUR | [W3C WAI](https://www.w3.org/WAI/fundamentals/accessibility-principles/) | A |  |
| Job story | [Intercom](https://www.intercom.com/blog/accidentally-invented-job-stories/) | C | satu cara merumuskan, bukan metode riset |
| Catatan keputusan | [Martin Fowler](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html) | C |  |

## Tingkat D: belum punya sumber

- Hukum lain di `hukum-ux.md` (Doherty, Peak-End, Von Restorff, Goal-Gradient, dst.): definisinya dari Laws of UX, tetapi riset aslinya **belum** kami periksa. Perlakukan sebagai dugaan.
- Kolom "Akibat di UI": tafsiran kami, bukan bagian dari hukumnya.
- Skala 4px, 3–4 ukuran huruf, 2–3 radius, tabel frekuensi dan target langkah.

## Koreksi

| Tanggal | Dulu | Sekarang | Kenapa |
|---|---|---|---|
| 2026-12-23 | "Sering dipakai maksimal 2 klik" | kejelasan tiap langkah | aturan jumlah klik tidak didukung studi terbitan (NN/g) |
| 2026-12-23 | Miller 5–9 untuk membatasi menu | hanya untuk hal yang harus **diingat** | Laws of UX sendiri melarang pemakaian itu |
| 2026-12-23 | Zeigarnik: lebih diingat | diganti Ovsiankina: cenderung dilanjutkan | meta-analisis 2025 |
| 2026-12-23 | Kelebihan pilihan sebagai fakta umum | tergantung keadaan | meta-analisis 2010, efek rata-rata nyaris nol |

## Menambah atau mengubah aturan
1. Cari sumbernya dulu, termasuk yang **membantah**. Buka halamannya, jangan mengandalkan ingatan atau ringkasan orang.
2. Tulis barisnya di sini: aturan, sumber, tingkat, batas. Tidak ketemu → tingkat D, dan katakan begitu.
3. Sumber saling bertentangan → tulis keduanya, pilih bersama user.
4. Aturan yang terbukti salah **dihapus atau dikoreksi**, lalu dicatat di *Koreksi*.
