import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import type { LostItem } from '@/types';

// fetch랑 리액트 쿼리 부분은 나중에 따로 폴더 파서 분리할 예정
function mockFetchLostItems(query: string): Promise<LostItem[]> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockData: LostItem[] = [
        {
          id: 1,
          title: '검정 지갑 (프라다 추정)',
          similarity: 98,
          location: '천안역 2번 출구',
          date: '방금 전',
          tags: ['지갑', '검정', '가죽'],
        },
        {
          id: 2,
          title: '남성용 반지갑',
          similarity: 85,
          location: '두정동 먹자골목',
          date: '3시간 전',
          tags: ['지갑', '검정'],
        },
      ];
      resolve(mockData);
    }, 2000);
  });
}

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const {
    data: results = [],
    isLoading,
    isFetching,
    isError,
    error,
  } = useQuery({
    queryKey: ['lost-items', query],
    queryFn: () => mockFetchLostItems(query),
    enabled: !!query,
    staleTime: 30_000,
  });

  if (!query) {
    return <div className="py-10 text-center">검색어를 입력해줘</div>;
  }

  if (isLoading) {
    return (
      <div className="py-10 text-center space-y-4">
        <div className="animate-bounce text-4xl">🔎</div>
        <h2 className="text-xl font-bold">"{query}" 분석 중...</h2>
        <div className="max-w-md mx-auto space-y-3 mt-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 bg-slate-100 rounded-xl animate-pulse"
            />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="py-10 text-center text-red-600">
        에러 발생: {error instanceof Error ? error.message : 'Unknown error'}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">
        "{query}" 검색 결과{' '}
        <span className="text-blue-600">{results.length}건</span>
        {isFetching && (
          <span className="ml-2 text-xs text-slate-400">업데이트 중...</span>
        )}
      </h2>

      <div className="space-y-4">
        {results.map((item) => (
          <div
            key={item.id}
            className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all cursor-pointer"
          >
            <div className="w-24 h-24 bg-slate-200 rounded-lg flex-shrink-0 relative overflow-hidden">
              <div className="absolute inset-0 bg-slate-300 flex items-center justify-center text-xs text-slate-500">
                이미지
              </div>
              <div className="absolute inset-0 backdrop-blur-sm bg-white/30" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`px-2 py-0.5 rounded text-xs font-bold ${
                    item.similarity >= 90
                      ? 'bg-blue-100 text-blue-700'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {item.similarity}% 일치
                </span>
                <span className="text-xs text-slate-400">{item.date}</span>
              </div>

              <h3 className="font-bold text-lg text-slate-800">{item.title}</h3>
              <p className="text-slate-500 text-sm mb-2">{item.location}</p>

              <div className="flex gap-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] px-1.5 py-0.5 bg-slate-50 border border-slate-100 rounded text-slate-400"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;
