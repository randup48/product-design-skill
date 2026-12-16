# Sepuluh aspek

Untuk tiap aspek: apa yang harus diputuskan, pertanyaan untuk menguji, dan default yang aman bila belum ada alasan untuk berbeda.
Aturan detail pelaksanaannya ada di ui-polish (disebut di kolom terakhir).

| # | Aspek | Yang diputuskan | Pertanyaan uji | Default aman | Detail |
|---|---|---|---|---|---|
| 1 | Hierarki visual | apa yang dilihat pertama, kedua, ketiga | Dalam 3 detik, apa yang dilihat dan dipahami? | satu judul, satu aksi utama, 3 ukuran huruf | ui-polish `tata-letak.md` |
| 2 | Arsitektur informasi | isi apa, dikelompokkan bagaimana, diberi nama apa | Pengguna bisa menebak isi menu dari namanya? | 3–7 menu utama, nama dari kata pengguna | ui-polish `alur.md` |
| 3 | Navigasi & alur | pola navigasi, jalan pulang, jumlah langkah | Pengguna tahu di mana, bisa apa, kembali ke mana? | sidebar (desktop) / bottom nav (HP), Back browser bekerja | ui-polish `interaksi.md`, `alur.md` |
| 4 | Konsistensi & sistem desain | token, komponen, aturan pemakaian | Satu aksi yang sama selalu terlihat dan bekerja sama? | token bertingkat, spasi kelipatan 4 | `fondasi.md` bagian 7 |
| 5 | Interaksi & state | respons tiap aksi, state tiap komponen | Setiap aksi punya umpan balik yang jelas? | 9 state per komponen, toast + Urungkan | ui-polish `interaksi.md`, `gerak.md` |
| 6 | Kemudahan & beban kognitif | apa yang disembunyikan, apa yang otomatis | Tugas utama bisa diselesaikan tanpa berpikir? | isi otomatis, default benar, tunda pilihan opsional | `hukum-ux.md` |
| 7 | Tipografi, warna & komposisi | font, skala, palet, grid, ruang kosong | Masih terbaca dan seimbang tanpa warna? | 1 font + mono bila perlu, 1 aksen, status terpisah dari aksen | ui-polish `warna.md`, `arah-desain.md` |
| 8 | Responsif & aksesibilitas | perubahan struktur per ukuran, keyboard, pembaca layar | Bisa dipakai dengan keyboard saja dan di layar 320px? | WCAG AA, fokus terlihat, sidebar jadi drawer | ui-polish `tata-letak.md`, `form.md` |
| 9 | Konten & state kosong | teks, state kosong/gagal/offline, onboarding | Layar tetap berguna saat data kosong atau gagal? | state kosong = alasan + satu aksi | copywriter-human `microcopy.md` |
| 10 | Performa yang terasa | apa yang tampil duluan, apa yang optimistis | Klik terasa instan? Status jujur? | skeleton seukuran isi, optimistic update + rollback | ui-polish mode `speed` |

## Catatan per aspek

**Hierarki visual.** Urutan perhatian dibentuk tiga alat: skala, warna & kontras, pengelompokan (NN/g). Batasi variasi: maksimal 3 ukuran yang
berbeda nyata dan hanya 1–2 elemen yang benar-benar besar. Uji dengan screenshot yang diburamkan.

**Arsitektur informasi.** IA ada di diagram dan tabel, bukan di wireframe; navigasi mewujudkannya. Kelompokkan menurut model mental pengguna.

**Navigasi & alur.** Navigasi yang baik tidak harus banyak pilihan; pilihan yang tidak relevan menambah beban (Hick). Pengguna membawa
kebiasaan dari app lain (Jakob): pakai pola yang sudah dikenal kecuali ada alasan kuat.

**Konsistensi.** Konsisten di dalam app (heuristik 4) lebih penting daripada unik per layar. Token membuat perubahan menyebar tanpa
mengedit satu per satu.

**Interaksi & state.** Desain semua state, bukan hanya kondisi data penuh. Umpan balik di bawah 0,1 detik terasa langsung; di bawah 1 detik alur
pikir tidak putus; di atas 10 detik butuh progres dan tombol batal.

**Kemudahan.** Ada kompleksitas yang tidak bisa dihilangkan (Tesler): pindahkan ke sistem (isi otomatis, default), jangan ke pengguna.
Tampilkan untuk dikenali, jangan minta diingat (heuristik 6).

**Tipografi, warna & komposisi.** Komposisi yang baik tidak butuh banyak warna atau hiasan; fokusnya keterbacaan, hierarki, keseimbangan.
Desain yang indah memang terasa lebih mudah dipakai (efek estetika-kegunaan), tapi bisa menutupi masalah kegunaan saat diuji.

**Responsif & aksesibilitas.** Responsif berarti struktur ikut berubah (sidebar → drawer, grid menyesuaikan). Tampilan desktop yang dikecilkan belum responsif.
Aksesibilitas mengikuti POUR (WCAG): dapat dilihat, dioperasikan, dipahami, dan andal di berbagai alat bantu.

**Konten & state kosong.** State kosong menjelaskan status, mengajari fitur di tempatnya, dan memberi jalan untuk mengisinya (NN/g).
Jangan hanya mendesain halaman saat data sudah penuh.

**Performa yang terasa.** Ada kecepatan sebenarnya dan kecepatan yang dirasakan. Umpan balik harus jujur: jangan tampilkan "berhasil"
sebelum benar-benar berhasil.
