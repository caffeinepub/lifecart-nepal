import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { CheckoutRequest, CheckoutResult } from '../backend';

export function useCheckout() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation<CheckoutResult, Error, CheckoutRequest>({
    mutationFn: async (request) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.startCheckout(request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}
