'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { removeItem, updateQuantity, setOrderType } from '@/store/slices/cartSlice';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useRestaurant } from '@/lib/contexts/RestaurantContext';

export default function CartPage() {
  const { restaurant } = useRestaurant();
  const cart = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  if (cart.items.length === 0) {
    return (
      <div className="container py-16 px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold">Your Cart</h1>
          <p className="mt-4 text-lg text-muted-foreground">Your cart is empty</p>
          <Button asChild className="mt-6">
            <Link href={`/${restaurant?.slug}/order`}>Start Ordering</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-16 px-4">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-4xl font-bold">Your Cart</h1>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            {cart.items.map((item) => (
              <Card key={item.menuItemId}>
                <CardContent className="flex items-center gap-4 p-6">
                  {item.imageUrl && (
                    <div className="relative h-20 w-20 flex-shrink-0">
                      <Image
                        src={item.imageUrl}
                        alt={item.name}
                        fill
                        className="rounded object-cover"
                        sizes="80px"
                      />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">${item.price.toFixed(2)} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        dispatch(updateQuantity({ menuItemId: item.menuItemId, quantity: item.quantity - 1 }))
                      }
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        dispatch(updateQuantity({ menuItemId: item.menuItemId, quantity: item.quantity + 1 }))
                      }
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => dispatch(removeItem(item.menuItemId))}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${cart.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${cart.tax.toFixed(2)}</span>
                  </div>
                  {cart.fees > 0 && (
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>${cart.fees.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="border-t pt-2">
                    <div className="flex justify-between font-semibold">
                      <span>Total</span>
                      <span>${cart.total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Order Type</label>
                  <div className="flex gap-2">
                    <Button
                      variant={cart.orderType === 'pickup' ? 'default' : 'outline'}
                      className="flex-1"
                      onClick={() => dispatch(setOrderType('pickup'))}
                    >
                      Pickup
                    </Button>
                    <Button
                      variant={cart.orderType === 'delivery' ? 'default' : 'outline'}
                      className="flex-1"
                      onClick={() => dispatch(setOrderType('delivery'))}
                    >
                      Delivery
                    </Button>
                  </div>
                </div>

                <Button asChild className="w-full" size="lg">
                  <Link href={`/${restaurant?.slug}/checkout`}>Proceed to Checkout</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

