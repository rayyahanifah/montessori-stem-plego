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
