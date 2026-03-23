/**
 * YouTubeの動画IDから各種URLを生成するためのユーティリティ関数群
 */

export type YouTubeThumbnailQuality =
  | 'default'    // 120x90
  | 'mqdefault'  // 320x180 (Medium)
  | 'hqdefault'  // 480x360 (High)
  | 'sddefault'  // 640x480 (Standard Definition)
  | 'maxresdefault'; // 1280x720 (Maximum Resolution)

/**
 * YouTubeの動画再生ページURLを生成する
 * @param videoId YouTube動画ID
 * @returns watch URL
 */
export const getYouTubeWatchUrl = (videoId: string): string => {
  return `https://www.youtube.com/watch?v=${videoId}`;
};

/**
 * YouTubeの埋め込み（iframe用）URLを生成する
 * @param videoId YouTube動画ID
 * @param params 追加のクエリパラメータ（autoplay, rel, muteなど）
 * @returns embed URL
 */
export const getYouTubeEmbedUrl = (
  videoId: string,
  params: Record<string, string | number | boolean> = {}
): string => {
  const query = new URLSearchParams(
    Object.entries(params).map(([key, val]) => [key, String(val)])
  ).toString();
  
  return `https://www.youtube.com/embed/${videoId}${query ? `?${query}` : ''}`;
};

/**
 * YouTubeのサムネイル画像URLを生成する
 * @param videoId YouTube動画ID
 * @param quality 画像の品質
 * @returns thumbnail image URL
 */
export const getYouTubeThumbnailUrl = (
  videoId: string,
  quality: YouTubeThumbnailQuality = 'mqdefault' // mqdefault (320x180) をデフォルトに設定
): string => {
  return `https://i.ytimg.com/vi/${videoId}/${quality}.jpg`;
};

/**
 * YouTubeショート動画用のURLを生成する
 * @param videoId YouTube動画ID
 * @returns shorts URL
 */
export const getYouTubeShortsUrl = (videoId: string): string => {
  return `https://www.youtube.com/shorts/${videoId}`;
};