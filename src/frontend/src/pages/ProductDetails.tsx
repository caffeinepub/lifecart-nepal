import { useParams, useNavigate } from '@tanstack/react-router';
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import PriceDisplay from '../components/products/PriceDisplay';
import { useProduct } from '../hooks/useProducts';
import { useCart } from '../hooks/useCart';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductDetails() {
  const { productId } = useParams({ strict: false }) as { productId: string };
  const navigate = useNavigate();
  const { data: product, isLoading } = useProduct(productId);
  const { addItem } = useCart();

  const handleAddToCart = () => {
    if (product) {
      addItem(product.id, 1);
      navigate({ to: '/cart' });
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <Skeleton className="aspect-square w-full" />
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container py-8">
        <div className="flex min-h-[400px] flex-col items-center justify-center">
          <p className="text-lg text-muted-foreground">Product not found</p>
          <Button onClick={() => navigate({ to: '/products' })} className="mt-4">
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const imageUrl = product.images[0] || '/assets/generated/lifecart-category-set-01.dim_800x800.png';

  return (
    <div className="container py-8">
      <Button variant="ghost" onClick={() => navigate({ to: '/products' })} className="mb-6 gap-2">
        <ArrowLeft className="h-4 w-4" />
        Back to Products
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-lg bg-muted">
          <img src={imageUrl} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-2">
              {product.category}
            </Badge>
            <h1 className="font-display text-3xl font-bold">{product.name}</h1>
          </div>

          <PriceDisplay
            price={product.price}
            comparePrice={product.comparePrice}
            className="text-2xl"
          />

          <Card>
            <CardContent className="p-6">
              <h2 className="mb-3 font-semibold">Product Description</h2>
              <p className="text-muted-foreground">{product.description}</p>
            </CardContent>
          </Card>

          {product.inventory !== undefined && (
            <p className="text-sm text-muted-foreground">
              {Number(product.inventory) > 0
                ? `${product.inventory} items in stock`
                : 'Out of stock'}
            </p>
          )}

          <Button onClick={handleAddToCart} size="lg" className="w-full gap-2">
            <ShoppingCart className="h-5 w-5" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
