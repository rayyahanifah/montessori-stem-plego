-- ============================================================================
-- SQL MIGRATION: FIX messages_sender_id_fkey & PARENT PORTAL MESSAGING
-- ============================================================================
-- Jalankan query ini di Supabase SQL Editor.
-- Masalah:
--   1. public.messages.sender_id dan recipient_id sebelumnya memiliki FK ke auth.users(id).
--   2. Akun orang tua (public.parents) login menggunakan HP/Email + PIN tanpa harus
--      memiliki akun di auth.users, sehingga sender_id = parents.id memicu error:
--      "insert or update on table messages violates foreign key constraint messages_sender_id_fkey".
-- Solusi:
--   - Hapus constraint FK sender_id & recipient_id ke auth.users(id) agar mendukung
--     sender_id/recipient_id dari public.parents.id maupun auth.users.id / public.admins.id.
--   - Pertahankan FK student_id REFERENCES public.students(id) ON DELETE CASCADE.
--   - Izinkan parent (role anon / authenticated) mengirim & membaca pesan untuk student_id
--     yang terdaftar pada public.parents.
--   - Perbarui RPC kontak & inbox agar mengenali coalesce(parent.auth_id, parent.id).
-- ============================================================================

BEGIN;

ALTER TABLE public.messages
    DROP CONSTRAINT IF EXISTS messages_sender_id_fkey,
    DROP CONSTRAINT IF EXISTS messages_recipient_id_fkey;

GRANT SELECT, INSERT ON public.messages TO anon, authenticated;

-- Perbarui get_message_contacts agar bisa dipanggil oleh parent (anon) maupun admin/tutor (authenticated)
CREATE OR REPLACE FUNCTION public.get_message_contacts(p_student_id uuid)
RETURNS TABLE(contact_id uuid, contact_name text, contact_role text)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, auth, pg_temp
AS $$
DECLARE
    v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
    v_is_admin boolean := v_email IN ('rayya@plego.com', 'busabil@plego.com', 'mbaghina@plego.com');
BEGIN
    -- Hanya Admin (bukan Tutor) yang mendapat daftar kontak orang tua; Parent mendapat 'Admin Plego'
    IF auth.uid() IS NOT NULL AND v_is_admin THEN
        RETURN QUERY
        SELECT
            coalesce(p.auth_id, p.id) AS contact_id,
            coalesce(p.parent_name, 'Orang Tua Murid') AS contact_name,
            'parent'::text AS contact_role
        FROM public.parents AS p
        WHERE p.student_id = p_student_id;
        RETURN;
    END IF;

    -- Untuk Parent Portal (atau fallback), kembalikan kontak Admin dengan label seragam 'Admin Plego'
    RETURN QUERY
    SELECT
        u.id AS contact_id,
        'Admin Plego'::text AS contact_name,
        'admin'::text AS contact_role
    FROM auth.users AS u
    WHERE lower(u.email) IN ('rayya@plego.com', 'busabil@plego.com', 'mbaghina@plego.com')
    ORDER BY u.email;
END;
$$;

