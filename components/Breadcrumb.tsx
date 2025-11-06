'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  isDarkMode?: boolean;
}

export default function Breadcrumb({ items, isDarkMode = true }: BreadcrumbProps) {
  // Generate JSON-LD structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      ...(item.href && { "item": `https://www.impossiblecarstunt.net${item.href}` })
    }))
  };

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className={`py-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}
      >
        <ol className="flex items-center flex-wrap gap-2 text-sm">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            
            return (
              <li key={index} className="flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight className={`w-4 h-4 ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`} />
                )}
                
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 hover:text-orange-500 transition-colors ${
                      isDarkMode ? 'text-slate-400 hover:text-orange-400' : 'text-slate-600 hover:text-orange-600'
                    }`}
                  >
                    {index === 0 && <Home className="w-4 h-4" />}
                    <span>{item.label}</span>
                  </Link>
                ) : (
                  <span
                    className={`flex items-center gap-1 ${
                      isLast
                        ? isDarkMode ? 'text-white font-semibold' : 'text-slate-900 font-semibold'
                        : isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {index === 0 && <Home className="w-4 h-4" />}
                    <span>{item.label}</span>
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}

