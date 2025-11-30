import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import { MenuCategory } from '@/lib/models/MenuCategory';
import { MenuItem } from '@/lib/models/MenuItem';
import MenuItemCard from '@/components/features/menu/MenuItemCard';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

async function getMenuData(slug: string) {
  await connectDB();
  const restaurant = await Restaurant.findOne({ slug }).lean();
  if (!restaurant) return null;

  const categories = await MenuCategory.find({
    restaurantId: restaurant._id,
    isVisible: true,
  })
    .sort({ sortOrder: 1 })
    .lean();

  const items = await MenuItem.find({
    restaurantId: restaurant._id,
    isAvailable: true,
  })
    .populate('categoryId')
    .lean();

  const itemsByCategory = categories.map((category) => ({
    category,
    items: items.filter(
      (item: any) => item.categoryId?._id?.toString() === category._id.toString()
    ),
  }));

  return { restaurant, itemsByCategory };
}

export default async function MenuPage({ params }: { params: Promise<{ restaurantSlug: string }> }) {
  const { restaurantSlug } = await params;
  const data = await getMenuData(restaurantSlug);

  if (!data) {
    return <div>Restaurant not found</div>;
  }

  const { itemsByCategory } = data;

  return (
    <div className="container py-16 px-4">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold">Our Menu</h1>
        <p className="mt-2 text-lg text-muted-foreground">Delicious dishes made with fresh ingredients</p>
      </div>

      <div className="space-y-16">
        {itemsByCategory.map(({ category, items }) => (
          <section key={category._id.toString()} id={category.name.toLowerCase().replace(/\s+/g, '-')}>
            <div className="mb-8">
              <h2 className="text-3xl font-bold">{category.name}</h2>
              {category.description && (
                <p className="mt-2 text-muted-foreground">{category.description}</p>
              )}
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.length > 0 ? (
                items.map((item: any) => <MenuItemCard key={item._id.toString()} item={item} />)
              ) : (
                <p className="text-muted-foreground">No items in this category yet.</p>
              )}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

