-- ========================================================
-- KALYATRI — Production Database Schema & RLS Policies
-- Bhubaneswar Ride-Hailing Platform
-- ========================================================

-- Enable PostGIS / UUID extensions if available
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS TABLE
CREATE TABLE IF NOT EXISTS public.users (
    id UUID PRIMARY KEY DEFAULT gen_random_bytes(),
    role VARCHAR(20) NOT NULL CHECK (role IN ('rider', 'driver', 'admin')),
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    wallet_balance NUMERIC(10,2) DEFAULT 0.00 CHECK (wallet_balance >= 0),
    rating NUMERIC(3,2) DEFAULT 5.00 CHECK (rating >= 1.00 AND rating <= 5.00),
    referral_code VARCHAR(50) UNIQUE,
    referred_by UUID REFERENCES public.users(id),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. DRIVERS TABLE
CREATE TABLE IF NOT EXISTS public.drivers (
    user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
    vehicle_type VARCHAR(20) NOT NULL CHECK (vehicle_type IN ('bike', 'auto', 'car')),
    vehicle_number VARCHAR(50) NOT NULL,
    license_url TEXT,
    rc_url TEXT,
    photo_url TEXT,
    status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'rejected', 'suspended')),
    is_online BOOLEAN DEFAULT false,
    current_lat NUMERIC(10,7) DEFAULT 20.2961, -- Default to Master Canteen, Bhubaneswar
    current_lng NUMERIC(10,7) DEFAULT 85.8245,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. RIDES TABLE
CREATE TABLE IF NOT EXISTS public.rides (
    id UUID PRIMARY KEY DEFAULT gen_random_bytes(),
    rider_id UUID NOT NULL REFERENCES public.users(id),
    driver_id UUID REFERENCES public.users(id),
    pickup_name VARCHAR(255) NOT NULL,
    pickup_lat NUMERIC(10,7) NOT NULL,
    pickup_lng NUMERIC(10,7) NOT NULL,
    drop_name VARCHAR(255) NOT NULL,
    drop_lat NUMERIC(10,7) NOT NULL,
    drop_lng NUMERIC(10,7) NOT NULL,
    vehicle_type VARCHAR(20) NOT NULL CHECK (vehicle_type IN ('bike', 'auto', 'car')),
    distance_km NUMERIC(6,2) NOT NULL,
    fare NUMERIC(10,2) NOT NULL,
    surge_multiplier NUMERIC(3,2) DEFAULT 1.00,
    payment_method VARCHAR(20) DEFAULT 'wallet' CHECK (payment_method IN ('wallet', 'cash')),
    status VARCHAR(30) DEFAULT 'requested' CHECK (status IN ('requested', 'accepted', 'arrived', 'in_progress', 'completed', 'cancelled')),
    otp VARCHAR(6) NOT NULL,
    cancellation_reason TEXT,
    cancellation_fee NUMERIC(6,2) DEFAULT 0.00,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    completed_at TIMESTAMP WITH TIME ZONE
);

