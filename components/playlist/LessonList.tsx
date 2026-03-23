import { PrimaryVideo, SupplementaryVideo } from '@/lib/types';
import { Play } from 'lucide-react';
import { useState, MouseEvent } from 'react';

interface LessonListProps {
  primaryVideos: PrimaryVideo[];
  supplementaryVideos: SupplementaryVideo[];
  selectedVideo: PrimaryVideo | SupplementaryVideo;
  onSelectVideo: (video: PrimaryVideo | SupplementaryVideo) => void;
}

const LessonItem = ({ video, isSelected, onSelect }: { video: PrimaryVideo | SupplementaryVideo, isSelected: boolean, onSelect: () => void }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const baseStyle = "rounded-lg cursor-pointer transition-all duration-200 w-full text-left";
  const selectedStyle = "ring-4 ring-indigo-500 ring-offset-2 bg-indigo-50 shadow-xl scale-[1.02] z-10";
  const unselectedStyle = "bg-white hover:bg-gray-50 hover:shadow-md border border-gray-100";
  const thumbnailUrl = `https://img.youtube.com/vi/${video.video_id}/mqdefault.jpg`;

  const handleToggleExpand = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <div onClick={onSelect} className={`${baseStyle} ${isSelected ? selectedStyle : unselectedStyle} overflow-hidden flex flex-col`}>
      <div className="relative w-full aspect-video flex-shrink-0 bg-gray-200">
        <img
          src={thumbnailUrl} 
          alt={video.title} 
          className="w-full h-full object-cover"
        />
        {isSelected && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg animate-pulse">
              <Play size={20} fill="currentColor" />
            </div>
          </div>
        )}
      </div>
      <div className="p-4 flex-grow">
        <div className={`font-bold leading-tight ${isSelected ? 'text-indigo-900' : 'text-gray-800'}`}>{video.title}</div>
        {'perspective' in video && (
          <div className="mt-2">
            <p className={`text-sm ${isSelected ? 'text-indigo-700' : 'text-gray-600'} ${!isExpanded ? 'line-clamp-2' : ''}`}>
              {video.perspective}
            </p>
            <button
              onClick={handleToggleExpand}
              className={`text-xs mt-1 font-bold ${isSelected ? 'text-indigo-600 hover:text-indigo-800' : 'text-indigo-500 hover:text-indigo-700'}`}
            >
              {isExpanded ? '閉じる' : 'もっと見る'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};


export default function LessonList({
  primaryVideos,
  supplementaryVideos,
  selectedVideo,
  onSelectVideo,
}: LessonListProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">レッスン</h3>
        <div className="space-y-4 px-1 py-2">
          {primaryVideos.map((video) => (
            <LessonItem
              key={video.video_id}
              video={video}
              isSelected={selectedVideo.video_id === video.video_id}
              onSelect={() => onSelectVideo(video)}
            />
          ))}
        </div>
      </div>
      
      {supplementaryVideos.length > 0 && (
        <div className="lg:hidden">
          <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Moreレッスン</h3>
          <div className="space-y-3">
            {supplementaryVideos.map((video) => (
              <LessonItem
                key={video.video_id}
                video={video}
                isSelected={selectedVideo.video_id === video.video_id}
                onSelect={() => onSelectVideo(video)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
