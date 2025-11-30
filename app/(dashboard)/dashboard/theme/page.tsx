'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useAppSelector } from '@/store/hooks';

export default function ThemePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const user = useAppSelector((state) => state.auth.user);
  const [theme, setTheme] = useState({
    primary: '#F8BBD9',
    secondary: '#B8E6B8',
    accent: '#FFD9B3',
    background: '#FFF9F5',
    text: '#2D3748',
  });

  useEffect(() => {
    const loadTheme = async () => {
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
        if (restaurant.theme) {
          setTheme(restaurant.theme);
        }
      } catch (error) {
        toast.error('Failed to load theme');
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.restaurantId) {
      toast.error('No restaurant found. Please login again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/restaurants/theme', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ restaurantId: user.restaurantId, theme }),
      });

      if (!response.ok) {
        throw new Error('Failed to update theme');
      }

      toast.success('Theme updated successfully!');
    } catch (error) {
      toast.error('Failed to update theme. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Theme & Colors</h1>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Theme & Colors</h1>
        <p className="text-muted-foreground">Customize your restaurant&apos;s appearance</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Color Palette</CardTitle>
          <CardDescription>Choose colors that represent your brand</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="primary">Primary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="primary"
                    type="color"
                    value={theme.primary}
                    onChange={(e) => setTheme({ ...theme, primary: e.target.value })}
                    className="h-12 w-24"
                  />
                  <Input
                    type="text"
                    value={theme.primary}
                    onChange={(e) => setTheme({ ...theme, primary: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="secondary">Secondary Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="secondary"
                    type="color"
                    value={theme.secondary}
                    onChange={(e) => setTheme({ ...theme, secondary: e.target.value })}
                    className="h-12 w-24"
                  />
                  <Input
                    type="text"
                    value={theme.secondary}
                    onChange={(e) => setTheme({ ...theme, secondary: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accent">Accent Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="accent"
                    type="color"
                    value={theme.accent}
                    onChange={(e) => setTheme({ ...theme, accent: e.target.value })}
                    className="h-12 w-24"
                  />
                  <Input
                    type="text"
                    value={theme.accent}
                    onChange={(e) => setTheme({ ...theme, accent: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="background">Background Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="background"
                    type="color"
                    value={theme.background}
                    onChange={(e) => setTheme({ ...theme, background: e.target.value })}
                    className="h-12 w-24"
                  />
                  <Input
                    type="text"
                    value={theme.background}
                    onChange={(e) => setTheme({ ...theme, background: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="text">Text Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="text"
                    type="color"
                    value={theme.text}
                    onChange={(e) => setTheme({ ...theme, text: e.target.value })}
                    className="h-12 w-24"
                  />
                  <Input
                    type="text"
                    value={theme.text}
                    onChange={(e) => setTheme({ ...theme, text: e.target.value })}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Theme'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