-- 4. POI (POINTS OF INTEREST) TABLE - BHUBANESWAR LANDMARKS
CREATE TABLE IF NOT EXISTS public.poi (
    id UUID PRIMARY KEY DEFAULT gen_random_bytes(),
    name VARCHAR(255) NOT NULL,
    category VARCHAR(50) DEFAULT 'Landmark',
    address TEXT NOT NULL,
    lat NUMERIC(10,7) NOT NULL,
    lng NUMERIC(10,7) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_bytes(),
    user_id UUID NOT NULL REFERENCES public.users(id),
    type VARCHAR(30) NOT NULL CHECK (type IN ('wallet_topup', 'ride_payment', 'ride_earnings', 'referral_bonus', 'cancellation_fee')),
    amount NUMERIC(10,2) NOT NULL,
    method VARCHAR(50) DEFAULT 'system',
    reference_id VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. RATINGS TABLE
CREATE TABLE IF NOT EXISTS public.ratings (
    id UUID PRIMARY KEY DEFAULT gen_random_bytes(),
    ride_id UUID NOT NULL REFERENCES public.rides(id) ON DELETE CASCADE,
    from_user UUID NOT NULL REFERENCES public.users(id),
    to_user UUID NOT NULL REFERENCES public.users(id),
    stars INT NOT NULL CHECK (stars >= 1 AND stars <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 7. SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.settings (
    key VARCHAR(100) PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 8. CHAT MESSAGES TABLE
CREATE TABLE IF NOT EXISTS public.chat_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_bytes(),
    ride_id UUID NOT NULL REFERENCES public.rides(id) ON DELETE CASCADE,
    sender_id UUID NOT NULL REFERENCES public.users(id),
    message TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- ========================================================
-- SEED DATA FOR BHUBANESWAR POIs AND DEFAULT SETTINGS
-- ========================================================

INSERT INTO public.poi (name, category, address, lat, lng) VALUES
('Master Canteen Square', 'Transit Hub', 'Master Canteen, Station Square, Bhubaneswar', 20.2678, 85.8398),
('Bhubaneswar Railway Station', 'Transit Hub', 'Station Road, Old Town, Bhubaneswar', 20.2659, 85.8431),
('Biju Patnaik International Airport (BBI)', 'Airport', 'Aerodrome Area, Bhubaneswar', 20.2444, 85.8178),
('KIIT University & Square', 'Education', 'Patia, Bhubaneswar', 20.3533, 85.8189),
('Utkal University (Vani Vihar)', 'Education', 'Vani Vihar, Janpath, Bhubaneswar', 20.2974, 85.8385),
('AIIMS Hospital', 'Healthcare', 'Sijua, Patrapada, Bhubaneswar', 20.2289, 85.7767),
('Esplanade One Mall', 'Shopping', 'Rasulgarh Square, Puri-Cuttack Road, Bhubaneswar', 20.2882, 85.8601),
('Jayadev Vihar Square', 'Major Intersection', 'Jayadev Vihar, NH-16, Bhubaneswar', 20.3012, 85.8264),
('Khandagiri & Udayagiri Caves', 'Tourist Attraction', 'Khandagiri, Bhubaneswar', 20.2604, 85.7865),
('Lingaraj Temple', 'Heritage', 'Old Town, Bhubaneswar', 20.2382, 85.8336),
('Infocity IT Park', 'Business Hub', 'Chandaka Industrial Estate, Patia, Bhubaneswar', 20.3588, 85.8142),
('Sum Hospital', 'Healthcare', 'Kalinga Nagar, Ghatikia, Bhubaneswar', 20.2861, 85.7689)
ON CONFLICT DO NOTHING;

INSERT INTO public.settings (key, value) VALUES
('pricing', '{"bike":{"base":20,"per_km":8,"min_fare":30},"auto":{"base":30,"per_km":12,"min_fare":40},"car":{"base":50,"per_km":18,"min_fare":80}}'::jsonb),
('surge_rules', '{"high_demand_threshold":1.5,"max_surge":3.0,"cancellation_fee":25}'::jsonb),
('platform', '{"city":"Bhubaneswar","state":"Odisha","support_phone":"+916742559900","driver_min_rating":3.5}'::jsonb)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

-- ========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ========================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poi ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ratings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- USERS POLICIES
CREATE POLICY "Users can read own record or admins read all" ON public.users
    FOR SELECT USING (auth.uid() = id OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');

CREATE POLICY "Users can update own profile" ON public.users
    FOR UPDATE USING (auth.uid() = id);

-- DRIVERS POLICIES
CREATE POLICY "Public read online drivers" ON public.drivers
    FOR SELECT USING (true);

CREATE POLICY "Drivers can update own status" ON public.drivers
    FOR UPDATE USING (auth.uid() = user_id OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');

CREATE POLICY "Drivers insert own record" ON public.drivers
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- RIDES POLICIES
CREATE POLICY "Riders and drivers read own rides, admin reads all" ON public.rides
    FOR SELECT USING (
        auth.uid() = rider_id 
        OR auth.uid() = driver_id 
        OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
        OR (status = 'requested' AND (SELECT role FROM public.users WHERE id = auth.uid()) = 'driver')
    );

CREATE POLICY "Riders create rides" ON public.rides
    FOR INSERT WITH CHECK (auth.uid() = rider_id);

CREATE POLICY "Riders and assigned drivers update rides" ON public.rides
    FOR UPDATE USING (
        auth.uid() = rider_id 
        OR auth.uid() = driver_id 
        OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin'
        OR (status = 'requested' AND (SELECT role FROM public.users WHERE id = auth.uid()) = 'driver')
    );

-- POI POLICIES
CREATE POLICY "Everyone can read POIs" ON public.poi
    FOR SELECT USING (true);

CREATE POLICY "Admins manage POIs" ON public.poi
    FOR ALL USING ((SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');

-- TRANSACTIONS POLICIES
CREATE POLICY "Users read own transactions" ON public.transactions
    FOR SELECT USING (auth.uid() = user_id OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');

CREATE POLICY "Users insert transactions" ON public.transactions
    FOR INSERT WITH CHECK (auth.uid() = user_id OR (SELECT role FROM public.users WHERE id = auth.uid()) = 'admin');

-- CHAT POLICIES
CREATE POLICY "Rider and driver read/write chat" ON public.chat_messages
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM public.rides 
            WHERE id = chat_messages.ride_id 
            AND (rider_id = auth.uid() OR driver_id = auth.uid())
        )
    );

-- Enable Realtime for key tables
ALTER PUBLICATION supabase_realtime ADD TABLE public.rides;
ALTER PUBLICATION supabase_realtime ADD TABLE public.drivers;
ALTER PUBLICATION supabase_realtime ADD TABLE public.chat_messages;
