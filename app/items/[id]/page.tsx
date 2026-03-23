// app/items/[id]/page.tsx
import { getPrivateJson } from "@/lib/storageService";
import Link from "next/link";
import { notFound } from "next/navigation";

// 1. ビルド時に「どの ID のページを作るか」をリストアップする
export async function generateStaticParams() {
  // デバッグ目的で静的IDを指定
  // 実運用ではストレージの playlists/ フォルダから動的に取得してください
  return [
    { id: "apple" },
    { id: "banana" },
    { id: "orange" },
  ];
}

// 2. 各ページの表示内容（サーバーコンポーネント）
export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  console.log(`[items page] params.id=${id}`);

  const data = await getPrivateJson<Record<string, unknown>>(`playlists/${id}.json`);

  if (!data) {
    console.error(`Playlist not found: playlists/${id}.json`);
    return notFound();
  }

  return (
    <main className="p-10 bg-slate-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
        <div className="text-blue-500 font-mono text-xs mb-2">playlists/{id}.json</div>
        <h1 className="text-3xl font-black text-slate-800">Playlist: {id}</h1>
        <hr className="my-6" />

        <div className="text-sm text-slate-700 leading-relaxed mb-4">
          <div className="font-semibold mb-2">取得データ (デバッグ表示)</div>
          <pre className="bg-slate-100 p-3 rounded-md overflow-x-auto text-xs">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>

        <Link href="/items" className="inline-block mt-8 text-sm text-slate-400 hover:text-blue-500 transition-colors">
          ← 戻る
        </Link>
      </div>
    </main>
  );
}
