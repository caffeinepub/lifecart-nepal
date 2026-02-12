interface PriceDisplayProps {
  price: number;
  comparePrice?: number;
  className?: string;
}

export default function PriceDisplay({ price, comparePrice, className = '' }: PriceDisplayProps) {
  const effectiveComparePrice = comparePrice || price * 2.5;

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span className="text-lg font-bold text-foreground">NPR {price.toFixed(2)}</span>
      <span className="text-sm text-muted-foreground line-through">
        NPR {effectiveComparePrice.toFixed(2)}
      </span>
      <span className="text-xs font-semibold text-accent">60% OFF</span>
    </div>
  );
}
