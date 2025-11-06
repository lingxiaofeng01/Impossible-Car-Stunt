'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLatestGames } from '@/lib/games-data';
import Header from '@/components/Header';
import Breadcrumb from '@/components/Breadcrumb';
import GamePlayer from '@/components/GamePlayer';

export default function CrazyStunts3DPage() {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const similarGames = getLatestGames(4).filter(game => game.slug !== 'crazy-stunts-3d');

  useEffect(() => {
    setMounted(true);

    // Load theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }

    // Set document title and meta tags for SEO
    document.title = 'Crazy Stunts 3D - Play Free Online 3D Stunt Racing Game | Impossible Car Stunt';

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

    updateMetaTag('description', 'Play Crazy Stunts 3D online free! Get behind the wheel and conquer extreme tracks in this thrilling 3D stunt racing game. Jump from ramps, compete with players, complete modes and unlock new cars. Experience the ultimate Crazy Stunts 3D adventure now!');
    updateMetaTag('keywords', 'crazy stunts 3d, 3d stunt racing, stunt car game, extreme racing game, 3d racing game, car stunts, mega ramp game, free racing game, online stunt game, crazy stunts 3d game');

    // Open Graph tags
    updateMetaTag('og:title', 'Crazy Stunts 3D - Free Online 3D Stunt Racing Game', true);
    updateMetaTag('og:description', 'Play Crazy Stunts 3D online free! Conquer extreme tracks, jump from ramps, and unlock new cars in this action-packed 3D stunt racing game.', true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', 'https://www.impossiblecarstunt.net/games/crazy-stunts-3d', true);
    updateMetaTag('og:image', 'https://www.impossiblecarstunt.net/crazy-stunts-3d.jpg', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Crazy Stunts 3D - Free Online 3D Stunt Racing Game');
    updateMetaTag('twitter:description', 'Play Crazy Stunts 3D online free! Conquer extreme tracks and unlock new cars.');
    updateMetaTag('twitter:image', 'https://www.impossiblecarstunt.net/crazy-stunts-3d.jpg');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.impossiblecarstunt.net/games/crazy-stunts-3d';
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'All Games', href: '/games' },
    { label: 'Crazy Stunts 3D' }
  ];

  if (!mounted) {
    return null;
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDarkMode
        ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'
        : 'bg-gradient-to-b from-slate-50 via-white to-slate-100'
    }`}>
      <Header isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb Navigation */}
        <Breadcrumb items={breadcrumbItems} isDarkMode={isDarkMode} />

        <main className="py-8 sm:py-12">
          {/* Hero Section */}
          <section className="mb-12">
            <div className="text-center mb-8">
              <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Crazy Stunts 3D
              </h1>
              <span className="inline-block px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-full mb-4">
                🆕 NEW GAME
              </span>
              <p className={`text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Get behind the wheel and conquer extreme tracks in this thrilling 3D stunt racing game. Jump from ramps, compete with players, and unlock new cars!
              </p>
            </div>

            <GamePlayer
              gameUrl="//html5.gamedistribution.com/rvvASMiM/7003f00653b24b0686c8d448eca7083b/index.html?gd_sdk_referrer_url=https%3A%2F%2Fgamedistribution.com%2Fgames%2Fcrazy-stunts-3d&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL2dhbWVkaXN0cmlidXRpb24uY29tL2dhbWVzL2NyYXp5LXN0dW50cy0zZCIsInBhcmVudERvbWFpbiI6ImdhbWVkaXN0cmlidXRpb24uY29tIiwidG9wRG9tYWluIjoiaW1wb3NzaWJsZWNhcnN0dW50LmNvbSIsImhhc0ltcHJlc3Npb24iOmZhbHNlLCJsb2FkZXJFbmFibGVkIjp0cnVlLCJob3N0IjoiaHRtbDUuZ2FtZWRpc3RyaWJ1dGlvbi5jb20iLCJ2ZXJzaW9uIjoiMS41LjE4In0%3D"
              gameName="Crazy Stunts 3D"
              gameImage="/crazy-stunts-3d.jpg"
              isDarkMode={isDarkMode}
            />
          </section>

          {/* Similar Games Section */}
          <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-12 ${
            isDarkMode
              ? 'bg-slate-800/30 border-slate-700/30'
              : 'bg-white/60 border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-8">
              <h2 className={`text-2xl sm:text-3xl font-bold flex items-center gap-3 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}>
                <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                Similar Stunt Car Games
              </h2>
              <Link
                href="/games"
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                  isDarkMode
                    ? 'text-orange-400 hover:text-orange-300 hover:bg-slate-700/50'
                    : 'text-orange-600 hover:text-orange-700 hover:bg-orange-50'
                }`}
              >
                View All Games →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {similarGames.map((similarGame, index) => (
                <Link
                  key={index}
                  href={`/games/${similarGame.slug}`}
                  className={`group backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                    isDarkMode
                      ? 'bg-slate-700/20 border-slate-600/30 hover:border-orange-500/50'
                      : 'bg-white border-slate-200 hover:border-orange-400 hover:shadow-orange-200/50'
                  }`}
                >
                  <div className="relative h-44 overflow-hidden">
                    <Image
                      src={similarGame.image}
                      alt={similarGame.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute top-3 right-3 z-10">
                      <span className="px-3 py-1 bg-white/90 text-slate-900 text-xs font-bold rounded-full shadow-lg">
                        FREE
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className={`font-bold text-base mb-2 line-clamp-1 ${
                      isDarkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {similarGame.title}
                    </h3>
                    <p className={`text-sm mb-3 line-clamp-2 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {similarGame.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        isDarkMode
                          ? 'bg-slate-700 text-slate-300'
                          : 'bg-slate-100 text-slate-700'
                      }`}>
                        {similarGame.category}
                      </span>
                      <span className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        isDarkMode
                          ? 'bg-orange-600 group-hover:bg-orange-700 text-white'
                          : 'bg-orange-500 group-hover:bg-orange-600 text-white'
                      }`}>
                        Play Now
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="text-center">
              <Link href="/games">
                <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg font-bold transition-all transform hover:scale-105 shadow-lg">
                  Explore All Games →
                </button>
              </Link>
            </div>
          </section>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              {/* About Section */}
              <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  About Crazy Stunts 3D
                </h2>
                <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <p className="leading-relaxed">
                    <strong>Crazy Stunts 3D</strong> puts you behind the wheel for an intense 3D stunt racing experience where you'll jump from ramps, compete with players, and unlock new cars. This action-packed game delivers non-stop thrills as you navigate extreme tracks filled with massive jumps, sharp turns, and challenging obstacles. Get ready to conquer extreme tracks in <strong>Crazy Stunts 3D</strong>!
                  </p>
                  <p className="leading-relaxed">
                    In <strong>Crazy Stunts 3D</strong>, you'll experience the ultimate adrenaline rush as you perform death-defying stunts on impossible tracks suspended high in the sky. The game combines realistic physics with arcade-style action, creating a perfect balance between challenge and fun. Whether you're a casual player or a hardcore racing enthusiast, <strong>Crazy Stunts 3D</strong> offers something for everyone.
                  </p>
                  <p className="leading-relaxed">
                    Master the art of stunt driving in <strong>Crazy Stunts 3D</strong> by learning to control your vehicle through the most extreme conditions. Each track in <strong>Crazy Stunts 3D</strong> is designed to test your skills with unique obstacles, ramps, and challenges. The more you play <strong>Crazy Stunts 3D</strong>, the better you'll become at executing perfect stunts and achieving high scores.
                  </p>
                  <p className="leading-relaxed">
                    The stunning 3D graphics in <strong>Crazy Stunts 3D</strong> bring every jump, drift, and crash to life with incredible detail. From the gleaming car models to the breathtaking track designs, <strong>Crazy Stunts 3D</strong> delivers a visually impressive experience that will keep you coming back for more. Experience the thrill of <strong>Crazy Stunts 3D</strong> today!
                  </p>
                </div>
              </section>

              {/* Features Section */}
              <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  Game Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Multiple Game Modes', desc: 'Complete various modes that test different aspects of your stunt driving skills' },
                    { title: 'Vehicle Progression', desc: 'Unlock new cars as you complete challenges and achieve high scores' },
                    { title: 'Extreme Tracks', desc: 'Navigate through challenging 3D environments with massive ramps and obstacles' },
                    { title: 'Realistic Physics', desc: 'Experience authentic car handling and stunt mechanics' },
                    { title: 'Stunning 3D Graphics', desc: 'Enjoy high-quality visuals and smooth animations' },
                    { title: 'Competitive Gameplay', desc: 'Compete with other players and climb the leaderboards' }
                  ].map((feature, index) => (
                    <div key={index} className={`p-4 rounded-lg border transition-colors ${
                      isDarkMode
                        ? 'bg-slate-700/30 border-slate-600/30 hover:border-orange-500/50'
                        : 'bg-slate-50 border-slate-200 hover:border-orange-400'
                    }`}>
                      <h3 className={`font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {feature.title}
                      </h3>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {feature.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* How to Play Section */}
              <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  How to Play
                </h2>
                <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <p className="leading-relaxed">
                    The goal of <strong>Crazy Stunts 3D</strong> is to complete levels, overcoming difficult tracks with ramps and obstacles, earn in-game currency and unlock new cars. Different modes may have their own tasks: drive carefully to the finish line, perform tricks or ride freely in the sandbox.
                  </p>
                  <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-slate-700/50' : 'bg-slate-100'}`}>
                    <h3 className="font-bold mb-3">Controls:</h3>
                    <ul className="space-y-2">
                      <li><strong>Mobile:</strong> Touch / Swipe to control your vehicle</li>
                      <li><strong>Desktop:</strong> WASD or Arrow Keys for movement, Space for handbrake</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Tips Section */}
              <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  Tips for Success
                </h2>
                <ul className={`space-y-3 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  {[
                    'Start Slow: Learn the basics before attempting the most difficult stunts',
                    'Master the Handbrake: Use it strategically to execute perfect drifts and tight turns',
                    'Study the Tracks: Familiarize yourself with each track layout to anticipate obstacles',
                    'Unlock Better Cars: Progress to unlock vehicles with superior handling and speed',
                    'Practice Makes Perfect: The more you play, the better your stunt driving skills will become'
                  ].map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-r from-orange-500 to-red-600 flex items-center justify-center text-white text-sm font-bold mt-0.5">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className={`backdrop-blur-sm rounded-xl p-6 border sticky top-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h3 className={`text-xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Game Info
                </h3>
                <div className={`space-y-3 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <div className="flex justify-between py-2 border-b border-slate-700/30">
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Category:</span>
                    <span className="font-semibold">Racing & Driving</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700/30">
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Developer:</span>
                    <span className="font-semibold">Mirra Games</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-slate-700/30">
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Platform:</span>
                    <span className="font-semibold">Web Browser</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>Added:</span>
                    <span className="font-semibold">Nov 6, 2025</span>
                  </div>
                </div>

                <div className={`mt-6 pt-6 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                  <h4 className={`text-lg font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {['#3d', '#car', '#drift', '#sandbox', '#stunts', '#racing'].map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-gradient-to-r from-orange-500/20 to-red-600/20 text-orange-400 text-sm rounded-full border border-orange-500/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

