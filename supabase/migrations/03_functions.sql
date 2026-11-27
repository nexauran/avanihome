-- AVANI HOME MIGRATION 03: DATABASE FUNCTIONS & ATOMIC OPERATIONS

-- 1. Check Homestay Room Availability (Returns TRUE if room is completely free)
CREATE OR REPLACE FUNCTION check_room_availability(
  p_room_id UUID,
  p_check_in DATE,
  p_check_out DATE
)
RETURNS BOOLEAN AS $$
DECLARE
  v_conflict_count INT;
BEGIN
  -- Overlap condition: NOT (existing_checkout <= new_checkin OR existing_checkin >= new_checkout)
  SELECT COUNT(*) INTO v_conflict_count
  FROM bookings
  WHERE room_id = p_room_id
    AND status IN ('pending', 'confirmed')
    AND check_in < p_check_out
    AND check_out > p_check_in;

  IF v_conflict_count > 0 THEN
    RETURN FALSE;
  END IF;

  -- Also check blocked dates table
  SELECT COUNT(*) INTO v_conflict_count
  FROM blocked_dates
  WHERE (room_id = p_room_id OR (business = 'homestay' AND room_id IS NULL))
    AND start_date < p_check_out
    AND end_date > p_check_in;

  IF v_conflict_count > 0 THEN
    RETURN FALSE;
  END IF;

  RETURN TRUE;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 2. Atomic Homestay Reservation with Server-Side Price Calculation
CREATE OR REPLACE FUNCTION book_room_atomic(
  p_room_id UUID,
  p_guest_name TEXT,
  p_guest_email TEXT,
  p_guest_phone TEXT,
  p_check_in DATE,
  p_check_out DATE,
  p_number_of_guests INT,
  p_special_requests TEXT DEFAULT NULL
)
RETURNS JSONB AS $$
DECLARE
  v_room RECORD;
  v_nights INT;
  v_total NUMERIC(10,2);
  v_booking_id UUID;
  v_ref TEXT;
BEGIN
  -- Validate dates
  IF p_check_out <= p_check_in THEN
    RAISE EXCEPTION 'Check-out date must be after check-in date.';
  END IF;

  -- Lock room row for update to prevent concurrent booking race condition
  SELECT * INTO v_room
  FROM rooms
  WHERE id = p_room_id AND published = TRUE
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Room not found or not currently available.';
  END IF;

  -- Validate guest capacity
  IF p_number_of_guests > v_room.max_guests THEN
    RAISE EXCEPTION 'Number of guests exceeds room capacity of %', v_room.max_guests;
  END IF;

  -- Check room availability atomically
  IF NOT check_room_availability(p_room_id, p_check_in, p_check_out) THEN
    RAISE EXCEPTION 'Room is already booked or blocked for the selected dates.';
  END IF;

  -- Calculate authoritative price
  v_nights := (p_check_out - p_check_in);
  v_total := v_room.price_per_night * v_nights;
  v_ref := 'AVN-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6));

  -- Insert booking
  INSERT INTO bookings (
    reference_no,
    room_id,
    room_name,
    guest_name,
    guest_email,
    guest_phone,
    check_in,
    check_out,
    number_of_guests,
    price_per_night_snapshot,
    total_amount,
    special_requests,
    status
  ) VALUES (
    v_ref,
    v_room.id,
    v_room.name,
    p_guest_name,
    p_guest_email,
    p_guest_phone,
    p_check_in,
    p_check_out,
    p_number_of_guests,
    v_room.price_per_night,
    v_total,
    p_special_requests,
    'pending'
  )
  RETURNING id INTO v_booking_id;

  RETURN jsonb_build_object(
    'success', TRUE,
    'booking_id', v_booking_id,
    'reference_no', v_ref,
    'total_amount', v_total,
    'nights', v_nights
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Atomic Salon Appointment Booking
CREATE OR REPLACE FUNCTION schedule_appointment_atomic(
  p_service_ids UUID[],
  p_client_name TEXT,
  p_client_phone TEXT,
  p_client_email TEXT,
  p_appointment_date DATE,
  p_time_slot TEXT
)
RETURNS JSONB AS $$
DECLARE
  v_conflict_count INT;
  v_total_price NUMERIC(10,2) := 0;
  v_total_duration INT := 0;
  v_srv RECORD;
  v_apt_id UUID;
  v_ref TEXT;
BEGIN
  -- Check if slot is already occupied
  SELECT COUNT(*) INTO v_conflict_count
  FROM appointments
  WHERE appointment_date = p_appointment_date
    AND time_slot = p_time_slot
    AND status IN ('pending', 'confirmed');

  IF v_conflict_count > 0 THEN
    RAISE EXCEPTION 'The selected time slot is already reserved.';
  END IF;

  -- Calculate total price & duration from authoritative DB records
  FOR v_srv IN
    SELECT id, name, starting_price, duration_minutes
    FROM services
    WHERE id = ANY(p_service_ids) AND published = TRUE
  LOOP
    v_total_price := v_total_price + v_srv.starting_price;
    v_total_duration := v_total_duration + v_srv.duration_minutes;
  END LOOP;

  IF v_total_price = 0 THEN
    RAISE EXCEPTION 'No valid services selected.';
  END IF;

  v_ref := 'APT-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6));

  -- Insert appointment
  INSERT INTO appointments (
    reference_no,
    client_name,
    client_phone,
    client_email,
    appointment_date,
    time_slot,
    total_estimated_price,
    total_duration_minutes,
    status
  ) VALUES (
    v_ref,
    p_client_name,
    p_client_phone,
    p_client_email,
    p_appointment_date,
    p_time_slot,
    v_total_price,
    v_total_duration,
    'pending'
  )
  RETURNING id INTO v_apt_id;

  -- Insert service line items
  FOR v_srv IN
    SELECT id, name, starting_price, duration_minutes
    FROM services
    WHERE id = ANY(p_service_ids)
  LOOP
    INSERT INTO appointment_services (
      appointment_id,
      service_id,
      service_name,
      price_snapshot,
      duration_minutes_snapshot
    ) VALUES (
      v_apt_id,
      v_srv.id,
      v_srv.name,
      v_srv.starting_price,
      v_srv.duration_minutes
    );
  END LOOP;

  RETURN jsonb_build_object(
    'success', TRUE,
    'appointment_id', v_apt_id,
    'reference_no', v_ref,
    'total_estimated_price', v_total_price,
    'total_duration_minutes', v_total_duration
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;
