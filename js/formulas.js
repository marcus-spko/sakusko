// SakuSKO — rumus (formulas). Fungsi murni: tidak menyimpan data apa pun.
// Setiap rumus harus cocok dengan Kartu Spesifikasi SakuSKO v0.1.1 dan diuji di tests/formulas.test.mjs.

// ---------- Modul 1: HRmax & zona ----------
export const HRMAX = {
  fox:     { name: 'Fox',     a: 220, b: 1.00, sex: 'all' },  // 220 − usia (tradisional)
  tanaka:  { name: 'Tanaka',  a: 208, b: 0.70, sex: 'all' },  // Tanaka 2001
  nes:     { name: 'Nes',     a: 211, b: 0.64, sex: 'all' },  // Nes 2013
};
// Dirampingkan 20 Nov 2026: Gellish (selalu 1 kali/mnt di bawah Tanaka) dan Gulati dihapus.
export const HRMAX_ORDER = ['tanaka', 'nes', 'fox'];

export function hrmax(key, age) {
  const f = HRMAX[key];
  return f.a - f.b * age;
}

export function hrmaxApplies(key, sex) {
  return HRMAX[key].sex === 'all' || HRMAX[key].sex === sex;
}

// Karvonen: target = (HRmax − HR istirahat) × fraksi + HR istirahat
export function karvonen(hrMax, hrRest, frac) {
  return (hrMax - hrRest) * frac + hrRest;
}

// Kategori intensitas ACSM (%HRR)
export const ACSM_ZONES = [
  { key: 'light',    lo: 0.30, hi: 0.39 },
  { key: 'moderate', lo: 0.40, hi: 0.59 },
  { key: 'vigorous', lo: 0.60, hi: 0.89 },
];

export function acsmZones(hrMax, hrRest) {
  return ACSM_ZONES.map(z => ({
    key: z.key, lo: z.lo, hi: z.hi,
    bpmLo: Math.round(karvonen(hrMax, hrRest, z.lo)),
    bpmHi: Math.round(karvonen(hrMax, hrRest, z.hi)),
  }));
}

// Batas isian yang masuk akal (validasi)
// v0.2 Tahap 3: usia dibuka mulai 5 tahun (mode anak & remaja <18 th); BB dan TB diturunkan agar anak usia 5–7 tahun tetap bisa diisi
export const LIMITS = {
  age: [5, 100],
  hrRest: [30, 120],
  hrMeasured: [100, 230],
  weight: [10, 300],
  height: [80, 250],
};
export const CHILD_AGE = 18;           // usia < 18 th = mode anak & remaja
export const SOS_MIN_W = 20;           // kalkulator dosis Darurat tetap mulai 20 kg (batas lama; belum ditelaah untuk BB lebih kecil)

// ================= Modul 2 — VO₂max lapangan (mL/kg/menit) =================
export const vo2Cooper = d => (d - 504.9) / 44.73;                                   // Cooper 1968
export function vo2Rockport(wKg, age, male, tMin, hr) {                               // Kline 1987 (BB dalam pon)
  return 132.853 - 0.0769 * (wKg * 2.20462) - 0.3877 * age + 6.315 * (male ? 1 : 0) - 3.2649 * tMin - 0.1565 * hr;
}
export const legerSpeed = stage => 8 + 0.5 * stage;                                  // Léger 1988, km/jam
export function vo2Leger(stage, age) {                                                // dewasa: usia ditetapkan 18
  // anak: usia pada ulang tahun terakhir (bilangan bulat), sesuai definisi yang dipakai Tomkinson 2017 untuk persamaan ini
  const s = legerSpeed(stage), a = age >= 18 ? 18 : Math.floor(age);
  return 31.025 + 3.238 * s - 3.248 * a + 0.1536 * a * s;
}
export const vo2Queens = (male, hr) => male ? 111.33 - 0.42 * hr : 65.81 - 0.1847 * hr; // McArdle 1972
export const vo2YoYo1 = d => d * 0.0084 + 36.4;                                      // Bangsbo 2008
export function sixMwtPred(male, age, hCm, wKg) {                                     // Enright & Sherrill 1998, 40–80 th
  return male ? 7.57 * hCm - 5.02 * age - 1.76 * wKg - 309 : 2.11 * hCm - 2.29 * wKg - 5.78 * age + 667;
}

