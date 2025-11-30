import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import { Event } from '@/lib/models/Event';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { notFound } from 'next/navigation';

async function getEventsData(slug: string) {
  await connectDB();
  const restaurant = await Restaurant.findOne({ slug }).lean();
  if (!restaurant) return null;

  const events = await Event.find({
    restaurantId: restaurant._id,
    isPublished: true,
  })
    .sort({ date: 1 })
    .lean();

  return { restaurant, events };
}

export default async function EventsPage({ params }: { params: Promise<{ restaurantSlug: string }> }) {
  const { restaurantSlug } = await params;
  const data = await getEventsData(restaurantSlug);

  if (!data) {
    notFound();
  }

  const { events } = data;

  return (
    <div className="container py-16 px-4">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold">Upcoming Events</h1>
        <p className="mt-2 text-lg text-muted-foreground">Join us for these special occasions</p>
      </div>

      {events.length === 0 ? (
        <div className="text-center">
          <p className="text-muted-foreground">No upcoming events at this time.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Card key={event._id.toString()} className="overflow-hidden">
              {event.imageUrl && (
                <div className="relative h-48 w-full">
                  <Image
                    src={event.imageUrl}
                    alt={event.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                <CardDescription>
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}{' '}
                  at {event.time}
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
      )}
    </div>
  );
}

