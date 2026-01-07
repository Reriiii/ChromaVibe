import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// 1. Lấy danh sách tin nhắn cũ (GET)
export async function GET() {
  try {
    const messages = await prisma.message.findMany({
      take: 50, // Lấy 50 tin gần nhất
      orderBy: { createdAt: 'asc' }, // Xếp theo thời gian tăng dần
      include: {
        sender: { select: { name: true, email: true, id: true } } // Lấy luôn tên người gửi
      }
    });
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: "Lỗi lấy tin nhắn" }, { status: 500 });
  }
}

// 2. Lưu tin nhắn mới (POST)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { content, senderId, sentiment } = body;

    const newMessage = await prisma.message.create({
      data: {
        content,
        senderId,
        // Lưu kèm kết quả cảm xúc (nếu có)
        sentimentLabel: sentiment?.label,
        sentimentScore: sentiment?.score,
        sentimentColor: sentiment?.hexColor,
      },
      include: {
        sender: { select: { name: true, email: true } }
      }
    });

    return NextResponse.json(newMessage);
  } catch (error) {
    console.error("Save Error:", error);
    return NextResponse.json({ error: "Lỗi lưu tin nhắn" }, { status: 500 });
  }
}