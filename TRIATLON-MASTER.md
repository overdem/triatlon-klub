# TRIATLON KULÜP YÖNETİM SİSTEMİ - MASTER PLAN
**Versiyon:** 1.0  
**Son Güncelleme:** 9 Nisan 2026  
**Proje Sahibi:** Detay Multimedya  
**Müşteri:** [Kulüp Adı]  

---

## 📋 PROJE ÖZET

### Vizyon
Türkiye'deki triatlon ve dayanıklılık spor kulüplerinin dijital dönüşümünü sağlayan, aidat yönetiminden performans analizine kadar tüm süreçleri tek platformda toplayan SaaS çözümü.

### Hedef Kitle
- Orta ölçekli spor kulüpleri (50-150 sporcu)
- Triatlon, yüzme, atletizm, bisiklet kulüpleri
- Bireysel antrenörler ve kamp organizatörleri

### Temel Sorun
- Aidat takibi manuel ve karmaşık
- Veli iletişimi dağınık (WhatsApp grupları, aramalar)
- Performans takibi kağıt-kalem veya Excel
- Antrenman planlaması kişisel bilgisayarlarda
- Mali raporlama zor ve hata payı yüksek

### Çözüm
Mobil-first, kullanıcı dostu, rol bazlı yetkilendirmeye sahip bulut tabanlı yönetim platformu.

---

## 🎯 PROJE HEDEFLERİ

### İş Hedefleri
1. **6 ay içinde 5 pilot kulüp** kazanmak
2. **İlk yıl 15.000 TL/ay recurring revenue** oluşturmak
3. **Türkiye triatlon pazarında %30 pazar payı** almak
4. **Detay Multimedya B2B portföyüne** ölçeklenebilir SaaS eklemek

### Teknik Hedefler
1. FAZ 0 (Statik Demo): **2 hafta**
2. FAZ 1 (MVP Backend): **4 hafta**
3. FAZ 2 (Payment & Notifications): **3 hafta**
4. FAZ 3 (Advanced Features): **4 hafta**
5. **Beta Launch:** 13 hafta sonra

---

## 🏗️ TEKNİK STACK

### Frontend
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** Headless UI, Radix UI
- **State Management:** Zustand (minimal)
- **Charts:** Recharts
- **Forms:** React Hook Form + Zod

### Backend & Database
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **Storage:** Supabase Storage
- **Edge Functions:** Supabase Edge Functions (Deno)
- **Real-time:** Supabase Realtime

### Integrations
- **Payments:** iyzico API
- **SMS:** Twilio / Netgsm
- **Email:** Resend / SendGrid
- **WhatsApp:** WhatsApp Business API (Twilio)
- **Wearables:** Strava API, Garmin Connect API (FAZ 3)

### DevOps
- **Hosting:** Vercel (Frontend)
- **Database:** Supabase Cloud (EU Frankfurt)
- **Version Control:** Git + GitHub
- **CI/CD:** Vercel Auto Deploy
- **Monitoring:** Vercel Analytics + Supabase Dashboard
- **Error Tracking:** Sentry (opsiyonel FAZ 2)

---

## 📁 PROJE YAPISASI

