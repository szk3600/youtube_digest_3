import { getAllIdsByType, getPrivateJson } from '@/lib/storageService';
import { getStoragePath } from '@/lib/storageUtils';
import { Category } from '@/lib/types';
import Link from 'next/link';
import { Trophy, ChevronRight } from 'lucide-react';

export default async function CategoriesIndexPage() {
  // 1. 全カテゴリーのIDを取得
  const categoryIds = await getAllIdsByType('category');

  // 2. 全カテゴリーのデータを取得
  const categories = (await Promise.all(
    categoryIds.map(id => getPrivateJson<Category>(getStoragePath(id, 'category')))
  )).filter((c): c is Category => c !== null);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight sm:text-5xl mb-4">
            カテゴリー一覧
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            目的に合わせたカテゴリーから、最適な上達プログラムを選んでください。
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link 
              key={category.id} 
              href={`/category/${category.id}`}
              className="group block bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="p-8">
                <div 
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: category.color_code || '#4f46e5' }}
                >
                  <Trophy size={28} />
                </div>
                
                <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors">
                  {category.title}
                </h2>
                
                <p className="text-gray-500 mb-6 line-clamp-3 leading-relaxed">
                  {category.description}
                </p>

                <div className="flex items-center text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  コースを見る
                  <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}