import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="max-w-screen-xl mx-auto p-4 lg:p-8">
      <div className="text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl mb-4">
          YouTube Digest
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-8">
          Go to the category page to get started.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/PLAY/CAT-01" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors">
            Go to Playlist: /PLAY/CAT-01
          </Link>
          <Link href="/categories" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-300 transition-colors">Go to Categories</Link>
          <Link href="/themes" className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-bold hover:bg-gray-300 transition-colors">Go to Themes</Link>
        </div>
      </div>
    </main>
  );
}