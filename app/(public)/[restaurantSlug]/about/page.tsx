import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

async function getAboutData(slug: string) {
  await connectDB();
  const restaurant = await Restaurant.findOne({ slug }).lean();
  return restaurant;
}

export default async function AboutPage({ params }: { params: Promise<{ restaurantSlug: string }> }) {
  const { restaurantSlug } = await params;
  const restaurant = await getAboutData(restaurantSlug);

  if (!restaurant) {
    return <div>Restaurant not found</div>;
  }

  return (
    <div className="container py-16 px-4">
      <div className="mx-auto max-w-4xl space-y-12">
        <div className="text-center">
          <h1 className="text-4xl font-bold">About {restaurant.name}</h1>
          {restaurant.tagline && (
            <p className="mt-4 text-xl text-muted-foreground">{restaurant.tagline}</p>
          )}
        </div>

        {restaurant.logoUrl && (
          <div className="relative mx-auto h-64 w-64">
            <Image
              src={restaurant.logoUrl}
              alt={restaurant.name}
              fill
              className="rounded-full object-cover"
              sizes="256px"
            />
          </div>
        )}

        {restaurant.description && (
          <div className="prose prose-lg mx-auto max-w-none">
            <p className="text-lg leading-relaxed text-muted-foreground">{restaurant.description}</p>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {restaurant.address && (
            <Card>
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{restaurant.address}</p>
              </CardContent>
            </Card>
          )}

          {restaurant.phone && (
            <Card>
              <CardHeader>
                <CardTitle>Contact</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Phone: {restaurant.phone}</p>
                {restaurant.email && (
                  <p className="text-muted-foreground">Email: {restaurant.email}</p>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {restaurant.openingHours && Object.keys(restaurant.openingHours).length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Opening Hours</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {Object.entries(restaurant.openingHours).map(([day, hours]: [string, any]) => (
                  <li key={day} className="flex justify-between">
                    <span className="font-medium capitalize">{day}</span>
                    <span className="text-muted-foreground">
                      {hours.isClosed ? 'Closed' : `${hours.open} - ${hours.close}`}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

