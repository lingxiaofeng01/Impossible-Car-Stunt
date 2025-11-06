'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getLatestGames } from '@/lib/games-data';
import Header from '@/components/Header';
import Breadcrumb from '@/components/Breadcrumb';
import GamePlayer from '@/components/GamePlayer';

export default function MegaRampStuntCarsPage() {
  const [mounted, setMounted] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const similarGames = getLatestGames(4).filter(game => game.slug !== 'mega-ramp-stunt-cars');

  useEffect(() => {
    setMounted(true);

    // Load theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }

    // Set document title and meta tags for SEO
    document.title = 'Mega Ramp Stunt Cars - Play Free Online Mega Ramp Racing Game | Impossible Car Stunt';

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

    updateMetaTag('description', 'Play Mega Ramp Stunt Cars online free! Drive your car on tricky and dangerous mega ramps while performing impossible stunts. Choose your vehicle, gear up, and show your racing skills on massive ramps. Experience the ultimate Mega Ramp Stunt Cars adventure now!');
    updateMetaTag('keywords', 'mega ramp stunt cars, mega ramp racing, stunt car game, extreme racing game, mega ramp game, car stunts, impossible stunts, free racing game, online stunt game, mega ramp stunt cars game');

    // Open Graph tags
    updateMetaTag('og:title', 'Mega Ramp Stunt Cars - Free Online Mega Ramp Racing Game', true);
    updateMetaTag('og:description', 'Play Mega Ramp Stunt Cars online free! Perform impossible stunts on massive mega ramps in this action-packed racing game.', true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', 'https://www.impossiblecarstunt.net/games/mega-ramp-stunt-cars', true);
    updateMetaTag('og:image', 'https://www.impossiblecarstunt.net/mega-ramp-stunt-cars.jpeg', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Mega Ramp Stunt Cars - Free Online Mega Ramp Racing Game');
    updateMetaTag('twitter:description', 'Play Mega Ramp Stunt Cars online free! Perform impossible stunts on massive mega ramps.');
    updateMetaTag('twitter:image', 'https://www.impossiblecarstunt.net/mega-ramp-stunt-cars.jpeg');

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.impossiblecarstunt.net/games/mega-ramp-stunt-cars';
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'All Games', href: '/games' },
    { label: 'Mega Ramp Stunt Cars' }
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
                Mega Ramp Stunt Cars
              </h1>
              <span className="inline-block px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-full mb-4">
                🆕 NEW GAME
              </span>
              <p className={`text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Experience the ultimate thrill of launching off massive mega ramps! Drive on tricky tracks and perform impossible stunts in this spectacular racing game.
              </p>
            </div>

            <GamePlayer
              gameUrl="https://www.coolmathgameskids.com/sdk/gd/mega-ramp-stunt-cars/"
              gameName="Mega Ramp Stunt Cars"
              gameImage="/mega-ramp-stunt-cars.jpeg"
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
                  About Mega Ramp Stunt Cars
                </h2>
                <div className={`space-y-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <p className="leading-relaxed">
                    <strong>Mega Ramp Stunt Cars</strong> is an adventurous driving game that features some of the most spectacular mega ramps you'll ever encounter. Drive your car on tricky and dangerous tracks while performing impossible stunts that will leave you breathless. In <strong>Mega Ramp Stunt Cars</strong>, you'll experience the ultimate thrill of launching off massive ramps high into the sky!
                  </p>
                  <p className="leading-relaxed">
                    Developed by the talented team at Matrix Info Service, <strong>Mega Ramp Stunt Cars</strong> combines realistic physics with arcade-style action to create an unforgettable racing experience. The game challenges you to master the art of stunt driving on mega ramps that defy gravity. Whether you're a casual player or a hardcore racing enthusiast, <strong>Mega Ramp Stunt Cars</strong> offers endless entertainment.
                  </p>
                  <p className="leading-relaxed">
                    In <strong>Mega Ramp Stunt Cars</strong>, every jump is an opportunity to showcase your driving skills. The massive mega ramps launch you high into the air, giving you precious seconds to perform incredible stunts and tricks. Perfect your timing, control your landing, and chain stunts together to achieve the highest scores in <strong>Mega Ramp Stunt Cars</strong>. The more you play, the better you'll become at mastering these extreme mega ramps.
                  </p>
                  <p className="leading-relaxed">
                    The stunning graphics in <strong>Mega Ramp Stunt Cars</strong> bring every jump, flip, and crash to life with incredible detail. From the gleaming car models to the breathtaking mega ramp designs, <strong>Mega Ramp Stunt Cars</strong> delivers a visually impressive experience. Get ready to conquer the most challenging mega ramps in <strong>Mega Ramp Stunt Cars</strong> today!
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
                    { title: 'Spectacular Mega Ramps', desc: 'Experience massive ramps that launch you high into the sky' },
                    { title: 'Multiple Vehicles', desc: 'Choose from various vehicles and customize them to match your racing style' },
                    { title: 'Challenging Tracks', desc: 'Navigate through tricky and dangerous tracks designed to test your skills' },
                    { title: 'Realistic Physics', desc: 'Enjoy authentic car handling and stunt mechanics' },
                    { title: 'Speed Booster', desc: 'Use the speed booster to gain extra velocity for even more spectacular jumps' },
                    { title: 'Free to Play', desc: 'Enjoy the game completely free in your browser' }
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
                    The goal of <strong>Mega Ramp Stunt Cars</strong> is to drive your car on mega ramps, perform impossible stunts, and achieve the highest scores. Choose your vehicle, gear it up, and show your racing skills on these massive ramps.
                  </p>
                  <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-slate-700/50' : 'bg-slate-100'}`}>
                    <h3 className="font-bold mb-3">Controls:</h3>
                    <ul className="space-y-2">
                      <li><strong>WASD or Arrow Keys:</strong> Drive your vehicle</li>
                      <li><strong>F Key:</strong> Activate Speed Booster for extra velocity</li>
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
                    'Perfect Your Timing: Learn when to accelerate and when to brake for optimal jumps',
                    'Use the Speed Booster Wisely: Save your speed booster for the biggest ramps',
                    'Control Your Landing: Master the art of landing smoothly to maintain speed and avoid crashes',
                    'Experiment with Vehicles: Try different vehicles to find your favorite',
                    'Practice Makes Perfect: The more you play, the better your stunt skills will become',
                    'Chain Stunts Together: Combine multiple stunts for maximum points'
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
                    <span className="font-semibold">Matrix Info Service</span>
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
                    {['#car', '#stunts', '#mega-ramp', '#racing', '#extreme'].map((tag) => (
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

