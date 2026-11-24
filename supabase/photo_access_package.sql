-- ============================================================================
-- SQL MIGRATION: PAKET AKSES FOTO DOKUMENTASI PERMANEN (RP 99.000)
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor untuk:
-- 1. Menambahkan kolom status paket foto di tabel public.students dan public.parents
-- 2. Memastikan RLS policy mengizinkan pembacaan dan pembaruan kolom tersebut
-- ============================================================================

BEGIN;

-- 1. Tambahkan kolom pada tabel public.students
ALTER TABLE public.students
    ADD COLUMN IF NOT EXISTS has_photo_access BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS photo_access_paid_at TIMESTAMPTZ DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS photo_grace_started_at TIMESTAMPTZ DEFAULT NOW(),
    ADD COLUMN IF NOT EXISTS drive_archive_url TEXT DEFAULT NULL;

-- 2. Tambahkan kolom pada tabel public.parents (untuk sinkronisasi akun orang tua)
ALTER TABLE public.parents
    ADD COLUMN IF NOT EXISTS has_photo_access BOOLEAN NOT NULL DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS photo_access_paid_at TIMESTAMPTZ DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS photo_grace_started_at TIMESTAMPTZ DEFAULT NOW(),
    ADD COLUMN IF NOT EXISTS drive_archive_url TEXT DEFAULT NULL;

-- 3. Berikan izin SELECT dan UPDATE untuk role anon dan authenticated
GRANT SELECT, UPDATE ON public.students TO anon, authenticated;
GRANT SELECT, UPDATE ON public.parents TO anon, authenticated;

-- 4. Pastikan policy SELECT dan UPDATE aktif dan terbuka untuk anon & authenticated
DROP POLICY IF EXISTS students_allow_read_all ON public.students;
CREATE POLICY students_allow_read_all
    ON public.students
    FOR SELECT
    TO anon, authenticated
    USING (true);

DROP POLICY IF EXISTS students_allow_update_photo_access ON public.students;
CREATE POLICY students_allow_update_photo_access
    ON public.students
    FOR UPDATE
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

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

COMMIT;
