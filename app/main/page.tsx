"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

// 아이템 데이터 (사용자가 올린 파일명과 확장자 대소문자 그대로 반영)
const roomItemsData = {
  상의: [
    { src: "/img/검정반팔티.png", alt: "Black T-shirt" },
    { src: "/img/빨간반팔티.png", alt: "Red T-shirt" },
  ],
  하의: [
    { src: "/img/바지1.PNG", alt: "Pants 1" },
    { src: "/img/바지2.PNG", alt: "Pants 2" },
  ],
  신발: [
    { src: "/img/신발1.PNG", alt: "Shoes 1" },
    { src: "/img/신발2.PNG", alt: "Shoes 2" },
  ],
  아우터: [
    { src: "/img/아우터1.PNG", alt: "Outer 1" },
    { src: "/img/아우터2.PNG", alt: "Outer 2" },
  ],
};

export default function MainPage() {
  const pathname = usePathname();
  const [weather, setWeather] = useState("로딩중...");
  const [activeTab, setActiveTab] = useState("상의");

  useEffect(() => {
    const timer = setTimeout(() => {
      setWeather("☀️ 22°C");
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    // h-screen과 overflow-hidden으로 전체 화면에서 스크롤이 절대 안 생기게 막음
    <div className="flex flex-col h-screen bg-white font-sans text-gray-800 overflow-hidden">
      {/* 1. 상단 헤더 영역 */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-gray-200 bg-[#fae8eb] flex-shrink-0 z-50">
        <div className="flex items-center gap-6">
          <Link href="/main" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-8 h-8 rounded-md"
              onError={(e) =>
                (e.currentTarget.src =
                  "https://via.placeholder.com/32/f1a9b3/ffffff?text=C")
              }
            />
            <span className="text-xl font-bold">CustomiMe</span>
          </Link>
          <nav className="flex gap-4 text-sm font-semibold">
            {["Community", "MYROOM", "MYINFO"].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase()}`}
                className={`transition-colors ${pathname === `/${label.toLowerCase()}` ? "text-black" : "text-gray-400 hover:text-gray-700"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold">
          <span>{weather}</span>
          <span className="bg-white px-3 py-1.5 rounded-full shadow-sm text-gray-600">
            🪙 Credits: 12,000
          </span>
          <Link
            href="/fitting"
            className="bg-black text-white px-4 py-1.5 rounded-full hover:bg-gray-800 transition-colors"
          >
            AI Consulting
          </Link>
          <div className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
            <svg
              className="w-5 h-5 text-gray-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </header>

      {/* 2. 메인 콘텐츠 영역 */}
      <main className="flex flex-1 overflow-hidden">
        {/* [좌측] 아치형 메인 뷰어 - 가로 400px의 절반인 200px을 rounded-t에 주어 완벽한 아치형 구현 */}
        <section className="flex-[2] bg-[#fdf2f4] flex items-center justify-center p-6 min-h-0">
          <div className="relative w-[400px] h-[520px] bg-[#d9d9d9] rounded-t-[200px] rounded-b-2xl shadow-md overflow-hidden flex-shrink-0">
            <img
              src="/img/대표모델.png"
              alt="Main Avatar"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </section>

        {/* [우측] 사이드바 영역 */}
        <section className="flex-1 w-[400px] border-l border-gray-200 flex flex-col bg-white overflow-hidden">
          {/* 상단: MY ROOM */}
          <div className="p-5 border-b border-gray-200 flex flex-col flex-shrink-0">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h3 className="font-bold text-sm mb-2">MY ROOM</h3>
                <div className="flex gap-3 text-xs text-gray-500 font-semibold">
                  {["상의", "하의", "신발", "아우터"].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`transition-colors pb-1 ${activeTab === tab ? "text-black border-b-2 border-black" : "hover:text-black"}`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <span className="text-xs text-gray-400 font-semibold cursor-pointer">
                더보기 &gt;
              </span>
            </div>

            <div className="flex gap-3">
              {roomItemsData[activeTab]?.map((item, index) => (
                <div
                  key={index}
                  className="flex-1 h-[180px] bg-[#f9f9f9] rounded-xl border border-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-contain p-3"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 하단: Community (스크롤 가능 영역) */}
          <div className="p-5 flex-1 overflow-y-auto scrollbar-hide">
            <div className="flex justify-between items-end mb-4">
              <h3 className="font-bold text-sm">Community</h3>
              <span className="text-xs text-gray-400 font-semibold cursor-pointer">
                더보기 &gt;
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <div
                  key={num}
                  className="aspect-square bg-[#f0f0f0] rounded-xl overflow-hidden shadow-sm hover:opacity-80 transition-opacity"
                >
                  <img
                    src={`/img/모델${num}.png`}
                    alt={`Model ${num}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 3. 하단 푸터 */}
      <footer className="h-8 bg-[#f1a9b3] flex-shrink-0"></footer>
    </div>
  );
}
