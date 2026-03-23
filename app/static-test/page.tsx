import { adminStorage } from "@/lib/firebase-admin";

export default async function Page() {
  const bucket = adminStorage.bucket();
  const file = bucket.file("test-data.json"); // Storageに置いたファイル名

  // 1. データを取得
  const [content] = await file.download();
  const data = JSON.parse(content.toString());

  return (
    <div className="p-10 font-sans">
      <h1 className="text-4xl font-black italic uppercase tracking-tighter">
        Secure SSG Test
      </h1>
      <pre className="mt-6 p-4 bg-black text-green-400 rounded-lg overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}