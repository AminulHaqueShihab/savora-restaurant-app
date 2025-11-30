'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useAppSelector } from '@/store/hooks';
import { FeatureFlags } from '@/store/slices/featureFlagsSlice';

const featureLabels: Record<keyof FeatureFlags, string> = {
  reservationsEnabled: 'Reservations',
  orderingEnabled: 'Online Ordering',
  eventsEnabled: 'Events',
  giftCardsEnabled: 'Gift Cards',
  merchEnabled: 'Merchandise Shop',
  reviewsEnabled: 'Reviews & Testimonials',
  newsletterEnabled: 'Newsletter',
  loyaltyEnabled: 'Loyalty Program',
  pressEnabled: 'Press & Media',
  blogEnabled: 'Blog',
};

export default function FeaturesPage() {
  const [features, setFeatures] = useState<FeatureFlags>({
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
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    const loadFeatures = async () => {
      if (!user?.restaurantId) {
        toast.error('No restaurant found. Please login again.');
        setIsLoading(false);
        return;
      }

      try {
        const response = await fetch(`/api/restaurants?restaurantId=${user.restaurantId}`);
        if (!response.ok) {
          throw new Error('Failed to load restaurant');
        }
        const restaurant = await response.json();
        if (restaurant.featureFlags) {
          setFeatures(restaurant.featureFlags);
        }
      } catch (error) {
        toast.error('Failed to load feature flags');
      } finally {
        setIsLoading(false);
      }
    };

    loadFeatures();
  }, [user]);

  const handleToggle = (key: keyof FeatureFlags) => {
    setFeatures((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = async () => {
    if (!user?.restaurantId) {
      toast.error('No restaurant found. Please login again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/restaurants/features', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ restaurantId: user.restaurantId, featureFlags: features }),
      });

      if (!response.ok) {
        throw new Error('Failed to update feature flags');
      }

      toast.success('Feature flags updated successfully!');
    } catch (error) {
      toast.error('Failed to update feature flags. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Feature Flags</h1>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Feature Flags</h1>
        <p className="text-muted-foreground">Enable or disable features for your restaurant</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Available Features</CardTitle>
          <CardDescription>Toggle features on or off for your restaurant website</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {(Object.keys(features) as Array<keyof FeatureFlags>).map((key) => (
              <div key={key} className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor={key} className="text-base">
                    {featureLabels[key]}
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {key === 'reservationsEnabled' && 'Allow customers to make table reservations'}
                    {key === 'orderingEnabled' && 'Enable online ordering and checkout'}
                    {key === 'eventsEnabled' && 'Display upcoming events and special occasions'}
                    {key === 'giftCardsEnabled' && 'Sell gift cards to customers'}
                    {key === 'merchEnabled' && 'Show merchandise shop section'}
                    {key === 'reviewsEnabled' && 'Display customer reviews and testimonials'}
                    {key === 'newsletterEnabled' && 'Allow newsletter subscriptions'}
                    {key === 'loyaltyEnabled' && 'Enable loyalty program and rewards'}
                    {key === 'pressEnabled' && 'Show press and media section'}
                    {key === 'blogEnabled' && 'Enable blog section'}
                  </p>
                </div>
                <Switch id={key} checked={features[key]} onCheckedChange={() => handleToggle(key)} />
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Button onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