```
triatlon-klub/
├── .github/
│   └── workflows/           # GitHub Actions (opsiyonel)
├── app/                     # Next.js App Router
│   ├── (auth)/             # Auth layout group
│   │   ├── giris/
│   │   └── kayit/
│   ├── (dashboard)/        # Dashboard layout group
│   │   ├── yonetici/       # Admin dashboard
│   │   ├── antrenor/       # Coach dashboard
│   │   ├── sporcu/         # Athlete dashboard
│   │   └── veli/           # Parent dashboard
│   ├── api/                # API routes (minimal, Supabase handles most)
│   ├── layout.tsx
│   └── page.tsx            # Landing page
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── ...
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── stats-card.tsx
│   │   ├── athlete-list.tsx
│   │   └── ...
│   └── shared/             # Shared components
│       ├── header.tsx
│       ├── nav.tsx
│       └── ...
├── lib/
│   ├── supabase/           # Supabase client & helpers
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── types.ts
│   ├── utils/              # Utility functions
│   └── constants.ts
├── public/
│   ├── images/
│   └── icons/
├── supabase/               # Supabase configuration
│   ├── migrations/         # Database migrations
│   ├── functions/          # Edge functions
│   └── seed.sql           # Seed data
├── styles/
│   └── globals.css
├── types/                  # TypeScript types
├── .env.local             # Environment variables (gitignore)
├── .env.example           # Example env file
├── MASTER.md              # Bu dosya
├── CHANGELOG.md           # Versiyon notları
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🗄️ DATABASE SCHEMA (Supabase PostgreSQL)

### Core Tables

#### `profiles`
Supabase Auth'u genişleten profil tablosu
```sql
id                uuid PRIMARY KEY REFERENCES auth.users(id)
full_name         text NOT NULL
phone             text
avatar_url        text
role              text NOT NULL CHECK (role IN ('admin', 'coach', 'athlete', 'parent'))
club_id           uuid REFERENCES clubs(id)
created_at        timestamptz DEFAULT now()
updated_at        timestamptz DEFAULT now()
```

#### `clubs`
Kulüp bilgileri (multi-tenant için)
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
name              text NOT NULL
slug              text UNIQUE NOT NULL
logo_url          text
address           text
phone             text
email             text
subscription_plan text DEFAULT 'trial' CHECK (subscription_plan IN ('trial', 'basic', 'pro'))
subscription_ends_at timestamptz
created_at        timestamptz DEFAULT now()
```

#### `athletes`
Sporcu detayları
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
profile_id        uuid REFERENCES profiles(id) ON DELETE CASCADE
parent_id         uuid REFERENCES profiles(id) -- Veli ilişkisi
birth_date        date NOT NULL
gender            text CHECK (gender IN ('male', 'female', 'other'))
athlete_level     text DEFAULT 'beginner' CHECK (athlete_level IN ('beginner', 'intermediate', 'advanced', 'elite'))
disciplines       jsonb -- {"swim": 3, "bike": 2, "run": 4} (1-5 seviye)
emergency_contact jsonb -- {"name": "...", "phone": "...", "relation": "..."}
medical_notes     text
active            boolean DEFAULT true
created_at        timestamptz DEFAULT now()
updated_at        timestamptz DEFAULT now()
```

#### `memberships`
Üyelik ve aidat planları
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
athlete_id        uuid REFERENCES athletes(id) ON DELETE CASCADE
start_date        date NOT NULL
end_date          date
monthly_fee       decimal(10,2) NOT NULL
discount_percent  decimal(5,2) DEFAULT 0 -- İndirim oranı
status            text DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'cancelled'))
notes             text
created_at        timestamptz DEFAULT now()
```

#### `payments`
Aidat ödemeleri
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
athlete_id        uuid REFERENCES athletes(id) ON DELETE CASCADE
membership_id     uuid REFERENCES memberships(id)
amount            decimal(10,2) NOT NULL
payment_date      date NOT NULL
due_date          date NOT NULL
payment_method    text CHECK (payment_method IN ('cash', 'bank_transfer', 'credit_card', 'online'))
iyzico_transaction_id text -- iyzico entegrasyonu için
status            text DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'refunded'))
invoice_url       text
notes             text
created_at        timestamptz DEFAULT now()
```

#### `training_plans`
Antrenman planları
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
athlete_id        uuid REFERENCES athletes(id) ON DELETE CASCADE
coach_id          uuid REFERENCES profiles(id)
name              text NOT NULL -- "Ironman 70.3 Hazırlık"
plan_type         text CHECK (plan_type IN ('sprint', 'olympic', 'half_ironman', 'ironman', 'custom'))
start_date        date NOT NULL
target_race_date  date
weekly_volume_target jsonb -- {"swim_km": 10, "bike_km": 200, "run_km": 50}
active            boolean DEFAULT true
created_at        timestamptz DEFAULT now()
updated_at        timestamptz DEFAULT now()
```

