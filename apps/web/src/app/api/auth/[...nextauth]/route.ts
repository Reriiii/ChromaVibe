// apps/web/src/app/api/messages/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  // ... (giữ nguyên code cũ)
  try {
    const messages = await prisma.message.findMany({
      take: 50,
      orderBy: { createdAt: 'asc' },
      include: {
        sender: { select: { name: true, email: true, id: true } }
      }
    });
    return NextResponse.json(messages);
  } catch (error) {
    return NextResponse.json({ error: "Lỗi lấy tin nhắn" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    // Dùng let để có thể gán lại giá trị cho senderId
    let { content, senderId, sentiment } = body; 

    // --- ĐOẠN CODE SỬA LỖI ---
    // Nếu senderId trông giống email (có chứa @), nghĩa là Frontend gửi thiếu ID
    if (senderId && senderId.includes("@")) {
        console.log("⚠️ Phát hiện gửi bằng Email, đang tìm ID thật...");
        
        const existingUser = await prisma.user.findUnique({
            where: { email: senderId }
        });

        if (existingUser) {
            senderId = existingUser.id; // Thay thế Email bằng ID thật (cuid)
            console.log("✅ Đã tìm thấy ID:", senderId);
        } else {
            return NextResponse.json({ error: "Người dùng không tồn tại" }, { status: 404 });
        }
    }
    // -------------------------

    const newMessage = await prisma.message.create({
      data: {
        content,
        senderId, // Lúc này senderId chắc chắn là mã ID chuẩn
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
    return NextResponse.json({ error: "Lỗi lưu tin nhắn: " + error }, { status: 500 });
  }
}