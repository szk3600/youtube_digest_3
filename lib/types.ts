/**
 * アプリケーション全体で使用するデータ構造の定義
 */

export interface Video {
  id: string;
  video_id: string;
  title: string;
  duration?: string;
  channel?: string;
}

export interface Playlist {
  id: string;
  title: string;
  primary_videos: Video[];
  supplementary_videos: Video[];
}

export interface Group {
  id: string;
  title: string; // 例: "100切り層", "90切り層"
  playlists: Playlist[];
}

export interface Theme {
  id: string;
  category_id: string;
  title: string;
  catchphrase: string;
  description: string;
  thumbnailUrl?: string;
  groups: Group[];
  title_u100?: string;
  description_u100?: string;
  title_u90?: string;
  description_u90?: string;
  title_u80?: string;
  description_u80?: string;
}

export interface Category {
  id:string;
  title: string;
  mode: string;
  description: string;
  themes: Theme[];
  color_code?: string;
  color_name?: string;
}

// --- Playlist Page Types ---

export interface Highlight {
  type: string;
  title: string;
  start_seconds: number;
  text: string;
}

export interface PrimaryVideo {
  video_id: string;
  title: string;
  short_copy: string;
  start_seconds: number;
  highlights: Highlight[];
  keywords: string[];
  action_steps: string[];
}

export interface SupplementaryVideo {
  video_id: string;
  title: string;
  perspective: string;
  keywords: string[];
}