#### `workouts`
Günlük antrenmanlar
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
training_plan_id  uuid REFERENCES training_plans(id) ON DELETE CASCADE
athlete_id        uuid REFERENCES athletes(id) -- Hızlı sorgu için
workout_date      date NOT NULL
discipline        text NOT NULL CHECK (discipline IN ('swim', 'bike', 'run', 'strength', 'brick', 'rest'))
workout_type      text CHECK (workout_type IN ('endurance', 'tempo', 'intervals', 'recovery', 'race_pace'))
duration_minutes  integer
distance_km       decimal(10,2)
description       text -- Antrenörün notları
rpe_target        integer CHECK (rpe_target >= 1 AND rpe_target <= 10) -- Rate of Perceived Exertion
completed         boolean DEFAULT false
created_at        timestamptz DEFAULT now()
```

#### `performance_logs`
Antrenman performans kayıtları
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
workout_id        uuid REFERENCES workouts(id) ON DELETE CASCADE
athlete_id        uuid REFERENCES athletes(id)
completed_date    timestamptz DEFAULT now()
actual_duration   integer -- dakika
actual_distance   decimal(10,2) -- km
avg_pace          text -- "5:30/km" veya "2:15/100m"
avg_heart_rate    integer
max_heart_rate    integer
calories          integer
tss               decimal(5,2) -- Training Stress Score
rpe               integer CHECK (rpe >= 1 AND rpe <= 10)
notes             text -- Sporcunun notları
strava_activity_id text -- Strava entegrasyonu
garmin_activity_id text -- Garmin entegrasyonu
created_at        timestamptz DEFAULT now()
```

#### `attendance`
Yoklama kayıtları
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
athlete_id        uuid REFERENCES athletes(id) ON DELETE CASCADE
coach_id          uuid REFERENCES profiles(id)
attendance_date   date NOT NULL
session_type      text -- "morning_swim", "evening_run", etc.
present           boolean NOT NULL
excuse            text
created_at        timestamptz DEFAULT now()

UNIQUE(athlete_id, attendance_date, session_type)
```

#### `notifications`
Bildirim sistemi
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
recipient_id      uuid REFERENCES profiles(id) ON DELETE CASCADE
sender_id         uuid REFERENCES profiles(id)
notification_type text NOT NULL CHECK (notification_type IN (
  'payment_reminder', 'payment_confirmed', 'workout_assigned', 
  'attendance_alert', 'event_reminder', 'message', 'report_ready'
))
title             text NOT NULL
message           text NOT NULL
link_url          text
read              boolean DEFAULT false
sent_at           timestamptz DEFAULT now()
read_at           timestamptz
```

#### `events`
Etkinlikler (yarışlar, kamplar)
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
club_id           uuid REFERENCES clubs(id)
title             text NOT NULL
description       text
event_type        text CHECK (event_type IN ('race', 'camp', 'meeting', 'social'))
start_date        date NOT NULL
end_date          date
location          text
registration_deadline date
max_participants  integer
cost              decimal(10,2)
created_by        uuid REFERENCES profiles(id)
created_at        timestamptz DEFAULT now()
```

#### `event_registrations`
Etkinlik katılımcıları
```sql
id                uuid PRIMARY KEY DEFAULT uuid_generate_v4()
event_id          uuid REFERENCES events(id) ON DELETE CASCADE
athlete_id        uuid REFERENCES athletes(id) ON DELETE CASCADE
registered_at     timestamptz DEFAULT now()
status            text DEFAULT 'registered' CHECK (status IN ('registered', 'confirmed', 'cancelled'))
payment_status    text DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'paid', 'refunded'))

UNIQUE(event_id, athlete_id)
```

### Row Level Security (RLS) Policies

Her tablo için RLS kuralları tanımlanacak:
- **Admin:** Tüm erişim
- **Coach:** Kendi kulübünün sporcuları
- **Athlete:** Sadece kendi verileri
- **Parent:** Sadece çocuğunun verileri

---

## 🚀 FAZ PLANI

### FAZ 0: STATIK DEMO SAYFALAR (2 Hafta)
**Hedef:** Müşteriye gösterilebilir, interaktif olmayan statik sayfalar

#### Deliverables
- [ ] Landing page (kulüp tanıtım)
- [ ] Login/Register sayfaları (görsel)
- [ ] Yönetici dashboard (mock data)
- [ ] Antrenör dashboard (mock data)
- [ ] Sporcu dashboard (mock data)
- [ ] Veli dashboard (mock data)
- [ ] Responsive tasarım (mobile-first)
- [ ] Tailwind + Component library setup

#### Teknik Gereksinimler
```bash
# Next.js 15 projesi oluştur
npx create-next-app@latest triatlon-klub --typescript --tailwind --app --no-src-dir

