import { Percent } from 'lucide-react';

export default function PromoBar() {
  return (
    <div className="promo-bar flex items-center justify-center gap-2 px-4 py-2 text-center text-sm">
      <Percent className="h-4 w-4" />
      <span>60% OFF on all products - Limited time offer!</span>
      <Percent className="h-4 w-4" />
    </div>
  );
}
