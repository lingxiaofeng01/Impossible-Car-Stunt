'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Gamepad2 } from 'lucide-react';
import { getLatestGames } from '@/lib/games-data';
import Header from '@/components/Header';
import Breadcrumb from '@/components/Breadcrumb';

export default function ImpossibleCarStunt2022Page() {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const similarGames = getLatestGames(4).filter(game => game.slug !== 'impossible-car-stunt-2022');

  useEffect(() => {
    setMounted(true);
    
    // Load theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }
    
    // Set document title and meta tags for SEO
    document.title = 'Impossible Car Stunt 2022 - Play Free Online Racing Game | Impossible Car Stunt';
    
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

    updateMetaTag('description', 'Play Impossible Car Stunt 2022 online free! Welcome to the world of real impossible tracks car racing games. Enjoy the real impossible track race on the endless extreme impossible tracks in the sky highs. Experience ultimate racing thrills now!');
    updateMetaTag('keywords', 'impossible car stunt 2022, impossible tracks, car racing games, stunt car game, extreme racing game, sky high tracks, free racing game, online stunt game, impossible car stunt game, mega ramps');
    
    // Open Graph tags
    updateMetaTag('og:title', 'Impossible Car Stunt 2022 - Free Online Racing Game', true);
    updateMetaTag('og:description', 'Play Impossible Car Stunt 2022 online free! Race on impossible tracks suspended in the sky. Experience extreme racing thrills!', true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', 'https://www.impossiblecarstunt.net/games/impossible-car-stunt-2022', true);
    updateMetaTag('og:image', 'https://www.impossiblecarstunt.net/impossible-car-stunt.jpeg', true);
    
    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Impossible Car Stunt 2022 - Free Online Racing Game');
    updateMetaTag('twitter:description', 'Play Impossible Car Stunt 2022 online free! Race on impossible tracks in the sky.');
    updateMetaTag('twitter:image', 'https://www.impossiblecarstunt.net/impossible-car-stunt.jpeg');
    
    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.impossiblecarstunt.net/games/impossible-car-stunt-2022';
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'All Games', href: '/games' },
    { label: 'Impossible Car Stunt 2022' }
  ];

  if (!mounted) {
    return null;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode
        ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900'
        : 'bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100'
    }`}>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbItems} isDarkMode={isDarkMode} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Game Area */}
          <div className="lg:col-span-2">
            <div className={`backdrop-blur-sm rounded-2xl p-6 shadow-2xl border ${
              isDarkMode ? 'bg-slate-800/50 border-purple-500/20' : 'bg-white/80 border-purple-300/50'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h1 className={`text-3xl md:text-4xl font-bold ${
                  isDarkMode ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600' : 'text-slate-900'
                }`}>
                  Impossible Car Stunt 2022
                </h1>
              </div>
              
              <div className="mb-4">
                <span className="inline-block px-3 py-1 bg-orange-600 text-white text-sm rounded-full mr-2">
                  Racing & Driving
                </span>
                <span className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>By Game Ashlar</span>
              </div>

              {/* Game Embed */}
              <div className="relative w-full rounded-xl overflow-hidden shadow-2xl mb-6" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="//html5.gamedistribution.com/rvvASMiM/fe68fa1a7ec14b579db34bcb6d4e2eac/index.html?gd_sdk_referrer_url=https%3A%2F%2Fgamedistribution.com%2Fgames%2Fimpossible-car-stunt-2022&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL2dhbWVkaXN0cmlidXRpb24uY29tL2dhbWVzL2ltcG9zc2libGUtY2FyLXN0dW50LTIwMjIiLCJwYXJlbnREb21haW4iOiJnYW1lZGlzdHJpYnV0aW9uLmNvbSIsInRvcERvbWFpbiI6ImltcG9zc2libGVjYXJzdHVudC5jb20iLCJoYXNJbXByZXNzaW9uIjpmYWxzZSwibG9hZGVyRW5hYmxlZCI6dHJ1ZSwiaG9zdCI6Imh0bWw1LmdhbWVkaXN0cmlidXRpb24uY29tIiwidmVyc2lvbiI6IjEuNS4xOCJ9"
                  frameBorder="0"
                  scrolling="no"
                  allowFullScreen
                  title="Impossible Car Stunt 2022 Game"
                />
              </div>

              {/* Game Description */}
              <div className="prose prose-invert max-w-none">
                <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>About Impossible Car Stunt 2022</h2>
                <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  Welcome to the world of <strong>Impossible Car Stunt 2022</strong>, where real impossible tracks car racing games come to life! Enjoy the real impossible track race on the endless extreme impossible tracks in the sky highs. If you are a fast speed racer and have a passion for car racing games, then be ready to experience the real car rally in the mid of the sky with no limits in this free game.
                </p>
                <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  Rush like a crazy stunt master while riding the beautifully designed real impossible tracks in <strong>Impossible Car Stunt 2022</strong>. This thrilling racing game challenges you to navigate super-fast sports cars on narrow tracks suspended thousands of feet in the air, performing death-defying stunts that will test your driving skills to the absolute limit.
                </p>
                <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <strong>Impossible Car Stunt 2022</strong> delivers an adrenaline-pumping journey through the clouds with gravity-defying racing that meets extreme challenge on sky-high tracks. The game combines realistic physics with heart-stopping aerial maneuvers, creating an immersive 3D racing experience that will keep you on the edge of your seat.
                </p>
                <p className={`leading-relaxed mb-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  The stunning HD graphics in <strong>Impossible Car Stunt 2022</strong> bring every jump, flip, and drift to life with incredible detail. Experience the rush of driving luxury sports cars at breakneck speeds while performing gravity-defying stunts on beautifully designed tracks that create an exhilarating environment where skill and precision are your keys to success.
                </p>

                <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Game Features</h2>
                <ul className={`list-disc list-inside space-y-2 mb-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li><strong>Stunning 3D Graphics:</strong> Experience beautifully rendered sports cars and sky-high tracks in Impossible Car Stunt 2022</li>
                  <li><strong>Diverse Vehicle Selection:</strong> Choose from a fleet of high-performance sports cars with unique handling</li>
                  <li><strong>Multiple Challenging Tracks:</strong> Race across impossible tracks with unique obstacles and mega ramps</li>
                  <li><strong>Realistic Physics Engine:</strong> Advanced physics simulation makes every stunt feel authentic</li>
                  <li><strong>No Download Required:</strong> Play Impossible Car Stunt 2022 instantly in your browser</li>
                  <li><strong>Checkpoint System:</strong> Strategic checkpoints let you retry challenging sections</li>
                </ul>

                <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>How to Play Impossible Car Stunt 2022</h2>
                <div className={`rounded-lg p-4 mb-6 ${isDarkMode ? 'bg-slate-700/50' : 'bg-slate-100'}`}>
                  <p className={`mb-3 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Getting started with <strong>Impossible Car Stunt 2022</strong> is simple. Use the W, A, S, D keys to control your car's movement.
                  </p>
                  <ul className={`list-disc list-inside space-y-2 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <li><strong>W</strong> - Accelerate forward</li>
                    <li><strong>S</strong> - Brake or reverse</li>
                    <li><strong>A</strong> - Steer left</li>
                    <li><strong>D</strong> - Steer right</li>
                  </ul>
                </div>

                <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Tips for Success</h2>
                <ul className={`list-disc list-inside space-y-2 mb-6 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <li>Start slow and build speed gradually on unfamiliar tracks</li>
                  <li>Perfect your landings when launching off mega ramps to maintain momentum</li>
                  <li>Use checkpoints strategically to practice difficult sections</li>
                  <li>Master the drift to maintain speed around sharp corners</li>
                  <li>Stay centered on narrow tracks to avoid falling off</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className={`backdrop-blur-sm rounded-xl p-6 border mb-6 ${
              isDarkMode ? 'bg-slate-800/50 border-purple-500/20' : 'bg-white/80 border-purple-300/50'
            }`}>
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Game Info</h2>
              <div className="space-y-3 text-sm">
                <div className={`flex justify-between py-2 border-b ${isDarkMode ? 'border-slate-700/50' : 'border-slate-200'}`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Genre</span>
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Racing & Driving</span>
                </div>
                <div className={`flex justify-between py-2 border-b ${isDarkMode ? 'border-slate-700/50' : 'border-slate-200'}`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Developer</span>
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Game Ashlar</span>
                </div>
                <div className={`flex justify-between py-2 border-b ${isDarkMode ? 'border-slate-700/50' : 'border-slate-200'}`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Platform</span>
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Web Browser</span>
                </div>
                <div className={`flex justify-between py-2 border-b ${isDarkMode ? 'border-slate-700/50' : 'border-slate-200'}`}>
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Price</span>
                  <span className="font-semibold text-green-400">Free</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Controls</span>
                  <span className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Keyboard</span>
                </div>
              </div>
            </div>

            <div className={`backdrop-blur-sm rounded-xl p-6 border ${
              isDarkMode 
                ? 'bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30'
                : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300'
            }`}>
              <h2 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Why Play Impossible Car Stunt 2022?
              </h2>
              <ul className="space-y-3 text-sm">
                {[
                  "Stunning 3D graphics and visual design",
                  "Multiple challenging impossible tracks",
                  "Realistic physics engine",
                  "No download - play instantly in browser",
                  "Free to play with no hidden costs",
                  "Checkpoint system for easier progression"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <svg className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Similar Games Section */}
        <div className={`backdrop-blur-sm rounded-xl p-6 mt-8 border ${
          isDarkMode ? 'bg-slate-800/50 border-purple-500/20' : 'bg-white/80 border-purple-300/50'
        }`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Similar Games</h2>
            <Link href="/games" className={`text-sm font-semibold transition-colors ${
              isDarkMode ? 'text-orange-400 hover:text-orange-300' : 'text-orange-600 hover:text-orange-700'
            }`}>
              View All Games →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {similarGames.map((game, index) => (
              <Link key={index} href={`/games/${game.slug}`}>
                <div className={`rounded-xl overflow-hidden border transition-all hover:scale-105 cursor-pointer ${
                  isDarkMode ? 'bg-slate-700/30 border-slate-600/30 hover:border-orange-500/50' : 'bg-slate-50 border-slate-200 hover:border-orange-500/50'
                }`}>
                  <div className="relative h-32 bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                    <Gamepad2 className="w-12 h-12 text-white/90" />
                  </div>
                  <div className="p-3">
                    <h3 className={`font-bold text-sm mb-1 line-clamp-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                      {game.title}
                    </h3>
                    <p className={`text-xs line-clamp-2 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {game.description}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

