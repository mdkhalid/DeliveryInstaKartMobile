import { useEffect, useCallback, useRef } from 'react';
import { getSocket, onOrderUpdate, onDeliveryAssigned, onDeliveryCancelled } from '@/lib/socket';
import { useAuthStore } from '@/stores';

export function useSocket() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const socketRef = useRef<ReturnType<typeof getSocket> extends Promise<infer T> ? T : never>();

  useEffect(() => {
    if (!isAuthenticated) return;

    let mounted = true;

    (async () => {
      const socket = await getSocket();
      if (mounted) {
        socketRef.current = socket;
      }
    })();

    // Do not disconnect on unmount: the socket is a shared singleton.
    // It is disconnected on logout via authStore.
    return () => {
      mounted = false;
    };
  }, [isAuthenticated]);

  const subscribeOrderUpdates = useCallback(
    (callback: (data: Record<string, unknown>) => void) => {
      return onOrderUpdate(callback);
    },
    []
  );

  const subscribeDeliveryAssigned = useCallback(
    (callback: (data: Record<string, unknown>) => void) => {
      return onDeliveryAssigned(callback);
    },
    []
  );

  const subscribeDeliveryCancelled = useCallback(
    (callback: (data: Record<string, unknown>) => void) => {
      return onDeliveryCancelled(callback);
    },
    []
  );

  return {
    subscribeOrderUpdates,
    subscribeDeliveryAssigned,
    subscribeDeliveryCancelled,
  };
}
