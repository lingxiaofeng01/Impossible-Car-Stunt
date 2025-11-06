"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getGameBySlug, getLatestGames } from '@/lib/games-data';
import Header from '@/components/Header';
import Breadcrumb from '@/components/Breadcrumb';
import GamePlayer from '@/components/GamePlayer';

export default function StuntExtremeCarSimulatorPage() {
  const [isGameLoaded, setIsGameLoaded] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const game = getGameBySlug('stunt-extreme-car-simulator');
  const similarGames = getLatestGames(4).filter(g => g.slug !== 'stunt-extreme-car-simulator');

  useEffect(() => {
    const timer = setTimeout(() => setIsGameLoaded(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    // Set document title and meta tags
    document.title = 'Stunt Extreme Car Simulator - Play Free Online Stunt Car Game';

    // Update or create meta tags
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

    updateMetaTag('description', 'Play Stunt Extreme Car Simulator online free! Experience realistic car physics with 45+ missions, 15 sports cars, and 3 driving modes. Master impossible stunts on challenging tracks with HD graphics. No download required!');
    updateMetaTag('keywords', 'stunt extreme car simulator, car simulator game, stunt car game, extreme car stunts, car driving simulator, online car game, free stunt game, impossible car tracks, 3D car simulator, racing simulator');
    updateMetaTag('og:title', 'Stunt Extreme Car Simulator - Free Online Stunt Car Game', true);
    updateMetaTag('og:description', 'Master extreme car stunts with 45+ missions and 15 sports cars. Play Stunt Extreme Car Simulator free in your browser!', true);
    updateMetaTag('og:type', 'website', true);
    updateMetaTag('og:url', 'https://www.impossiblecarstunt.net/games/stunt-extreme-car-simulator', true);
    updateMetaTag('og:image', 'https://www.impossiblecarstunt.net/stunt-extreme-car-simulator.jpeg', true);

    // Twitter Card tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', 'Stunt Extreme Car Simulator - Free Online Stunt Car Game');
    updateMetaTag('twitter:description', 'Master extreme car stunts with 45+ missions and 15 sports cars. Play free in your browser!');
    updateMetaTag('twitter:image', 'https://www.impossiblecarstunt.net/stunt-extreme-car-simulator.jpeg');

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.impossiblecarstunt.net/games/stunt-extreme-car-simulator';
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'All Games', href: '/games' },
    { label: 'Stunt Extreme Car Simulator' }
  ];

  if (!game) {
    return <div>Game not found</div>;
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

          <main className="py-8 sm:py-12" id="home">
            <section className="mb-12" id="game">
            <div className="text-center mb-8">
              <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Stunt Extreme Car Simulator
              </h1>
              {game.isNew && (
                <span className="inline-block px-4 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-sm font-bold rounded-full mb-4">
                  🆕 NEW GAME
                </span>
              )}
              <p className={`text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Experience the ultimate Stunt Extreme Car Simulator with realistic physics and challenging missions. Master impossible stunts on extreme tracks!
              </p>
            </div>

            <GamePlayer
              gameUrl={game.iframeUrl}
              gameName={game.title}
              gameImage={game.image}
              isDarkMode={isDarkMode}
            />
          </section>

          <section id="similargames" className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-12 ${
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

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <section id="about" className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  About Stunt Extreme Car Simulator
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Stunt Extreme Car Simulator</strong> delivers an unparalleled driving experience that combines realistic physics with extreme stunt challenges. Get ready to perform impossible stunts with HD cars and enjoy driving fast cars on impossible tracks filled with several hurdles. This Stunt Extreme Car Simulator pushes your driving skills to the absolute limit.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Control the wheel carefully on steep paths as you navigate through challenging missions. Every mission in Stunt Extreme Car Simulator has challenging and difficult tracks that will test your precision and timing. With limited time, you have to manage the speed to complete each mission successfully. Driving on the track is the only way forward - if you lose the track, you'll lose the mission.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Use your skills to handle the vehicle and make yourself a professional stunts driver on impossible tracks. The Stunt Extreme Car Simulator features progressively increasing mission difficulty to give you the ultimate challenge. With 45+ time-based missions, 15 sports cars with realistic textures and physics, and high definition graphics, this simulator offers endless entertainment.
                  </p>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Choose from 3 different driving modes including Drift, Fun Play, and Arcade to customize your Stunt Extreme Car Simulator experience. Whether you're a casual player or a hardcore racing enthusiast, this game provides the perfect platform to showcase your extreme driving abilities.
                  </p>
                </div>
              </section>

              <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  Stunt Extreme Car Simulator Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: "🎯", title: "45+ Missions", desc: "Time-based challenges with increasing difficulty" },
                    { icon: "🏎️", title: "15 Sports Cars", desc: "Realistic textures and authentic physics" },
                    { icon: "🌟", title: "HD Graphics", desc: "High definition and realistic environments" },
                    { icon: "🎮", title: "3 Driving Modes", desc: "Drift, Fun Play, and Arcade modes" },
                    { icon: "⚙️", title: "Realistic Physics", desc: "Authentic car handling and dynamics" },
                    { icon: "🚀", title: "Extreme Stunts", desc: "Perform impossible aerial maneuvers" },
                  ].map((feature, index) => (
                    <div key={index} className={`rounded-lg p-4 border transition-colors ${
                      isDarkMode
                        ? 'bg-slate-700/30 border-slate-600/30 hover:border-orange-500/50'
                        : 'bg-slate-50 border-slate-200 hover:border-orange-500/50'
                    }`}>
                      <div className="text-3xl mb-2">{feature.icon}</div>
                      <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        {feature.title}
                      </h3>
                      <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        {feature.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section id="howtoplay" className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border ${
                isDarkMode
                  ? 'bg-slate-800/30 border-slate-700/30'
                  : 'bg-white/60 border-slate-200'
              }`}>
                <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
                  How to Play Stunt Extreme Car Simulator
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      title: "Master the Controls",
                      desc: "Press W for speed, S for brake, D for right turn, A for left turn. Use F for NOS boost and Space for handbrake."
                    },
                    {
                      title: "Navigate Challenging Tracks",
                      desc: "Stay on the track and control your speed carefully. Each mission has unique obstacles and time limits in Stunt Extreme Car Simulator."
                    },
                    {
                      title: "Choose Your Mode",
                      desc: "Select from Drift, Fun Play, or Arcade mode to match your playing style and skill level."
                    },
                    {
                      title: "Complete Missions",
                      desc: "Finish all 45+ missions to unlock new cars and prove you're the ultimate stunt driver in this extreme car simulator!"
                    }
                  ].map((step, index) => (
                    <div key={index} className="flex gap-4 items-start">
                      <div className="flex-shrink-0 w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center font-bold text-white">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className={`font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                          {step.title}
                        </h3>
                        <p className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className={`backdrop-blur-sm rounded-xl p-6 border mb-6 ${
                  isDarkMode
                    ? 'bg-slate-800/30 border-slate-700/30'
                    : 'bg-white/60 border-slate-200'
                }`}>
                  <Image
                    src={game.image}
                    alt="Stunt Extreme Car Simulator Game Preview"
                    width={512}
                    height={512}
                    className="rounded-lg mb-4 w-full h-auto"
                    priority
                  />
                  <h2 className={`text-xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Game Info
                  </h2>
                  <div className="space-y-3 text-sm">
                    {[
                      { label: 'Genre', value: game.category },
                      { label: 'Platform', value: 'Web Browser' },
                      { label: 'Developer', value: game.developer },
                      { label: 'Price', value: 'Free', special: true },
                      { label: 'Controls', value: 'Keyboard' },
                    ].map((item, index) => (
                      <div key={index} className={`flex justify-between py-2 ${
                        index < 4 ? `border-b ${isDarkMode ? 'border-slate-700/50' : 'border-slate-200'}` : ''
                      }`}>
                        <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>
                          {item.label}
                        </span>
                        <span className={`font-semibold ${
                          item.special ? 'text-green-400' : (isDarkMode ? 'text-white' : 'text-slate-900')
                        }`}>
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`backdrop-blur-sm rounded-xl p-6 border ${
                  isDarkMode
                    ? 'bg-gradient-to-br from-orange-600/20 to-red-600/20 border-orange-500/30'
                    : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300'
                }`}>
                  <h2 className={`text-xl font-bold mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Why Play Stunt Extreme Car Simulator?
                  </h2>
                  <ul className="space-y-3 text-sm">
                    {[
                      "45+ challenging time-based missions",
                      "15 realistic sports cars to unlock",
                      "3 unique driving modes to master",
                      "No download - play instantly in browser",
                      "HD graphics with realistic physics engine"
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
          </div>

          <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
            isDarkMode
              ? 'bg-slate-800/30 border-slate-700/30'
              : 'bg-white/60 border-slate-200'
          }`}>
            <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
              Tips for Mastering Stunt Extreme Car Simulator
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "Start with Fun Play Mode", desc: "Learn the controls and physics in Fun Play mode before tackling time-based missions in Stunt Extreme Car Simulator." },
                { title: "Use NOS Strategically", desc: "Save your NOS boost for straight sections and jumps. Don't waste it on turns where control is more important." },
                { title: "Master the Handbrake", desc: "The handbrake is essential for tight turns and drift maneuvers. Practice using it to maintain speed through corners." },
                { title: "Watch Your Speed", desc: "Speed management is crucial in Stunt Extreme Car Simulator. Too fast and you'll lose control; too slow and you'll run out of time!" }
              ].map((tip, index) => (
                <div key={index} className={`rounded-lg p-4 border ${
                  isDarkMode
                    ? 'bg-slate-700/20 border-slate-600/30'
                    : 'bg-slate-50 border-slate-200'
                }`}>
                  <h3 className={`font-semibold mb-2 flex items-center gap-2 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <span className="text-orange-500">💡</span>
                    {tip.title}
                  </h3>
                  <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className={`backdrop-blur-sm rounded-xl p-8 sm:p-12 border text-center ${
            isDarkMode
              ? 'bg-gradient-to-br from-orange-600/10 to-red-600/10 border-orange-500/20'
              : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300'
          }`}>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Ready to Master Stunt Extreme Car Simulator?
            </h2>
            <p className={`text-lg mb-8 max-w-2xl mx-auto ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Test your driving skills with 45+ missions, 15 sports cars, and 3 exciting modes. Can you become the ultimate stunt driver in this extreme car simulator?
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-lg font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
            >
              Start Playing Now
            </button>
          </section>
        </main>

        <footer className={`backdrop-blur-sm border-t mt-16 ${
          isDarkMode
            ? 'bg-slate-950/50 border-slate-700/50'
            : 'bg-white/70 border-slate-200'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className={`text-center text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <p className="mb-2">© 2025 Impossible Car Stunt. All rights reserved.</p>
              <p>Play Stunt Extreme Car Simulator and other extreme stunt games free in your browser!</p>
            </div>
          </div>
        </footer>
        </div>
      </div>
  );
}
