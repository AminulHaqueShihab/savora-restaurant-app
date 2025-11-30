import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Store, Utensils, ChefHat } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted/50 px-4">
      <div className="container mx-auto max-w-4xl space-y-12 text-center">
        <div className="space-y-4">
          <div className="flex justify-center">
            <div className="rounded-full bg-primary/10 p-6">
              <Utensils className="h-16 w-16 text-primary" />
            </div>
          </div>
          <h1 className="text-5xl font-bold tracking-tight">Welcome to Savora</h1>
          <p className="text-xl text-muted-foreground">
            Multi-tenant restaurant website template with admin dashboard
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <ChefHat className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>For Restaurants</CardTitle>
              <CardDescription>Access your restaurant dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/login">Go to Dashboard</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Store className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>For Customers</CardTitle>
              <CardDescription>Visit a restaurant website</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-sm text-muted-foreground">
                Enter a restaurant slug in the URL, for example:
              </p>
              <code className="block rounded bg-muted px-2 py-1 text-sm">
                /your-restaurant-slug
              </code>
            </CardContent>
          </Card>
        </div>

        <div className="rounded-lg border bg-card p-6 text-left">
          <h2 className="mb-4 text-2xl font-semibold">Getting Started</h2>
          <ol className="list-inside list-decimal space-y-2 text-muted-foreground">
            <li>Set up your MongoDB connection in <code className="rounded bg-muted px-1">.env.local</code></li>
            <li>Create a restaurant and user account through the database or API</li>
            <li>Access the dashboard at <code className="rounded bg-muted px-1">/login</code></li>
            <li>Visit your restaurant at <code className="rounded bg-muted px-1">/[restaurant-slug]</code></li>
          </ol>
        </div>
      </div>
    </div>
  );
}
