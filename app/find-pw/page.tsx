"use client";
import Link from "next/link";

export default function FindPasswordPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("입력하신 이메일로 비밀번호 재설정 링크를 전송했습니다.");
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#ffdde1] to-[#ee9ca7] p-5">
      <div className="text-center mb-6">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-16 h-16 rounded-2xl shadow-md object-cover mx-auto"
          onError={(e) =>
            (e.currentTarget.src =
              "https://via.placeholder.com/64/f1a9b3/ffffff?text=Logo")
          }
        />
        <h1 className="text-white text-2xl font-bold mt-3 tracking-wide drop-shadow-md">
          CustomiMe
        </h1>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-[400px]">
        <h2 className="text-center text-xl font-bold text-gray-800 mb-2">
          비밀번호 찾기
        </h2>
        <p className="text-center text-xs text-gray-500 mb-6 break-keep">
          가입하신 아이디와 이메일을 입력해주세요.
          <br />
          비밀번호 재설정 링크를 보내드립니다.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              로그인 아이디
            </label>
            <input
              type="text"
              placeholder="아이디를 입력해주세요"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              이메일
            </label>
            <input
              type="email"
              placeholder="이메일 주소를 입력해주세요"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
            />
          </div>
          <button
            type="submit"
            className="w-full p-3 bg-[#f1a9b3] text-white rounded-lg font-bold hover:bg-[#e58b96] transition-colors mt-2"
          >
            이메일로 재설정 링크 받기
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <Link
            href="/"
            className="text-gray-400 hover:text-[#d17582] font-semibold transition-colors"
          >
            로그인 화면으로 돌아가기
          </Link>
        </div>
      </div>
    </div>
  );
}