// ================= Modul 3 — kekuatan =================
export const rmEpley = (w, r) => w * (1 + r / 30);
export const rmBrzycki = (w, r) => w * 36 / (37 - r);
// Nuzzo dkk. Sports Med 2024 — rerata repetisi maksimal & SD antarindividu per %1RM (tabel model utama, bench press, leg press)
export const NUZZO = {
  general: [[95, 3.28, 1.66], [90, 4.94, 1.90], [85, 7.15, 2.19], [80, 9.75, 2.51], [75, 12.37, 2.88], [70, 14.80, 3.31],
    [65, 17.11, 3.80], [60, 19.53, 4.37], [55, 22.43, 5.02], [50, 25.99, 5.76], [45, 30.37, 6.61], [40, 35.75, 7.60]],
  bench: [[95, 2.59, 1.25], [90, 4.11, 1.46], [85, 6.23, 1.71], [80, 8.82, 1.99], [75, 11.51, 2.33], [70, 14.08, 2.72],
    [65, 16.59, 3.17], [60, 19.34, 3.70], [55, 22.79, 4.31], [50, 27.25, 5.03], [45, 33.01, 5.87], [40, 40.45, 6.86]],
  leg: [[95, 7.04, 2.63], [90, 8.69, 3.08], [85, 10.69, 3.62], [80, 13.05, 4.24], [75, 15.79, 4.98], [70, 18.96, 5.84],
    [65, 22.59, 6.85], [60, 26.74, 8.03], [55, 31.47, 9.42], [50, 36.86, 11.05], [45, 42.96, 12.96], [40, 49.87, 15.21]],
};
export const round05 = x => Math.round(x * 2) / 2;
// Handgrip: AWGS 2019 (≥65 th) dan AWGS 2025 (50–64 th). null = tidak ada ambang AWGS untuk usia ini.
export function gripCut(age, male) {
  if (age >= 65) return male ? 28 : 18;
  if (age >= 50) return male ? 34 : 20;
  return null;
}
// 5× sit-to-stand: AWGS 2019, ≥12 dtk = performa fisik rendah (≥65 th). null = tidak ada ambang.
export const stsCut = age => (age >= 65 ? 12 : null);

// ================= Modul 4 — energi (kkal/hari) =================
export const rmrTenHaaf = (w, hM, age, male) => 11.936 * w + 587.728 * hM - 8.129 * age + 191.027 * (male ? 1 : 0) + 29.279; // ten Haaf & Weijs 2014
export const rmrMifflin = (w, hCm, age, male) => 10 * w + 6.25 * hCm - 5 * age + (male ? 5 : -161);                  // Mifflin 1990
export const rmrCunningham = ffm => 500 + 22 * ffm;                                                                       // Cunningham 1980
export const energyAvail = (ei, eee, ffm) => (ei - eee) / ffm;                                                           // IOC 2023
// Karbohidrat (g/kg/hari) menurut beban latihan — ACSM/AND/DC 2016
export const CHO = { light: [3, 5], mod: [5, 7], high: [6, 10], vhigh: [8, 12] };
export const PROTEIN = [1.2, 2.0];   // g/kg/hari
export const FAT_PCT = [20, 35];     // % energi
export const PAL_BANDS = [{ k: 'sed', lo: 1.40, hi: 1.69 }, { k: 'act', lo: 1.70, hi: 1.99 }, { k: 'vig', lo: 2.00, hi: 2.40 }]; // FAO/WHO/UNU 2004

// ================= Modul 8 — antropometri dasar =================
export const bmi = (w, hCm) => w / ((hCm / 100) ** 2);
export function bmiCat(b) {                                   // PNPK Tata Laksana Obesitas Dewasa 2025 (Asia-Pasifik)
  if (b < 18.5) return 'under';
  if (b < 23) return 'normal';
  if (b < 25) return 'over';
  if (b < 30) return 'ob1';
  return 'ob2';
}
export const centralObese = (wc, male) => wc > (male ? 90 : 80);  // PNPK 2025
export const whtr = (wc, hCm) => wc / hCm;                          // NICE NG246: ≥0,5 risiko meningkat
export const whr = (wc, hc) => wc / hc;                             // WHO 2008/2011: ≥0,90 pria, ≥0,85 wanita
export const whrHigh = (r, male) => r >= (male ? 0.90 : 0.85);

