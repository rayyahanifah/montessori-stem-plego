-- ============================================================================
-- PLEGO MONTESSORI STEM PLATFORM
-- Migration: Rapor Sekolah (School Row Configuration, School Accounts & Reports)
-- ============================================================================
-- 1. Menambahkan kolom konfigurasi rapor pada tabel public.schools
--    (school_key, assessment_mode ceklis/nilai, attendance_target_pct, catatan)
-- 2. Membuat tabel public.school_accounts untuk akun akses role sekolah
-- 3. Membuat tabel public.school_reports untuk ringkasan & catatan Rapor Sekolah
-- 4. Menambahkan index & RLS policy agar role sekolah hanya melihat data sekolahnya
-- ============================================================================

BEGIN;

-- 1. Pastikan tabel public.schools memiliki kolom pendukung Rapor Sekolah
CREATE TABLE IF NOT EXISTS public.schools (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.schools
    ADD COLUMN IF NOT EXISTS school_key TEXT,
    ADD COLUMN IF NOT EXISTS assessment_mode TEXT DEFAULT 'scores',
    ADD COLUMN IF NOT EXISTS attendance_target_pct INTEGER DEFAULT 75,
    ADD COLUMN IF NOT EXISTS report_notes TEXT,
    ADD COLUMN IF NOT EXISTS headmaster_name TEXT,
    ADD COLUMN IF NOT EXISTS contact_email TEXT,
    ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now());

-- Batasi nilai assessment_mode agar konsisten ('scores' atau 'checklist')
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'schools_assessment_mode_check'
    ) THEN
        ALTER TABLE public.schools
            ADD CONSTRAINT schools_assessment_mode_check
            CHECK (assessment_mode IN ('scores', 'checklist'));
    END IF;
END $$;

CREATE UNIQUE INDEX IF NOT EXISTS schools_school_key_uidx
    ON public.schools (school_key)
    WHERE school_key IS NOT NULL;

-- Sinkronkan school_key & default assessment_mode untuk sekolah mitra yang sudah ada
UPDATE public.schools
SET
    school_key = CASE
        WHEN lower(name) LIKE '%early step%' THEN 'early_step'
        WHEN lower(name) LIKE '%azhari%' THEN 'azhari'
        WHEN lower(name) LIKE '%masa kecil%' THEN 'masa_kecil'
        WHEN lower(name) LIKE '%citra alam%' THEN 'citra_alam'
        WHEN lower(name) LIKE '%miftahul ulum%' THEN 'miftahul_ulum'
        ELSE coalesce(school_key, regexp_replace(lower(trim(name)), '[^a-z0-9]+', '_', 'g'))
    END,
    assessment_mode = CASE
        WHEN lower(name) LIKE '%citra alam%' THEN 'checklist'
        ELSE coalesce(assessment_mode, 'scores')
    END,
    attendance_target_pct = coalesce(attendance_target_pct, 75),
    updated_at = timezone('utc'::text, now())
WHERE school_key IS NULL
   OR (lower(name) LIKE '%citra alam%' AND assessment_mode IS DISTINCT FROM 'checklist');

-- 2. Opsional relasi school_id langsung di public.students (selain via classes.school_id)
ALTER TABLE public.students
    ADD COLUMN IF NOT EXISTS school_id UUID REFERENCES public.schools(id) ON DELETE SET NULL;

UPDATE public.students s
SET school_id = c.school_id
FROM public.classes c
WHERE s.class_id = c.id
  AND s.school_id IS NULL
  AND c.school_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_students_school_id ON public.students (school_id);
CREATE INDEX IF NOT EXISTS idx_classes_school_id ON public.classes (school_id);
CREATE INDEX IF NOT EXISTS idx_observations_student_created ON public.observations (student_id, created_at DESC);

-- 3. Tabel akun sekolah (role = 'school', mendukung login berbasis tabel tanpa wajib auth.users)
CREATE TABLE IF NOT EXISTS public.school_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    email TEXT NOT NULL UNIQUE,
    password TEXT DEFAULT 'plego123',
    full_name TEXT NOT NULL,
    school_id UUID REFERENCES public.schools(id) ON DELETE CASCADE,
    school_key TEXT,
    payment_status TEXT NOT NULL DEFAULT 'unpaid',
    payment_updated_at TIMESTAMPTZ,
    payment_note TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

ALTER TABLE public.school_accounts
    ADD COLUMN IF NOT EXISTS password TEXT DEFAULT 'plego123',
    ADD COLUMN IF NOT EXISTS payment_status TEXT NOT NULL DEFAULT 'unpaid',
    ADD COLUMN IF NOT EXISTS payment_updated_at TIMESTAMPTZ,
    ADD COLUMN IF NOT EXISTS payment_note TEXT;

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint WHERE conname = 'school_accounts_payment_status_check'
    ) THEN
        ALTER TABLE public.school_accounts
            ADD CONSTRAINT school_accounts_payment_status_check
            CHECK (payment_status IN ('unpaid', 'pending', 'paid'));
    END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_school_accounts_auth_id ON public.school_accounts (auth_id);
CREATE INDEX IF NOT EXISTS idx_school_accounts_school_id ON public.school_accounts (school_id);
CREATE INDEX IF NOT EXISTS idx_school_accounts_email ON public.school_accounts (lower(email));

-- 4. Tabel ringkasan / catatan Rapor Sekolah per periode
CREATE TABLE IF NOT EXISTS public.school_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    school_id UUID REFERENCES public.schools(id) ON DELETE CASCADE,
    school_key TEXT NOT NULL,
    term TEXT NOT NULL DEFAULT 'Semester Gasal 2026/2027',
    assessment_mode TEXT NOT NULL DEFAULT 'scores' CHECK (assessment_mode IN ('scores', 'checklist')),
    attendance_target_pct INTEGER NOT NULL DEFAULT 75,
    summary_notes TEXT,
    highlights JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE UNIQUE INDEX IF NOT EXISTS school_reports_key_term_uidx
    ON public.school_reports (school_key, term);

