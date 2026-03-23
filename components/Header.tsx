import Link from 'next/link';
import { Youtube } from 'lucide-react';

export const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900 transition-opacity hover:opacity-80">
              <Youtube className="h-7 w-7 text-red-600" />
              <span>YouTube Digest</span>
            </Link>
          </div>
          <nav className="hidden md:flex md:space-x-8">
            <Link href="/categories" className="text-sm font-medium text-gray-500 hover:text-gray-900">
              Categories
            </Link>
            <Link href="/themes" className="text-sm font-medium text-gray-500 hover:text-gray-900">
              Themes
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};