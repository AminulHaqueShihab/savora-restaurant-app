'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { IMenuItem } from '@/lib/models/MenuItem';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/slices/cartSlice';
import { useRestaurant } from '@/lib/contexts/RestaurantContext';

interface MenuItemCardProps {
  item: IMenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  const dispatch = useAppDispatch();
  const { featureFlags } = useRestaurant();

  const handleAddToCart = () => {
    dispatch(
      addItem({
        menuItemId: item._id.toString(),
        name: item.name,
        price: item.price,
        quantity: 1,
        imageUrl: item.imageUrl,
      })
    );
  };

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-lg">
      {item.imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={item.imageUrl}
            alt={item.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-lg">{item.name}</CardTitle>
          <span className="text-lg font-semibold text-primary">${item.price.toFixed(2)}</span>
        </div>
        {item.description && <CardDescription>{item.description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
        {!item.isAvailable && (
          <Badge variant="destructive" className="mt-2">
            Unavailable
          </Badge>
        )}
      </CardContent>
      {featureFlags.orderingEnabled && item.isAvailable && (
        <CardFooter>
          <Button onClick={handleAddToCart} className="w-full" size="sm">
            <Plus className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}

