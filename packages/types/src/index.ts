// packages/types/src/index.ts
export interface SentimentResult {
  label: 'joy' | 'sadness' | 'anger' | 'fear' | 'neutral';
  score: number;
  hexColor: string; 
}

export interface ChatMessage {
  id: string;
  content: string;
  sentiment?: SentimentResult;
  createdAt: Date;
}

export interface MessagePayload {
  socketId?: string;
  senderId: string;
  content: string;
  timestamp: string;
  sentiment?: {
    label: string;
    score: number;
    hexColor: string;
  };
}

// Dùng const thay vì enum để tránh lỗi runtime
export const ChatEvent = {
  SEND_MESSAGE: 'send_message',
  RECEIVE_MESSAGE: 'receive_message',
} as const;

// Tạo type từ Object trên để dùng làm kiểu dữ liệu nếu cần
export type ChatEventType = typeof ChatEvent[keyof typeof ChatEvent];