# Gerekli paketler
npm install @headlessui/react @heroicons/react
npm install recharts date-fns
npm install clsx tailwind-merge
npm install react-hook-form zod @hookform/resolvers

# Dev dependencies
npm install -D @types/node @types/react @types/react-dom
```

#### Klasör Yapısı (FAZ 0)
```
app/
├── page.tsx                 # Landing page
├── giris/page.tsx          # Login (statik)
├── kayit/page.tsx          # Register (statik)
├── demo/                   # Demo dashboards
│   ├── yonetici/page.tsx
│   ├── antrenor/page.tsx
│   ├── sporcu/page.tsx
│   └── veli/page.tsx
components/
├── ui/                     # Base components
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   ├── badge.tsx
│   └── ...
├── landing/                # Landing page components
│   ├── hero.tsx
│   ├── features.tsx
│   └── pricing.tsx
└── dashboard/              # Dashboard components (mock)
    ├── stats-grid.tsx
    ├── chart-card.tsx
    └── athlete-card.tsx
```

#### Mock Data Örneği
```typescript
// lib/mock-data.ts
export const mockAthletes = [
  {
    id: '1',
    name: 'Burak Demir',
    age: 24,
    level: 'advanced',
    avatar: '/avatars/burak.jpg',
    stats: {
      thisMonth: { swim: 38.5, bike: 450, run: 156 },
      attendance: 18,
      performance: 82
    }
  },
  // ... daha fazla
];

export const mockPayments = [
  {
    id: '1',
    athleteName: 'Zeynep Kaya',
    amount: 750,
    dueDate: '2026-05-01',
    status: 'pending'
  },
  // ...
];
```

#### Tasarım Sistemi
**Renk Paleti:**
```css
/* tailwind.config.ts */
colors: {
  primary: {
    50: '#f0f4ff',
    100: '#e0e7ff',
    500: '#667eea',
    600: '#5a67d8',
    700: '#4c51bf',
  },
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#3b82f6',
}
```

**Typography:**
- Headings: Inter (font-weight: 600)
- Body: Inter (font-weight: 400)
- Mono: JetBrains Mono (kodlar için)

#### Örnek Sayfa Yapısı
```tsx
// app/demo/yonetici/page.tsx
import StatsGrid from '@/components/dashboard/stats-grid';
import PaymentTable from '@/components/dashboard/payment-table';
import RevenueChart from '@/components/dashboard/revenue-chart';

export default function AdminDashboard() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Yönetici Paneli</h1>
      
      <StatsGrid 
        stats={{
          totalAthletes: 127,
          monthlyRevenue: 89500,
          paymentRate: 94,
          overdue: 8
        }}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <RevenueChart />
        <PaymentTable />
      </div>
    </div>
  );
}
```

---

### FAZ 1: DATABASE & AUTH (4 Hafta)
**Hedef:** Çalışan backend, authentication, temel CRUD

#### Deliverables
- [ ] Supabase project setup
- [ ] Database schema implementation
- [ ] Row Level Security policies
- [ ] Supabase Auth entegrasyonu
- [ ] Login/Register fonksiyonel
- [ ] Profile management
- [ ] Athlete CRUD (yönetici/antrenör)
- [ ] Basic dashboard veri çekimi

#### Teknik Adımlar

**1. Supabase Setup**
```bash
# Supabase CLI kur
npm install -g supabase

# Login
supabase login

# Project init
supabase init

# Link to project
supabase link --project-ref [PROJECT_REF]
```

**2. Environment Variables**
```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=xxx
SUPABASE_SERVICE_ROLE_KEY=xxx
```

**3. Migration Oluştur**
```bash
# İlk migration
supabase migration new initial_schema

# Apply migrations
supabase db push
```

**4. Supabase Client Setup**
```typescript
// lib/supabase/client.ts
import { createBrowserClient } from '@supabase/ssr';

export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

// lib/supabase/server.ts
import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

export const createClient = () => {
  const cookieStore = cookies();
  
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    }
  );
};
```

**5. Auth Implementation**
```typescript
// app/actions/auth.ts
'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function signIn(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) {
    return { error: error.message };
  }
  
  redirect('/dashboard');
}

