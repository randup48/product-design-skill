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

## Referensi & kredit

Skill ini berdiri di atas karya orang lain. Terima kasih untuk:

- **Laws of UX (Jon Yablonski)**: [Miller’s Law](https://lawsofux.com/millers-law/)
- **Ghibellini & Meier**: [Zeigarnik & Ovsiankina, 2025](https://ideas.repec.org/a/pal/palcom/v12y2025i1d10.1057_s41599-025-05000-w.html)
- **Scheibehenne, Greifeneder & Todd**: [Choice Overload, 2010](https://abcwest.cogs.indiana.edu/pmwiki/pdf/scheibehenne.options.2010.pdf)
- **Nielsen Norman Group**: [The 3-Click Rule](https://www.nngroup.com/articles/3-click-rule/) · [10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) · [Response Times](https://www.nngroup.com/articles/response-times-3-important-limits/) · [Progressive Disclosure](https://www.nngroup.com/articles/progressive-disclosure/) · [IA vs. Navigation](https://www.nngroup.com/articles/ia-vs-navigation/)
- **W3C (WCAG & WAI)**: [Accessibility Principles](https://www.w3.org/WAI/fundamentals/accessibility-principles/)
- **Intercom**: [Job Stories](https://www.intercom.com/blog/accidentally-invented-job-stories/)
- **Martin Fowler**: [Architecture Decision Record](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html)

Bacaan, contoh, dan alat lain yang ikut membentuk isinya: [Brad Frost, Atomic Design](https://atomicdesign.bradfrost.com/chapter-2/) · [Laws of UX](https://lawsofux.com/) · [Material Design](https://m3.material.io/foundations/design-tokens/overview) · [NN/g: Empty States](https://www.nngroup.com/articles/empty-state-interface-design/) · [NN/g: Visual Hierarchy](https://www.nngroup.com/articles/visual-hierarchy-ux-definition/) · [Thoughtworks Radar](https://www.thoughtworks.com/radar/techniques/design-system-decision-records).

Aturannya ditulis ulang dengan kata sendiri; kesalahan tafsir tanggung jawab skill ini. Hak cipta dan merek milik pemiliknya masing-masing, dan pencantuman
di sini bukan berarti mereka mendukung atau terkait dengan skill ini. Kekuatan bukti dan batas tiap aturan ada di [reference/dasar.md](reference/dasar.md).
