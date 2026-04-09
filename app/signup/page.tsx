"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  // 아이디 중복 확인 버튼 클릭 시 실행
  const handleIdCheck = () => {
    // 실제 서버 연결 전 임시 알림창
    alert("사용 가능한 아이디입니다.");
  };

  // 가입 완료 버튼 클릭 시 실행
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("회원가입이 완료되었습니다! 로그인 페이지로 이동합니다.");
    router.push("/"); // 로그인 페이지로 이동
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-[#ffdde1] to-[#ee9ca7] p-5">
      {/* 상단 로고 및 타이틀 */}
      <div className="text-center mb-5">
        <img
          src="/logo.png"
          alt="CustomiMe Logo"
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

      {/* 회원가입 폼 박스 */}
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-[400px]">
        <h2 className="text-center text-xl font-bold text-gray-800 mb-6">
          회원가입
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* 계정 기본 정보 */}
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              로그인 아이디
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="아이디를 입력해주세요"
                required
                className="flex-1 p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
              />
              {/* 중복 확인 버튼 추가 (type="button"으로 설정하여 폼 제출 방지) */}
              <button
                type="button"
                onClick={handleIdCheck}
                className="px-4 py-3 bg-[#fce4e8] text-[#d17582] font-bold rounded-lg text-sm hover:bg-[#f8d0d6] transition-colors whitespace-nowrap"
              >
                중복 확인
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              이메일
            </label>
            <input
              type="email"
              placeholder="이메일 주소"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              비밀번호
            </label>
            <input
              type="password"
              placeholder="비밀번호"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">
              닉네임
            </label>
            <input
              type="text"
              placeholder="커뮤니티 닉네임"
              required
              className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
            />
          </div>

          <hr className="my-2 border-gray-100" />

          {/* AI 피팅을 위한 신체 정보 */}
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-2">
              성별
            </label>
            <div className="flex gap-4 items-center h-[42px] text-sm text-gray-700">
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  className="accent-[#f1a9b3]"
                  required
                />{" "}
                남성
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  className="accent-[#f1a9b3]"
                />{" "}
                여성
              </label>
              <label className="flex items-center gap-1 cursor-pointer">
                <input
                  type="radio"
                  name="gender"
                  value="other"
                  className="accent-[#f1a9b3]"
                />{" "}
                기타
              </label>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-xs font-bold text-gray-600 mb-1">
                키 (cm)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="170.5"
                required
                className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-bold text-gray-600 mb-1">
                몸무게 (kg)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="60.0"
                required
                className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-[#ee9ca7] text-sm transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full p-3 bg-[#f1a9b3] text-white rounded-lg font-bold hover:bg-[#e58b96] transition-colors mt-4"
          >
            가입 완료하기
          </button>
        </form>

        <div className="mt-5 text-center text-sm text-gray-500">
          이미 계정이 있으신가요?{" "}
          <Link
            href="/"
            className="text-[#ee9ca7] font-bold hover:text-[#d17582] ml-1 transition-colors"
          >
            로그인하기
          </Link>
        </div>
      </div>
    </div>
  );
}
