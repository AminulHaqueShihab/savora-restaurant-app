'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useRestaurant } from '@/lib/contexts/RestaurantContext';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { toggleMobileMenu } from '@/store/slices/uiSlice';
import { cn } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const { restaurant, featureFlags } = useRestaurant();
  const mobileMenuOpen = useAppSelector((state) => state.ui.mobileMenuOpen);
  const dispatch = useAppDispatch();

  const navLinks = [
    { href: `/${restaurant?.slug}`, label: 'Home' },
    { href: `/${restaurant?.slug}/menu`, label: 'Menu' },
    { href: `/${restaurant?.slug}/about`, label: 'About' },
    ...(featureFlags.reservationsEnabled
      ? [{ href: `/${restaurant?.slug}/reservations`, label: 'Reservations' }]
      : []),
    ...(featureFlags.eventsEnabled ? [{ href: `/${restaurant?.slug}/events`, label: 'Events' }] : []),
    { href: `/${restaurant?.slug}/contact`, label: 'Contact' },
    ...(featureFlags.merchEnabled ? [{ href: `/${restaurant?.slug}/shop`, label: 'Shop' }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href={`/${restaurant?.slug}`} className="flex items-center space-x-2">
          {restaurant?.logoUrl ? (
            <Image src={restaurant.logoUrl} alt={restaurant.name} width={40} height={40} className="rounded" />
          ) : (
            <div className="h-10 w-10 rounded bg-primary" />
          )}
          <span className="text-xl font-bold">{restaurant?.name || 'Restaurant'}</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === link.href ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center space-x-4">
          {featureFlags.orderingEnabled && (
            <Button asChild variant="default">
              <Link href={`/${restaurant?.slug}/order`}>Order Online</Link>
            </Button>
          )}
          {featureFlags.reservationsEnabled && (
            <Button asChild variant="outline">
              <Link href={`/${restaurant?.slug}/reservations`}>Reserve Table</Link>
            </Button>
          )}
        </div>

        <Sheet open={mobileMenuOpen} onOpenChange={(open) => dispatch(toggleMobileMenu())}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col space-y-4 mt-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => dispatch(toggleMobileMenu())}
                  className={cn(
                    'text-lg font-medium transition-colors hover:text-primary',
                    pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4 space-y-2">
                {featureFlags.orderingEnabled && (
                  <Button asChild variant="default" className="w-full">
                    <Link href={`/${restaurant?.slug}/order`} onClick={() => dispatch(toggleMobileMenu())}>
                      Order Online
                    </Link>
                  </Button>
                )}
                {featureFlags.reservationsEnabled && (
                  <Button asChild variant="outline" className="w-full">
                    <Link
                      href={`/${restaurant?.slug}/reservations`}
                      onClick={() => dispatch(toggleMobileMenu())}
                    >
                      Reserve Table
                    </Link>
                  </Button>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

