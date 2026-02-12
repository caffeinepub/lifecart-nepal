import { useNavigate } from '@tanstack/react-router';
import { ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import CartLineItem from '../components/cart/CartLineItem';
import { useCart } from '../hooks/useCart';
import { useAllProducts } from '../hooks/useProducts';

export default function Cart() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem } = useCart();
  const { data: allProducts } = useAllProducts();

  const productsMap = new Map(allProducts?.map((p) => [p.id, p]) || []);
  const cartProducts = items
    .map((item) => ({
      product: productsMap.get(item.productId),
      quantity: item.quantity,
    }))
    .filter((item) => item.product);

  const subtotal = cartProducts.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <div className="flex flex-col items-center justify-center space-y-4">
          <ShoppingBag className="h-24 w-24 text-muted-foreground" />
          <h2 className="font-display text-2xl font-bold">Your cart is empty</h2>
          <p className="text-muted-foreground">Add some products to get started</p>
          <Button onClick={() => navigate({ to: '/products' })}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="mb-8 font-display text-4xl font-bold">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cart Items ({items.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartProducts.map(
                (item) =>
                  item.product && (
                    <CartLineItem
                      key={item.product.id}
                      product={item.product}
                      quantity={item.quantity}
                      onUpdateQuantity={(qty) => updateQuantity(item.product!.id, qty)}
                      onRemove={() => removeItem(item.product!.id)}
                    />
                  )
              )}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">NPR {subtotal.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">NPR {subtotal.toFixed(2)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={() => navigate({ to: '/checkout' })} className="w-full" size="lg">
                Proceed to Checkout
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
