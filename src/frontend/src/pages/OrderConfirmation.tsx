import { useParams } from '@tanstack/react-router';
import { CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import PaymentReferenceForm from '../components/checkout/PaymentReferenceForm';

export default function OrderConfirmation() {
  const { orderId } = useParams({ strict: false }) as { orderId: string };

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-2xl space-y-6">
        <Alert className="border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200">
          <CheckCircle className="h-5 w-5" />
          <AlertTitle className="text-lg font-semibold">Order Placed Successfully!</AlertTitle>
          <AlertDescription>
            Your order has been received and is awaiting payment confirmation.
          </AlertDescription>
        </Alert>

        <Card>
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Order ID</p>
              <p className="font-mono font-semibold">{orderId}</p>
            </div>
            <p className="text-sm text-muted-foreground">
              Please complete your payment using the instructions provided during checkout, then submit
              your payment reference below.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Submit Payment Reference</CardTitle>
          </CardHeader>
          <CardContent>
            <PaymentReferenceForm orderId={orderId} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
