// hooks/useSocket.js
import { useEffect, useRef } from "react";
import { io } from "socket.io-client";

let socket = null;

export const getSocket = () => {
  if (!socket) {
    socket = io("http://localhost:5000", {
      withCredentials: true,
      transports: ["websocket"],
    });
  }
  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Hook to track a specific order
export function useOrderTracking(orderId, onUpdate) {
  const socketRef = useRef(null);

  useEffect(() => {
    if (!orderId) return;

    socketRef.current = getSocket();

    // Join order room
    socketRef.current.emit("join_order", orderId);

    // Listen for updates
    socketRef.current.on("order_update", (data) => {
      if (onUpdate) onUpdate(data);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.off("order_update");
      }
    };
  }, [orderId, onUpdate]);

  return socketRef.current;
}