// ================= Modul 5 — skinfold & somatotipe =================
export const siri = D => 495 / D - 450;                                                          // Siri 1961
export const jp3Men = (S, age) => 1.10938 - 0.0008267 * S + 0.0000016 * S * S - 0.0002574 * age; // dada+abdomen+paha
export const jpw3Women = (S, age) => 1.0994921 - 0.0009929 * S + 0.0000023 * S * S - 0.0001392 * age; // triseps+suprailiaka+paha
// Durnin-Womersley 1974: [usia bawah, usia atas, C, M]
export const DW = {
  M: [[17, 19, 1.1620, 0.0630], [20, 29, 1.1631, 0.0632], [30, 39, 1.1422, 0.0544], [40, 49, 1.1620, 0.0700], [50, 72, 1.1715, 0.0779]],
  F: [[16, 19, 1.1549, 0.0678], [20, 29, 1.1599, 0.0717], [30, 39, 1.1423, 0.0632], [40, 49, 1.1333, 0.0612], [50, 68, 1.1339, 0.0645]],
};
export function dwRow(age, sex) { const t = DW[sex]; return t.find(r => age >= r[0] && age <= r[1]) || (age > t[t.length - 1][1] ? t[t.length - 1] : t[0]); }
export const dwDensity = (S4, age, sex) => { const r = dwRow(age, sex); return r[2] - r[3] * Math.log10(S4); };
export const hastutiAbd = (abd, tri, age) => 8.000 + 0.402 * abd + 0.486 * tri + 0.059 * age;     // Hastuti 2013, pria
export const ffmFrom = (w, pct) => w * (1 - pct / 100);
export const targetWeight = (ffm, pct) => ffm / (1 - pct / 100);
// Heath-Carter, persamaan desimal (Carter 2002); komponen ≤0 diberi 0,1
const floor01 = x => (x <= 0 ? 0.1 : x);
export function endomorphy(tri, sub, ss, hCm) { const X = (tri + sub + ss) * (170.18 / hCm); return floor01(-0.7182 + 0.1451 * X - 0.00068 * X * X + 0.0000014 * X ** 3); }
export function mesomorphy(hum, fem, armG, triMm, calfG, calfMm, hCm) {
  const CAG = armG - triMm / 10, CCG = calfG - calfMm / 10;
  return floor01(0.858 * hum + 0.601 * fem + 0.188 * CAG + 0.161 * CCG - 0.131 * hCm + 4.5);
}
export const hwr = (hCm, w) => hCm / Math.cbrt(w);
export function ectomorphy(h) { if (h >= 40.75) return floor01(0.732 * h - 28.58); if (h > 38.25) return floor01(0.463 * h - 17.63); return 0.1; }
export const somatoXY = (en, me, ec) => ({ x: ec - en, y: 2 * me - (en + ec) });
// 13 kategori somatotipe (Carter 2002). "Sama" = selisih ≤0,5; sentral = tidak ada komponen yang berbeda >1 dari dua lainnya.
export function somatoCategory(en, me, ec) {
  const c = { endo: en, meso: me, ecto: ec };
  if (Math.max(en, me, ec) - Math.min(en, me, ec) <= 1) return 'central';
  const [a, b, d] = Object.keys(c).sort((x, y) => c[y] - c[x]);
  const eps = 1e-9;
  if (c[a] - c[b] <= 0.5 + eps) return [a, b].sort().join('-');          // dua komponen setara, ketiga lebih kecil
  if (c[b] - c[d] <= 0.5 + eps) return `balanced-${a}`;                   // satu dominan, dua lainnya setara
  return `${b}ic-${a}`;                                                   // dominan a, kedua b
}

// ================= Modul 10 — sweat rate =================
export const sweatLoss = (pre, post, fluidL, urineL) => pre - post + fluidL - urineL;  // L (1 kg ≈ 1 L)
export const sweatRate = (lossL, hours) => lossL / hours;
export const bmChangePct = (pre, post) => (pre - post) / pre * 100;

// ================= Modul 9 — rehabilitasi =================
export const lsiDist = (inj, healthy) => inj / healthy * 100;        // jarak atau torsi (Noyes 1991)
export const lsiTime = (inj, healthy) => healthy / inj * 100;        // tes berwaktu: waktu sehat / waktu cedera
export const hqRatio = (h, q) => h / q;                               // konvensional (Hkon/Qkon) atau fungsional (Heks/Qkon)

