-- ============================================================================
-- SQL MIGRATION: DOKUMENTASI MISI DRIVE URL & ATTENDANCE STATUS
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor untuk:
-- 1. Menambahkan kolom drive_photo_url dan attendance_status pada public.observations
-- 2. Menambahkan kolom drive_photo_url pada public.curriculum_units (opsional)
-- 3. Memastikan hak akses SELECT, INSERT, UPDATE untuk anon dan authenticated
-- ============================================================================

BEGIN;

-- 1. Tambahkan kolom pada tabel public.observations
ALTER TABLE public.observations
    ADD COLUMN IF NOT EXISTS drive_photo_url TEXT DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS attendance_status TEXT DEFAULT 'present';

-- 2. Tambahkan kolom drive_photo_url pada public.curriculum_units jika belum ada
ALTER TABLE public.curriculum_units
    ADD COLUMN IF NOT EXISTS drive_photo_url TEXT DEFAULT NULL;

-- 3. Berikan izin SELECT, INSERT, UPDATE untuk role anon dan authenticated
GRANT SELECT, INSERT, UPDATE ON public.observations TO anon, authenticated;
GRANT SELECT ON public.curriculum_units TO anon, authenticated;

COMMIT;
