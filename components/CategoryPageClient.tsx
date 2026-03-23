"use client";

import { Breadcrumbs } from '@/components/Breadcrumbs';
import { getYouTubeThumbnailUrl } from '@/lib/youtubeUtils';
import { Category } from '@/lib/types';
import { Trophy, Zap } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

interface CategoryPageClientProps {
  category: Category;
}

export const CategoryPageClient = ({ category }: CategoryPageClientProps) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumbs items={[{ label: category.mode }, { label: category.title, active: true }]} />
      
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <div 
            className="p-3 rounded-2xl text-white shadow-lg shadow-indigo-200"
            style={{ backgroundColor: category.color_code || '#4f46e5' }} // indigo-600
          >
            <Trophy size={32} />
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter">
            {category.title}
          </h1>
        </div>
        <p className="text-lg text-gray-600 max-w-3xl leading-relaxed border-l-4 border-indigo-100 pl-6">
          {category.description}
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10">
        {category.themes.map((theme) => {
          // TODO: 共通の型定義(Theme)に thumbnailVideoId を追加することを推奨します
          const themeWithThumb = theme as typeof theme & { thumbnailVideoId?: string };
          const thumbnailUrl = themeWithThumb.thumbnailVideoId
            ? getYouTubeThumbnailUrl(themeWithThumb.thumbnailVideoId, 'hqdefault')
            : null;

          return (
            <Link key={theme.id} href={`/theme/${theme.id}`} className="block h-full">
              <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 hover:z-10 transition-all duration-500 cursor-pointer h-full flex flex-col">
                <div className="aspect-video bg-gray-200 relative overflow-hidden flex-shrink-0">
                  {thumbnailUrl ? (
                    <img src={thumbnailUrl} alt={theme.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                      <Zap className="text-indigo-400 opacity-50" size={48} />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <div className="p-6 flex-grow">
                  <div className="inline-block px-2.5 py-1 rounded-md bg-indigo-50 text-[10px] font-bold text-indigo-600 mb-3 uppercase tracking-wider border border-indigo-100">{theme.catchphrase}</div>
                  <h3 className="text-xl font-black text-gray-900 group-hover:text-indigo-600 transition-colors mb-2 leading-tight italic">{theme.title}</h3>
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{theme.description}</p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};