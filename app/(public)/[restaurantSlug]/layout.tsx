import { notFound } from 'next/navigation';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ReduxProvider from '@/components/providers/ReduxProvider';
import { RestaurantProvider } from '@/lib/contexts/RestaurantContext';

export async function generateMetadata({ params }: { params: Promise<{ restaurantSlug: string }> }) {
  await connectDB();
  const { restaurantSlug } = await params;
  const restaurant = await Restaurant.findOne({ slug: restaurantSlug }).lean();

  if (!restaurant) {
    return {
      title: 'Restaurant Not Found',
    };
  }

  return {
    title: restaurant.seo?.defaultTitle || restaurant.name,
    description: restaurant.seo?.defaultDescription || restaurant.tagline || restaurant.description,
    openGraph: {
      title: restaurant.seo?.defaultTitle || restaurant.name,
      description: restaurant.seo?.defaultDescription || restaurant.tagline,
      images: restaurant.seo?.ogImage ? [restaurant.seo.ogImage] : [],
    },
  };
}

export default async function PublicLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ restaurantSlug: string }>;
}) {
  await connectDB();
  const { restaurantSlug } = await params;
  const restaurant = await Restaurant.findOne({ slug: restaurantSlug }).lean();

  if (!restaurant) {
    notFound();
  }

  const featureFlags = {
    reservationsEnabled: restaurant.featureFlags?.reservationsEnabled ?? false,
    orderingEnabled: restaurant.featureFlags?.orderingEnabled ?? false,
    eventsEnabled: restaurant.featureFlags?.eventsEnabled ?? false,
    giftCardsEnabled: restaurant.featureFlags?.giftCardsEnabled ?? false,
    merchEnabled: restaurant.featureFlags?.merchEnabled ?? false,
    reviewsEnabled: restaurant.featureFlags?.reviewsEnabled ?? false,
    newsletterEnabled: restaurant.featureFlags?.newsletterEnabled ?? false,
    loyaltyEnabled: restaurant.featureFlags?.loyaltyEnabled ?? false,
    pressEnabled: restaurant.featureFlags?.pressEnabled ?? false,
    blogEnabled: restaurant.featureFlags?.blogEnabled ?? false,
  };

  const theme = restaurant.theme || {
    primary: '#F8BBD9',
    secondary: '#B8E6B8',
    accent: '#FFD9B3',
    background: '#FFF9F5',
    text: '#2D3748',
  };

  return (
    <ReduxProvider>
      <RestaurantProvider restaurant={restaurant as any} theme={theme} featureFlags={featureFlags}>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </RestaurantProvider>
    </ReduxProvider>
  );
}

