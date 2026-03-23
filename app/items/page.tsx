// app/items/page.tsx
import { adminStorage } from "@/lib/firebase-admin";
import Link from "next/link";

export default async function ItemsIndex() {
  const bucket = adminStorage.bucket();
  const [files] = await bucket.getFiles({ prefix: "json/" });

  const items = files
    .filter(file => file.name.endsWith(".json"))
    .map(file => file.name.replace("json/", "").replace(".json", ""));

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">商品ラインナップ（Storage同期）</h1>
      <ul className="space-y-3">
        {items.map(id => (
          <li key={id}>
            <Link href={`/items/${id}`} className="text-blue-600 hover:underline capitalize">
              {id} の詳細を見る
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}