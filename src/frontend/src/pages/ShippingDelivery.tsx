import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe, Package, Clock } from 'lucide-react';

export default function ShippingDelivery() {
  return (
    <div className="container py-8">
      <div className="mx-auto max-w-3xl space-y-8">
        <div>
          <h1 className="font-display text-4xl font-bold">Shipping & Delivery</h1>
          <p className="mt-2 text-muted-foreground">
            We deliver quality products to customers worldwide
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Worldwide Delivery
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              LifeCart Nepal is proud to offer international shipping to customers around the globe. We
              partner with reliable courier services to ensure your orders reach you safely.
            </p>
            <p className="text-sm text-muted-foreground">
              We currently ship to most countries in Asia, Europe, North America, Australia, and other
              regions. If you're unsure whether we deliver to your location, please contact us.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Delivery Timelines
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Estimated Delivery Times:</h3>
              <ul className="mt-2 space-y-2 text-sm">
                <li>• Nepal: 3-7 business days</li>
                <li>• South Asia: 7-14 business days</li>
                <li>• Asia Pacific: 10-21 business days</li>
                <li>• Europe & North America: 14-28 business days</li>
                <li>• Other regions: 21-35 business days</li>
              </ul>
            </div>
            <p className="text-sm text-muted-foreground">
              Please note that these are estimated timelines and actual delivery times may vary depending
              on your location, customs clearance, and other factors beyond our control.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5" />
              Shipping Process
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3 text-sm">
              <li>
                <strong>1. Order Confirmation:</strong> Once your payment is confirmed, we'll process your
                order within 1-2 business days.
              </li>
              <li>
                <strong>2. Packaging:</strong> Your items will be carefully packaged to ensure safe
                transit.
              </li>
              <li>
                <strong>3. Dispatch:</strong> Your order will be handed over to our courier partner.
              </li>
              <li>
                <strong>4. Tracking:</strong> You'll receive tracking information via email once your order
                is dispatched.
              </li>
              <li>
                <strong>5. Delivery:</strong> Our courier will deliver your package to your specified
                address.
              </li>
            </ol>
          </CardContent>
        </Card>

        <div className="rounded-lg border border-muted bg-muted/30 p-6">
          <h3 className="mb-2 font-semibold">Need Help?</h3>
          <p className="text-sm text-muted-foreground">
            If you have questions about shipping or need assistance with your order, please don't hesitate
            to contact us via WhatsApp or email.
          </p>
        </div>
      </div>
    </div>
  );
}
