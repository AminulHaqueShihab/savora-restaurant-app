import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import { Banner } from '@/lib/models/Banner';
import { MenuItem } from '@/lib/models/MenuItem';
import { Event } from '@/lib/models/Event';
import { Testimonial } from '@/lib/models/Testimonial';
import HeroBanner from '@/components/features/banner/HeroBanner';
import MenuItemCard from '@/components/features/menu/MenuItemCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

async function getRestaurantData(slug: string) {
  await connectDB();
  const restaurant = await Restaurant.findOne({ slug }).lean();
  if (!restaurant) return null;

  const heroBanner = await Banner.findOne({
    restaurantId: restaurant._id,
    type: 'hero',
    isActive: true,
  })
    .sort({ createdAt: -1 })
    .lean();

  const featuredItems = await MenuItem.find({
    restaurantId: restaurant._id,
    isFeatured: true,
    isAvailable: true,
  })
    .limit(6)
    .lean();

  const upcomingEvents = await Event.find({
    restaurantId: restaurant._id,
    isPublished: true,
    date: { $gte: new Date() },
  })
    .sort({ date: 1 })
    .limit(3)
    .lean();

  const testimonials = await Testimonial.find({
    restaurantId: restaurant._id,
    isApproved: true,
  })
    .limit(3)
    .lean();

  return {
    restaurant,
    heroBanner,
    featuredItems,
    upcomingEvents,
    testimonials,
  };
}

export default async function HomePage({ params }: { params: Promise<{ restaurantSlug: string }> }) {
  const { restaurantSlug } = await params;
  const data = await getRestaurantData(restaurantSlug);

  if (!data) {
    return <div>Restaurant not found</div>;
  }

  const { restaurant, heroBanner, featuredItems, upcomingEvents, testimonials } = data;

  return (
    <div className="w-full">
      {heroBanner && <HeroBanner banner={heroBanner as any} />}

      {featuredItems && featuredItems.length > 0 && (
        <section className="container py-16 px-4">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Today&apos;s Specials</h2>
            <p className="mt-2 text-muted-foreground">Featured menu items</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item) => (
              <MenuItemCard key={item._id.toString()} item={item as any} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild size="lg">
              <Link href={`/${restaurant.slug}/menu`}>View Full Menu</Link>
            </Button>
          </div>
        </section>
      )}

      {restaurant.description && (
        <section className="bg-muted/50 py-16">
          <div className="container px-4">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-bold">About {restaurant.name}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{restaurant.description}</p>
              <Button asChild variant="outline" className="mt-6">
                <Link href={`/${restaurant.slug}/about`}>Read More</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {upcomingEvents && upcomingEvents.length > 0 && (
        <section className="container py-16 px-4">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold">Upcoming Events</h2>
            <p className="mt-2 text-muted-foreground">Join us for these special occasions</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {upcomingEvents.map((event) => (
              <Card key={event._id.toString()}>
                {event.imageUrl && (
                  <div className="relative h-48 w-full">
                    <Image
                      src={event.imageUrl}
                      alt={event.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{event.title}</CardTitle>
                  <CardDescription>
                    {new Date(event.date).toLocaleDateString()} at {event.time}
                  </CardDescription>
                </CardHeader>
                {event.description && (
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </section>
      )}

      {testimonials && testimonials.length > 0 && (
        <section className="bg-muted/50 py-16">
          <div className="container px-4">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold">What Our Customers Say</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial._id.toString()}>
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <div className="text-2xl font-bold text-primary">{testimonial.rating}</div>
                      <div className="text-sm text-muted-foreground">/ 5</div>
                    </div>
                    <CardTitle className="mt-2">{testimonial.authorName}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">&quot;{testimonial.text}&quot;</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

