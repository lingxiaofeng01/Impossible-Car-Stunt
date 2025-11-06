'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Home, Gamepad2, Search, ArrowLeft, Sun, Moon } from 'lucide-react';
import { getLatestGames } from '@/lib/games-data';

export default function NotFound() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [mounted, setMounted] = useState(false);
  const suggestedGames = getLatestGames(3);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  if (!mounted) {
    return null;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode
        ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'
        : 'bg-gradient-to-b from-slate-50 via-white to-slate-100'
    }`}>
      {/* Theme Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-full backdrop-blur-sm border transition-all hover:scale-110 ${
            isDarkMode
              ? 'bg-slate-800/50 border-slate-700/50 text-yellow-400 hover:bg-slate-700/50'
              : 'bg-white/80 border-slate-300 text-slate-700 hover:bg-white'
          }`}
          aria-label="Toggle theme"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center">
          {/* 404 Animation */}
          <div className="mb-8 relative">
            <div className="inline-block relative">
              {/* Animated Car Icon */}
              <div className="mb-6 animate-bounce">
                <svg
                  className={`w-32 h-32 mx-auto ${isDarkMode ? 'text-orange-500' : 'text-orange-600'}`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                </svg>
              </div>
              
              {/* 404 Text */}
              <h1 className={`text-8xl sm:text-9xl font-black mb-4 ${
                isDarkMode
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-pink-500'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-600 to-pink-600'
              }`}>
                404
              </h1>
            </div>
          </div>

          {/* Error Message */}
          <div className="mb-12">
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              Oops! You've Hit a Dead End
            </h2>
            <p className={`text-lg sm:text-xl mb-2 ${
              isDarkMode ? 'text-slate-300' : 'text-slate-700'
            }`}>
              Looks like this track doesn't exist!
            </p>
            <p className={`text-base ${
              isDarkMode ? 'text-slate-400' : 'text-slate-600'
            }`}>
              The page you're looking for has crashed off the impossible track.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Link
              href="/"
              className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              <Home className="w-5 h-5" />
              Back to Home
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            </Link>
            
            <Link
              href="/games"
              className={`flex items-center gap-2 px-8 py-4 rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg ${
                isDarkMode
                  ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  : 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-300'
              }`}
            >
              <Gamepad2 className="w-5 h-5" />
              Browse All Games
            </Link>
          </div>

          {/* Suggested Games */}
          <div className={`backdrop-blur-sm rounded-2xl p-8 border ${
            isDarkMode
              ? 'bg-slate-800/30 border-slate-700/30'
              : 'bg-white/60 border-slate-200'
          }`}>
            <h3 className={`text-2xl font-bold mb-6 flex items-center justify-center gap-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              <Search className="w-6 h-6" />
              Try These Popular Games Instead
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {suggestedGames.map((game) => (
                <Link
                  key={game.id}
                  href={`/games/${game.slug}`}
                  className={`group backdrop-blur-sm rounded-xl overflow-hidden border transition-all hover:scale-105 hover:shadow-2xl ${
                    isDarkMode
                      ? 'bg-slate-800/50 border-slate-700/50 hover:border-orange-500/50'
                      : 'bg-white/80 border-slate-200 hover:border-orange-400'
                  }`}
                >
                  <div className="relative h-40 bg-gradient-to-br from-slate-700 to-slate-800 overflow-hidden">
                    {game.image && !game.image.includes('placeholder') ? (
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <Gamepad2 className="w-16 h-16 text-slate-600" />
                      </div>
                    )}
                    {game.isNew && (
                      <div className="absolute top-3 right-3">
                        <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg">
                          🆕 NEW
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-4">
                    <h4 className={`font-bold text-lg mb-2 line-clamp-1 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {game.title}
                    </h4>
                    <span className={`inline-block px-2 py-1 text-xs rounded-full mb-2 ${
                      isDarkMode
                        ? 'bg-slate-700 text-slate-300'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {game.category}
                    </span>
                    <p className={`text-sm line-clamp-2 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {game.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Fun Message */}
          <div className="mt-12">
            <p className={`text-sm ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
              Error Code: IMPOSSIBLE_TRACK_NOT_FOUND 🏎️💨
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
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

