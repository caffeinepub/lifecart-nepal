import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Product } from '../../backend';

interface CartLineItemProps {
  product: Product;
  quantity: number;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartLineItem({ product, quantity, onUpdateQuantity, onRemove }: CartLineItemProps) {
  const imageUrl = product.images[0] || '/assets/generated/lifecart-category-set-01.dim_800x800.png';
  const subtotal = product.price * quantity;

  return (
    <div className="flex gap-4 border-b py-4">
      <img src={imageUrl} alt={product.name} className="h-24 w-24 rounded object-cover" />
      <div className="flex flex-1 flex-col justify-between">
        <div>
          <h3 className="font-semibold">{product.name}</h3>
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <p className="mt-1 font-semibold text-primary">NPR {product.price.toFixed(2)}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onUpdateQuantity(Math.max(1, quantity - 1))}
          >
            <Minus className="h-4 w-4" />
          </Button>
          <Input
            type="number"
            min="1"
            value={quantity}
            onChange={(e) => onUpdateQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="h-8 w-16 text-center"
          />
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            onClick={() => onUpdateQuantity(quantity + 1)}
          >
            <Plus className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="ml-auto h-8 w-8" onClick={onRemove}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="text-right">
        <p className="font-semibold">NPR {subtotal.toFixed(2)}</p>
      </div>
    </div>
  );
}
