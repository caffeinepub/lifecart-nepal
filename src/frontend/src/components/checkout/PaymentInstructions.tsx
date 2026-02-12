import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CreditCard } from 'lucide-react';
import { PaymentMethod } from '../../backend';

interface PaymentInstructionsProps {
  paymentMethod: PaymentMethod;
  instructions?: string;
}

export default function PaymentInstructions({ paymentMethod, instructions }: PaymentInstructionsProps) {
  const defaultInstructions =
    paymentMethod === PaymentMethod.eSewa
      ? 'Please send payment via eSewa to: 9707119897'
      : 'Please send payment via PayPal to: rewal1242@gmail.com';

  return (
    <Alert>
      <CreditCard className="h-4 w-4" />
      <AlertTitle>Payment Instructions</AlertTitle>
      <AlertDescription className="mt-2 space-y-2">
        <p>{instructions || defaultInstructions}</p>
        {paymentMethod === PaymentMethod.eSewa && (
          <p className="font-semibold">eSewa Number: 9707119897</p>
        )}
        {paymentMethod === PaymentMethod.PayPal && (
          <p className="font-semibold">PayPal Email: rewal1242@gmail.com</p>
        )}
        <p className="text-sm text-muted-foreground">
          After making the payment, please enter your transaction reference below.
        </p>
      </AlertDescription>
    </Alert>
  );
}
