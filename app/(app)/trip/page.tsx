'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { DatePicker } from '@/components/DatePicker';
import { useTripFormStore } from '@/store/tripForm';

const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Argentina', 'Armenia', 'Australia',
  'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados', 'Belarus', 'Belgium',
  'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina', 'Botswana', 'Brazil', 'Brunei',
  'Bulgaria', 'Burkina Faso', 'Burundi', 'Cambodia', 'Cameroon', 'Canada', 'Cape Verde', 'Central African Republic',
  'Chad', 'Chile', 'China', 'Colombia', 'Comoros', 'Congo', 'Costa Rica', 'Croatia', 'Cuba', 'Cyprus',
  'Czech Republic', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic', 'Ecuador', 'Egypt', 'El Salvador',
  'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini', 'Ethiopia', 'Fiji', 'Finland', 'France',
  'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana', 'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau',
  'Guyana', 'Haiti', 'Honduras', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland',
  'Israel', 'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Korea North', 'Korea South',
  'Kosovo', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein',
  'Lithuania', 'Luxembourg', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali', 'Malta', 'Marshall Islands',
  'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova', 'Monaco', 'Mongolia', 'Montenegro', 'Morocco',
  'Mozambique', 'Myanmar', 'Namibia', 'Nauru', 'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger',
  'Nigeria', 'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama', 'Papua New Guinea',
  'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania', 'Russia', 'Rwanda', 'Saint Kitts and Nevis',
  'Saint Lucia', 'Saint Vincent and the Grenadines', 'Samoa', 'San Marino', 'Sao Tome and Principe', 'Saudi Arabia',
  'Senegal', 'Serbia', 'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia',
  'South Africa', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname', 'Sweden', 'Switzerland', 'Syria',
  'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste', 'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia',
  'Turkey', 'Turkmenistan', 'Tuvalu', 'Uganda', 'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States',
  'Uruguay', 'Uzbekistan', 'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe',
];

export default function SetupPage() {
  const {
    destination,
    startDate,
    endDate,
    setDestination,
    setStartDate,
    setEndDate,
  } = useTripFormStore();

  const [searchInput, setSearchInput] = useState(destination);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredCountries = useMemo(() => {
    if (!searchInput) return [];
    return COUNTRIES.filter((country) =>
      country.toLowerCase().startsWith(searchInput.toLowerCase())
    ).slice(0, 5);
  }, [searchInput]);

  const handleDestinationSelect = (country: string) => {
    setDestination(country);
    setSearchInput(country);
    setShowSuggestions(false);
  };

  const isFormValid = destination && startDate && endDate && startDate < endDate;

  return (
    <div className="flex flex-col gap-8 py-8 px-6 bg-white dark:bg-zinc-900 rounded-lg">
      <div>
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Plan Your Trip
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Let&apos;s start with the basics
        </p>
      </div>

      <div className="flex flex-col gap-6">
        {/* Destination */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Destination Country
          </label>
          <div className="relative">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              placeholder="Search or enter country..."
              className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:focus:ring-zinc-500"
            />

            {showSuggestions && filteredCountries.length > 0 && (
              <div className="absolute top-full mt-2 w-full bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-600 rounded-lg shadow-lg z-50">
                {filteredCountries.map((country) => (
                  <button
                    key={country}
                    onClick={() => handleDestinationSelect(country)}
                    className="w-full text-left px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-700 first:rounded-t-lg last:rounded-b-lg transition-colors"
                  >
                    {country}
                  </button>
                ))}
              </div>
            )}
          </div>
          {destination && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Selected: {destination}
            </p>
          )}
        </div>

        {/* Start Date */}
        <DatePicker
          label="Start Date"
          value={startDate}
          onChange={setStartDate}
          placeholder="Select start date"
        />

        {/* End Date */}
        <DatePicker
          label="End Date"
          value={endDate}
          onChange={setEndDate}
          placeholder="Select end date"
          minDate={startDate || undefined}
        />

        {endDate && startDate && startDate >= endDate && (
          <p className="text-sm text-red-600 dark:text-red-400">
            End date must be after start date
          </p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-3 pt-4">
        <button
          disabled={true}
          className="flex-1 px-4 py-2 text-sm text-zinc-400 bg-zinc-100 dark:bg-zinc-800 rounded-lg cursor-not-allowed"
        >
          Back
        </button>
        <Link
          href={isFormValid ? '/trip/preferences' : '#'}
          className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg text-center transition-colors ${
            isFormValid
              ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black hover:bg-black dark:hover:bg-white'
              : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-400 cursor-not-allowed'
          }`}
          onClick={(e) => !isFormValid && e.preventDefault()}
        >
          Next
        </Link>
      </div>
    </div>
  );
}
