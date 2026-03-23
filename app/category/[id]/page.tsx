import { getAllIdsByType, getPrivateJson } from '@/lib/storageService';
import { getStoragePath } from '@/lib/storageUtils';
import { CategoryPageClient } from '@/components/CategoryPageClient';
import { Category, Theme, Playlist } from '@/lib/types';
import { notFound } from 'next/navigation';

// --- SSG パラメータ生成 ---

export async function generateStaticParams() {
  const categoryIds = await getAllIdsByType('category');
  return categoryIds.map((id) => ({ id }));
}

// --- メインコンポーネント ---

export default async function CategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  // 1. ベースとなるカテゴリーデータを取得
  const categoryPath = getStoragePath(id, 'category');
  const baseCategory = await getPrivateJson<Category>(categoryPath);

  if (!baseCategory) {
    notFound();
  }

  // 2. カテゴリーに紐づくテーマを動的に取得
  const allThemeIds = await getAllIdsByType('theme');
  
  const allThemes = (await Promise.all(
    allThemeIds.map(tid => getPrivateJson<Theme>(getStoragePath(tid, 'theme')))
  )).filter((t): t is Theme => t !== null);

  const relatedThemes = allThemes.filter(theme => String(theme.category_id) === String(id));

  // 3. テーマのサムネイル用に、各テーマに紐づくプレイリストの最初の動画IDを取得
  const allPlaylistIds = await getAllIdsByType('playlist');
  
  const themesWithThumbnails = await Promise.all(relatedThemes.map(async (theme) => {
    // テーマIDで始まるプレイリストを検索 (例: theme.id="TH-001" -> playlist.id="TH-001-PL01")
    const playlistId = allPlaylistIds.find(pid => pid.startsWith(theme.id));
    let thumbnailVideoId: string | undefined;

    if (playlistId) {
      const playlist = await getPrivateJson<Playlist>(getStoragePath(playlistId, 'playlist'));
      if (playlist?.primary_videos?.[0]?.video_id) {
        thumbnailVideoId = playlist.primary_videos[0].video_id;
      }
    }
    return { ...theme, thumbnailVideoId };
  }));

  const category: Category = {
    ...baseCategory,
    themes: themesWithThumbnails,
  };

  return (
    <CategoryPageClient category={category} />
  );
}