REVOKE ALL ON FUNCTION public.get_message_contacts(uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_message_contacts(uuid) TO anon, authenticated;

-- Perbarui RLS policy pada public.messages
DROP POLICY IF EXISTS messages_read_participant_or_class ON public.messages;
DROP POLICY IF EXISTS messages_send_to_student_contact ON public.messages;
DROP POLICY IF EXISTS messages_parent_anon_read ON public.messages;
DROP POLICY IF EXISTS messages_parent_anon_insert ON public.messages;

-- Policy SELECT:
-- 1. Hanya Admin terautentikasi (bukan Tutor) yang dapat membaca pesan masuk
-- 2. Parent (auth maupun anon PIN login) bisa membaca pesan untuk student_id yang tertaut ke sender/recipient parent
CREATE POLICY messages_read_participant_or_class
    ON public.messages
    FOR SELECT
    TO anon, authenticated
    USING (
        (
            auth.uid() IS NOT NULL
            AND lower(coalesce(auth.jwt() ->> 'email', '')) IN (
                'rayya@plego.com',
                'busabil@plego.com',
                'mbaghina@plego.com'
            )
        )
        OR EXISTS (
            SELECT 1
            FROM public.parents AS p
            WHERE p.student_id = messages.student_id
              AND (
                  p.id IN (messages.sender_id, messages.recipient_id)
                  OR (p.auth_id IS NOT NULL AND p.auth_id IN (messages.sender_id, messages.recipient_id))
              )
        )
    );

-- Policy INSERT:
-- 1. Hanya Admin terautentikasi (sender_id = auth.uid()) — Tutor tidak memiliki akses baca/tulis
-- 2. Parent yang sender_id-nya adalah p.id atau p.auth_id pada public.parents untuk student_id tersebut
CREATE POLICY messages_send_to_student_contact
    ON public.messages
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (
        (
            auth.uid() IS NOT NULL
            AND sender_id = auth.uid()
            AND lower(coalesce(auth.jwt() ->> 'email', '')) IN (
                'rayya@plego.com',
                'busabil@plego.com',
                'mbaghina@plego.com'
            )
        )
        OR EXISTS (
            SELECT 1
            FROM public.parents AS p
            WHERE p.student_id = messages.student_id
              AND (p.id = messages.sender_id OR (p.auth_id IS NOT NULL AND p.auth_id = messages.sender_id))
        )
    );

-- Perbarui get_admin_message_inbox agar mendukung parent tanpa auth_id (pakai coalesce(p.auth_id, p.id))
-- dan menampilkan seluruh pesan masuk parent ke semua Admin tanpa terkunci ke satu recipient_id admin saja.
CREATE OR REPLACE FUNCTION public.get_admin_message_inbox()
RETURNS TABLE(
    student_id uuid,
    student_name text,
    parent_id uuid,
    parent_name text,
    last_message text,
    last_message_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, auth, pg_temp
AS $$
BEGIN
    IF auth.uid() IS NULL OR lower(coalesce(auth.jwt() ->> 'email', '')) NOT IN (
        'rayya@plego.com',
        'busabil@plego.com',
        'mbaghina@plego.com'
    ) THEN
        RAISE EXCEPTION 'Administrator access required';
    END IF;

    RETURN QUERY
    SELECT inbox.student_id, inbox.student_name, inbox.parent_id,
           inbox.parent_name, inbox.last_message, inbox.last_message_at
    FROM (
        SELECT DISTINCT ON (p.student_id, coalesce(p.auth_id, p.id))
            s.id AS student_id,
            s.full_name AS student_name,
            coalesce(p.auth_id, p.id) AS parent_id,
            coalesce(p.parent_name, 'Orang Tua Murid') AS parent_name,
            m.message AS last_message,
            m.created_at AS last_message_at
        FROM public.messages AS m
        JOIN public.parents AS p
          ON p.student_id = m.student_id
         AND (
             p.id IN (m.sender_id, m.recipient_id)
             OR (p.auth_id IS NOT NULL AND p.auth_id IN (m.sender_id, m.recipient_id))
         )
        JOIN public.students AS s ON s.id = p.student_id
        ORDER BY p.student_id, coalesce(p.auth_id, p.id), m.created_at DESC
    ) AS inbox
    ORDER BY inbox.last_message_at DESC
    LIMIT 100;
END;
$$;

REVOKE ALL ON FUNCTION public.get_admin_message_inbox() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_admin_message_inbox() TO authenticated;

-- Cabut akses Tutor dari get_teacher_message_inbox
REVOKE ALL ON FUNCTION public.get_teacher_message_inbox() FROM PUBLIC, anon, authenticated;

-- Perbarui get_parent_admin_message_thread: khusus Administrator saja (Tutor tidak memiliki akses)
CREATE OR REPLACE FUNCTION public.get_parent_admin_message_thread(
    p_student_id uuid,
    p_parent_id uuid
)
RETURNS TABLE(
    id uuid,
    sender_id uuid,
    recipient_id uuid,
    student_id uuid,
    message text,
    created_at timestamptz
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public, auth, private, pg_temp
AS $$
DECLARE
    v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
    v_is_admin boolean;
    v_parent_row_id uuid;
    v_parent_auth_id uuid;
BEGIN
    IF auth.uid() IS NULL OR p_student_id IS NULL OR p_parent_id IS NULL THEN
        RAISE EXCEPTION 'Authentication and conversation are required';
    END IF;

    v_is_admin := v_email IN ('rayya@plego.com', 'busabil@plego.com', 'mbaghina@plego.com');
    IF NOT v_is_admin THEN
        RAISE EXCEPTION 'Administrator access required';
    END IF;

    SELECT p.id, p.auth_id
    INTO v_parent_row_id, v_parent_auth_id
    FROM public.parents AS p
    WHERE p.student_id = p_student_id
      AND (p.id = p_parent_id OR p.auth_id = p_parent_id)
    LIMIT 1;

    IF v_parent_row_id IS NULL THEN
        RAISE EXCEPTION 'Parent is not linked to this student';
    END IF;

    RETURN QUERY
    SELECT m.id,
           m.sender_id,
           m.recipient_id,
           m.student_id,
           m.message,
           m.created_at
    FROM public.messages AS m
    WHERE m.student_id = p_student_id
      AND (
          m.sender_id IN (v_parent_row_id, v_parent_auth_id)
          OR m.recipient_id IN (v_parent_row_id, v_parent_auth_id)
      )
    ORDER BY m.created_at ASC
    LIMIT 100;
END;
$$;

REVOKE ALL ON FUNCTION public.get_parent_admin_message_thread(uuid, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_parent_admin_message_thread(uuid, uuid) TO authenticated;

COMMIT;
