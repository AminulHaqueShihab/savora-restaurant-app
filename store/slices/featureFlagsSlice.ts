import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface FeatureFlags {
  reservationsEnabled: boolean;
  orderingEnabled: boolean;
  eventsEnabled: boolean;
  giftCardsEnabled: boolean;
  merchEnabled: boolean;
  reviewsEnabled: boolean;
  newsletterEnabled: boolean;
  loyaltyEnabled: boolean;
  pressEnabled: boolean;
  blogEnabled: boolean;
}

const initialState: FeatureFlags = {
  reservationsEnabled: false,
  orderingEnabled: false,
  eventsEnabled: false,
  giftCardsEnabled: false,
  merchEnabled: false,
  reviewsEnabled: false,
  newsletterEnabled: false,
  loyaltyEnabled: false,
  pressEnabled: false,
  blogEnabled: false,
};

const featureFlagsSlice = createSlice({
  name: 'featureFlags',
  initialState,
  reducers: {
    setFeatureFlags: (state, action: PayloadAction<FeatureFlags>) => {
      return action.payload;
    },
    updateFeatureFlag: (state, action: PayloadAction<{ key: keyof FeatureFlags; value: boolean }>) => {
      state[action.payload.key] = action.payload.value;
    },
  },
});

export const { setFeatureFlags, updateFeatureFlag } = featureFlagsSlice.actions;
export default featureFlagsSlice.reducer;

