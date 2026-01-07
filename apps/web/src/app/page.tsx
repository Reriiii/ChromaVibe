"use client";
import { useState, useEffect, useRef } from "react";
import MessageBubble from "../components/MessageBubble";
import { MessagePayload } from "@repo/types";
import { io, Socket } from "socket.io-client";
import { useSession } from "next-auth/react"; // Hook lấy user
import { useRouter } from "next/navigation";

let socket: Socket;

export default function ChatPage() {
  const { data: session, status } = useSession(); // Lấy session
  const router = useRouter();

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<MessagePayload[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 1. Check Login
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // 2. Kết nối Socket & Load lịch sử
  useEffect(() => {
    if (status !== "authenticated") return;

    // Load lịch sử chat cũ từ Database
    fetch("/api/messages")
      .then((res) => res.json())
      .then((data) => {
        // Map dữ liệu từ DB sang format của Frontend
        const formattedMsgs = data.map((msg: any) => ({
            content: msg.content,
            senderId: msg.senderId, // hoặc msg.sender.email nếu muốn hiện email
            timestamp: msg.id,
            sentiment: {
                label: msg.sentimentLabel || "neutral",
                score: msg.sentimentScore || 1,
                hexColor: msg.sentimentColor || "#6B7280"
            }
        }));
        setMessages(formattedMsgs);
      });

    // Kết nối Socket
    socket = io("http://localhost:3001");

    socket.on("receive_message", (msg: MessagePayload) => {
      setMessages((prev) => [...prev, msg]);
      scrollToBottom();
    });

    socket.on("message_updated", ({ id, sentiment }) => {
      setMessages((prev) => 
        prev.map((msg) => msg.timestamp === id ? { ...msg, sentiment } : msg)
      );
    });

    return () => { socket.disconnect(); };
  }, [status]); // Chạy lại khi trạng thái login thay đổi

  const scrollToBottom = () => {
    setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  const handleSend = async () => {
    if (!input.trim() || !session?.user) return;

    const tempId = new Date().toISOString(); // ID tạm
    const userEmail = session.user.email || "Unknown";
    const userId = session.user.id || userEmail; // Dùng ID thật nếu có, hoặc email

    const newMsg: MessagePayload = {
      senderId: userId, // Dùng User ID thật!
      content: input,
      timestamp: tempId, 
      sentiment: { label: "neutral", score: 1, hexColor: "#6B7280" }
    };

    // 1. Bắn Socket ngay (để hiện UI cho nhanh)
    socket.emit("send_message", newMsg);
    setInput("");
    scrollToBottom();

    // 2. Gọi API Phân tích cảm xúc
    try {
      const sentimentRes = await fetch("/api/sentiment", {
        method: "POST",
        body: JSON.stringify({ text: newMsg.content }),
      });
      const sentimentResult = await sentimentRes.json();

      // 3. Gọi API Lưu vào Database (Lưu cả tin nhắn + cảm xúc)
      // Lưu ý: Chúng ta lưu SAU KHI có cảm xúc để đỡ phải update 2 lần
      await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            content: newMsg.content,
            senderId: userId, // Cần khớp với User trong DB
            sentiment: sentimentResult
        })
      });

      // 4. Báo Socket cập nhật màu (cho mọi người)
      socket.emit("update_sentiment", {
        id: tempId, 
        sentiment: sentimentResult
      });

    } catch (error) {
      console.error("Error processing message", error);
    }
  };

  if (status === "loading") return <div className="p-10 text-white">Đang tải...</div>;

  return (
    <div className="flex flex-col h-screen bg-gray-900 font-sans">
      <div className="p-4 bg-gray-800 flex justify-between items-center shadow-lg z-10">
        <div>
            <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            CHROMA VIBE
            </h1>
            <p className="text-xs text-gray-400">Xin chào, {session?.user?.name || session?.user?.email}</p>
        </div>
        <button onClick={() => router.push("/api/auth/signout")} className="text-sm text-red-400 hover:text-red-300">
            Đăng xuất
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 custom-scrollbar">
        {messages.map((msg, i) => (
          <MessageBubble 
            key={i} 
            message={msg} 
            isOwnMessage={msg.senderId === (session?.user?.email || "") || msg.senderId === (session?.user?.id || "")} 
          />
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 bg-gray-800">
        <div className="flex gap-2">
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            className="flex-1 p-3 rounded-xl bg-gray-700 text-white outline-none focus:ring-2 ring-blue-500 transition-all"
            placeholder="Nhập tin nhắn..."
          />
          <button onClick={handleSend} className="bg-blue-600 px-6 rounded-xl text-white font-bold hover:bg-blue-500 transition-all">
            Gửi
          </button>
        </div>
      </div>
    </div>
  );
}