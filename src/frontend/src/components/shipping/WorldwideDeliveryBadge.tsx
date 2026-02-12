import { Globe } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function WorldwideDeliveryBadge() {
  return (
    <Badge variant="secondary" className="gap-2 px-4 py-2 text-sm">
      <Globe className="h-4 w-4" />
      <span>We deliver worldwide</span>
    </Badge>
  );
}
