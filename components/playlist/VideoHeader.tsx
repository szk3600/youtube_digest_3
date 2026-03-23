'use client';

import { PrimaryVideo, SupplementaryVideo } from '@/lib/types';

interface VideoHeaderProps {
  selectedVideo: PrimaryVideo | SupplementaryVideo;
}

// Type guard to check if a video is a PrimaryVideo
const isPrimaryVideo = (video: any): video is PrimaryVideo => {
  return 'short_copy' in video;
};

export default function VideoHeader({ selectedVideo }: VideoHeaderProps) {
  if (!selectedVideo) {
    return null;
  }
  
  const videoIsPrimary = isPrimaryVideo(selectedVideo);

  return (
    <div className="prose max-w-none">
      <h2 className="text-2xl font-bold">{selectedVideo.title}</h2>
      {videoIsPrimary && <p className="text-gray-600">{selectedVideo.short_copy}</p>}
    </div>
  );
}
