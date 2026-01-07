const { Server } = require("socket.io");

const io = new Server(3002, {
  cors: { origin: "*" },
});

console.log("Chat Server running on port 3002...");

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // 1. Nhận tin nhắn mới (chưa có cảm xúc) và gửi cho mọi người
  socket.on("send_message", (data) => {
    io.emit("receive_message", data);
  });

  // 2. Nhận kết quả phân tích cảm xúc và cập nhật lại tin nhắn cũ
  socket.on("update_sentiment", (data) => {
    // data bao gồm: { messageId, sentiment }
    io.emit("message_updated", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});