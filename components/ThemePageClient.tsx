"use client";

import { VideoCard } from '@/components/VideoCard';
import { Category, Theme } from '@/lib/types';
import { ChevronLeft, Target, PlayCircle } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface ThemePageClientProps {
  category: Category;
  theme: Theme;
  disableVideoClick?: boolean;
}

export const ThemePageClient = ({ category, theme, disableVideoClick = false }: ThemePageClientProps) => {
  // グループ情報から表示すべきタイトルと説明を決定する
  const getDynamicContent = () => {
    // 最初のグループのタイトルからレベルを判定 (例: "100切り層" -> "u100")
    const firstGroupTitle = theme.groups?.[0]?.title || '';
    const levelMatch = firstGroupTitle.match(/(\d+)/);
    const level = levelMatch ? `u${levelMatch[1]}` : null;

    let displayTitle = theme.title;
    let displayDescription = theme.description;

    if (level) {
      // `as keyof Theme` を使って型安全にプロパティにアクセス
      displayTitle = theme[(`title_${level}`) as keyof Theme] as string || theme.title;
      displayDescription = theme[(`description_${level}`) as keyof Theme] as string || theme.description;
    }

    return { displayTitle, displayDescription };
  };

  const { displayTitle, displayDescription } = getDynamicContent();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-gradient-to-r from-indigo-900 to-purple-900" />
        <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24">
          <Link href={`/${category.mode}/${category.id}`} className="flex items-center text-gray-400 hover:text-white mb-10 text-sm font-bold transition-all">
            <ChevronLeft size={20} className="mr-2" /> カテゴリー一覧へ
          </Link>
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 text-[11px] font-black uppercase tracking-widest mb-6">
              <Target size={14} /> {category.title}
            </div>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-none tracking-tighter italic">
              {displayTitle}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-medium max-w-2xl">
              {displayDescription}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 -mt-12 relative z-10">
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-16 border border-gray-100">
          {theme.groups && theme.groups.length > 0 ? (
            theme.groups.map((group) => (
              <section key={group.id} className="mb-20 last:mb-0">
                <div className="mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 flex items-center justify-center bg-slate-100 rounded-2xl text-slate-900 font-black shadow-inner">
                      {group.title.charAt(0)}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-black text-slate-900 uppercase tracking-tighter">
                      {group.title}
                    </h2>
                  </div>
                  {group.description && (
                    <p className="mt-4 text-gray-600 text-lg leading-relaxed pl-16 max-w-4xl">
                      {group.description}
                    </p>
                  )}
                </div>
                
                <div className="space-y-12">
                  {group.playlists.map((playlist) => (
                    <Link key={playlist.id} href={`/playlist/${playlist.id}`} className="block group/playlist cursor-pointer">
                      <h3 className="text-lg font-black text-gray-800 flex items-center gap-2 mb-4 group-hover/playlist:text-indigo-600 transition-colors">
                        <div className="w-1.5 h-6 bg-indigo-600 rounded-full" />
                        <span className="border-b-2 border-transparent group-hover/playlist:border-indigo-600 transition-all">{playlist.title}</span>
                        <PlayCircle className="w-7 h-7 text-red-600 group-hover/playlist:scale-110 transition-transform" />
                      </h3>
                      {playlist.lead_text && (
                        <p className="text-sm text-gray-600 mb-6 leading-relaxed max-w-3xl">
                          {playlist.lead_text}
                        </p>
                      )}
                      <div className="flex gap-5 overflow-x-auto pb-6 snap-x no-scrollbar">
                        {playlist.primary_videos.map((video) => (<VideoCard key={video.video_id} video={video} disableClick={disableVideoClick} />))}
                        {playlist.supplementary_videos.map((video) => (<VideoCard key={video.video_id} video={video} disableClick={disableVideoClick} />))}
                        <div className="flex-shrink-0 w-8" />
                      </div>
                    </Link>
                  ))}
                </div>
                
              </section>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500">現在、このテーマに紐づくコンテンツはありません。</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};