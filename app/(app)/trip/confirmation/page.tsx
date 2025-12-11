'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTripFormStore } from '@/store/tripForm';
import { supabase } from '@/lib/supabase';

export default function ConfirmationPage() {
  const {
    destination,
    startDate,
    endDate,
    travelTypes,
    interestCategories,
    activityLevel,
    budget,
    resetForm,
  } = useTripFormStore();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);
      setError(null);

      if (!supabase) {
        setError('Supabase is not configured. Please set the environment variables.');
        return;
      }

      // Get current user
      const { data: { user }, error: userError } = await supabase.auth.getUser();

      if (userError || !user) {
        setError('You must be logged in to create a trip');
        return;
      }

      // Create trip
      const { data: tripData, error: tripError } = await supabase
        .from('trips')
        .insert({
          user_id: user.id,
          destination,
          start_date: startDate?.toISOString().split('T')[0],
          end_date: endDate?.toISOString().split('T')[0],
        })
        .select('id')
        .single();

      if (tripError) {
        setError(`Failed to create trip: ${tripError.message}`);
        return;
      }

      // Create preferences
      const { error: preferencesError } = await supabase
        .from('preferences')
        .insert({
          trip_id: tripData.id,
          travel_types: travelTypes,
          interest_categories: interestCategories,
          activity_level: activityLevel,
          budget,
        });

      if (preferencesError) {
        setError(`Failed to save preferences: ${preferencesError.message}`);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        resetForm();
        // Redirect to dashboard or home
        window.location.href = '/';
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-8 py-8 px-6 bg-white dark:bg-zinc-900 rounded-lg">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Confirm Your Trip
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Review before creating
        </p>
      </div>

      {success && (
        <div className="p-4 bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-100 rounded-lg">
          <p className="font-semibold">Trip created successfully!</p>
          <p className="text-sm">Redirecting...</p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-100 rounded-lg">
          <p className="font-semibold">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      <div className="flex flex-col gap-6 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
        {/* Destination */}
        <div>
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
            Destination
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">{destination}</p>
        </div>

        {/* Dates */}
        <div>
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
            Travel Dates
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">
            {startDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} -{' '}
            {endDate?.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>

        {/* Travel Types */}
        <div>
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-2">
            Travel Types
          </h3>
          <div className="flex flex-wrap gap-2">
            {travelTypes.map((type) => (
              <span
                key={type}
                className="px-3 py-1 text-sm rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        {/* Interest Categories */}
        <div>
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-2">
            Interests
          </h3>
          <div className="flex flex-wrap gap-2">
            {interestCategories.map((category) => (
              <span
                key={category}
                className="px-3 py-1 text-sm rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100"
              >
                {category}
              </span>
            ))}
          </div>
        </div>

        {/* Activity Level */}
        <div>
          <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
            Activity Level
          </h3>
          <p className="text-zinc-600 dark:text-zinc-400">{activityLevel} / 5</p>
        </div>

        {/* Budget */}
        {budget && (
          <div>
            <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
              Budget
            </h3>
            <p className="text-zinc-600 dark:text-zinc-400">${budget.toLocaleString()}</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-700 mt-4">
        <Link
          href="/trip/preferences"
          className="flex-1 px-4 py-2 text-sm font-medium rounded-lg text-center bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          Back
        </Link>
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || success}
          className="flex-1 px-4 py-2 text-sm font-medium rounded-lg text-center bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black hover:bg-black dark:hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Creating...' : 'Create Trip'}
        </button>
      </div>
    </div>
  );
}
