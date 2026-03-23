"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  active?: boolean;
}

export const Breadcrumbs = ({ items }: { items: BreadcrumbItem[] }) => (
  <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-6 overflow-x-auto whitespace-nowrap pb-2 no-scrollbar">
    <Link href="/" className="flex-shrink-0 hover:text-gray-700 transition-colors">
      <Home size={14} />
    </Link>
    {items.map((item, index) => (
      <React.Fragment key={index}>
        <ChevronRight size={14} className="flex-shrink-0" />
        <span className={item.active ? "font-bold text-gray-900" : ""}>
          {item.label}
        </span>
      </React.Fragment>
    ))}
  </nav>
);