"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Gọi hàm signIn của NextAuth
    const res = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false, // Để chúng ta tự xử lý chuyển hướng
    });

    if (res?.error) {
      setError(res.error);
    } else {
      // Đăng nhập thành công -> Chuyển về trang chat
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-700">
        <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          Đăng Nhập
        </h2>

        {error && <div className="bg-red-500/20 text-red-400 p-3 rounded mb-4 text-sm">{error}</div>}

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Email</label>
            <input 
              type="email" 
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:border-green-500 outline-none"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Mật khẩu</label>
            <input 
              type="password" 
              className="w-full p-3 rounded bg-gray-700 border border-gray-600 focus:border-green-500 outline-none"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
              required
            />
          </div>

          <button 
            type="submit"
            className="mt-2 w-full bg-gradient-to-r from-green-600 to-blue-600 py-3 rounded-lg font-bold hover:opacity-90 transition-all"
          >
            Vào Chat Ngay
          </button>
        </form>
        
        <p className="mt-4 text-center text-gray-400 text-sm">
          Chưa có tài khoản? <Link href="/register" className="text-blue-400 hover:underline">Đăng ký</Link>
        </p>
      </div>
    </div>
  );
}