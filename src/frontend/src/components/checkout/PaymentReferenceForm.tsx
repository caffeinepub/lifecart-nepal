import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { usePaymentConfirmation } from '../../hooks/usePaymentConfirmation';
import { Loader2 } from 'lucide-react';

interface PaymentReferenceFormProps {
  orderId: string;
  onSuccess?: () => void;
}

export default function PaymentReferenceForm({ orderId, onSuccess }: PaymentReferenceFormProps) {
  const [reference, setReference] = useState('');
  const { mutate: confirmPayment, isPending, isSuccess } = usePaymentConfirmation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reference.trim()) {
      confirmPayment(
        { orderId, paymentReference: reference.trim() },
        {
          onSuccess: () => {
            onSuccess?.();
          },
        }
      );
    }
  };

  if (isSuccess) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200">
        <p className="font-semibold">Payment reference submitted successfully!</p>
        <p className="text-sm">We will process your order shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="payment-reference">Payment Reference / Transaction ID</Label>
        <Input
          id="payment-reference"
          placeholder="Enter your transaction ID"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          required
        />
      </div>
      <Button type="submit" disabled={isPending || !reference.trim()}>
        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Submit Payment Reference
      </Button>
    </form>
  );
}
