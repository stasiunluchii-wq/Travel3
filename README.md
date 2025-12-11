This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### 1. Environment Setup

Copy the example environment file and fill in your Supabase credentials:

```bash
cp .env.example .env.local
```

Update `.env.local` with your Supabase project details:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous/public key

### 2. Supabase Configuration

#### Install Supabase CLI

```bash
npm install -g supabase
```

Or use npx:
```bash
npx supabase
```

#### Initialize Supabase (if needed)

If you haven't already linked your project:

```bash
supabase login
supabase link --project-ref your-project-ref
```

#### Apply Database Migrations

Apply the schema to your Supabase database:

```bash
supabase db push
```

Or manually apply the schema by running the SQL in `supabase/schema.sql` through the Supabase Dashboard SQL Editor.

#### Generate TypeScript Types (Optional)

To regenerate TypeScript types from your Supabase schema:

```bash
npx supabase gen types typescript --project-id your-project-ref > src/types/supabase.ts
```

### 3. Run the Development Server

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Database Schema

The application uses Supabase with the following tables:

### Tables

- **profiles**: User profile information (id, email, display_name, avatar_url)
- **subscriptions**: User subscription data (user_id, status, plan, renewal_date, provider_receipt)
- **trips**: Trip planning data (user_id, country, start_date, end_date, budget)
- **preferences**: Trip preferences (trip_id, travel_types, interests, activity_levels, custom_tags)
- **trip_plans**: Generated trip plans (trip_id, plan_json, generated_at)

### Row Level Security (RLS)

All tables have RLS enabled with the following policies:

- Users can only **SELECT** their own data
- Users can only **INSERT/UPDATE/DELETE** their own data
- For related tables (preferences, trip_plans), access is granted through the parent trip ownership

See `supabase/schema.sql` for the complete schema definition and RLS policies.

## Supabase Client Usage

The Supabase client is configured in `src/lib/supabase.ts` and provides:

- Typed client instance with automatic TypeScript integration
- Helper functions for common operations (getProfile, updateProfile, getUserTrips, etc.)
- Exported type aliases for all database tables

Example usage:

```typescript
import { supabase, getProfile, getUserTrips } from '@/src/lib/supabase';

// Get user profile
const profile = await getProfile(userId);

// Get user trips
const trips = await getUserTrips(userId);

// Direct query
const { data, error } = await supabase
  .from('trips')
  .select('*')
  .eq('user_id', userId);
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

### Environment Variables for Deployment

Make sure to add these environment variables in your Vercel project settings:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `PERPLEXITY_API_KEY` (for AI features)
- `STRIPE_SECRET_KEY` (for payment processing)
- `STRIPE_WEBHOOK_SECRET` (for payment webhooks)