export async function signUp(formData: FormData) {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const fullName = formData.get('fullName') as string;
  
  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  
  if (error) {
    return { error: error.message };
  }
  
  redirect('/dashboard');
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect('/giris');
}
```

**6. Protected Routes**
```typescript
// middleware.ts
import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });
  
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          response.cookies.set({ name, value, ...options });
        },
        remove(name: string, options: any) {
          response.cookies.set({ name, value: '', ...options });
        },
      },
    }
  );
  
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/giris', request.url));
  }
  
  if (user && request.nextUrl.pathname === '/giris') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return response;
}

export const config = {
  matcher: ['/dashboard/:path*', '/giris'],
};
```

**7. RLS Policy Örnekleri**
```sql
-- Profiles table RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Kullanıcı kendi profilini görebilir
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  USING (auth.uid() = id);

-- Kullanıcı kendi profilini güncelleyebilir
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Athletes table RLS
ALTER TABLE athletes ENABLE ROW LEVEL SECURITY;

-- Admin ve antrenör tüm sporcuları görebilir
CREATE POLICY "Admin and coaches can view athletes"
  ON athletes FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role IN ('admin', 'coach')
    )
  );

-- Sporcu sadece kendi kaydını görebilir
CREATE POLICY "Athletes can view own record"
  ON athletes FOR SELECT
  USING (
    profile_id = auth.uid()
  );

-- Veli sadece çocuğunun kaydını görebilir
CREATE POLICY "Parents can view their children"
  ON athletes FOR SELECT
  USING (
    parent_id = auth.uid()
  );
```

**8. Database Functions**
```sql
-- Otomatik profile oluşturma
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (
    new.id,
    new.raw_user_meta_data->>'full_name',
    COALESCE(new.raw_user_meta_data->>'role', 'athlete')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Updated_at otomatiği
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger AS $$
BEGIN
  new.updated_at = now();
  RETURN new;
END;
$$ LANGUAGE plpgsql;

-- Trigger'ları ekle
CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();

CREATE TRIGGER set_updated_at
  BEFORE UPDATE ON athletes
  FOR EACH ROW
  EXECUTE FUNCTION handle_updated_at();
```

**9. TypeScript Types (Auto-generate)**
```bash
# Supabase types oluştur
npx supabase gen types typescript --project-id [PROJECT_ID] > lib/supabase/types.ts
```

**10. Example CRUD Operations**
```typescript
// lib/api/athletes.ts
import { createClient } from '@/lib/supabase/client';
import type { Database } from '@/lib/supabase/types';

type Athlete = Database['public']['Tables']['athletes']['Row'];
type NewAthlete = Database['public']['Tables']['athletes']['Insert'];

export async function getAthletes() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('athletes')
    .select(`
      *,
      profile:profiles(*),
      parent:profiles(*)
    `)
    .eq('active', true)
    .order('created_at', { ascending: false });
  
  if (error) throw error;
  return data;
}

export async function getAthleteById(id: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('athletes')
    .select(`
      *,
      profile:profiles(*),
      memberships(*)
    `)
    .eq('id', id)
    .single();
  
  if (error) throw error;
  return data;
}

export async function createAthlete(athlete: NewAthlete) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('athletes')
    .insert(athlete)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

export async function updateAthlete(id: string, updates: Partial<Athlete>) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('athletes')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}
```

---

### FAZ 2: PAYMENTS & NOTIFICATIONS (3 Hafta)
**Hedef:** Aidat ödeme sistemi ve bildirim altyapısı

#### Deliverables
- [ ] iyzico payment gateway entegrasyonu
- [ ] Ödeme sayfası ve süreçleri
- [ ] Otomatik aidat hatırlatmaları
- [ ] SMS/Email/WhatsApp bildirim sistemi
- [ ] Bildirim tercihleri
- [ ] Payment webhooks
- [ ] Invoice generation

#### İyzico Entegrasyonu
```typescript
// lib/payment/iyzico.ts
import Iyzipay from 'iyzipay';

const iyzico = new Iyzipay({
  apiKey: process.env.IYZICO_API_KEY!,
  secretKey: process.env.IYZICO_SECRET_KEY!,
  uri: process.env.IYZICO_BASE_URL!, // sandbox or production
});

