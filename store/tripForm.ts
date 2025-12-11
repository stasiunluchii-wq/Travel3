import { create } from 'zustand';

export interface TripFormState {
  // Setup step
  destination: string;
  startDate: Date | null;
  endDate: Date | null;

  // Preferences step
  travelTypes: string[];
  interestCategories: string[];
  activityLevel: number; // 1-5 scale
  budget: number | null;
  customTags: string[];

  // Form actions
  setDestination: (destination: string) => void;
  setStartDate: (date: Date | null) => void;
  setEndDate: (date: Date | null) => void;
  setTravelTypes: (types: string[]) => void;
  setInterestCategories: (categories: string[]) => void;
  setActivityLevel: (level: number) => void;
  setBudget: (budget: number | null) => void;
  addCustomTag: (tag: string) => void;
  removeCustomTag: (tag: string) => void;
  setCustomTags: (tags: string[]) => void;
  resetForm: () => void;
}

const initialState = {
  destination: '',
  startDate: null,
  endDate: null,
  travelTypes: [],
  interestCategories: [],
  activityLevel: 3,
  budget: null,
  customTags: [],
};

export const useTripFormStore = create<TripFormState>((set) => ({
  ...initialState,

  setDestination: (destination) =>
    set({ destination }),

  setStartDate: (startDate) =>
    set({ startDate }),

  setEndDate: (endDate) =>
    set({ endDate }),

  setTravelTypes: (travelTypes) =>
    set({ travelTypes }),

  setInterestCategories: (interestCategories) =>
    set({ interestCategories }),

  setActivityLevel: (activityLevel) =>
    set({ activityLevel: Math.max(1, Math.min(5, activityLevel)) }),

  setBudget: (budget) =>
    set({ budget }),

  addCustomTag: (tag) =>
    set((state) => ({
      customTags: [...new Set([...state.customTags, tag])],
    })),

  removeCustomTag: (tag) =>
    set((state) => ({
      customTags: state.customTags.filter((t) => t !== tag),
    })),

  setCustomTags: (customTags) =>
    set({ customTags }),

  resetForm: () =>
    set(initialState),
}));
