import { Link } from '@tanstack/react-router';
import { ShoppingCart } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import PriceDisplay from './PriceDisplay';
import type { Product } from '../../backend';
import { useCart } from '../../hooks/useCart';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product.id, 1);
  };

  const imageUrl = product.images[0] || '/assets/generated/lifecart-category-set-01.dim_800x800.png';

  return (
    <Link to="/products/$productId" params={{ productId: product.id }}>
      <Card className="group h-full overflow-hidden transition-shadow hover:shadow-warm">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <CardContent className="p-4">
          <h3 className="mb-1 line-clamp-2 font-semibold text-foreground">{product.name}</h3>
          <p className="mb-2 text-xs text-muted-foreground">{product.category}</p>
          <PriceDisplay price={product.price} comparePrice={product.comparePrice} />
        </CardContent>
        <CardFooter className="p-4 pt-0">
          <Button onClick={handleAddToCart} className="w-full gap-2" size="sm">
            <ShoppingCart className="h-4 w-4" />
            Add to Cart
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
