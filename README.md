# product-design

Skill pribadi Claude Code untuk fondasi desain produk: kenapa sebuah app dirancang seperti itu. Hasilnya dokumen pendek di repo app
(`docs/design.md` dan `docs/keputusan/`), jadi setiap keputusan punya alasan yang bisa ditelusuri ke prinsip produk, tugas pengguna,
hukum UX, heuristik Nielsen, atau WCAG.

Mode: `fondasi` · `keputusan` · `jelaskan`

Bagian dari tiga skill yang dipakai berpasangan:

| Skill | Pertanyaan |
|---|---|
| **product-design** | Kenapa app ini begini? Apa strukturnya? |
| [copywriter-human](https://github.com/randup48/copywriter-human-skill) | Kata apa yang dipakai? |
| [ui-polish](https://github.com/randup48/ui-polish-skill) | Sudah rapi, terbaca, dan bekerja di semua ukuran? |

## Pasang

```bash
git clone https://github.com/randup48/product-design-skill ~/.claude/skills/product-design
```

Lalu di Claude Code: `/product-design fondasi`, `/product-design keputusan pola navigasi`, `/product-design jelaskan halaman beranda`.

## Isi

- `SKILL.md`: aturan, tiga mode, sepuluh aspek, hubungan dengan dua skill lain
- `reference/fondasi.md`: langkah mode fondasi (job story, prinsip, tugas utama, IA, alur, hierarki, sistem desain) + bentuk `docs/design.md`
- `reference/sepuluh-aspek.md`: tiap aspek dengan keputusan, pertanyaan uji, dan default aman
- `reference/hukum-ux.md`: hukum UX, Gestalt, heuristik Nielsen, batas waktu respons, POUR; masing-masing dengan akibat konkret di UI
- `reference/keputusan.md`: templat catatan keputusan + contoh
- `reference/belajar.md`: urutan prioritas, jalur 12 minggu, latihan bedah, produk acuan
- `scripts/cek-desain.mjs`: cek kelengkapan `docs/design.md` dan catatan keputusan; `scripts/selftest.mjs` uji mandirinya
- `reference/sumber.md`: sumber yang dibaca dan apa yang diambil

Sumber tiap aturan dan kekuatan buktinya ada di [reference/dasar.md](reference/dasar.md).
