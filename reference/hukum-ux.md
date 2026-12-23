# Hukum UX, heuristik, dan prinsip yang bisa dipakai sebagai alasan

Dipakai untuk **memutuskan** dan **menjelaskan**. Setiap kali dipakai, tulis akibat konkretnya di layar, bukan hanya nama hukumnya.

**Nama hukum bukan bukti.** Kekuatan buktinya berbeda-beda, lihat [dasar.md](dasar.md). Pakai sebagai dugaan yang diuji di layar nyata.

## Hukum UX (Laws of UX)

| Hukum | Isi singkat | Akibat di UI |
|---|---|---|
| Fitts | waktu mencapai target bergantung jarak dan ukurannya | aksi utama besar dan dekat; target sentuh ≥ 44px; aksi berbahaya dijauhkan dari aksi utama |
| Hick | waktu memutuskan naik dengan jumlah dan rumitnya pilihan | kelompokkan menu, beri default, sembunyikan yang jarang |
| Jakob | pengguna berharap app bekerja seperti app lain yang biasa dipakai | pakai pola umum (logo ke beranda, kotak cari di atas) kecuali ada alasan kuat |
| Miller | ingatan kerja terbatas (7 ± 2; perkiraan baru ± 4 potongan) | jangan minta pengguna mengingat; pecah deretan jadi kelompok. **Bukan** alasan membatasi menu jadi 7 |
| Doherty | produktivitas naik bila respons < 400 ms | umpan balik instan, optimistic update, skeleton |
| Tesler | ada kompleksitas yang tidak bisa dihilangkan | pindahkan ke sistem (isi otomatis), bukan ke pengguna |
| Postel | terima masukan dengan longgar, keluarkan dengan rapi | terima URL tanpa https, tanggal berbagai format; tampilkan dalam satu format |
| Pareto | 80% hasil dari 20% sebab | utamakan tugas yang paling sering dipakai |
| Occam | pilih penjelasan dengan asumsi paling sedikit | dari dua desain yang sama-sama bekerja, pilih yang lebih sederhana |
| Peak-End | pengalaman dinilai dari puncak dan akhirnya | buat momen selesai jelas dan menyenangkan; error di akhir alur paling merusak kesan |
| Serial Position | item pertama dan terakhir paling diingat | menu terpenting di awal dan akhir daftar |
| Von Restorff | yang berbeda paling diingat | hanya satu hal yang menonjol per layar (aksi utama) |
| Ovsiankina (bukan Zeigarnik) | orang cenderung **melanjutkan** tugas yang terputus; klaim "lebih diingat" tidak terbukti di meta-analisis 2025 | simpan posisi terakhir dan tawarkan "Lanjutkan"; jangan memakai "Zeigarnik" sebagai alasan |
| Goal-Gradient | makin dekat tujuan, makin terdorong | tampilkan kemajuan langkah ("2 dari 3") |
| Estetika-kegunaan | desain indah terasa lebih mudah dipakai | rapikan tampilan, tapi uji kegunaan tanpa tertipu tampilan |
| Pengguna aktif | orang langsung memakai, tidak membaca manual | bantuan di tempat, bukan tutorial di awal |
| Model mental | gambaran pengguna tentang cara sistem bekerja | struktur dan nama mengikuti cara pikir pengguna, bukan database |
| Beban kognitif / pemenggalan | sumber daya mental terbatas; info dipotong jadi kelompok bermakna | kelompokkan field, nomor dipisah per 3–4 digit |
| Kelebihan pilihan | **tergantung keadaan**; rata-rata pengaruhnya nyaris nol di meta-analisis 50 eksperimen | jangan memotong pilihan atas dasar ini saja; bantu membandingkan, beri rekomendasi, saringan |
| Perhatian selektif | orang hanya memperhatikan yang terkait tujuannya | jangan taruh info penting di tempat yang mirip iklan |
| Flow | fokus penuh saat tantangan dan kemampuan seimbang | jangan potong alur dengan dialog yang tidak perlu |

## Gestalt (pengelompokan visual)

| Prinsip | Akibat di UI |
|---|---|
| Kedekatan | jarak dalam grup < jarak antar grup; label dekat dengan field-nya |
| Kesamaan | elemen yang fungsinya sama tampil sama (semua link satu warna) |
| Wilayah bersama | kartu/latar mengelompokkan isi; jangan bungkus semuanya dengan kotak |
| Keterhubungan | garis atau latar yang menyambung membuat elemen terasa satu |
| Prägnanz | orang membaca bentuk paling sederhana; tata letak sederhana lebih cepat dipahami |

## Sepuluh heuristik Nielsen

| # | Heuristik | Pertanyaan |
|---|---|---|
| 1 | Status sistem terlihat | Pengguna tahu apa yang sedang terjadi, cukup cepat? |
| 2 | Cocok dengan dunia nyata | Kata dan konsep yang dipakai adalah milik pengguna? |
| 3 | Kendali & kebebasan | Ada jalan keluar dan Urungkan? |
| 4 | Konsisten & standar | Hal yang sama selalu terlihat dan bekerja sama, sesuai konvensi? |
| 5 | Mencegah kesalahan | Kesalahan mahal dicegah dengan batasan dan default? |
| 6 | Kenali, bukan ingat | Pilihan terlihat, bukan harus diingat? |
| 7 | Fleksibel & efisien | Ada jalan pintas untuk yang sudah mahir, tanpa mengganggu pemula? |
| 8 | Estetis & minimalis | Tidak ada info yang tidak relevan bersaing dengan yang penting? |
| 9 | Kenali, diagnosis, pulihkan dari error | Pesan error jelas, tanpa kode, dengan solusi? |
| 10 | Bantuan & dokumentasi | Bantuan ada di tempat saat dibutuhkan? |

## Batas waktu respons (Nielsen)

| Waktu | Terasa | Yang ditampilkan |
|---|---|---|
| ≤ 0,1 detik | langsung | hasilnya saja |
| ≤ 1 detik | alur pikir tidak putus | tanpa indikator khusus, atau perubahan halus |
| 2–10 detik | menunggu | penanda proses (skeleton, angka berubah) |
| > 10 detik | perhatian hilang | progres persen + tombol batal |

## Aksesibilitas: POUR (WCAG)

| Prinsip | Contoh syarat |
|---|---|
| Dapat dilihat | teks alternatif, kontras cukup, warna bukan satu-satunya penanda |
| Dapat dioperasikan | semua fungsi bisa lewat keyboard, tanpa batas waktu ketat, judul & heading jelas |
| Dapat dipahami | bahasa halaman ditandai, navigasi di tempat yang sama, error jelas |
| Andal | markup valid, komponen kustom punya nama, peran, dan nilai |

## Progressive disclosure

Tampilkan dulu yang sering dibutuhkan, sisanya atas permintaan. Dua syarat: pembagiannya tepat (yang sering dipakai tidak disembunyikan) dan
jalannya jelas (label menjelaskan apa yang ada di tingkat berikutnya). Maksimal dua tingkat.
