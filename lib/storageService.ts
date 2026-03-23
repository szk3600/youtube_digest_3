import { getStorage } from 'firebase-admin/storage';
import { getFileIds, DataType } from './storageUtils';
import { getAdminApp } from './firebase-admin';

/**
 * Firebase Admin SDKを使用してStorageからファイル名の一覧を取得し、
 * 階層情報の含まれるIDの配列として返すプロバイダー関数。
 * * @param prefix 検索対象のディレクトリ（接頭辞） 'themes/', 'playlists/' など
 */
const listProvider = async (prefix: string): Promise<string[]> => {
  const app = getAdminApp();
  const bucket = getStorage(app).bucket();
  
  const [files] = await bucket.getFiles({
    prefix,
    autoPaginate: true,
  });

  return files
    .filter(file => file.name.endsWith('.json'))
    .map(file => {
      // パス（例: themes/M1-C1-T1.json）からファイル名のみを抽出し、拡張子を除去
      const fileName = file.name.split('/').pop() || '';
      return fileName.replace('.json', '');
    })
    .filter(Boolean);
};

/**
 * テーマ、プレイリストなどのID一覧を取得する（キャッシュ機能付き）
 * Next.js の generateStaticParams 等で使用
 */
export const getAllIdsByType = async (type: DataType): Promise<string[]> => {
  return await getFileIds(type, listProvider);
};

/**
 * 特定のJSONファイルの中身（プライベートデータ）をストリームまたはバッファで取得
 * サーバーサイドレンダリング(SSR)用
 */
export const getPrivateJson = async <T>(path: string): Promise<T | null> => {
  console.log(`[storageService] getPrivateJson start path=${path}`);
  try {
    const app = getAdminApp();
    const bucket = getStorage(app).bucket();
    const file = bucket.file(path);
    
    const [content] = await file.download();
    const parsed = JSON.parse(content.toString()) as T;
    console.log(`[storageService] getPrivateJson success path=${path} objKeys=${Object.keys(parsed || {}).join(',')}`);
    return parsed;
  } catch (error) {
    console.error(`[storageService] Firebase Storage download error [${path}]:`, error);
    return null;
  }
};