"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/main");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#ffdde1] to-[#ee9ca7] p-5">
      <div className="text-center mb-6">
        <img
          src="/logo.png"
          alt="CustomiMe Logo"
          className="w-20 h-20 rounded-2xl shadow-md object-cover mx-auto"
          onError={(e) =>
            (e.currentTarget.src =
              "https://via.placeholder.com/80/f1a9b3/ffffff?text=Logo")
          }
        />
        <h1 className="text-white text-3xl font-bold mt-4 tracking-wide drop-shadow-md">
          CustomiMe
        </h1>
      </div>

      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-[350px]">
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <input
              type="email"
              placeholder="이메일 아이디"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] focus:bg-white transition-colors"
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="비밀번호"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] focus:bg-white transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-[#f1a9b3] text-white rounded-lg font-bold hover:bg-[#e58b96] transition-colors mt-2"
          >
            로그인
          </button>
        </form>

        <div className="flex items-center my-6 text-gray-400 text-sm">
          <div className="flex-1 border-b border-gray-200"></div>
          <span className="mx-3">또는</span>
          <div className="flex-1 border-b border-gray-200"></div>
        </div>

        <button className="w-full p-3 bg-white border border-gray-300 text-gray-600 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
            alt="Google Logo"
            className="w-5 h-5"
          />
          Google 계정으로 계속하기
        </button>

        {/* 🚀 수정된 경로 적용 */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <Link
            href="/find/find-id"
            className="hover:text-[#e58b96] mx-2 transition-colors"
          >
            아이디 찾기
          </Link>{" "}
          |
          <Link
            href="/find/find-pw"
            className="hover:text-[#e58b96] mx-2 transition-colors"
          >
            비밀번호 찾기
          </Link>{" "}
          |
          <Link
            href="/signup"
            className="hover:text-[#e58b96] font-bold mx-2 transition-colors"
          >
            회원가입
          </Link>
        </div>
      </div>
    </div>
  );
}
