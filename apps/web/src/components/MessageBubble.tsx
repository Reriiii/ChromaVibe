import { motion, Variants } from 'framer-motion';
import { MessagePayload } from '@repo/types'; // Import từ gói shared

interface Props {
  message: MessagePayload;
  isOwnMessage: boolean;
}

const sentimentVariants: Variants = {
  joy: { scale: [1, 1.1, 1], transition: { type: 'spring', stiffness: 300 } },
  anger: { x: [-2, 2, -2, 2, 0], transition: { duration: 0.4 } },
  sadness: { opacity: [0, 1], y: [10, 0], transition: { duration: 1 } },
  fear: { rotate: [-1, 1, -1, 1, 0], transition: { duration: 0.3, repeat: 2 } },
  neutral: { opacity: [0, 1], y: [5, 0], transition: { duration: 0.3 } }
};

export default function MessageBubble({ message, isOwnMessage }: Props) {
  const sentimentLabel = message.sentiment?.label || 'neutral';
  
  // Logic màu nền
  const bgColor = message.sentiment?.hexColor 
    ? message.sentiment.hexColor 
    : (isOwnMessage ? '#3B82F6' : '#374151');

  const finalBgColor = sentimentLabel === 'neutral' 
    ? (isOwnMessage ? '#3B82F6' : '#374151') 
    : bgColor;
  
  const finalTextColor = isOwnMessage ? 'text-white' : 'text-gray-100';

  return (
    <motion.div
      variants={sentimentVariants}
      animate={sentimentLabel as any}
      initial={sentimentLabel === 'neutral' ? { opacity: 0, y: 5 } : undefined}
      className={`p-3 rounded-2xl max-w-[80%] break-words shadow-sm ${finalTextColor} ${
        isOwnMessage ? 'self-end ml-auto rounded-br-none' : 'mr-auto rounded-bl-none'
      }`}
      style={{ backgroundColor: finalBgColor }}
    >
      <div className="text-[10px] opacity-70 mb-1 flex justify-between gap-4 uppercase tracking-wider">
        <span>{message.senderId}</span>
        {message.sentiment && (
          <span>{message.sentiment.label} {Math.round(message.sentiment.score * 100)}%</span>
        )}
      </div>
      <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
    </motion.div>
  );
}