'use client';

import { createContext, useContext, ReactNode } from 'react';
import { IRestaurant } from '@/lib/models/Restaurant';
import { FeatureFlags } from '@/store/slices/featureFlagsSlice';

interface RestaurantContextType {
  restaurant: IRestaurant | null;
  theme: IRestaurant['theme'];
  featureFlags: FeatureFlags;
}

const RestaurantContext = createContext<RestaurantContextType | undefined>(undefined);

export function RestaurantProvider({
  children,
  restaurant,
  theme,
  featureFlags,
}: {
  children: ReactNode;
  restaurant: IRestaurant | null;
  theme: IRestaurant['theme'];
  featureFlags: FeatureFlags;
}) {
  return (
    <RestaurantContext.Provider value={{ restaurant, theme, featureFlags }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export function useRestaurant() {
  const context = useContext(RestaurantContext);
  if (context === undefined) {
    throw new Error('useRestaurant must be used within a RestaurantProvider');
  }
  return context;
}

