-- ============================================================================
-- SQL MIGRATION: FIX SCHEDULE_ASSIGNMENTS RLS, TUTORS PERMISSIONS & PARENTS
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor untuk mengatasi masalah:
-- 1. Error 42501 "permission denied for table tutors" saat query schedule_assignments
-- 2. Memastikan tabel schedule_assignments dapat diakses oleh role anon (portal orang tua)
-- 3. Menambahkan kolom `email` pada tabel public.parents
-- 4. Memastikan orang tua dapat memperbarui profil (nama, email, no HP, sandi)
-- ============================================================================

BEGIN;

-- 1. Kolom email di public.parents
ALTER TABLE public.parents
    ADD COLUMN IF NOT EXISTS email TEXT DEFAULT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS parents_email_unique_idx
    ON public.parents (lower(email))
    WHERE email IS NOT NULL AND btrim(email) <> '';

-- 2. Izin SELECT & UPDATE pada public.parents untuk anon & authenticated
GRANT SELECT, UPDATE ON public.parents TO anon, authenticated;

DROP POLICY IF EXISTS parents_allow_read_all ON public.parents;
CREATE POLICY parents_allow_read_all
    ON public.parents
    FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS parents_allow_update_all ON public.parents;
CREATE POLICY parents_allow_update_all
    ON public.parents
    FOR UPDATE
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

-- 3. Izin SELECT pada public.schedule_assignments untuk role anon (orang tua)
GRANT SELECT ON public.schedule_assignments TO anon, authenticated;

DROP POLICY IF EXISTS schedules_anon_read ON public.schedule_assignments;
CREATE POLICY schedules_anon_read
    ON public.schedule_assignments
    FOR SELECT
    TO anon
    USING (true);

-- 4. Izin SELECT terbatas (hanya id dan full_name) pada public.tutors untuk anon
--    (Mencegah error 'permission denied for table tutors' saat relasi schedule di-join)
GRANT SELECT (id, full_name) ON public.tutors TO anon;

DROP POLICY IF EXISTS tutors_anon_read_names ON public.tutors;
CREATE POLICY tutors_anon_read_names
    ON public.tutors
    FOR SELECT
    TO anon
    USING (true);

COMMIT;
