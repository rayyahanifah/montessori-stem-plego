-- ============================================================================
-- SQL MIGRATION: GOOGLE DRIVE AUTO-UPLOAD, 14-DAY EXPIRY & ORIGINAL PHOTO
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor untuk menambahkan kolom metadata
-- Google Drive, masa berlaku link 14 hari, dan penanda foto asli paket berbayar
-- pada tabel public.observations.
-- ============================================================================

BEGIN;

ALTER TABLE public.observations
    ADD COLUMN IF NOT EXISTS drive_file_id TEXT DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS drive_view_url TEXT DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS drive_uploaded_at TIMESTAMPTZ DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS drive_expires_at TIMESTAMPTZ DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS original_photo_path TEXT DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS has_original_photo BOOLEAN DEFAULT FALSE;

-- Pastikan hak akses SELECT, INSERT, UPDATE tetap tersedia untuk anon & authenticated
GRANT SELECT, INSERT, UPDATE ON public.observations TO anon, authenticated;

COMMIT;
