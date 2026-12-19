# Analisis Kasus: Tim dengan 15 Developer

## 1. Identifikasi Masalah

- 15 developer commit langsung ke `main`
- Tidak ada CI/CD
- Test coverage 25%
- Bug production setiap minggu

## 2. Prioritas Perbaikan

1. Branch protection + code review di `main` (Minggu 1-2)
2. CI dasar: lint + test (Minggu 3-4)
3. Kenaikan coverage bertahap (Minggu 5-8)
4. Quality gate + CD staging (Minggu 9-12)

## 3. Roadmap 3 Bulan

- Bulan 1: Branch protection, Conventional Commits, PR wajib review, CI dasar.
- Bulan 2: Coverage 50%, unit test wajib fitur baru, Codecov, refactor modul kritis.
- Bulan 3: Coverage 70%, quality gate aktif, CD staging, dokumentasi & evaluasi bug.

## 4. Metrik Keberhasilan

| Metrik                | Baseline | Target 3 Bulan |
| --------------------- | -------- | -------------- |
| Test coverage         | 25%      | >= 70%         |
| Bug production/minggu | ~5       | < 1            |
| Waktu merge PR        | -        | < 1 hari       |
| Broken main/bulan     | -        | 0              |
| Waktu code review     | -        | < 4 jam        |
