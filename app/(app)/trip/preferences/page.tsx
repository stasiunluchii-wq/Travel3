'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useTripFormStore } from '@/store/tripForm';

const TRAVEL_TYPES = ['Adventure', 'Relaxation', 'Culture', 'Food', 'Nature', 'Urban'];
const INTEREST_CATEGORIES = ['History', 'Art', 'Music', 'Sports', 'Wellness', 'Technology'];

export default function PreferencesPage() {
  const {
    travelTypes,
    interestCategories,
    activityLevel,
    budget,
    setTravelTypes,
    setInterestCategories,
    setActivityLevel,
    setBudget,
    destination,
    startDate,
    endDate,
  } = useTripFormStore();

  const [travelTypeInput, setTravelTypeInput] = useState('');
  const [interestInput, setInterestInput] = useState('');
  const [budgetInput, setBudgetInput] = useState(budget?.toString() || '');

  const handleTravelTypeToggle = (type: string) => {
    setTravelTypes(
      travelTypes.includes(type)
        ? travelTypes.filter((t) => t !== type)
        : [...travelTypes, type]
    );
  };

  const handleInterestToggle = (category: string) => {
    setInterestCategories(
      interestCategories.includes(category)
        ? interestCategories.filter((c) => c !== category)
        : [...interestCategories, category]
    );
  };

  const handleAddCustomTravelType = () => {
    if (travelTypeInput.trim() && !travelTypes.includes(travelTypeInput)) {
      setTravelTypes([...travelTypes, travelTypeInput]);
      setTravelTypeInput('');
    }
  };

  const handleAddCustomInterest = () => {
    if (interestInput.trim() && !interestCategories.includes(interestInput)) {
      setInterestCategories([...interestCategories, interestInput]);
      setInterestInput('');
    }
  };

  const handleBudgetChange = (value: string) => {
    setBudgetInput(value);
    const num = value ? parseInt(value, 10) : null;
    setBudget(isNaN(num as number) ? null : num);
  };

  const isFormValid = travelTypes.length > 0 && interestCategories.length > 0;
  const canProceed = destination && startDate && endDate && isFormValid;

  return (
    <div className="flex flex-col gap-8 py-8 px-6 bg-white dark:bg-zinc-900 rounded-lg">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Your Preferences
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Help us tailor your experience
        </p>
      </div>

      <div className="flex flex-col gap-6 max-h-[calc(100vh-300px)] overflow-y-auto pr-2">
        {/* Travel Types */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Travel Types
          </label>
          <div className="flex flex-wrap gap-2">
            {TRAVEL_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => handleTravelTypeToggle(type)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  travelTypes.includes(type)
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Custom Travel Type Input */}
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={travelTypeInput}
              onChange={(e) => setTravelTypeInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomTravelType()}
              placeholder="Add custom type..."
              className="flex-1 px-3 py-1 text-sm border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-500"
            />
            <button
              onClick={handleAddCustomTravelType}
              className="px-3 py-1 text-sm bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              +
            </button>
          </div>

          {/* Custom Tags Display */}
          {travelTypes.some((t) => !TRAVEL_TYPES.includes(t)) && (
            <div className="flex flex-wrap gap-2">
              {travelTypes
                .filter((t) => !TRAVEL_TYPES.includes(t))
                .map((tag) => (
                  <div
                    key={tag}
                    className="px-2 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-100 flex items-center gap-1"
                  >
                    {tag}
                    <button
                      onClick={() => setTravelTypes(travelTypes.filter((t) => t !== tag))}
                      className="font-bold hover:opacity-70"
                    >
                      ✕
                    </button>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Interest Categories */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Interest Categories
          </label>
          <div className="flex flex-wrap gap-2">
            {INTEREST_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => handleInterestToggle(category)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  interestCategories.includes(category)
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Custom Interest Input */}
          <div className="flex gap-2 mt-2">
            <input
              type="text"
              value={interestInput}
              onChange={(e) => setInterestInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomInterest()}
              placeholder="Add custom interest..."
              className="flex-1 px-3 py-1 text-sm border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-500"
            />
            <button
              onClick={handleAddCustomInterest}
              className="px-3 py-1 text-sm bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
            >
              +
            </button>
          </div>

          {/* Custom Tags Display */}
          {interestCategories.some((c) => !INTEREST_CATEGORIES.includes(c)) && (
            <div className="flex flex-wrap gap-2">
              {interestCategories
                .filter((c) => !INTEREST_CATEGORIES.includes(c))
                .map((tag) => (
                  <div
                    key={tag}
                    className="px-2 py-1 text-xs rounded-full bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-100 flex items-center gap-1"
                  >
                    {tag}
                    <button
                      onClick={() => setInterestCategories(interestCategories.filter((c) => c !== tag))}
                      className="font-bold hover:opacity-70"
                    >
                      ✕
                    </button>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Activity Level */}
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Activity Level
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="1"
              max="5"
              value={activityLevel}
              onChange={(e) => setActivityLevel(parseInt(e.target.value, 10))}
              className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-zinc-100 dark:bg-zinc-800">
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {activityLevel}
              </span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>Relaxed</span>
            <span>Very Active</span>
          </div>
        </div>

        {/* Budget */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Budget (Optional, USD)
          </label>
          <input
            type="number"
            value={budgetInput}
            onChange={(e) => handleBudgetChange(e.target.value)}
            placeholder="e.g., 5000"
            className="px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-500"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-700 mt-4">
        <Link
          href="/trip/setup"
          className="flex-1 px-4 py-2 text-sm font-medium rounded-lg text-center bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
        >
          Back
        </Link>
        <Link
          href={canProceed ? '/trip/confirmation' : '#'}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg text-center transition-colors ${
            canProceed
              ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black hover:bg-black dark:hover:bg-white'
              : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400 cursor-not-allowed'
          }`}
          onClick={(e) => !canProceed && e.preventDefault()}
        >
          Next
        </Link>
      </div>
    </div>
  );
}
