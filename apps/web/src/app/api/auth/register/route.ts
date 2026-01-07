import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma'; 
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Thiếu email hoặc mật khẩu" }, { status: 400 });
    }

    // 1. Kiểm tra xem email đã tồn tại chưa
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: "Email này đã được sử dụng" }, { status: 409 });
    }

    // 2. Mã hóa mật khẩu (Không bao giờ lưu password thô!)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Tạo user mới trong Database
    const newUser = await prisma.user.create({
      data: {
        email,
        name: name || "Anonymous",
        password: hashedPassword,
        // avatar để null, sau này update sau
      },
    });

    // Trả về thành công (không trả về password nhé!)
    return NextResponse.json({ 
      message: "Đăng ký thành công", 
      user: { id: newUser.id, email: newUser.email, name: newUser.name } 
    });

  } catch (error) {
    console.error("Register Error:", error);
    return NextResponse.json({ error: "Lỗi hệ thống" }, { status: 500 });
  }
}