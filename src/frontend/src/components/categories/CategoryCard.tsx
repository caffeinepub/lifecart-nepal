import { Link } from '@tanstack/react-router';
import { Card, CardContent } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

interface CategoryCardProps {
  category: string;
  productCount: number;
}

export default function CategoryCard({ category, productCount }: CategoryCardProps) {
  return (
    <Link to="/products" search={{ category }}>
      <Card className="group overflow-hidden transition-shadow hover:shadow-warm">
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src="/assets/generated/lifecart-category-set-01.dim_800x800.png"
            alt={category}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        </div>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">{category}</h3>
              <p className="text-sm text-muted-foreground">{productCount} products</p>
            </div>
            <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
