# Supabase Database Schema

This directory contains the SQL schema definition for the application's database.

## Files

- `schema.sql`: Complete database schema including tables, indexes, RLS policies, and triggers

## Schema Overview

### Tables

#### profiles
Stores user profile information. References Supabase Auth users.

- `id`: UUID (Primary Key, references auth.users)
- `email`: TEXT (Unique, Not Null)
- `display_name`: TEXT (Nullable)
- `avatar_url`: TEXT (Nullable)
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

#### subscriptions
Manages user subscription information.

- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key to profiles)
- `status`: TEXT (active, canceled, past_due, trialing, incomplete)
- `plan`: TEXT (free, basic, premium)
- `renewal_date`: TIMESTAMP (Nullable)
- `provider_receipt`: JSONB (Nullable)
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

#### trips
Stores trip planning information.

- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key to profiles)
- `country`: TEXT (Not Null)
- `start_date`: DATE (Not Null)
- `end_date`: DATE (Not Null)
- `budget`: DECIMAL(10, 2) (Nullable)
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

#### preferences
Stores preferences for each trip.

- `id`: UUID (Primary Key)
- `trip_id`: UUID (Foreign Key to trips)
- `travel_types`: TEXT[] (Array)
- `interests`: TEXT[] (Array)
- `activity_levels`: TEXT[] (Array)
- `custom_tags`: TEXT[] (Array)
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

#### trip_plans
Stores generated trip plans.

- `id`: UUID (Primary Key)
- `trip_id`: UUID (Foreign Key to trips)
- `plan_json`: JSONB (Not Null)
- `generated_at`: TIMESTAMP
- `created_at`: TIMESTAMP
- `updated_at`: TIMESTAMP

## Row Level Security (RLS)

All tables have RLS enabled with policies that ensure:

1. Users can only view their own data
2. Users can only modify their own data
3. For related tables (preferences, trip_plans), access is controlled through the parent trip ownership

## Applying the Schema

### Option 1: Using Supabase CLI

```bash
# Link your project
supabase link --project-ref your-project-ref

# Apply the schema
supabase db push
```

### Option 2: Manual Application

1. Go to your Supabase Dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `schema.sql`
4. Run the SQL

## Generating TypeScript Types

After applying the schema, generate TypeScript types:

```bash
npx supabase gen types typescript --project-id your-project-ref > ../src/types/supabase.ts
```

## Database Triggers

The schema includes automatic triggers to update the `updated_at` timestamp on all tables whenever a row is modified.