export async function createPayment(paymentData: {
  price: string;
  paidPrice: string;
  basketId: string;
  buyer: {
    name: string;
    surname: string;
    email: string;
    phone: string;
  };
  basketItems: Array<{
    id: string;
    name: string;
    category1: string;
    price: string;
  }>;
}) {
  return new Promise((resolve, reject) => {
    iyzico.payment.create(
      {
        locale: Iyzipay.LOCALE.TR,
        conversationId: paymentData.basketId,
        price: paymentData.price,
        paidPrice: paymentData.paidPrice,
        currency: Iyzipay.CURRENCY.TRY,
        installment: '1',
        basketId: paymentData.basketId,
        paymentChannel: Iyzipay.PAYMENT_CHANNEL.WEB,
        paymentGroup: Iyzipay.PAYMENT_GROUP.PRODUCT,
        buyer: {
          id: 'BY001',
          ...paymentData.buyer,
          identityNumber: '11111111111',
          registrationAddress: 'Adres',
          city: 'Istanbul',
          country: 'Turkey',
        },
        shippingAddress: {
          contactName: `${paymentData.buyer.name} ${paymentData.buyer.surname}`,
          city: 'Istanbul',
          country: 'Turkey',
          address: 'Adres',
        },
        billingAddress: {
          contactName: `${paymentData.buyer.name} ${paymentData.buyer.surname}`,
          city: 'Istanbul',
          country: 'Turkey',
          address: 'Adres',
        },
        basketItems: paymentData.basketItems,
      },
      (err, result) => {
        if (err) reject(err);
        else resolve(result);
      }
    );
  });
}
```

#### Bildirim Sistemi (Supabase Edge Function)
```typescript
// supabase/functions/send-notification/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabase = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
);

serve(async (req) => {
  const { recipientId, type, title, message, channels } = await req.json();
  
  // Get recipient preferences
  const { data: profile } = await supabase
    .from('profiles')
    .select('phone, email, notification_preferences')
    .eq('id', recipientId)
    .single();
  
  const results = [];
  
  // Send SMS (Twilio)
  if (channels.includes('sms') && profile.phone) {
    const smsResult = await sendSMS(profile.phone, message);
    results.push({ channel: 'sms', success: smsResult });
  }
  
  // Send Email (Resend)
  if (channels.includes('email') && profile.email) {
    const emailResult = await sendEmail(profile.email, title, message);
    results.push({ channel: 'email', success: emailResult });
  }
  
  // Save notification to database
  await supabase.from('notifications').insert({
    recipient_id: recipientId,
    notification_type: type,
    title,
    message,
  });
  
  return new Response(JSON.stringify({ results }), {
    headers: { 'Content-Type': 'application/json' },
  });
});

async function sendSMS(phone: string, message: string) {
  const response = await fetch('https://api.twilio.com/2010-04-01/Accounts/xxx/Messages.json', {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + btoa(`${Deno.env.get('TWILIO_SID')}:${Deno.env.get('TWILIO_TOKEN')}`),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      To: phone,
      From: Deno.env.get('TWILIO_PHONE')!,
      Body: message,
    }),
  });
  
  return response.ok;
}

async function sendEmail(to: string, subject: string, html: string) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: 'Triatlon Kulübü <noreply@triatlonkulubu.com>',
      to,
      subject,
      html,
    }),
  });
  
  return response.ok;
}
```

#### Otomatik Aidat Hatırlatma (Cron Job)
```typescript
// supabase/functions/payment-reminders/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  );
  
  // 7 gün sonrası ödemesi olan sporcuları bul
  const sevenDaysFromNow = new Date();
  sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
  
  const { data: upcomingPayments } = await supabase
    .from('payments')
    .select(`
      *,
      athlete:athletes(
        profile:profiles(*)
      )
    `)
    .eq('status', 'pending')
    .lte('due_date', sevenDaysFromNow.toISOString().split('T')[0])
    .gte('due_date', new Date().toISOString().split('T')[0]);
  
  // Her sporcu için hatırlatma gönder
  for (const payment of upcomingPayments || []) {
    await fetch(`${Deno.env.get('SUPABASE_URL')}/functions/v1/send-notification`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('SUPABASE_ANON_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        recipientId: payment.athlete.profile.id,
        type: 'payment_reminder',
        title: 'Aidat Hatırlatması',
        message: `Merhaba, ${payment.due_date} tarihli ${payment.amount} TL aidat ödemeniz yaklaşmaktadır.`,
        channels: ['sms', 'email'],
      }),
    });
  }
  
  return new Response(JSON.stringify({ sent: upcomingPayments?.length || 0 }), {
    headers: { 'Content-Type': 'application/json' },
  });
});
```

#### Cron Setup (Supabase Dashboard)
```sql
-- supabase/migrations/xxx_setup_cron.sql
-- Requires pg_cron extension

