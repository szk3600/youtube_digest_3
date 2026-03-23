"use client";

import { Video } from '@/lib/types';
import { getYouTubeThumbnailUrl } from '@/lib/youtubeUtils';
import { Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';

interface VideoCardProps {
  video: Video;
  disableClick?: boolean;
  isActive?: boolean;
}

// 画像がない場合に表示するダミー画像のURL
const FALLBACK_IMAGE_URL = 'https://placehold.co/640x360/e2e8f0/64748b?text=No+Thumbnail';

export const VideoCard = ({ video, disableClick = false, isActive = false }: VideoCardProps) => {
  const [thumbnailUrl, setThumbnailUrl] = useState(getYouTubeThumbnailUrl(video.video_id, 'mqdefault'));

  useEffect(() => {
    setThumbnailUrl(getYouTubeThumbnailUrl(video.video_id, 'mqdefault'));
  }, [video.video_id]);

  const content = (
    <>
      <div className="group relative aspect-video rounded-xl overflow-hidden bg-gray-900 shadow-lg mb-3">
        <Image
          src={thumbnailUrl} 
          alt={video.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          unoptimized
          onError={() => setThumbnailUrl(FALLBACK_IMAGE_URL)}
        />
        {!disableClick && (
          <div className="absolute inset-0 flex items-center justify-center opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity bg-black/20 md:bg-black/50 duration-300">
            <div className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center text-white shadow-xl transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <Play fill="white" size={28} />
            </div>
          </div>
        )}
        {video.duration && (
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-2 py-0.5 rounded font-bold">
            {video.duration}
          </div>
        )}
      </div>
      <div className="px-1">
        <h4 className="text-sm font-bold text-gray-800 line-clamp-2 leading-snug group-hover:text-indigo-600 transition-colors mb-1">
          {video.title}
        </h4>
        <p className="text-[11px] text-gray-500 font-medium">{video.channel}</p>
      </div>
    </>
  );

  const baseClassName = "flex-shrink-0 w-[260px] md:w-[320px] snap-start block transition-all duration-300 rounded-xl";
  const className = `${baseClassName} ${isActive ? 'ring-4 ring-indigo-500 ring-offset-2 scale-[1.02] z-10' : ''}`;

  if (disableClick) {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link href={`/video/${video.video_id}`} className={className}>
      {content}
    </Link>
  );
};