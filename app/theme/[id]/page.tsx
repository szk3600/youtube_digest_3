import { getAllIdsByType, getPrivateJson } from '@/lib/storageService';
import { getStoragePath } from '@/lib/storageUtils';
import { ThemePageClient } from '@/components/ThemePageClient';
import { Category, Theme, Playlist, Group } from '@/lib/types';
import { notFound } from 'next/navigation';

// --- SSG パラメータ生成 ---

export async function generateStaticParams() {
  const themeIds = await getAllIdsByType('theme');
  return themeIds.map((id) => ({ id }));
}

// --- メインコンポーネント ---

export default async function ThemePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // 1. ベースとなるテーマデータを取得
  const themePath = getStoragePath(id, 'theme');
  const baseTheme = await getPrivateJson<Theme>(themePath);

  if (!baseTheme) {
    notFound();
  }

  // 2. テーマに紐づくプレイリストを動的に取得
  const allPlaylistIds = await getAllIdsByType('playlist');
  console.log(`[ThemePage] All playlist IDs from storage:`, allPlaylistIds);
  const themePrefix = id;
  console.log(`[ThemePage] Filtering playlists with prefix: "${themePrefix}"`);
  
  const relatedPlaylistIds = allPlaylistIds.filter(pid => pid.startsWith(themePrefix));
  console.log(`[ThemePage] Found ${relatedPlaylistIds.length} related playlist IDs:`, relatedPlaylistIds);
  
  const relatedPlaylists = (await Promise.all(
    relatedPlaylistIds.map(async (pid) => {
      const data = await getPrivateJson<any>(getStoragePath(pid, 'playlist'));
      if (!data) return null;
      // JSONの primary_videos をコンポーネントが期待する videos にマッピング
      // データプロパティは video_id で統一するため、余計な変換は行わない
      return { 
        ...data, 
        id: data.playlist_id,
        title: data.playlist_name,
        videos: data.primary_videos || [],
        primary_videos: data.primary_videos || [],
        supplementary_videos: data.supplementary_videos || []
      };
    })
  )).filter((p): p is Playlist => p !== null);

  // 3. 取得したプレイリストをグループに構成して、最終的なテーマオブジェクトを生成
  const dynamicGroups: Group[] = [];
  
  // グループ分けのルール定義
  const groupConfigs = [
    { key: 'u100', min: 1, max: 3, titleKey: 'title_u100', descKey: 'description_u100', defaultTitle: '100切りレベル' },
    { key: 'u90', min: 4, max: 6, titleKey: 'title_u90', descKey: 'description_u90', defaultTitle: '90切りレベル' },
    { key: 'u80', min: 7, max: 9, titleKey: 'title_u80', descKey: 'description_u80', defaultTitle: '80切りレベル' },
  ];

  groupConfigs.forEach(config => {
    const groupPlaylists = relatedPlaylists.filter(p => {
      const match = p.playlist_id.match(/PL(\d+)$/);
      if (!match) return false;
      const num = parseInt(match[1], 10);
      return num >= config.min && num <= config.max;
    });

    if (groupPlaylists.length > 0) {
      const themeAny = baseTheme as any;
      dynamicGroups.push({
        id: `group-${config.key}`,
        title: themeAny[config.titleKey] || config.defaultTitle,
        description: themeAny[config.descKey] || '',
        playlists: groupPlaylists.sort((a, b) => a.playlist_id.localeCompare(b.playlist_id)),
      });
    }
  });

  const theme: Theme = {
    ...baseTheme,
    groups: dynamicGroups,
  };

  // 4. 親カテゴリーを取得
  const categoryPath = getStoragePath(theme.category_id, 'category');
  const category = await getPrivateJson<Category>(categoryPath);

  if (!category) {
    notFound();
  }

  return (
    <ThemePageClient theme={theme} category={category} disableVideoClick={true} />
  );
}
