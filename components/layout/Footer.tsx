'use client';

import Link from 'next/link';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import { useRestaurant } from '@/lib/contexts/RestaurantContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const { restaurant, featureFlags } = useRestaurant();

  const socialLinks = [
    { icon: Facebook, href: restaurant?.socialLinks?.facebook, label: 'Facebook' },
    { icon: Instagram, href: restaurant?.socialLinks?.instagram, label: 'Instagram' },
    { icon: Twitter, href: restaurant?.socialLinks?.twitter, label: 'Twitter' },
  ].filter((link) => link.href);

  return (
    <footer className="border-t bg-muted/50">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{restaurant?.name}</h3>
            <p className="text-sm text-muted-foreground">{restaurant?.tagline}</p>
            {restaurant?.address && (
              <p className="text-sm text-muted-foreground">{restaurant.address}</p>
            )}
            {restaurant?.phone && (
              <p className="text-sm text-muted-foreground">Phone: {restaurant.phone}</p>
            )}
            {restaurant?.email && (
              <p className="text-sm text-muted-foreground">Email: {restaurant.email}</p>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href={`/${restaurant?.slug}`} className="text-muted-foreground hover:text-primary">
                  Home
                </Link>
              </li>
              <li>
                <Link href={`/${restaurant?.slug}/menu`} className="text-muted-foreground hover:text-primary">
                  Menu
                </Link>
              </li>
              <li>
                <Link href={`/${restaurant?.slug}/about`} className="text-muted-foreground hover:text-primary">
                  About
                </Link>
              </li>
              <li>
                <Link href={`/${restaurant?.slug}/contact`} className="text-muted-foreground hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {restaurant?.openingHours && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold">Opening Hours</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {Object.entries(restaurant.openingHours).map(([day, hours]) => (
                  <li key={day}>
                    {day.charAt(0).toUpperCase() + day.slice(1)}:{' '}
                    {hours.isClosed ? 'Closed' : `${hours.open} - ${hours.close}`}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {featureFlags.newsletterEnabled && (
            <div className="space-y-4">
              <h4 className="text-sm font-semibold">Newsletter</h4>
              <p className="text-sm text-muted-foreground">
                Subscribe to get updates on special offers and events.
              </p>
              <form className="flex space-x-2">
                <Input type="email" placeholder="Your email" className="flex-1" />
                <Button type="submit" size="sm">
                  Subscribe
                </Button>
              </form>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {restaurant?.name}. All rights reserved.
          </p>
          {socialLinks.length > 0 && (
            <div className="flex space-x-4">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary"
                    aria-label={link.label}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

