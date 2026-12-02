-- ============================================================================
-- SQL MIGRATION: AI OBSERVATION SUMMARY CACHE ON public.students
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor untuk:
-- 1. Menambahkan kolom penyimpanan rangkuman AI (ID & EN) pada public.students
--    agar API Gemini tidak dipanggil berulang kali saat halaman dibuka.
-- 2. Memastikan hak akses SELECT dan UPDATE pada public.students untuk anon & authenticated.
-- ============================================================================

BEGIN;

-- 1. Tambahkan kolom rangkuman AI pada tabel public.students
ALTER TABLE public.students
    ADD COLUMN IF NOT EXISTS ai_summary_id TEXT DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS ai_summary_en TEXT DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS ai_summary_updated_at TIMESTAMPTZ DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS ai_summary_obs_count INTEGER DEFAULT 0;

-- 2. Pastikan hak akses SELECT dan UPDATE tersedia
GRANT SELECT, UPDATE ON public.students TO anon, authenticated;

-- 3. Kebijakan RLS aman agar pembaruan rangkuman AI pada public.students diizinkan
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow read students for portal" ON public.students;
CREATE POLICY "Allow read students for portal"
    ON public.students
    FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS "Allow update ai summary on students" ON public.students;
CREATE POLICY "Allow update ai summary on students"
    ON public.students
    FOR UPDATE
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

COMMIT;
Tolong samakan perilaku status kehadiran selain Hadir pada mode Tabel ("Per Misi / Per Pertemuan") di Observation & Checklist agar sama persis dengan yang sudah berjalan pada mode Observasi Per Anak di aplikasi PLEGO (`stem.plego.co.id` / `plego-stem.vercel.app`). PENTING: Jangan mengubah fitur, menu, atau bagian lain di luar yang disebutkan.

1. Auto-Fill Catatan Saat Status Sakit / Izin / Alpa di Tabel:
   - Ketika pada sebuah baris anak di tabel dipilih status kehadiran selain Hadir (yaitu Sakit/Sick, Izin/Excused, atau Alpa/Absent), otomatis isi kolom catatan observasi pada baris tersebut dengan format yang sama seperti pada mode Per Anak:
     - Sakit: "[Sakit] <Nama Lengkap Anak> tidak dapat mengikuti sesi misi ini karena sakit."
     - Izin: "[Izin] <Nama Lengkap Anak> tidak dapat mengikuti sesi misi ini karena izin."
     - Alpa: "[Alpa] <Nama Lengkap Anak> tidak dapat mengikuti sesi misi ini karena alpa."
   - Tetap izinkan tutor/admin mengedit teks tersebut secara manual jika ingin menambahkan detail.

2. Saat Diubah Kembali ke Hadir (Present):
   - Jika baris yang sebelumnya berstatus Sakit/Izin/Alpa diubah kembali menjadi Hadir, hapus/reset teks otomatis ketidakhadiran tersebut agar tidak tertinggal pada catatan observasi saat anak hadir.

3. Penyimpanan & Integrasi:
   - Pastikan status kehadiran dan catatan observasi tersimpan dengan benar ke Supabase saat disimpan, tanpa mengganggu link Google Drive atau fitur lainnya.

Pastikan seluruh fitur dan bagian lain pada aplikasi tetap utuh dan tidak ikut berubah.