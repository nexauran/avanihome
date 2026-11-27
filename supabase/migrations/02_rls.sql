-- AVANI HOME MIGRATION 02: ROW LEVEL SECURITY (RLS)
-- Enables strict RLS on all 12 tables

ALTER TABLE admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointment_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;
ALTER TABLE time_slots ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Helper function to check if current user is an owner
CREATE OR REPLACE FUNCTION is_owner()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM admin_profiles
    WHERE user_id = auth.uid()
    AND role = 'owner'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. ADMIN PROFILES
CREATE POLICY "Owner read admin profiles" ON admin_profiles
  FOR SELECT TO authenticated USING (is_owner());

-- 2. ROOMS
CREATE POLICY "Public read published rooms" ON rooms
  FOR SELECT TO public USING (published = true);
CREATE POLICY "Owner manage rooms" ON rooms
  FOR ALL TO authenticated USING (is_owner());

-- 3. SERVICES
CREATE POLICY "Public read published services" ON services
  FOR SELECT TO public USING (published = true);
CREATE POLICY "Owner manage services" ON services
  FOR ALL TO authenticated USING (is_owner());

-- 4. BOOKINGS
CREATE POLICY "Public insert booking requests" ON bookings
  FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Owner manage bookings" ON bookings
  FOR ALL TO authenticated USING (is_owner());

-- 5. APPOINTMENTS
CREATE POLICY "Public insert appointments" ON appointments
  FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Owner manage appointments" ON appointments
  FOR ALL TO authenticated USING (is_owner());

-- 6. APPOINTMENT SERVICES
CREATE POLICY "Public insert appointment services" ON appointment_services
  FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Owner manage appointment services" ON appointment_services
  FOR ALL TO authenticated USING (is_owner());

-- 7. BLOCKED DATES
CREATE POLICY "Public read blocked dates" ON blocked_dates
  FOR SELECT TO public USING (true);
CREATE POLICY "Owner manage blocked dates" ON blocked_dates
  FOR ALL TO authenticated USING (is_owner());

-- 8. TIME SLOTS
CREATE POLICY "Public read active time slots" ON time_slots
  FOR SELECT TO public USING (is_active = true);
CREATE POLICY "Owner manage time slots" ON time_slots
  FOR ALL TO authenticated USING (is_owner());

-- 9. GALLERY IMAGES
CREATE POLICY "Public read published gallery" ON gallery_images
  FOR SELECT TO public USING (published = true);
CREATE POLICY "Owner manage gallery" ON gallery_images
  FOR ALL TO authenticated USING (is_owner());

-- 10. REVIEWS
CREATE POLICY "Public read published reviews" ON reviews
  FOR SELECT TO public USING (published = true);
CREATE POLICY "Owner manage reviews" ON reviews
  FOR ALL TO authenticated USING (is_owner());

-- 11. PAGE CONTENT
CREATE POLICY "Public read page content" ON page_content
  FOR SELECT TO public USING (true);
CREATE POLICY "Owner manage page content" ON page_content
  FOR ALL TO authenticated USING (is_owner());

-- 12. CONTACT MESSAGES
CREATE POLICY "Public insert contact message" ON contact_messages
  FOR INSERT TO public WITH CHECK (true);
CREATE POLICY "Owner view contact messages" ON contact_messages
  FOR ALL TO authenticated USING (is_owner());
