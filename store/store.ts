import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import cartSlice from './slices/cartSlice';
import uiSlice from './slices/uiSlice';
import featureFlagsSlice from './slices/featureFlagsSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      auth: authSlice,
      cart: cartSlice,
      ui: uiSlice,
      featureFlags: featureFlagsSlice,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

