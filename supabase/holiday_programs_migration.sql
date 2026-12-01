-- ============================================================================
-- SQL MIGRATION: HOLIDAY PROGRAMS CONFIRMATION ON public.parents
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor untuk menambahkan status konfirmasi
-- terpisah bagi masing-masing Holiday Program pada akun orang tua:
--   1. Plego Young Authors (WhatsApp Bootcamp) - Rp99.900
--   2. Plego Bootcamp Coding - Rp99.900 / pertemuan
-- ============================================================================

BEGIN;

ALTER TABLE public.parents
    ADD COLUMN IF NOT EXISTS holiday_young_authors_confirmed BOOLEAN DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS holiday_young_authors_confirmed_at TIMESTAMPTZ DEFAULT NULL,
    ADD COLUMN IF NOT EXISTS holiday_coding_bootcamp_confirmed BOOLEAN DEFAULT FALSE,
    ADD COLUMN IF NOT EXISTS holiday_coding_bootcamp_confirmed_at TIMESTAMPTZ DEFAULT NULL;

GRANT SELECT, UPDATE ON public.parents TO anon, authenticated;

COMMIT;
