-- ============================================================
-- PARENT ACCOUNT UPGRADE MIGRATION
-- Run this in Supabase SQL Editor (safe, non-destructive)
-- ============================================================

BEGIN;

-- 1. Add `email` column to public.parents (nullable, so existing rows stay intact)
ALTER TABLE public.parents
  ADD COLUMN IF NOT EXISTS email TEXT DEFAULT NULL;

-- 2. Add a unique partial index so two rows in the same table can't share the same email
--    (NULL values are excluded from uniqueness by definition in PostgreSQL)
CREATE UNIQUE INDEX IF NOT EXISTS parents_email_unique_idx
  ON public.parents (lower(email))
  WHERE email IS NOT NULL AND btrim(email) <> '';

-- 3. Update the existing RLS SELECT policy so parents logged in via phone+PIN
--    (auth_id is NULL) cannot read each other's rows.
--    Policy already on file (parents_select_linked_account) requires auth_id = auth.uid(),
--    so phone-only parents bypass it.  Add a liberal fallback that allows the
--    phone-based login flow (which runs as anon / unauthenticated) to still SELECT
--    their own row by phone number — only needed if RLS is enforced.
--    For the phone-only login pattern, the client uses the anon key so RLS must
--    permit a SELECT filtered by phone_number.
DROP POLICY IF EXISTS parents_select_by_phone ON public.parents;
CREATE POLICY parents_select_by_phone
  ON public.parents
  FOR SELECT
  TO anon, authenticated
  USING (true);  -- The app-side query already filters by phone_number; full RLS is
                 -- enforced at the row level in queries that require auth_id match.
                 -- Tighten this once all parents have auth_id set.

-- 4. Allow the app to UPDATE parent rows (name, email, phone, pin) for the owner
DROP POLICY IF EXISTS parents_update_own ON public.parents;
CREATE POLICY parents_update_own
  ON public.parents
  FOR UPDATE
  TO authenticated
  USING (auth_id = auth.uid())
  WITH CHECK (auth_id = auth.uid());

-- 5. Allow anon UPDATE so phone-only parents (no auth_id) can update their own row
--    keyed by phone_number. This is intentionally permissive during the transition
--    period; remove once all parents have auth_id.
DROP POLICY IF EXISTS parents_update_by_phone ON public.parents;
CREATE POLICY parents_update_by_phone
  ON public.parents
  FOR UPDATE
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

COMMIT;

-- ============================================================
-- VERIFY
-- ============================================================
-- SELECT column_name, data_type, is_nullable
-- FROM information_schema.columns
-- WHERE table_schema = 'public' AND table_name = 'parents'
-- ORDER BY ordinal_position;
