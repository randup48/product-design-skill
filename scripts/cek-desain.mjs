#!/usr/bin/env node
// Cek docs/design.md dan docs/keputusan/: bagian yang kosong, keputusan tanpa alasan atau pilihan, tautan putus. Hasilnya kandidat.
// Pakai: node cek-desain.mjs <repo> [--json]
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const repo = resolve(args.find((a) => !a.startsWith('--')) ?? '.');
const found = [];
const rel = (f) => relative(repo, f).replaceAll('\\', '/');
const add = (level, file, line, text) => found.push({ level, file: rel(file), line, text });
const read = (f) => readFileSync(f, 'utf8').replaceAll('\r\n', '\n');
const strip = (s) => s.replace(/```[\s\S]*?```/g, (m) => m.replace(/[^\n]/g, ' '));

/** Peta judul → { line, body }. Judul dibaca di luar blok kode, tapi isi blok kode tetap dihitung sebagai isi. */
const sections = (src, depth) => {
  const heads = [...strip(src).matchAll(new RegExp(`^#{${depth}}\\s+(.+)$`, 'gm'))];
  return heads.map((h, i) => ({ name: h[1].trim(), line: src.slice(0, h.index).split('\n').length, body: src.slice(h.index + h[0].length, heads[i + 1]?.index ?? src.length).trim() }));
};
const links = (file, src) => {
  for (const m of strip(src).matchAll(/\]\((?!https?:|mailto:|#)([^)#\s]+)/g)) {
    if (!existsSync(join(dirname(file), decodeURI(m[1])))) add('P2', file, src.slice(0, m.index).split('\n').length, `Tautan putus: ${m[1]}`);
  }
};

// Bagian fondasi: [nama, pola judul, tingkat]
const BAGIAN = [
  ['Prinsip', /^prinsip/i, 'P1'], ['Pengguna & job story', /pengguna|job story/i, 'P1'], ['Tugas utama', /^tugas utama/i, 'P1'],
  ['Peta app', /peta app|arsitektur informasi/i, 'P2'], ['Alur tugas utama', /^alur/i, 'P2'], ['Hierarki layar', /hierarki/i, 'P2'],
  ['Sistem desain', /sistem desain|token|tema/i, 'P2'], ['Kartu arah desain', /arah desain/i, 'P2'], ['Suara tulisan', /suara/i, 'P2'], ['Keputusan', /keputusan/i, 'P2'],
];
const design = join(repo, 'docs', 'design.md');
const dir = join(repo, 'docs', 'keputusan');
let dsrc = '';
if (!existsSync(design)) add('P1', design, 1, 'Belum ada. Mulai dari mode fondasi');
else {
  dsrc = read(design);
  const sec = sections(dsrc, 2);
  for (const [name, re, level] of BAGIAN) {
    const s = sec.find((x) => re.test(x.name));
    if (!s) add(level, design, 1, `Bagian "${name}" belum ada`);
    else if (!s.body) add(level, design, s.line, `Bagian "${name}" kosong`);
  }
  const job = sec.find((x) => /pengguna|job story/i.test(x.name));
  if (job?.body && !/\bsaat\b[\s\S]*\bingin\b[\s\S]*\bsupaya\b/i.test(job.body)) add('P2', design, job.line, 'Job story belum berbentuk "Saat …, saya ingin …, supaya …"');
  const task = sec.find((x) => /^tugas utama/i.test(x.name));
  if (task?.body && !/\d/.test(task.body)) add('P2', design, task.line, 'Tugas utama belum punya target jumlah langkah');
  links(design, dsrc);
}

const LEMAH = /\b(biar (?:bagus|keren|modern)|lebih (?:modern|keren|estetik)|karena bagus|kekinian|lagi tren|best practice)\b/i;
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.md') && f !== 'README.md').sort() : [];
const byNo = new Map();
for (const f of files) {
  const file = join(dir, f);
  const no = f.match(/^(\d{3})-/)?.[1];
  if (!no) { add('P2', file, 1, 'Nama file belum berbentuk NNN-judul-singkat.md'); continue; }
  const src = read(file);
  if (byNo.has(no)) add('P1', file, 1, `Nomor ${no} sudah dipakai ${byNo.get(no).f}`);
  else byNo.set(no, { f, file, src });
}
for (const [no, { f, file, src }] of byNo) {
  const sec = sections(src, 2);
  const get = (re) => sec.find((s) => re.test(s.name));
  for (const [name, re, level] of [['Konteks', /^konteks/i, 'P2'], ['Pilihan', /^pilihan/i, 'P1'], ['Keputusan', /^keputusan/i, 'P1'], ['Alasan', /^alasan/i, 'P1'], ['Akibat', /^akibat/i, 'P2']]) {
    const s = get(re);
    if (!s) add(level, file, 1, `Bagian "${name}" belum ada`);
    else if (!s.body) add(level, file, s.line, `Bagian "${name}" kosong`);
  }
  const opt = get(/^pilihan/i);
  if (opt?.body) {
    const rows = opt.body.split('\n').filter((l) => /^\s*\|/.test(l) && !/^\s*\|[\s:|-]+$/.test(l));
    const n = rows.length ? rows.length - 1 : (opt.body.match(/^\s*(?:[-*]|\d+\.|#{3,})\s/gm) ?? []).length;
    if (n < 2) add('P1', file, opt.line, 'Kurang dari dua pilihan: alasannya belum bisa dibandingkan');
  }
  const why = get(/^alasan/i);
  const weak = why?.body.match(LEMAH);
  if (weak) add('P1', file, why.line, `Alasan "${weak[0]}" belum menyebut prinsip, tugas pengguna, atau bukti`);
  const status = src.match(/^\W*status\W*\s*(.+)$/im)?.[1];
  if (!status) add('P1', file, 1, 'Belum ada status (diusulkan | dipakai | digantikan oleh NNN)');
  const next = status?.match(/digantikan oleh\W*(\d{3})/i)?.[1];
  if (next && !byNo.has(next)) add('P1', file, 1, `Digantikan oleh ${next}, tapi catatan itu tidak ada`);
  const prev = status?.match(/menggantikan\W*(\d{3})/i)?.[1];
  if (prev && byNo.has(prev) && !new RegExp(`digantikan oleh\\W*${no}`, 'i').test(byNo.get(prev).src)) add('P1', byNo.get(prev).file, 1, `Sudah digantikan ${no}, tapi statusnya belum diubah`);
  if (dsrc && !dsrc.includes(f)) add('P2', file, 1, `Belum ditautkan dari ${basename(design)}`);
  links(file, src);
}

found.sort((a, b) => a.level.localeCompare(b.level) || a.file.localeCompare(b.file) || a.line - b.line);
if (asJson) console.log(JSON.stringify(found, null, 1));
else {
  for (const f of found) console.log(`${f.level} ${f.file}:${f.line} ${f.text}`);
  console.log(`\n${found.length ? `${found.length} temuan` : 'bersih'} · ${byNo.size} catatan keputusan`);
}
process.exitCode = found.some((f) => f.level === 'P1') ? 1 : 0;
