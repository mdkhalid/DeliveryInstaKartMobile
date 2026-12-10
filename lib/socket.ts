import { io, Socket } from 'socket.io-client';
import ENV from '@/constants/config';
import { getAccessToken } from './storage';

let socket: Socket | null = null;

export async function getSocket(): Promise<Socket> {
  if (socket?.connected) return socket;

  // Reuse an existing disconnected instance so event subscriptions survive.
  if (socket && !socket.connected) {
    socket.auth = { token: await getAccessToken() };
    socket.connect();
    return socket;
  }

  const token = await getAccessToken();

  socket = io(ENV.SOCKET_URL, {
    auth: { token },
    transports: ['websocket'],
    reconnection: true,
    reconnectionAttempts: 10,
    reconnectionDelay: 1000,
  });

  socket.on('connect', () => {
    if (__DEV__) console.log('[Socket] Connected:', socket?.id);
  });

  socket.on('disconnect', (reason) => {
    if (__DEV__) console.log('[Socket] Disconnected:', reason);
  });

  socket.on('connect_error', (error) => {
    if (__DEV__) console.error('[Socket] Connection error:', error.message);
  });

  // Re-read the token on every reconnect so a refreshed access token is used.
  socket.on('reconnect_attempt', async () => {
    if (socket) {
      socket.auth = { token: await getAccessToken() };
    }
  });

  return socket;
}

// Called on logout (authStore), not on screen unmount — screens share this socket.
export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}

// ─── Event Helpers ───
export function onOrderUpdate(callback: (data: Record<string, unknown>) => void): () => void {
  socket?.on('order:status-update', callback);
  return () => { socket?.off('order:status-update', callback); };
}

export function onDeliveryAssigned(callback: (data: Record<string, unknown>) => void): () => void {
  socket?.on('delivery:assigned', callback);
  return () => { socket?.off('delivery:assigned', callback); };
}

export function onDeliveryCancelled(callback: (data: Record<string, unknown>) => void): () => void {
  socket?.on('delivery:cancelled', callback);
  return () => { socket?.off('delivery:cancelled', callback); };
}
