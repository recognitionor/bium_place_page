'use client';

import { useEffect, useState } from 'react';
import { callSupabaseRpc } from '@/lib/supabase/client';
import type { CommunityPage } from '@/lib/supabase/types';

type FeedMode = 'angel' | 'devil';

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ko-KR', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export default function CommunityPreview() {
  const [mode, setMode] = useState<FeedMode>('angel');
  const [data, setData] = useState<CommunityPage | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    callSupabaseRpc<CommunityPage>(
      'beum_board_list',
      {
        p_page: 0,
        p_size: 6,
        p_is_devil: mode === 'devil',
      },
      controller.signal,
    )
      .then(setData)
      .catch((reason: unknown) => {
        if (!(reason instanceof DOMException && reason.name === 'AbortError')) {
          setError(true);
        }
      });

    return () => controller.abort();
  }, [mode]);

  const selectMode = (nextMode: FeedMode) => {
    if (nextMode === mode) return;
    setData(null);
    setError(false);
    setMode(nextMode);
  };

  return (
    <section id="community" className="py-24 bg-(--color-bium-bg) border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-(--color-bium-green) mb-3">
              LIVE COMMUNITY
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
              지금 비워내는 이야기
            </h2>
            <p className="text-(--color-bium-text-muted)">
              앱과 동일한 Supabase 데이터를 웹에서 직접 불러옵니다.
            </p>
          </div>

          <div className="inline-flex self-start rounded-2xl bg-white/5 border border-white/10 p-1">
            {(['angel', 'devil'] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => selectMode(item)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  mode === item
                    ? 'bg-(--color-bium-green) text-(--color-bium-bg)'
                    : 'text-(--color-bium-text-muted) hover:text-white'
                }`}
              >
                {item === 'angel' ? '위로가 필요해요' : '욕해주세요'}
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <div className="rounded-3xl border border-red-400/20 bg-red-400/5 p-8 text-center text-red-200">
            커뮤니티를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.
          </div>
        ) : !data ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="커뮤니티 불러오는 중">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-56 rounded-3xl bg-white/5 animate-pulse" />
            ))}
          </div>
        ) : data.boardList.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-(--color-bium-text-muted)">
            아직 등록된 이야기가 없습니다.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.boardList.map((board) => (
              <article
                key={board.id}
                className="min-h-56 p-6 rounded-3xl bg-(--color-bium-surface) border border-white/5 hover:border-(--color-bium-green)/40 transition-colors flex flex-col"
              >
                <div className="flex items-center justify-between gap-4 mb-5 text-xs">
                  <span className="px-3 py-1.5 rounded-full bg-(--color-bium-green)/10 text-(--color-bium-green) font-semibold">
                    {board.categoryName}
                  </span>
                  <time className="text-(--color-bium-text-muted)" dateTime={board.createTime}>
                    {formatDate(board.createTime)}
                  </time>
                </div>
                <h3 className="text-xl font-bold text-white line-clamp-2 mb-3">
                  {board.title}
                </h3>
                <p className="text-sm leading-6 text-(--color-bium-text-muted) line-clamp-2 mb-6">
                  {board.content}
                </p>
                <div className="mt-auto flex items-center justify-between text-xs text-(--color-bium-text-muted)">
                  <span>{board.writer}</span>
                  <span>공감 {board.likeCount} · 댓글 {board.replyCount}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
