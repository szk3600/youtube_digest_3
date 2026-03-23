export type DataType = 'category' | 'theme' | 'playlist' | 'video' | 'image' | 'config';

const idCache = new Map<DataType, string[]>();

export const getStoragePath = (id: string, type: DataType, extension: string = 'json'): string => {
  switch (type) {
    case 'config': return 'master_config.json'; 
    case 'category': return `categories/${id}.${extension}`;
    case 'theme': return `themes/${id}.${extension}`;
    case 'playlist': return `playlists/${id}.${extension}`;
    case 'video': return `videos/${id}.${extension}`;
    case 'image': return `images/${id}.${extension}`;
    default: return `${id}.${extension}`;
  }
};

export const getFileIds = async (type: DataType, listProvider: (prefix: string) => Promise<string[]>): Promise<string[]> => {
  // 本番環境のみキャッシュを使用し、開発環境では常に最新を取得して反映させる
  if (process.env.NODE_ENV === 'production' && idCache.has(type)) {
    return idCache.get(type)!;
  }
  
  let prefix = '';
  switch (type) {
    case 'category': prefix = 'categories/'; break;
    case 'theme': prefix = 'themes/'; break;
    case 'playlist': prefix = 'playlists/'; break;
    case 'video': prefix = 'videos/'; break;
    case 'image': prefix = 'images/'; break;
  }

  const ids = await listProvider(prefix);
  idCache.set(type, ids);
  return ids;
};