-- 5. Enable RLS & Grants
ALTER TABLE public.school_accounts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.school_reports ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON public.school_accounts TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.school_accounts TO authenticated;
GRANT SELECT ON public.school_reports TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.school_reports TO authenticated;
GRANT SELECT ON public.schools TO anon, authenticated;

-- 6. Policies untuk public.school_accounts
DROP POLICY IF EXISTS school_accounts_admin_manage ON public.school_accounts;
CREATE POLICY school_accounts_admin_manage
    ON public.school_accounts
    FOR ALL
    TO authenticated
    USING (
        lower(coalesce(auth.jwt() ->> 'email', '')) IN
            ('rayya@plego.com', 'bu.sabil@plego.com', 'busabil@plego.com', 'mbaghina@plego.com')
    )
    WITH CHECK (
        lower(coalesce(auth.jwt() ->> 'email', '')) IN
            ('rayya@plego.com', 'bu.sabil@plego.com', 'busabil@plego.com', 'mbaghina@plego.com')
    );

DROP POLICY IF EXISTS school_accounts_read_own ON public.school_accounts;
CREATE POLICY school_accounts_read_own
    ON public.school_accounts
    FOR SELECT
    TO anon, authenticated
    USING (is_active = true);

DROP POLICY IF EXISTS schools_table_login_read ON public.schools;
CREATE POLICY schools_table_login_read
    ON public.schools
    FOR SELECT
    TO anon
    USING (true);

DROP POLICY IF EXISTS school_reports_anon_read ON public.school_reports;
CREATE POLICY school_reports_anon_read
    ON public.school_reports
    FOR SELECT
    TO anon
    USING (true);

-- 7. Policies untuk public.school_reports
DROP POLICY IF EXISTS school_reports_admin_manage ON public.school_reports;
CREATE POLICY school_reports_admin_manage
    ON public.school_reports
    FOR ALL
    TO authenticated
    USING (
        lower(coalesce(auth.jwt() ->> 'email', '')) IN
            ('rayya@plego.com', 'bu.sabil@plego.com', 'busabil@plego.com', 'mbaghina@plego.com')
    )
    WITH CHECK (
        lower(coalesce(auth.jwt() ->> 'email', '')) IN
            ('rayya@plego.com', 'bu.sabil@plego.com', 'busabil@plego.com', 'mbaghina@plego.com')
    );

DROP POLICY IF EXISTS school_reports_school_read_own ON public.school_reports;
CREATE POLICY school_reports_school_read_own
    ON public.school_reports
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.school_accounts sa
            WHERE sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
              AND (sa.school_id = school_reports.school_id OR sa.school_key = school_reports.school_key)
        )
    );

DROP POLICY IF EXISTS school_reports_tutor_read_all ON public.school_reports;
CREATE POLICY school_reports_tutor_read_all
    ON public.school_reports
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.tutors t
            WHERE lower(t.email) = lower(coalesce(auth.jwt() ->> 'email', ''))
        )
    );

-- 8. Policies baca scoped untuk akun sekolah pada schools, classes, students, observations, schedule_assignments, student_reports
DROP POLICY IF EXISTS schools_school_read_own ON public.schools;
CREATE POLICY schools_school_read_own
    ON public.schools
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.school_accounts sa
            WHERE sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
              AND (sa.school_id = schools.id OR sa.school_key = schools.school_key)
        )
    );

DROP POLICY IF EXISTS classes_school_read_own ON public.classes;
CREATE POLICY classes_school_read_own
    ON public.classes
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.school_accounts sa
            WHERE sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
              AND sa.school_id = classes.school_id
        )
    );

DROP POLICY IF EXISTS students_school_read_own ON public.students;
CREATE POLICY students_school_read_own
    ON public.students
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1 FROM public.school_accounts sa
            LEFT JOIN public.classes c ON c.id = students.class_id
            WHERE sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
              AND (sa.school_id = students.school_id OR sa.school_id = c.school_id)
        )
    );

DROP POLICY IF EXISTS observations_school_read_own ON public.observations;
CREATE POLICY observations_school_read_own
    ON public.observations
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1
            FROM public.students s
            LEFT JOIN public.classes c ON c.id = s.class_id
            JOIN public.school_accounts sa
              ON (sa.school_id = s.school_id OR sa.school_id = c.school_id)
            WHERE s.id = observations.student_id
              AND sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
        )
    );

DROP POLICY IF EXISTS schedules_school_read_own ON public.schedule_assignments;
CREATE POLICY schedules_school_read_own
    ON public.schedule_assignments
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1
            FROM public.classes c
            JOIN public.school_accounts sa ON sa.school_id = c.school_id
            WHERE c.id = schedule_assignments.class_id
              AND sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
        )
    );

DROP POLICY IF EXISTS student_reports_school_read_own ON public.student_reports;
CREATE POLICY student_reports_school_read_own
    ON public.student_reports
    FOR SELECT
    TO authenticated
    USING (
        EXISTS (
            SELECT 1
            FROM public.students s
            LEFT JOIN public.classes c ON c.id = s.class_id
            JOIN public.school_accounts sa
              ON (sa.school_id = s.school_id OR sa.school_id = c.school_id)
            WHERE s.id = student_reports.student_id
              AND sa.is_active = true
              AND (sa.auth_id = auth.uid() OR lower(sa.email) = lower(coalesce(auth.jwt() ->> 'email', '')))
        )
    );

COMMIT;