// ===== v0.2 Tahap 2: neuromotor, daya tahan & power otot, fleksibilitas =====
// Kecepatan jalan (m/s) = jarak / waktu
export const gaitSpeed = (m, s) => m / s;
// Y-Balance komposit (% panjang tungkai) = (anterior + posteromedial + posterolateral) / (3 × panjang tungkai) × 100 (Plisky 2009)
export const ybtComposite = (a, pm, pl, ll) => (a + pm + pl) / (3 * ll) * 100;
// SEM intrarater Y-Balance (cm) — Plisky 2009, Tabel 3
export const YBT_SEM = { a: 2.01, pm: 2.83, pl: 3.11 };
// Tinggi lompat dari waktu melayang: h = g × t² / 8 (Bosco 1983); t dalam detik, hasil cm
export const jumpHeightCm = tMs => 9.81 * (tMs / 1000) ** 2 / 8 * 100;
// Stair climb power (W) = BB × 9,8 × tinggi anak tangga total (m) / waktu (dtk) — Ni 2017
export const stairPower = (kg, hM, s) => kg * 9.8 * hM / s;
// 30-s chair stand: batas bawah rentang normal (tengah 50%) Rikli & Jones, dipakai CDC STEADI 2017 sebagai "di bawah rata-rata"
const CS30 = { M: [14, 12, 12, 11, 10, 8, 7], F: [12, 11, 10, 10, 9, 8, 4] };
export const cs30Cut = (age, male) => {
  if (!(age >= 60 && age < 95)) return null;
  return CS30[male ? 'M' : 'F'][Math.min(6, Math.floor((age - 60) / 5))];
};
// Four Stage Balance (CDC STEADI): tahap tertinggi yang ditahan ≥10 dtk; tandem = tahap 3
export const fourStage = t => {
  let reached = 0;
  for (let i = 0; i < 4; i++) { if (Number.isFinite(t[i]) && t[i] >= 10) reached = i + 1; else break; }
  const failedBefore3 = [0, 1].some(i => Number.isFinite(t[i]) && t[i] < 10);
  const tandem = Number.isFinite(t[2]) ? t[2] >= 10 : (failedBefore3 ? false : null);
  return { reached, tandem };
};
// COD deficit (dtk) = waktu 505 − waktu sprint 10 m (Nimphius 2016)
export const codDeficit = (t505, t10) => t505 - t10;
export const meanOf = a => { const x = a.filter(Number.isFinite); return x.length ? x.reduce((p, q) => p + q, 0) / x.length : NaN; };

// ===== v0.2 Tahap 3: mode anak & remaja =====
import { BFA_LMS } from './who2007.js';
// IMT/U WHO 2007: z = ((IMT/M)^L − 1)/(L·S), parameter LMS diinterpolasi linear antarbulan; di luar ±3 SD memakai koreksi WHO
// (z = 3 + (IMT − SD3)/(SD3 − SD2), cermin untuk sisi negatif). Diuji cocok 919/919 dengan keluaran WHO AnthroPlus.
export function bfaLms(ageMo, male) {
  const T = BFA_LMS[male ? 'M' : 'F'], i = Math.floor(ageMo) - BFA_LMS.start, d = ageMo - Math.floor(ageMo);
  if (!(ageMo >= 60 && ageMo < 229) || !T[i]) return null;
  let [l, m, s] = T[i];
  if (d > 0 && T[i + 1]) { const u = T[i + 1]; l += d * (u[0] - l); m += d * (u[1] - m); s += d * (u[2] - s); }
  return [l, m, s];
}
export const lmsValue = ([l, m, s], z) => m * (1 + l * s * z) ** (1 / l);
export function bmiForAgeZ(bmiV, ageMo, male) {
  const p = bfaLms(ageMo, male); if (!p) return NaN;
  const [l, m, s] = p;
  let z = ((bmiV / m) ** l - 1) / (s * l);
  if (z > 3) { const s3 = lmsValue(p, 3), s2 = lmsValue(p, 2); z = 3 + (bmiV - s3) / (s3 - s2); }
  else if (z < -3) { const s3 = lmsValue(p, -3), s2 = lmsValue(p, -2); z = -3 + (bmiV - s3) / (s2 - s3); }
  return z;
}
// Kategori IMT/U anak 5–18 th, Permenkes RI No. 2/2020: gizi buruk < −3; gizi kurang −3 s.d. < −2; gizi baik −2 s.d. +1; gizi lebih > +1 s.d. +2; obesitas > +2
export function imtuCat(z) {
  const r = Math.round(z * 100) / 100;      // dinilai dari z 2 desimal, sama dengan angka yang ditampilkan
  if (r < -3) return 'sev';
  if (r < -2) return 'thin';
  if (r <= 1) return 'normal';
  if (r <= 2) return 'over';
  return 'obese';
}

