#!/usr/bin/env node
// Uji mandiri cek-desain.mjs: repo contoh dibuat di folder sementara. Yang salah harus tertangkap, yang benar harus bersih.
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'cek-desain-'));
const make = (name, files) => {
  const d = join(tmp, name);
  mkdirSync(join(d, 'docs/keputusan'), { recursive: true });
  for (const [f, s] of Object.entries(files)) writeFileSync(join(d, 'docs', f), s);
  return JSON.parse(spawnSync(process.execPath, [join(here, 'cek-desain.mjs'), d, '--json'], { encoding: 'utf8' }).stdout);
};
const note = (status, alasan = '- Prinsip produk: menyimpan tanpa usaha.') => `# Judul\n\nStatus: ${status} · Tanggal: 2026-01-01\n\n## Konteks\nx\n\n## Pilihan\n| Pilihan | Plus | Minus |\n|---|---|---|\n| A | x | y |\n| B | x | y |\n\n## Keputusan\nB.\n\n## Alasan\n${alasan}\n\n## Akibat\n- x\n`;
const DESIGN = `# Arah desain X
## Prinsip
Menyimpan tanpa usaha.
## Pengguna & job story
Saat menemukan artikel, saya ingin menyimpannya, supaya bisa dibaca nanti.
## Tugas utama
| Simpan | sering | 2 |
## Peta app
Beranda
## Alur tugas utama
Tempel → tersimpan
## Hierarki layar utama
Daftar
## Sistem desain
Token
## Kartu arah desain
\`\`\`
Rasa: tenang
\`\`\`
## Suara tulisan
Santai
## Keputusan
- [001](keputusan/001-a.md)
- [002](keputusan/002-b.md)
`;
let fail = 0;
try {
  for (const f of make('ok', { 'design.md': DESIGN, 'keputusan/001-a.md': note('digantikan oleh 002'), 'keputusan/002-b.md': note('dipakai (menggantikan 001)') })) {
    fail++; console.log(`GAGAL salah tangkap: ${f.file}:${f.line} ${f.text}`);
  }
  const bad = make('salah', {
    'design.md': '# X\n## Prinsip\n\n## Tugas utama\nMenyimpan\n## Pengguna\nSemua orang\n## Keputusan\n- [009](keputusan/009-hilang.md)\n',
    'keputusan/001-a.md': note('dipakai'), 'keputusan/002-b.md': note('menggantikan 001', '- biar modern'),
    'keputusan/003-c.md': '# C\n\n## Pilihan\n- A\n\n## Keputusan\nA\n', 'keputusan/catatan.md': 'x', 'keputusan/004-d.md': note('digantikan oleh 010'),
  });
  const EXPECT = ['"Prinsip" kosong', '"Peta app" belum ada', 'Job story belum berbentuk', 'target jumlah langkah', 'Tautan putus', 'belum diubah', 'biar modern', 'Kurang dari dua pilihan', '"Alasan" belum ada',
    'Belum ada status', 'NNN-judul', 'Digantikan oleh 010', 'Belum ditautkan'];
  for (const t of EXPECT) if (!bad.some((f) => f.text.includes(t))) { fail++; console.log(`GAGAL tidak tertangkap: ${t}`); }
  if (!fail) console.log(`lulus · ${EXPECT.length} pola tertangkap, contoh benar bersih`);
} finally { rmSync(tmp, { recursive: true, force: true }); }
process.exitCode = fail ? 1 : 0;
