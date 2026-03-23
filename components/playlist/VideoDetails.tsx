'use client';

import { PrimaryVideo, SupplementaryVideo } from '@/lib/types';

interface VideoDetailsProps {
  selectedVideo: PrimaryVideo | SupplementaryVideo;
  onHighlightClick: (seconds: number) => void;
  activeHighlightIndex?: number;
}

// Type guard to check if a video is a PrimaryVideo
const isPrimaryVideo = (video: any): video is PrimaryVideo => {
  return 'highlights' in video && 'action_steps' in video;
};

// A mapping from highlight type to emoji and color
const highlightStyles: { [key: string]: { emoji: string; color: string; hover: string } } = {
  "理論": { emoji: "💡", color: "bg-blue-100 text-blue-800", hover: "hover:bg-blue-200" },
  "ドリル": { emoji: "🏌️", color: "bg-green-100 text-green-800", hover: "hover:bg-green-200" },
  "注意点": { emoji: "⚠️", color: "bg-yellow-100 text-yellow-800", hover: "hover:bg-yellow-200" },
  "NG動作": { emoji: "❌", color: "bg-red-100 text-red-800", hover: "hover:bg-red-200" },
  "核心": { emoji: "🎯", color: "bg-purple-100 text-purple-800", hover: "hover:bg-purple-200" },
};

export default function VideoDetails({ selectedVideo, onHighlightClick, activeHighlightIndex = -1 }: VideoDetailsProps) {
  if (!selectedVideo) {
    return null; // Or some placeholder
  }
  
  const videoIsPrimary = isPrimaryVideo(selectedVideo);

  return (
    <div className="space-y-10 pt-8 lg:pt-0">
      {/* Highlights Section (Conditional) */}
      {videoIsPrimary && (
        <div>
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">学習ハイライト</h3>
          <div className="space-y-4">
            {selectedVideo.highlights.map((h, index) => {
              const style = highlightStyles[h.type] || { emoji: "📌", color: "bg-gray-100 text-gray-800", hover: "hover:bg-gray-200" };
              const isActive = index === activeHighlightIndex;
              const activeClass = isActive ? 'active-highlight' : '';

              return (
                <div 
                  key={index} 
                  className={`p-4 rounded-lg transition-all duration-300 cursor-pointer ${style.color} ${style.hover} ${activeClass}`}
                  onClick={() => onHighlightClick(h.start_seconds)}
                >
                  <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                    <span className="text-xl">{style.emoji}</span>
                    <span>{h.type}: {h.title} ({(new Date(h.start_seconds * 1000)).toISOString().substr(14, 5)})</span>
                  </h4>
                  <p className="ml-8">{h.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Steps Section (Conditional) */}
      {videoIsPrimary && (
        <div>
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">練習へのアクションステップ</h3>
          <ul className="list-disc list-outside space-y-2 pl-6 prose">
            {selectedVideo.action_steps.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Keywords Section */}
      {selectedVideo.keywords && selectedVideo.keywords.length > 0 && (
        <div>
          <h3 className="text-xl font-semibold mb-4 border-b pb-2">関連キーワード</h3>
          <div className="flex flex-wrap gap-2">
            {selectedVideo.keywords.map((keyword, index) => (
              <span key={index} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
