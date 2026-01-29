import io from 'socket.io-client';

// Ajustar URL si es necesario (localhost por defecto)
const SOCKET_URL = 'http://localhost:3001';

export const socket = io(SOCKET_URL, {
    autoConnect: true,
    reconnection: true,
});
