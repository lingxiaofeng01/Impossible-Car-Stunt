"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Gamepad2 } from 'lucide-react';
import { gamesData, categories, getGamesByCategory } from '@/lib/games-data';
import Header from '@/components/Header';
import Breadcrumb from '@/components/Breadcrumb';

export default function AllGamesPage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }

    // Set SEO meta tags for All Games page
    document.title = 'Free Online Car Stunt Racing Games - Play Instantly in Browser';

    const updateMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`) as HTMLMetaElement;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMetaTag('description', 'Discover our complete collection of free online car stunt racing games! Play impossible tracks, mega ramp stunts, 3D racing simulators and more. All games are free, no download required, instant play in your browser with HD graphics.');
    updateMetaTag('keywords', 'free car games, online racing games, stunt games, impossible tracks, mega ramp games, 3D racing, car simulator, browser games, free online games, instant play games, no download games');

    // Open Graph tags
    updateMetaTag('og:title', 'Free Online Car Stunt Racing Games - Play Instantly', true);
    updateMetaTag('og:description', 'Explore our complete collection of thrilling car stunt racing games. Play free instantly in your browser - no download required!', true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', 'https://www.impossiblecarstunt.net/games', true);
    updateMetaTag('og:image', 'https://www.impossiblecarstunt.net/impossible-car-stunt.jpeg', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Free Online Car Stunt Racing Games - Play Instantly');
    updateMetaTag('twitter:description', 'Explore our complete collection of thrilling car stunt racing games. Play free instantly in your browser!');
    updateMetaTag('twitter:image', 'https://www.impossiblecarstunt.net/impossible-car-stunt.jpeg');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.impossiblecarstunt.net/games';
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  const filteredGames = getGamesByCategory(selectedCategory);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'All Games' }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode
        ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'
        : 'bg-gradient-to-b from-slate-50 via-white to-slate-100'
    }`}>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbItems} isDarkMode={isDarkMode} />
        <div className="mb-8">
          <h2 className={`text-3xl sm:text-4xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            Discover Amazing Games
          </h2>
          <p className={`text-lg mb-8 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            Explore our collection of thrilling racing and stunt games. All games are free to play instantly in your browser!
          </p>

          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-orange-600 to-red-600 text-white shadow-lg'
                    : isDarkMode
                    ? 'bg-slate-800/50 text-slate-300 hover:bg-slate-700/50'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredGames.map((game) => {
            const cardContent = (
              <>
                <div className="relative h-48 bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center overflow-hidden">
                  {game.image && !game.image.includes('placeholder') ? (
                    <img
                      src={game.image}
                      alt={game.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center">
                      <Gamepad2 className={`w-16 h-16 mx-auto mb-2 ${isDarkMode ? 'text-slate-600' : 'text-slate-400'}`} />
                      <p className={`text-sm ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>Game Preview</p>
                    </div>
                  )}
                  <div className="absolute top-3 right-3 z-10">
                    {game.isNew ? (
                      <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg">
                        🆕 NEW
                      </span>
                    ) : (
                      <span className="px-3 py-1 bg-orange-600 text-white text-xs font-semibold rounded-full">
                        Play Now
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className={`font-bold text-lg mb-2 line-clamp-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    {game.title}
                  </h3>
                  <span className={`inline-block px-2 py-1 text-xs rounded-full mb-3 ${
                    isDarkMode
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-slate-100 text-slate-700'
                  }`}>
                    {game.category}
                  </span>
                  <p className={`text-sm line-clamp-2 mb-4 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {game.description}
                  </p>
                  <button className="w-full px-4 py-2 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg font-semibold transition-all">
                    Play Game
                  </button>
                </div>
              </>
            );

            return game.slug ? (
              <Link
                key={game.id}
                href={`/games/${game.slug}`}
                className={`backdrop-blur-sm rounded-xl overflow-hidden border transition-all hover:scale-105 hover:shadow-2xl ${
                  isDarkMode
                    ? 'bg-slate-800/30 border-slate-700/30'
                    : 'bg-white/60 border-slate-200'
                }`}
              >
                {cardContent}
              </Link>
            ) : (
              <div
                key={game.id}
                className={`backdrop-blur-sm rounded-xl overflow-hidden border ${
                  isDarkMode
                    ? 'bg-slate-800/30 border-slate-700/30'
                    : 'bg-white/60 border-slate-200'
                }`}
              >
                {cardContent}
              </div>
            );
          })}
        </div>

        <div className={`mt-12 text-center p-8 rounded-xl backdrop-blur-sm border ${
          isDarkMode
            ? 'bg-slate-800/30 border-slate-700/30'
            : 'bg-white/60 border-slate-200'
        }`}>
          <h3 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
            More Games Coming Soon!
          </h3>
          <p className={`text-lg ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
            We're constantly adding new exciting games to our collection. Check back often!
          </p>
        </div>
      </main>

      <footer className={`backdrop-blur-sm border-t mt-16 ${
        isDarkMode
          ? 'bg-slate-950/50 border-slate-700/50'
          : 'bg-white/70 border-slate-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className={`text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            <p className="mb-2">© 2024 Impossible Car Stunt. All rights reserved.</p>
            <p>Experience the thrill of gravity-defying racing action - play free in your browser!</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
