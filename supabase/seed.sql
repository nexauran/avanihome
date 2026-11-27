-- AVANI HOME SEED DATA
-- Inserts realistic local development records for Homestay & Salon

-- 1. Homestay Rooms
INSERT INTO rooms (name, slug, description, short_description, price_per_night, max_guests, beds, bathrooms, amenities, images, featured_image, published, order_index)
VALUES
(
  'Teak Heritage Suite',
  'teak-heritage-suite',
  'A spacious master room appointed with handcrafted Kerala teak furnishings, a plush king-sized bed, and tall panoramic windows opening directly into our spice garden.',
  'Spacious master bedroom with garden views and handcrafted teak furnishings.',
  3500.00,
  3,
  '1 King Bed + 1 Rollaway Option',
  1,
  ARRAY['Air Conditioning', 'En-suite Bathroom', 'Hot Water', 'Garden View', 'Free Wi-Fi', 'Wardrobe', 'Complimentary Breakfast'],
  ARRAY['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'],
  'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
  TRUE,
  1
),
(
  'Muzhakkunnu Hillside Deluxe',
  'muzhakkunnu-hillside-deluxe',
  'Designed for quiet reflection and family warmth, featuring traditional tiled flooring, twin queen bedding, and breathtaking views of the morning mist over Kannur countryside.',
  'Air-conditioned double bedroom with hill vistas and serene privacy.',
  2800.00,
  4,
  '2 Queen Beds',
  1,
  ARRAY['Air Conditioning', 'Private Balcony', 'High-speed Wi-Fi', 'En-suite Bathroom', 'Tea/Coffee Station', 'Mountain/Hill Breeze'],
  ARRAY['https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80'],
  'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80',
  TRUE,
  2
),
(
  'Serene Courtyard Villa Room',
  'serene-courtyard-villa-room',
  'Overlooking our open inner courtyard and badminton lawn, offering quick access to the common hall and authentic home-cooked Malabar meals.',
  'Peaceful garden-level retreat with immediate veranda access.',
  2400.00,
  2,
  '1 Queen Bed',
  1,
  ARRAY['Air Conditioning', 'Courtyard Access', 'Free Wi-Fi', 'Writing Desk', 'Traditional Kerala Decor'],
  ARRAY['https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80', 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80'],
  'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1200&q=80',
  TRUE,
  3
)
ON CONFLICT (slug) DO NOTHING;

-- 2. All 20 Salon Services
INSERT INTO services (name, slug, description, category, starting_price, duration_minutes, image, featured, published, order_index)
VALUES
('Hair Cuts', 'hair-cuts', 'Precision styling, texture shaping, and modern customized haircuts tailored to your facial contours.', 'Hair', 350.00, 45, 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 1),
('Threading', 'threading', 'Delicate eyebrow shaping, upper lip, chin, and full-face organic cotton threading for smooth definition.', 'Skin & Facial', 50.00, 20, 'https://images.unsplash.com/photo-1512290900672-1f41656885df?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 2),
('Straightening', 'straightening', 'Long-lasting permanent hair rebonding and thermal straightening that leaves tresses silky and sleek.', 'Treatments', 4500.00, 180, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 3),
('Volumizing', 'volumizing', 'Root lifting, density boosting, and blowout treatments for fine, limp hair desiring healthy body.', 'Hair', 1200.00, 60, 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 4),
('Hair Colour', 'hair-colour', 'Rich global highlights, balayage, ombre, and ammonia-free root touch-ups using premium pigments.', 'Hair', 1500.00, 90, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 5),
('Hair Spa', 'hair-spa', 'Deep conditioning scalp therapy, intensive steam infusion, and nutrient massage to repair dry, damaged hair.', 'Treatments', 999.00, 60, 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 6),
('Bleach', 'bleach', 'Gentle herbal, oxy, and gold skin lightener treatments to illuminate complexion and blend facial hair.', 'Skin & Facial', 350.00, 30, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 7),
('Smoothing', 'smoothing', 'Keratin protein infusion that eliminates frizz, softens unruly texture, and preserves natural movement.', 'Treatments', 3800.00, 150, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 8),
('Facial', 'facial', 'Custom botanical facials, hydra-glow treatments, and anti-aging therapies to deeply purify and brighten skin.', 'Skin & Facial', 800.00, 75, 'https://images.unsplash.com/photo-1512290900672-1f41656885df?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 9),
('Pedicure', 'pedicure', 'Relaxing foot soak, dead skin exfoliation, cuticle care, healing foot massage, and lasting nail polish.', 'Hands & Feet', 650.00, 50, 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 10),
('Manicure', 'manicure', 'Nail shaping, soothing hand scrub, cuticle conditioning, and rejuvenating arm massage for velvety soft hands.', 'Hands & Feet', 550.00, 45, 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 11),
('Waxing', 'waxing', 'Smooth, hygienic hair removal with premium honey and sensitive-skin Rica waxes for arms, legs, and body.', 'Skin & Facial', 400.00, 45, 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 12),
('Botox', 'botox', 'Non-chemical deep conditioning treatment that coats hair fibers with a rich filler like keratin.', 'Treatments', 4000.00, 120, 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 13),
('Nanoplastia', 'nanoplastia', 'Next-generation formaldehyde-free straightening procedure based on amino acids and collagen.', 'Treatments', 5500.00, 180, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 14),
('Dandruff treatment', 'dandruff-treatment', 'Targeted anti-microbial scalp purification and oil balancing to permanently eliminate flakes.', 'Treatments', 850.00, 60, 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 15),
('Party makeup', 'party-makeup', 'Glamorous, long-wearing party look including custom base, eye makeup, lashes, and hair styling.', 'Makeup & Draping', 2200.00, 90, 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 16),
('Saree draping', 'saree-draping', 'Flawless pleated saree draping in traditional Kerala, Nivi, or modern designer styles with pin perfection.', 'Makeup & Draping', 400.00, 30, 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 17),
('Nail art', 'nail-art', 'Gel extensions, French tips, bridal embellishments, and chic hand-painted motifs on fingers and toes.', 'Hands & Feet', 600.00, 45, 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80', FALSE, TRUE, 18),
('Engagement makeup', 'engagement-makeup', 'Subtle high-definition radiance highlighting your natural charm with elegant hairstyle and jewelry setting.', 'Makeup & Draping', 6500.00, 120, 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 19),
('Reception makeup', 'reception-makeup', 'Statement evening luxury makeup with waterproof HD finish, sculpted contours, and bespoke hair design.', 'Makeup & Draping', 8500.00, 150, 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80', TRUE, TRUE, 20)
ON CONFLICT (slug) DO NOTHING;

-- 3. Salon Time Slots
INSERT INTO time_slots (slot_time, is_active, order_index)
VALUES
('09:30 AM', TRUE, 1),
('10:30 AM', TRUE, 2),
('11:30 AM', TRUE, 3),
('12:30 PM', TRUE, 4),
('02:00 PM', TRUE, 5),
('03:00 PM', TRUE, 6),
('04:00 PM', TRUE, 7),
('05:00 PM', TRUE, 8),
('06:00 PM', TRUE, 9);
