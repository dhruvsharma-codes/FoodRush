const { Server } = require("socket.io");

let io;

exports.initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL, credentials: true },
  });

  io.on("connection", (socket) => {
    console.log("⚡ Client connected:", socket.id);

    // Customer joins their order room
    socket.on("join_order", (orderId) => socket.join(`order_${orderId}`));

    // Delivery partner joins their room
    socket.on("join_delivery", (partnerId) => socket.join(`delivery_${partnerId}`));

    socket.on("disconnect", () => console.log("❌ Client disconnected:", socket.id));
  });
};

// Emit order status update to all listeners of that order
exports.emitOrderUpdate = (orderId, data) => {
  if (io) io.to(`order_${orderId}`).emit("order_update", data);
};

exports.getIO = () => io;