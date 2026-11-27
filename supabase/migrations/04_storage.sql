-- AVANI HOME MIGRATION 04: STORAGE BUCKETS & POLICIES

-- Create public bucket 'avani-media' if not exists
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'avani-media',
  'avani-media',
  TRUE,
  5242880, -- 5 MB limit
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/jpg']
)
ON CONFLICT (id) DO UPDATE SET
  public = TRUE,
  file_size_limit = 5242880,
  allowed_mime_types = ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];

-- Storage RLS Policies:
-- 1. Anyone can view public media
CREATE POLICY "Public Read Media"
ON storage.objects FOR SELECT TO public
USING (bucket_id = 'avani-media');

-- 2. Only authenticated owner can upload, update, or delete media
CREATE POLICY "Owner Upload Media"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (
  bucket_id = 'avani-media' AND
  EXISTS (
    SELECT 1 FROM admin_profiles
    WHERE user_id = auth.uid() AND role = 'owner'
  )
);

CREATE POLICY "Owner Update Media"
ON storage.objects FOR UPDATE TO authenticated
USING (
  bucket_id = 'avani-media' AND
  EXISTS (
    SELECT 1 FROM admin_profiles
    WHERE user_id = auth.uid() AND role = 'owner'
  )
);

CREATE POLICY "Owner Delete Media"
ON storage.objects FOR DELETE TO authenticated
USING (
  bucket_id = 'avani-media' AND
  EXISTS (
    SELECT 1 FROM admin_profiles
    WHERE user_id = auth.uid() AND role = 'owner'
  )
);
