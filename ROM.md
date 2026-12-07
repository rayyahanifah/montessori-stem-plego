# ROM (Reference & Operational Manual) — Fitur Rapor Sekolah

Dokumen ini merangkum skema basis data, aturan penilaian, alur akses peran sekolah, dan mekanisme agregasi **Rapor Sekolah** pada **Montessori STEM Platform – PLEGO**.

---

## 1. Skema & Relasi Database (`supabase/school_reports_migration.sql`)

### A. `public.schools` (Kolom Konfigurasi Rapor)
| Kolom | Tipe | Default | Keterangan |
|---|---|---|---|
| `id` | `UUID` (PK) | `gen_random_uuid()` | Identitas unik sekolah. |
| `name` | `TEXT` | — | Nama resmi sekolah mitra. |
| `school_key` | `TEXT` (Unique Index) | — | Slug sekolah (`early_step`, `azhari`, `masa_kecil`, `citra_alam`, `miftahul_ulum`). |
| `assessment_mode` | `TEXT` (`scores` \| `checklist`) | `'scores'` | Mode penilaian rapor (`citra_alam` default `'checklist'`). |
| `attendance_target_pct` | `INTEGER` | `75` | Target minimum persentase kehadiran/partisipasi siswa. |
| `report_notes` | `TEXT` | `NULL` | Catatan umum sekolah. |
| `headmaster_name` | `TEXT` | `NULL` | Nama kepala sekolah / PIC. |
| `contact_email` | `TEXT` | `NULL` | Email resmi sekolah. |

### B. `public.school_accounts` (Akun Role Sekolah)
| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | `UUID` (PK) | Identitas akun sekolah. |
| `auth_id` | `UUID` (FK → `auth.users`, opsional) | Tautan opsional ke Supabase Auth (tidak wajib). |
| `email` | `TEXT` (Unique) | Email login akun sekolah. |
| `password` | `TEXT` (Default `'plego123'`) | Kata sandi login berbasis tabel `public.school_accounts`. |
| `full_name` | `TEXT` | Nama tampilan pengelola sekolah. |
| `school_id` | `UUID` (FK → `public.schools`) | Sekolah yang berhak diakses akun ini. |
| `school_key` | `TEXT` | Slug sekolah untuk pencocokan cepat di frontend. |
| `is_active` | `BOOLEAN` | Status aktif akun (`true`). |

### C. `public.school_reports` (Ringkasan Rapor Sekolah per Periode)
- Menyimpan catatan evaluasi per sekolah & periode (`UNIQUE (school_key, term)`), termasuk `assessment_mode`, `attendance_target_pct`, `summary_notes`, dan `highlights` (`JSONB`).

### D. Keamanan & RLS Policy
- **Administrator** (`rayya@plego.com`, `bu.sabil@plego.com`, `busabil@plego.com`, `mbaghina@plego.com`): akses penuh (`ALL`) pada `school_accounts` dan `school_reports`.
- **Akun Sekolah** (`role = 'school'`): hanya dapat membaca (`SELECT`) baris `schools`, `classes`, `students`, `observations`, `schedule_assignments`, `student_reports`, dan `school_reports` yang terhubung ke `school_id` / `school_key` miliknya.
- **Tutor**: akses baca (`SELECT`) pada `schools` dan `school_reports`; tidak memulihkan panel pesan parent di Tutor Workspace.

---

## 2. Aturan Penilaian & Predikat Skor Skill

### A. Mode Penilaian per Sekolah
1. **Mode Nilai Angka (`scores`)** — default untuk mayoritas sekolah (Early Step, Azhari, Masa Kecil, Miftahul Ulum):
   - `>= 90` → **Sangat Mahir** (*Highly Proficient*)
   - `81 – 89` → **Mahir** (*Proficient*)
   - `71 – 80` → **Cukup Mahir** (*Moderately Proficient*)
   - `<= 70` → **Perlu Bimbingan** (*Needs Guidance*)
2. **Mode Ceklis / Matriks (`checklist`)** — default untuk **Citra Alam** dan dapat dipilih pada sekolah baru:
   - Mengelompokkan capaian dari item ceklis jurnal/observasi ke jumlah *Mastered*, *Developing*, dan *Emerging* serta predikat ringkas (*Tercapai Optimal*, *Berkembang Baik*, *Perlu Pendampingan*).

---

## 3. Alur & Fitur Halaman "Rapor Sekolah" (`#view-schoolReport`)

1. **Login Berbasis Tabel & Scoping Otomatis (`js/app.js`)**:
   - `handleLoginSubmit` memeriksa Supabase Auth (`admin`, `parents`, `tutors`, atau `school_accounts` jika ada di `auth.users`), lalu jika tidak terdaftar di `auth.users`, memanggil `tryTableSchoolLogin(email, password)` untuk mencocokkan `email` dan `password` langsung di tabel `public.school_accounts` (`is_active = true`).
   - Jika cocok, `executeLogin` menetapkan `role: 'school'` dengan `schoolId`/`schoolKey` dari baris `school_accounts`, menyimpan sesi ke `localStorage` (`plego_school_session`) agar tetap aktif saat reload halaman (`restoreSchoolSession`), langsung mengarahkan ke view `schoolReport`, dan mengunci filter hanya ke sekolah tersebut.
   - Admin & Tutor juga dapat membuka tab **Rapor Sekolah** di navbar untuk memantau sekolah mitra.
2. **Filter Data**:
   - **Sekolah** (Admin/Tutor), **Kelas / Kelompok** (termasuk kelas **Playgroup**), **Periode / Bulan** (`all`, `gasal`, `genap`, atau `YYYY-MM` dari data observasi/jadwal), dan **Status Monitoring** (`all`, `attention`, `on_track`).
3. **Ringkasan Utama (`computeSchoolReportSummary` & `renderSchoolReport`)**:
   - **KPI Cards**: Jumlah Siswa (plus hitungan siswa Playgroup), Sesi/Kegiatan Terlaksana, Rata-rata Kehadiran, dan Kelengkapan Data.
   - **Rekap Aktivitas & Partisipasi**: daftar siswa, kelas, persentase kehadiran, misi yang diikuti, serta indikator **Perlu Perhatian** (kehadiran di bawah target sekolah, belum ada observasi, atau rapor belum terisi).
   - **Rekap Karya / Proyek & Dokumentasi**: agregasi otomatis tautan Google Drive dari `students.drive_archive_url` dan `observations` (`drive_photo_url`, `drive_view_url`, `drive_url`).
   - **Rekap Pencapaian**: menyesuaikan otomatis dengan mode aktif (`checklist` atau `scores`).
   - **Cetak / Simpan PDF**: tombol `printSchoolReport()` memakai kelas `body.printing-school-report` di `css/styles.css`.