-- Her gün saat 09:00'da çalıştır
SELECT cron.schedule(
  'payment-reminders',
  '0 9 * * *', -- Her gün 09:00
  $$
  SELECT
    net.http_post(
      url:='https://[PROJECT_REF].supabase.co/functions/v1/payment-reminders',
      headers:='{"Authorization": "Bearer [ANON_KEY]"}'::jsonb
    ) AS request_id;
  $$
);
```

---

### FAZ 3: ADVANCED FEATURES (4 Hafta)
**Hedef:** Antrenman planlama, performans analizi, wearable entegrasyonları

#### Deliverables
- [ ] Antrenman plan oluşturucu (drag-drop takvim)
- [ ] Performans grafikler ve analizler
- [ ] Strava API entegrasyonu
- [ ] Garmin Connect API entegrasyonu
- [ ] AI antrenman önerileri (Claude API)
- [ ] Gelişim raporları (PDF)
- [ ] Toplu SMS/Email gönderimi
- [ ] Event management (yarış kayıtları)

---

## 📊 DEPLOYMENT & DEVOPS

### Vercel Deployment
```bash
# Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Environment variables Vercel Dashboard'dan ekle:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
IYZICO_API_KEY
IYZICO_SECRET_KEY
TWILIO_SID
TWILIO_TOKEN
RESEND_API_KEY
```

### Monitoring
- **Vercel Analytics:** Otomatik aktif
- **Supabase Dashboard:** Database stats
- **Error Tracking:** Sentry (opsiyonel)

### Backup Strategy
- Supabase otomatik daily backup (Point-in-Time Recovery)
- Weekly full export (pg_dump)

---

## 💰 FİYATLANDIRMA & BUSİNESS MODEL

### SaaS Pricing
**Orta Ölçek Paket (50-150 Sporcu)**
- 3.500 TL/ay
- Tüm özellikler
- Sınırsız kullanıcı
- 500 SMS/ay dahil
- Email sınırsız
- Telefon desteği

**Kurulum (Tek Seferlik)**
- 15.000 TL
- Veri aktarımı
- 4 saat eğitim
- 3 ay yoğun destek

### Cost Analysis (Aylık)
- Supabase: $25 (Pro plan)
- Vercel: $20 (Pro plan)
- Twilio SMS: ~$20 (500 SMS)
- Resend Email: Free tier
- iyzico: %2.99 komisyon
- **Toplam Maliyet:** ~$65/ay (~2.000 TL)
- **Kar Marjı:** %43

### 6 Aylık Hedef
- 5 kulüp × 3.500 TL = 17.500 TL/ay recurring
- Kurulum gelirleri: 5 × 15.000 = 75.000 TL
- 6 aylık toplam: 180.000 TL

---

## 🧪 TEST STRATEJISI

### Unit Tests
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

### E2E Tests
```bash
npm install -D @playwright/test
```

### Test Coverage Hedefi
- Critical paths: %80+
- Components: %70+
- Utils: %90+

---

## 📝 DOCUMENTATION

### İçerik
- [ ] API Documentation (Swagger/OpenAPI)
- [ ] User Guide (Türkçe)
- [ ] Admin Manual
- [ ] Developer README
- [ ] Deployment Guide

---

## 🔐 SECURITY & COMPLIANCE

### Security Checklist
- [ ] HTTPS zorunlu (Vercel otomatik)
- [ ] RLS policies test edildi
- [ ] SQL injection koruması (Supabase ORM)
- [ ] XSS koruması (React otomatik)
- [ ] CSRF tokens (Next.js otomatik)
- [ ] Rate limiting (Vercel + Supabase)
- [ ] Environment variables güvenli

### KVKK Uyumluluğu
- [ ] Açık rıza metinleri
- [ ] Veri işleme sözleşmesi
- [ ] Veri silme hakkı implementation
- [ ] Aydınlatma metni
- [ ] Cookie policy

---

## 📞 SUPPORT & MAINTENANCE

### Support Levels
- **Tier 1:** Email (24h response)
- **Tier 2:** WhatsApp (8h response)
- **Tier 3:** Telefon (acil durumlar)

### SLA
- Uptime: %99.5
- Critical bug fix: 24h
- Feature request: 2 hafta backlog

---

## 🎓 TRAINING PLAN

### Kulüp Personeli Eğitimi
- **Gün 1:** Sistem tanıtımı + Admin özellikleri (2 saat)
- **Gün 2:** Antrenör özellikleri + Pratik (2 saat)
- **Veli Bilgilendirmesi:** Toplu sunum (1 saat)
- **Video Kütüphanesi:** Her özellik için kısa videolar

---

## 🚀 LAUNCH CHECKLIST

### Pre-Launch (Beta)
- [ ] FAZ 0-1-2 tamamlandı
- [ ] 1 pilot kulüp ile test edildi
- [ ] Bug fixes tamamlandı
- [ ] Documentation hazır
- [ ] Training materyalleri hazır

### Launch
- [ ] Production deploy
- [ ] DNS ayarları (triatlon-yonetim.com)
- [ ] Analytics setup
- [ ] Monitoring aktif
- [ ] Backup çalışıyor
- [ ] Support kanalları açık

### Post-Launch (İlk Ay)
- [ ] Kullanıcı feedback toplama
- [ ] Performance optimization
- [ ] Feature iteration
- [ ] Marketing başlangıcı

---

## 📈 FUTURE ROADMAP (6-12 Ay)

### Potansiyel Özellikler
- [ ] Mobil app (React Native)
- [ ] Nutrition tracking
- [ ] Marketplace (ekipman satış)
- [ ] Community features (forum)
- [ ] Multi-club franchising
- [ ] Internationalization (EN)
- [ ] White-label solution

---

## 🤝 TEAM & ROLES

### Development Team
- **Full-stack Developer:** [Sen] - Next.js + Supabase
- **UI/UX:** [Varsa] - Design system
- **QA:** [Opsiyonel] - Testing

### Client Team
- **Product Owner:** Kulüp Yöneticisi
- **Power Users:** 2-3 antrenör (beta test)

---

## 📚 LEARNING RESOURCES

### Next.js 15
- https://nextjs.org/docs
- https://nextjs.org/learn

### Supabase
- https://supabase.com/docs
- https://supabase.com/docs/guides/auth

### Tailwind CSS
- https://tailwindcss.com/docs

### iyzico
- https://dev.iyzipay.com/tr

---

## 📝 CHANGELOG

### v1.0 - 9 Nisan 2026
- İlk MASTER.md oluşturuldu
- FAZ 0-1-2-3 planlandı
- Database schema tasarlandı
- Tech stack belirlendi

---

## 🎯 SUCCESS METRICS

### Teknik Metrikler
- Page load time < 2 saniye
- API response time < 500ms
- Database query time < 100ms
- Uptime > %99.5

### Business Metrikler
- 5 kulüp onboarding (6 ay)
- Churn rate < %10
- NPS score > 8/10
- Support ticket resolution < 24h

---

## ⚠️ NOTES FOR CLINE

### Önemli Hatırlatmalar
1. **Mobile-first yaklaşım:** Önce mobil tasarla
2. **Type safety:** TypeScript strict mode
3. **Performance:** Lazy loading, code splitting
4. **Accessibility:** WCAG 2.1 AA standardı
5. **Security:** RLS her zaman aktif
6. **User experience:** 3-click rule (her işlem max 3 tıkla)

### Code Style
```typescript
// ✅ İyi
const getAthletes = async () => {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('athletes')
    .select('*');
  
  if (error) throw error;
  return data;
};

// ❌ Kötü
const getAthletes = async () => {
  return await createClient().from('athletes').select('*');
};
```

### Commit Messages
```
feat: Add athlete CRUD operations
fix: Payment webhook validation
docs: Update API documentation
refactor: Simplify auth middleware
test: Add unit tests for payment flow
```

---

**Son Güncelleme:** 9 Nisan 2026  
**Sonraki Review:** FAZ 0 tamamlandıktan sonra
