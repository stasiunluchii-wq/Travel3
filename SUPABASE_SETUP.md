# Supabase Setup Summary

This document provides a quick reference for the Supabase integration in this project.

## What Has Been Set Up

### 1. Environment Configuration
- `.env.example` - Template for environment variables
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `PERPLEXITY_API_KEY`
  - Payment webhook secrets (Stripe)

### 2. Database Schema
- `supabase/schema.sql` - Complete database schema with:
  - **profiles** table (user information)
  - **subscriptions** table (subscription management)
  - **trips** table (trip planning)
  - **preferences** table (trip preferences)
  - **trip_plans** table (generated plans)
  - Row Level Security (RLS) policies for all tables
  - Automatic `updated_at` triggers
  - Indexes for performance optimization

### 3. TypeScript Integration
- `src/types/supabase.ts` - TypeScript type definitions for database schema
- `src/lib/supabase.ts` - Supabase client with:
  - Typed client instance
  - Type exports for all tables (Row, Insert, Update)
  - Helper functions for common operations

### 4. Documentation
- `README.md` - Updated with Supabase setup instructions
- `supabase/README.md` - Detailed schema documentation

## Quick Start

1. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Supabase credentials
   ```

2. **Apply the database schema:**
   ```bash
   # Option A: Using Supabase CLI
   supabase link --project-ref your-project-ref
   supabase db push
   
   # Option B: Manual via Supabase Dashboard
   # Copy supabase/schema.sql and run in SQL Editor
   ```

3. **Use in your code:**
   ```typescript
   import { supabase, getProfile, getUserTrips } from '@/src/lib/supabase';
   
   // Get authenticated user
   const { data: { user } } = await supabase.auth.getUser();
   
   // Fetch profile
   const profile = await getProfile(user.id);
   
   // Fetch trips
   const trips = await getUserTrips(user.id);
   ```

## Database Structure

```
profiles (1) ──┬─── subscriptions (*)
               └─── trips (*)
                     ├─── preferences (*)
                     └─── trip_plans (*)
```

## Security

- All tables have Row Level Security (RLS) enabled
- Users can only access their own data
- Related data (preferences, trip_plans) is accessible through trip ownership
- Auth policies use `auth.uid()` to verify user identity

## Type Safety

All database operations are fully typed:

```typescript
// Types are automatically inferred
const trip: Trip = await createTrip({
  user_id: userId,
  country: 'Japan',
  start_date: '2024-06-01',
  end_date: '2024-06-15',
  budget: 3000
});
```

## Helper Functions

Pre-built helper functions in `src/lib/supabase.ts`:

- `getProfile(userId)` - Fetch user profile
- `updateProfile(userId, updates)` - Update user profile
- `getUserTrips(userId)` - Get all trips for a user
- `createTrip(trip)` - Create a new trip
- `getSubscription(userId)` - Get user's active subscription

## Regenerating Types

If you modify the database schema, regenerate types:

```bash
npx supabase gen types typescript --project-id your-project-ref > src/types/supabase.ts
```

## Next Steps

1. Set up authentication flows (sign up, sign in, sign out)
2. Create profile management pages
3. Implement trip creation and management UI
4. Add subscription/payment integration
5. Build trip planning features with AI integration
