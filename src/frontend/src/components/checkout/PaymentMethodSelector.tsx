import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { PaymentMethod } from '../../backend';

interface PaymentMethodSelectorProps {
  value: PaymentMethod;
  onChange: (value: PaymentMethod) => void;
}

export default function PaymentMethodSelector({ value, onChange }: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-3">
      <Label>Payment Method</Label>
      <RadioGroup
        value={value}
        onValueChange={(val) => onChange(val as PaymentMethod)}
      >
        <div className="flex items-center space-x-2">
          <RadioGroupItem value={PaymentMethod.eSewa} id="esewa" />
          <Label htmlFor="esewa" className="cursor-pointer font-normal">
            eSewa
          </Label>
        </div>
        <div className="flex items-center space-x-2">
          <RadioGroupItem value={PaymentMethod.PayPal} id="paypal" />
          <Label htmlFor="paypal" className="cursor-pointer font-normal">
            PayPal
          </Label>
        </div>
      </RadioGroup>
    </div>
  );
}