// ----- Shuttle run 20 m: level + shuttle -----
// Kecepatan level L (L ≥ 2) sama pada Léger 1988 dan versi UK: 8 + 0,5 × L km/jam. Level 1: Léger 8,5; UK 8,0.
// Jumlah shuttle per level = floor(60 / waktu per shuttle) + 1 — cocok 17/17 level dengan shuttle terakhir Tabel III Ramsbottom 1988.
export const shuttleMax = lvl => lvl === 1 ? 8 : Math.floor((8 + 0.5 * lvl) / 1.2) + 1;
// tahap terakhir yang selesai penuh (dipakai Tomkinson 2017): level sekarang bila shuttle terakhir level itu tuntas, selain itu level − 1
export const shuttleDone = (lvl, sh) => (sh >= shuttleMax(lvl) ? lvl : lvl - 1);

// Ramsbottom R, Brewer J, Williams C. Br J Sports Med. 1988;22(4):141-4. Tabel III (LUT predicted VO₂max), level 4–20.
// Diperiksa visual terhadap PDF (98 nilai). Baris: [shuttle, VO₂max]; baris terakhir tiap level = shuttle terakhir level itu.
export const RAMS_T = {
  4: [[2, 26.8], [4, 27.6], [6, 28.3], [9, 29.5]],
  5: [[2, 30.2], [4, 31.0], [6, 31.8], [9, 32.9]],
  6: [[2, 33.6], [4, 34.3], [6, 35.0], [8, 35.7], [10, 36.4]],
  7: [[2, 37.1], [4, 37.8], [6, 38.5], [8, 39.2], [10, 39.9]],
  8: [[2, 40.5], [4, 41.1], [6, 41.8], [8, 42.4], [11, 43.3]],
  9: [[2, 43.9], [4, 44.5], [6, 45.2], [8, 45.8], [11, 46.8]],
  10: [[2, 47.4], [4, 48.0], [6, 48.7], [8, 49.3], [11, 50.2]],
  11: [[2, 50.8], [4, 51.4], [6, 51.9], [8, 52.5], [10, 53.1], [12, 53.7]],
  12: [[2, 54.3], [4, 54.8], [6, 55.4], [8, 56.0], [10, 56.5], [12, 57.1]],
  13: [[2, 57.6], [4, 58.2], [6, 58.7], [8, 59.3], [10, 59.8], [13, 60.6]],
  14: [[2, 61.1], [4, 61.7], [6, 62.2], [8, 62.7], [10, 63.2], [13, 64.0]],
  15: [[2, 64.6], [4, 65.1], [6, 65.6], [8, 66.2], [10, 66.7], [13, 67.5]],
  16: [[2, 68.0], [4, 68.5], [6, 69.0], [8, 69.5], [10, 69.9], [12, 70.5], [14, 70.9]],
  17: [[2, 71.4], [4, 71.9], [6, 72.4], [8, 72.9], [10, 73.4], [12, 73.9], [14, 74.4]],
  18: [[2, 74.8], [4, 75.3], [6, 75.8], [8, 76.2], [10, 76.7], [12, 77.2], [15, 77.9]],
  19: [[2, 78.3], [4, 78.8], [6, 79.2], [8, 79.7], [10, 80.2], [12, 80.6], [15, 81.3]],
  20: [[2, 81.8], [4, 82.2], [6, 82.6], [8, 83.0], [10, 83.5], [12, 83.9], [16, 84.8]],
};
// Nilai tabel; shuttle yang tidak tercantum diinterpolasi linear pada urutan shuttle kumulatif (metode aplikasi, bukan dari naskah).
// Hasil: { vo2, exact, lo:[L,s,v], hi:[L,s,v] } atau { out: 'low'|'high' } di luar tabel.
export function vo2Ramsbottom(lvl, sh) {
  const pts = []; let base = 0;
  for (let L = 4; L <= 20; L++) { for (const [s, v] of RAMS_T[L]) pts.push([base + s, L, s, v]); base += RAMS_T[L].at(-1)[0]; }
  if (lvl < 4) return { out: 'low' };
  if (lvl > 20) return { out: 'high' };
  let pos = sh; for (let L = 4; L < lvl; L++) pos += RAMS_T[L].at(-1)[0];
  if (pos < pts[0][0]) return { out: 'low' };
  const i = pts.findIndex(p => p[0] >= pos), p = pts[i];
  if (p[0] === pos) return { vo2: p[3], exact: true, lo: p.slice(1), hi: p.slice(1) };
  const q = pts[i - 1], x = q[3] + (p[3] - q[3]) * (pos - q[0]) / (p[0] - q[0]);
  return { vo2: Math.round(x * 100) / 100, exact: false, lo: q.slice(1), hi: p.slice(1) };
}
