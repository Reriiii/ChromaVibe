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