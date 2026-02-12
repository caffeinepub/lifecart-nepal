import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import PaymentMethodSelector from '../components/checkout/PaymentMethodSelector';
import PaymentInstructions from '../components/checkout/PaymentInstructions';
import WorldwideDeliveryBadge from '../components/shipping/WorldwideDeliveryBadge';
import { useCart } from '../hooks/useCart';
import { useAllProducts } from '../hooks/useProducts';
import { useCheckout } from '../hooks/useCheckout';
import { PaymentMethod } from '../backend';

export default function Checkout() {
  const navigate = useNavigate();
  const { items, clearCart } = useCart();
  const { data: allProducts } = useAllProducts();
  const { mutate: checkout, isPending } = useCheckout();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    country: '',
    paymentMethod: PaymentMethod.eSewa,
  });

  const productsMap = new Map(allProducts?.map((p) => [p.id, p]) || []);
  const cartProducts = items
    .map((item) => ({
      product: productsMap.get(item.productId),
      quantity: item.quantity,
    }))
    .filter((item) => item.product);

  const total = cartProducts.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const cartId = `order-${Date.now()}`;
    checkout(
      {
        cart: {
          id: cartId,
          items: items.map((item) => ({
            productId: item.productId,
            quantity: BigInt(item.quantity),
          })),
        },
        checkoutData: formData,
      },
      {
        onSuccess: (result) => {
          clearCart();
          navigate({ to: '/order-confirmation/$orderId', params: { orderId: result.orderId } });
        },
      }
    );
  };

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <div className="flex flex-col items-center justify-center space-y-4">
          <h2 className="font-display text-2xl font-bold">Your cart is empty</h2>
          <Button onClick={() => navigate({ to: '/products' })}>Continue Shopping</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="mb-8 font-display text-4xl font-bold">Checkout</h1>

      <div className="mb-6">
        <WorldwideDeliveryBadge />
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Customer Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Shipping Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Input
                    id="address"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country *</Label>
                  <Input
                    id="country"
                    required
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Method</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <PaymentMethodSelector
                  value={formData.paymentMethod}
                  onChange={(method) => setFormData({ ...formData, paymentMethod: method })}
                />
                <PaymentInstructions paymentMethod={formData.paymentMethod} />
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cartProducts.map(
                  (item) =>
                    item.product && (
                      <div key={item.product.id} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          {item.product.name} × {item.quantity}
                        </span>
                        <span className="font-medium">
                          NPR {(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    )
                )}
                <Separator />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">NPR {total.toFixed(2)}</span>
                </div>
              </CardContent>
            </Card>

            <Button type="submit" disabled={isPending} className="mt-4 w-full" size="lg">
              {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Place Order
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
