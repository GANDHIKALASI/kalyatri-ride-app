# KALYATRI — Production-Ready Ride-Hailing Platform (Bhubaneswar)

KALYATRI is a full-stack, production-grade ride-hailing platform built for Bhubaneswar, Odisha. It features real-time driver tracking, dynamic fare calculation, dynamic surge pricing, Razorpay wallet top-ups, driver document verification, and an admin analytics suite.

---

## Tech Stack Overview

- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion
- **Backend & Database**: Supabase (PostgreSQL with RLS, Supabase Auth, Realtime channels, Storage buckets)
- **Computational Microservice**: Python FastAPI (fare calculation, dynamic surge pricing, ETA estimation, spatial nearest driver matching)
- **Maps & Geocoding**: Leaflet.js + OpenStreetMap tiles (no API keys required) + Nominatim geocoding & Bhubaneswar POIs
- **Payments**: Razorpay Test Mode (India-focused UPI, GPay, PhonePe, Cards)
- **Deployment**: Vercel (Frontend) + Supabase (Database/Auth) + Render / Railway (Python Microservice)

---

## Project Structure

```
/home/gandhi/Documents/kalyatri-ride-app/
├── app/
│   ├── layout.tsx                      # Root Layout & Context Providers
│   ├── page.tsx                        # Cinematic Scroll Parallax Landing Page
│   ├── auth/
│   │   ├── login/page.tsx              # Role-Based Login & Phone OTP
│   │   └── signup/page.tsx             # Rider Registration & Referral
│   ├── rider/
│   │   ├── page.tsx                    # Rider Booking & Realtime Tracking Map
│   │   ├── history/page.tsx            # Trip History & Digital Receipts
│   │   ├── wallet/page.tsx             # Wallet & Razorpay Top-up
│   │   └── profile/page.tsx            # Saved Addresses & Profile
│   ├── driver/
│   │   ├── page.tsx                    # Driver Operational Dashboard & OTP Verification
│   │   ├── register/page.tsx           # Partner Signup & License/RC Upload
│   │   ├── earnings/page.tsx           # Earnings & Rating Metrics
│   │   └── history/page.tsx            # Driver Ride Logs
│   └── admin/
│       ├── page.tsx                    # Platform Analytics & KPIs
│       ├── drivers/page.tsx            # Document Verification & Driver Approvals
│       ├── users/page.tsx              # Directory & Account Suspension
│       ├── rides/page.tsx              # Realtime Ride Monitor
│       ├── poi/page.tsx                # Bhubaneswar POI Landmark Manager
│       └── settings/page.tsx           # Fare Rates & Surge Pricing Rules
├── components/
│   ├── ui/                             # GlassCard, Button, Input, Modal, Badge
│   ├── map/                            # Leaflet Dynamic LiveMap & Markers
│   ├── chat/                           # Realtime In-Ride Rider <-> Driver Chat
│   ├── landing/                        # Hero, Parallax, HowItWorks, SafetyTrust
│   └── common/                         # Navbar & Footer
├── context/
│   ├── AuthContext.tsx                 # Auth & User Role State Manager
│   └── RideContext.tsx                 # Active Ride State & Realtime Tracker
├── lib/
│   ├── api/pricing.ts                  # Python FastAPI REST Client Helper
│   ├── supabase/client.ts              # Supabase Client Setup
│   ├── razorpay.ts                     # Razorpay Checkout Integration
│   └── utils.ts                        # Haversine distance, Currency & Date formatters
├── python-service/                     # Python FastAPI Microservice
│   ├── main.py                         # Pricing, Surge & Matching Engine
│   └── requirements.txt
├── supabase/
│   └── schema.sql                      # Complete Postgres Schema & RLS Policies
└── README.md
```

---

## Quick Start (Local Setup)

### 1. Install Dependencies & Build Frontend
```bash
npm install
npm run build
npm run dev
```
The Next.js app will launch at `http://localhost:3000`.

### 2. Launch Python Microservice
In a separate terminal window:
```bash
cd python-service
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3 main.py
```
The Python service will launch at `http://localhost:8000`.

---

## Database Migration (Supabase Setup)

1. Create a free project at [Supabase](https://supabase.com).
2. Go to the **SQL Editor** in your Supabase Dashboard.
3. Paste the contents of `supabase/schema.sql` and run the script. This creates all core tables (`users`, `drivers`, `rides`, `poi`, `transactions`, `ratings`, `settings`, `chat_messages`), enables RLS policies, seeds Bhubaneswar POIs, and configures Realtime subscriptions.
4. Copy your `SUPABASE_URL` and `SUPABASE_ANON_KEY` into `.env.local`.

---

## Free Deployment Instructions

### Deploying Frontend to Vercel
1. Push this repository to GitHub.
2. Import project into [Vercel](https://vercel.com).
3. Set Environment Variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_PYTHON_SERVICE_URL` (Your Render service URL)
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`

### Deploying Python Microservice to Render
1. Create a Web Service on [Render](https://render.com).
2. Point root directory to `python-service/`.
3. Set Build Command: `pip install -r requirements.txt`
4. Set Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
