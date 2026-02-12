import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

interface PaymentConfirmationParams {
  orderId: string;
  paymentReference: string;
}

export function usePaymentConfirmation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<void, Error, PaymentConfirmationParams>({
    mutationFn: async ({ orderId, paymentReference }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.confirmPayment(orderId, paymentReference);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
