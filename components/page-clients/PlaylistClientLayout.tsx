'use client';

import { useState, useRef, useEffect } from 'react';
import YouTube from 'react-youtube';
import Image from 'next/image';
import VideoDetails from '@/components/playlist/VideoDetails';
import LessonList from '@/components/playlist/LessonList';
import VideoHeader from '@/components/playlist/VideoHeader';
import { PrimaryVideo, SupplementaryVideo } from '@/lib/types';

interface PlaylistClientLayoutProps {
  primaryVideos: PrimaryVideo[];
  supplementaryVideos: SupplementaryVideo[];
}

// Type guard to check if a video is a PrimaryVideo
const isPrimaryVideo = (video: any): video is PrimaryVideo => {
  return 'highlights' in video && Array.isArray(video.highlights);
};

// Card component for Supplementary Videos on Desktop
const SupplementaryVideoCard = ({ video, isSelected, onSelect }: { video: SupplementaryVideo, isSelected: boolean, onSelect: () => void }) => {
  const baseStyle = "rounded-lg cursor-pointer transition-all duration-200 w-full text-left overflow-hidden";
  const selectedStyle = "ring-4 ring-indigo-500 ring-offset-2 shadow-xl bg-indigo-50 scale-[1.02] z-10";
  const unselectedStyle = "bg-white shadow-md hover:shadow-lg border border-gray-100";
  const thumbnailUrl = `https://img.youtube.com/vi/${video.video_id}/mqdefault.jpg`;

  return (
    <div onClick={onSelect} className={`${baseStyle} ${isSelected ? selectedStyle : unselectedStyle} ${isSelected ? 'ring-offset-2' : ''}`}>
      <div className="relative w-full aspect-video bg-gray-200">
        <img src={thumbnailUrl} alt={video.title} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <div className={`font-bold ${isSelected ? 'text-indigo-700' : 'text-gray-800'}`}>{video.title}</div>
        <div className="text-sm mt-1 text-gray-600">{video.perspective}</div>
      </div>
    </div>
  );
};


export default function PlaylistClientLayout({ primaryVideos, supplementaryVideos }: PlaylistClientLayoutProps) {
  const [selectedVideo, setSelectedVideo] = useState<PrimaryVideo | SupplementaryVideo>(primaryVideos[0]);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState<number>(-1);
  const [isDetailsVisibleForMobile, setIsDetailsVisibleForMobile] = useState(true);
  const playerRef = useRef<any>(null);
  const detailsRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);

  const handleSelectVideo = (video: PrimaryVideo | SupplementaryVideo) => {
    setSelectedVideo(video);
    setActiveHighlightIndex(-1); // Reset on new video selection
    if (!isDetailsVisibleForMobile) {
      setIsDetailsVisibleForMobile(true);
    }
    // Scroll to details on mobile only when a primary video is selected
    if (isPrimaryVideo(video) && detailsRef.current && window.innerWidth < 1024) {
      setTimeout(() => {
        if (detailsRef.current && videoContainerRef.current) {
          const videoHeight = videoContainerRef.current.offsetHeight;
          const targetPosition = detailsRef.current.getBoundingClientRect().top + window.scrollY - videoHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Effect to track video progress and set active highlight
  useEffect(() => {
    const interval = setInterval(() => {
      if (playerRef.current && playerRef.current.getPlayerState() === 1 && isPrimaryVideo(selectedVideo)) {
        const currentTime = playerRef.current.getCurrentTime();
        const highlights = selectedVideo.highlights;
        
        let newActiveIndex = -1;
        for (let i = highlights.length - 1; i >= 0; i--) {
          if (currentTime >= highlights[i].start_seconds) {
            newActiveIndex = i;
            break;
          }
        }

        if (newActiveIndex !== activeHighlightIndex) {
          setActiveHighlightIndex(newActiveIndex);
        }
      }
    }, 500); // Check every 500ms

    return () => clearInterval(interval);
  }, [selectedVideo, activeHighlightIndex]);


  // --- YouTube Player Logic ---
  const onPlayerReady = (event: any) => {
    playerRef.current = event.target;
  };

  const handleHighlightClick = (seconds: number) => {
    if (playerRef.current) {
      playerRef.current.seekTo(seconds, true);
      playerRef.current.playVideo();
    }
  };
  
  const videoOptions = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
      modestbranding: 1,
      rel: 0,
    },
  };
  // --- End Player Logic ---

  // --- Decomposed UI parts for responsive layout ---

  const videoHeader = selectedVideo && (
    <VideoHeader selectedVideo={selectedVideo} />
  );

  const videoDetails = selectedVideo && (
    <div ref={detailsRef} className={isDetailsVisibleForMobile ? 'block' : 'hidden'}>
      <VideoDetails 
        selectedVideo={selectedVideo} 
        onHighlightClick={handleHighlightClick}
        activeHighlightIndex={activeHighlightIndex}
      />
    </div>
  );

  const lessonList = (
    <LessonList
      primaryVideos={primaryVideos}
      supplementaryVideos={supplementaryVideos}
      selectedVideo={selectedVideo}
      onSelectVideo={handleSelectVideo}
    />
  );
  
  const moreLessonsDesktop = supplementaryVideos.length > 0 && (
    <div className="mt-16 hidden lg:block">
      <h3 className="text-xl font-semibold mb-6 border-b pb-3">Moreレッスン</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {supplementaryVideos.map((video) => (
          <SupplementaryVideoCard
            key={video.video_id}
            video={video}
            isSelected={selectedVideo.video_id === video.video_id}
            onSelect={() => handleSelectVideo(video)}
          />
        ))}
      </div>
    </div>
  );

  return (
    <div>
      {/* --- Video Player (Full-width, sticky on desktop) --- */}
      <div ref={videoContainerRef} className="sticky top-0 z-50 bg-white lg:sticky lg:top-16 shadow-md lg:shadow-none">
        {selectedVideo && (
          <div className="video-player-container aspect-video rounded-lg overflow-hidden shadow-2xl bg-white">
            <YouTube
              videoId={selectedVideo.video_id}
              opts={videoOptions}
              onReady={onPlayerReady}
              className="w-full h-full"
            />
          </div>
        )}
      </div>

      {/* --- Below the video --- */}
      <div className="mt-8">
        {/* VideoHeader is always full-width, right below the video */}
        {videoHeader}

        {/* This grid contains the main content below the header */}
        <div className="lg:grid lg:grid-cols-3 lg:gap-x-12 mt-8">
          
          {/* --- Main Content (Details) --- */}
          <div className="lg:col-span-2">
            {videoDetails}
          </div>

          {/* --- Sidebar (Lesson List) --- */}
          <div className="mt-12 lg:mt-0 lg:col-span-1">
            {lessonList}
          </div>
        </div>
        
        {/* --- More Lessons (Full width at bottom) --- */}
        <div className="mt-16">
          {moreLessonsDesktop}
        </div>
      </div>
    </div>
  );
}
