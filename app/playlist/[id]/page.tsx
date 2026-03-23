import { getPrivateJson, getAllIdsByType } from '@/lib/storageService';
import { getStoragePath } from '@/lib/storageUtils';
import PlaylistClientLayout from '@/components/page-clients/PlaylistClientLayout';
import '@/lib/playlist.css';

// --- 型定義 ---

interface Highlight {
  type: string; // "NG動作", "理論", "ドリル", "注意点", "核心" など
  title: string;
  start_seconds: number;
  text: string;
}

interface PrimaryVideo {
  video_id: string;
  title: string;
  short_copy: string;
  start_seconds: number;
  highlights: Highlight[];
  keywords: string[];
  action_steps: string[];
}

interface SupplementaryVideo {
  video_id: string;
  title: string;
  perspective: string;
  keywords: string[];
}

interface PlaylistData {
  playlist_id: string;
  theme_name: string;
  playlist_name: string;
  lead_text: string;
  primary_videos: PrimaryVideo[];
  supplementary_videos: SupplementaryVideo[];
}

// --- SSG パラメータ生成 ---

export async function generateStaticParams() {
  const playlistIds = await getAllIdsByType('playlist');
  return playlistIds.map((id) => ({ id }));
}



// --- メインコンポーネント: App (PlaylistPage) ---

export default async function App({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log(`[playlist page] params.id=${id}`);
  const playlistPath = getStoragePath(id, 'playlist');
  console.log(`[playlist page] loading playlist path=${playlistPath}`);
  const playlist = await getPrivateJson<PlaylistData>(playlistPath);

  if (!playlist) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">プレイリストが見つかりませんでした。</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-100">
      {/* 1. ヘッダーエリア */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600 font-bold">
            <span className="text-blue-600">▶</span>
            <span>{playlist.theme_name}</span>
          </div>
          <button className="text-sm font-medium text-gray-500 hover:text-gray-800 transition-colors">
            一覧に戻る
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* リードセクション */}
        <section className="mb-16 text-center lg:text-left">
          <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
            {playlist.playlist_name}
          </h1>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl">
            {playlist.lead_text}
          </p>
        </section>

        {/* --- 2カラムレイアウトコンテナ --- */}
        <PlaylistClientLayout 
          primaryVideos={playlist.primary_videos} 
          supplementaryVideos={playlist.supplementary_videos} 
        />
      </main>

      {/* フッター */}
      <footer className="bg-gray-900 text-gray-400 py-20 px-6 text-center mt-20">
        <div className="space-y-4">
          <p className="text-sm">
            © 2024 ゴルフキュレーションサイト. 全ての動画引用はYouTube規約に基づいています。
          </p>
          <div className="text-sm">
            <a href="https://digest.dot-app.jp/legal" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              利用規約
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}