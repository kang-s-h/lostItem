import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [query, setQuery] = useState<string>('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    navigate(`/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="space-y-16 py-8 animate-fade-in-up">
      <section className="text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
            무엇을 <span className="text-blue-600">분실</span>하셨나요?
          </h2>
          <p className="text-slate-500 text-lg">
            AI가 사진 한 장, 문장 한 줄로 찾아드립니다.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="relative max-w-2xl mx-auto group"
        >
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-2xl">
            🤖
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="예: 천안역에서 잃어버린 검정 지갑"
            className="w-full pl-14 pr-16 py-5 rounded-2xl border-2 border-slate-200 focus:border-blue-500 outline-none text-lg shadow-xl transition-all"
          />
          <button
            type="button"
            className="absolute right-3 top-3 bottom-3 aspect-square bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-600 rounded-xl flex items-center justify-center transition-all"
          >
            📷
          </button>
        </form>
      </section>

      <section className="space-y-4">
        <h3 className="text-xl font-bold text-slate-800">최근 올라온 분실물</h3>
        <div className="p-10 text-center bg-slate-100 rounded-2xl text-slate-400">
          최근 게시물 리스트 영역 (API 연동 예정)
        </div>
      </section>
    </div>
  );
}

export default Home;
