"use client";

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Sun, Moon, Home, Gamepad2, Info, BookOpen, Menu, X, ArrowRight } from 'lucide-react';
import { getLatestGames } from '@/lib/games-data';
import GamePlayer from '@/components/GamePlayer';

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const similarGames = getLatestGames(4);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDarkMode(false);
    }

    // Set canonical URL for homepage
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://www.impossiblecarstunt.net';
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    localStorage.setItem('theme', !isDarkMode ? 'dark' : 'light');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { icon: Home, label: 'Home', id: 'home', link: '/' },
    { icon: Gamepad2, label: 'Play Game', id: 'game', link: null },
    { icon: Info, label: 'About', id: 'about', link: null },
    { icon: BookOpen, label: 'How to Play', id: 'howtoplay', link: null },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
        isDarkMode
          ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'
          : 'bg-gradient-to-b from-slate-50 via-white to-slate-100'
      }`}>
        <header className={`backdrop-blur-sm border-b sticky top-0 z-50 ${
          isDarkMode
            ? 'bg-slate-950/50 border-slate-700/50'
            : 'bg-white/70 border-slate-200'
        }`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h1 className={`text-xl sm:text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Impossible Car Stunt
                </h1>
              </div>

              <nav className="hidden md:flex items-center gap-6">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                      isDarkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </button>
                ))}

                <Link
                  href="/games"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                    isDarkMode
                      ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span className="hidden lg:inline">All Games</span>
                </Link>

                <button
                  onClick={toggleTheme}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                  aria-label="Toggle theme"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
              </nav>

              <div className="flex md:hidden items-center gap-2">
                <button
                  onClick={toggleTheme}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                  aria-label="Toggle theme"
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className={`p-2 rounded-lg transition-colors ${
                    isDarkMode
                      ? 'bg-slate-800 text-white hover:bg-slate-700'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                  }`}
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>

            {isMobileMenuOpen && (
              <nav className={`md:hidden mt-4 pb-4 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                <div className="flex flex-col gap-2 pt-4">
                  {navItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                        isDarkMode
                          ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </button>
                  ))}
                  <Link
                    href="/games"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                      isDarkMode
                        ? 'text-slate-300 hover:text-white hover:bg-slate-800'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <Gamepad2 className="w-5 h-5" />
                    All Games
                  </Link>
                </div>
              </nav>
            )}
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12" id="home">
          <section className="mb-12" id="game">
            <div className="text-center mb-8">
              <p className={`text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Welcome to the world of real impossible tracks car racing! Experience gravity-defying stunts on sky-high tracks with stunning 3D graphics.
              </p>
            </div>

            <GamePlayer
              gameUrl="//html5.gamedistribution.com/rvvASMiM/fe68fa1a7ec14b579db34bcb6d4e2eac/index.html?gd_sdk_referrer_url=https%3A%2F%2Fgamedistribution.com%2Fgames%2Fimpossible-car-stunt-2022&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL2dhbWVkaXN0cmlidXRpb24uY29tL2dhbWVzL2ltcG9zc2libGUtY2FyLXN0dW50LTIwMjIiLCJwYXJlbnREb21haW4iOiJnYW1lZGlzdHJpYnV0aW9uLmNvbSIsInRvcERvbWFpbiI6ImltcG9zc2libGVjYXJzdHVudC5jb20iLCJoYXNJbXByZXNzaW9uIjpmYWxzZSwibG9hZGVyRW5hYmxlZCI6dHJ1ZSwiaG9zdCI6Imh0bWw1LmdhbWVkaXN0cmlidXRpb24uY29tIiwidmVyc2lvbiI6IjEuNS4xOCJ9"
              gameName="Impossible Car Stunt 2022"
              gameImage="/impossible-car-stunt.jpeg"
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
                Similar Games You'll Love
              </h2>
              <Link
                href="/games"
                className={`hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all ${
                  isDarkMode
                    ? 'text-orange-400 hover:text-orange-300 hover:bg-slate-700/50'
                    : 'text-orange-600 hover:text-orange-700 hover:bg-orange-50'
                }`}
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {similarGames.map((game, index) => {
                const colors = [
                  "from-orange-500 to-red-500",
                  "from-blue-500 to-cyan-500",
                  "from-green-500 to-emerald-500",
                  "from-purple-500 to-pink-500"
                ];
                const color = colors[index % colors.length];

                return (
                  <Link
                    key={game.id}
                    href={`/games/${game.slug}`}
                    className={`group backdrop-blur-sm rounded-xl overflow-hidden border transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer ${
                      isDarkMode
                        ? 'bg-slate-700/20 border-slate-600/30 hover:border-orange-500/50'
                        : 'bg-white border-slate-200 hover:border-orange-400 hover:shadow-orange-200/50'
                    }`}
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute top-3 right-3 z-20">
                        {game.isNew ? (
                          <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full shadow-lg animate-pulse">
                            🆕 NEW
                          </span>
                        ) : (
                          <span className="px-3 py-1 bg-white/90 text-slate-900 text-xs font-bold rounded-full shadow-lg">
                            FREE
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className={`font-bold text-base mb-2 line-clamp-1 ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}>
                        {game.title}
                      </h3>
                      <p className={`text-sm mb-3 line-clamp-2 ${
                        isDarkMode ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                        {game.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                          isDarkMode
                            ? 'bg-slate-700 text-slate-300'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {game.category}
                        </span>
                        <button className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                          isDarkMode
                            ? 'bg-orange-600 hover:bg-orange-700 text-white'
                            : 'bg-orange-500 hover:bg-orange-600 text-white'
                        }`}>
                          Play Now
                        </button>
                      </div>
                    </div>
                  </Link>
                );
              })}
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
                  About Impossible Car Stunt
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Welcome to the world of <strong>Impossible Car Stunt</strong>, where gravity-defying racing meets extreme challenge on sky-high tracks! <strong>Impossible Car Stunt</strong> takes you on an adrenaline-pumping journey through the clouds, where you'll navigate impossibly challenging tracks that defy the laws of physics. This free online racing game delivers the ultimate stunt driving experience, combining realistic physics with heart-stopping aerial maneuvers that will test your skills to the limit.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Impossible Car Stunt</strong> isn't your ordinary racing game. You'll be driving high-performance sports cars on narrow tracks suspended thousands of feet in the air, performing death-defying stunts, navigating sharp turns, loops, and mega ramps that will challenge even the most experienced drivers. Every moment in <strong>Impossible Car Stunt</strong> is filled with excitement as you race against time on tracks that seem impossible to conquer.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    The beauty of <strong>Impossible Car Stunt</strong> lies in its perfect balance between accessibility and challenge. Whether you're a casual player looking for some quick fun or a hardcore racing enthusiast seeking the ultimate test of skill, <strong>Impossible Car Stunt</strong> delivers an immersive 3D racing experience that will keep you on the edge of your seat. With its realistic physics engine, stunning HD graphics, and progressively challenging levels, <strong>Impossible Car Stunt</strong> has become one of the most popular free racing games available online.
                  </p>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    What makes <strong>Impossible Car Stunt</strong> truly special is its instant accessibility. You can play <strong>Impossible Car Stunt</strong> directly in your web browser without any downloads or installations required. This HTML5 game is optimized for smooth performance across all devices, allowing you to enjoy the thrill of <strong>Impossible Car Stunt</strong> anywhere, anytime. Join thousands of players worldwide who have already discovered why <strong>Impossible Car Stunt</strong> is considered one of the best free racing games available today.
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
                  Experience Ultimate Racing Thrills
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Impossible Car Stunt</strong> stands out as one of the most thrilling car stunt games available online, featuring breathtaking 3D graphics and immersive gameplay that keeps players coming back for more. The game challenges you to race super-fast sports cars on impossible tracks suspended high in the sky, where one wrong move could send you plummeting to the ground below. With its combination of mega ramps, sharp turns, and obstacle-filled courses, <strong>Impossible Car Stunt</strong> offers endless entertainment for racing enthusiasts of all skill levels.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    The stunning HD graphics in <strong>Impossible Car Stunt</strong> bring every jump, flip, and drift to life with incredible detail. You'll experience the rush of driving luxury sports cars at breakneck speeds while performing gravity-defying stunts that would be impossible in real life. The beautifully designed tracks in <strong>Impossible Car Stunt</strong> create an exhilarating environment where skill and precision are your keys to success. From narrow pathways suspended in the clouds to massive mega ramps that launch you into the stratosphere, every track in <strong>Impossible Car Stunt</strong> offers a fresh test of your driving abilities.
                  </p>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    As you progress through <strong>Impossible Car Stunt</strong>, you'll encounter increasingly challenging tracks that will push your skills to their absolute limits. The game's realistic physics engine means that every turn, jump, and landing requires careful timing and precision. Master the art of drifting around sharp corners, execute perfect jumps over massive gaps, and stick your landings to maintain maximum speed throughout each course in <strong>Impossible Car Stunt</strong>. The thrill of conquering these impossible tracks creates a uniquely satisfying gaming experience that will keep you motivated to improve your times and perfect your stunts.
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
                  Why Impossible Car Stunt is the Best Racing Game
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <strong>Impossible Car Stunt</strong> represents the pinnacle of free browser-based racing games, offering premium gaming quality without any cost or download requirements. The game's combination of stunning visuals, realistic physics, challenging gameplay, and instant accessibility makes <strong>Impossible Car Stunt</strong> a must-play for anyone who enjoys racing games and stunt driving. Unlike many other racing games that require lengthy downloads or expensive purchases, <strong>Impossible Car Stunt</strong> is completely free to play and accessible with just a single click.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    The developers of <strong>Impossible Car Stunt</strong> have created a game that perfectly balances challenge and fun. Each track in <strong>Impossible Car Stunt</strong> is carefully designed to provide a unique challenge while remaining fair and achievable with practice. The checkpoint system in <strong>Impossible Car Stunt</strong> ensures that you can retry challenging sections without starting from the beginning, allowing you to practice difficult stunts and perfect your racing lines. This thoughtful design makes <strong>Impossible Car Stunt</strong> accessible to newcomers while still providing depth for experienced players.
                  </p>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    For racing game enthusiasts seeking something beyond traditional track racing, <strong>Impossible Car Stunt</strong> delivers unprecedented excitement through its innovative impossible track design. The vertical gameplay elements and sky-high environments create a sense of danger and excitement that elevates the racing experience to new heights. Whether you're competing for the fastest completion times, practicing advanced stunt techniques, or simply enjoying the thrill of high-speed racing on impossible tracks, <strong>Impossible Car Stunt</strong> provides endless entertainment value that will keep you coming back for more.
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
                  Master the Art of Stunt Driving
                </h2>
                <div className="prose prose-slate max-w-none">
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    Becoming a master at <strong>Impossible Car Stunt</strong> requires more than just fast reflexes—it demands strategic thinking, precise control, and a deep understanding of the game's physics. In <strong>Impossible Car Stunt</strong>, every successful stunt execution and course completion builds your confidence, encouraging you to tackle even more challenging tracks. The game's addictive gameplay loop keeps you motivated to improve your times, perfect your stunts, and conquer every obstacle in your path.
                  </p>
                  <p className={`leading-relaxed mb-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    The key to success in <strong>Impossible Car Stunt</strong> lies in understanding the relationship between speed and control. While it might be tempting to floor the accelerator and race at maximum speed, the narrow tracks and sharp turns in <strong>Impossible Car Stunt</strong> require a more measured approach. Learning when to accelerate, when to brake, and when to drift is essential for mastering <strong>Impossible Car Stunt</strong>. As you spend more time with the game, you'll develop an intuitive feel for your vehicle's handling characteristics and the optimal racing lines through each track.
                  </p>
                  <p className={`leading-relaxed ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    One of the most satisfying aspects of <strong>Impossible Car Stunt</strong> is the sense of progression you'll experience as your skills improve. Tracks that seemed impossible on your first attempt will become manageable with practice, and you'll find yourself executing stunts with increasing confidence and precision. The game rewards persistence and dedication, making every victory in <strong>Impossible Car Stunt</strong> feel truly earned. Whether you're aiming to complete every track, achieve the fastest times, or simply enjoy the thrill of stunt driving, <strong>Impossible Car Stunt</strong> offers a deeply rewarding experience that grows with you.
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
                  Game Features
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: "🏎️", title: "Multiple Sports Cars", desc: "Choose from a variety of high-performance vehicles" },
                    { icon: "🌟", title: "Stunning 3D Graphics", desc: "Immersive HD visuals and realistic environments" },
                    { icon: "🎯", title: "Challenging Tracks", desc: "Navigate impossible sky-high racing circuits" },
                    { icon: "⚙️", title: "Realistic Physics", desc: "Experience authentic car handling and dynamics" },
                    { icon: "🔄", title: "Checkpoint System", desc: "Resume from checkpoints when you fall off" },
                    { icon: "🚀", title: "Gravity-Defying Stunts", desc: "Perform incredible aerial maneuvers" },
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
                  How to Play
                </h2>
                <div className="space-y-4">
                  {[
                    {
                      title: "Control Your Car",
                      desc: "Use W to accelerate, S to brake, and A/D to steer left and right."
                    },
                    {
                      title: "Stay on Track",
                      desc: "Navigate carefully along the narrow sky-high tracks. One wrong move and you'll plummet to the ground!"
                    },
                    {
                      title: "Perform Stunts",
                      desc: "Master loops, jumps, and sharp turns to complete each level. Speed and precision are key!"
                    },
                    {
                      title: "Reach the Finish Line",
                      desc: "Complete each track to unlock more challenging levels and prove you're the ultimate stunt driver!"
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
                          {index === 0 && (
                            <>
                              {' '}Use <kbd className={`px-2 py-1 rounded text-xs ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>W</kbd> to accelerate, <kbd className={`px-2 py-1 rounded text-xs ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>S</kbd> to brake, and <kbd className={`px-2 py-1 rounded text-xs ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>A</kbd>/<kbd className={`px-2 py-1 rounded text-xs ${isDarkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>D</kbd> to steer left and right.
                            </>
                          )}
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
                    src="/impossible-car-stunt.jpeg"
                    alt="Impossible Car Stunt Game Preview"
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
                      { label: 'Genre', value: 'Racing & Driving' },
                      { label: 'Platform', value: 'Web Browser' },
                      { label: 'Developer', value: 'Game Ashlar' },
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
                    Why Play?
                  </h2>
                  <ul className="space-y-3 text-sm">
                    {[
                      "No download or installation required",
                      "Play instantly in your browser",
                      "Works on PC and mobile devices",
                      "Challenging gameplay for all skill levels",
                      "Stunning 3D graphics and smooth performance"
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
              Tips for Success
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "Start Slow", desc: "Don't rush into high speeds immediately. Learn the track layout and master control before pushing your limits." },
                { title: "Use Checkpoints Wisely", desc: "Take advantage of the checkpoint system to practice difficult sections without starting over." },
                { title: "Master the Turns", desc: "Sharp turns require precise control. Slow down before turns and accelerate smoothly out of them." },
                { title: "Practice Makes Perfect", desc: "Each level gets progressively harder. Don't get discouraged—persistence and practice are key to mastering impossible tracks!" }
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

          <section className={`backdrop-blur-sm rounded-xl p-6 sm:p-8 border mb-8 ${
            isDarkMode
              ? 'bg-slate-800/30 border-slate-700/30'
              : 'bg-white/60 border-slate-200'
          }`}>
            <h2 className={`text-2xl sm:text-3xl font-bold mb-6 flex items-center gap-3 ${
              isDarkMode ? 'text-white' : 'text-slate-900'
            }`}>
              <span className="w-1 h-8 bg-gradient-to-b from-orange-500 to-red-600 rounded-full"></span>
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  question: "What is Impossible Car Stunt?",
                  answer: "Impossible Car Stunt is a free online racing game where you drive high-performance sports cars on impossible tracks suspended in the sky. The game features gravity-defying stunts, mega ramps, and challenging obstacles that test your driving skills to the limit."
                },
                {
                  question: "Is Impossible Car Stunt free to play?",
                  answer: "Yes! Impossible Car Stunt is completely free to play. You don't need to pay anything, create an account, or download any software. Simply open the game in your web browser and start playing immediately."
                },
                {
                  question: "Do I need to download Impossible Car Stunt?",
                  answer: "No downloads required! Impossible Car Stunt is an HTML5 browser game that runs directly in your web browser. This means you can play instantly on any device with an internet connection without installing anything."
                },
                {
                  question: "What are the controls for Impossible Car Stunt?",
                  answer: "The controls are simple and intuitive. Use the W key to accelerate, S to brake or reverse, and A/D keys to steer left and right. On mobile devices, you can use on-screen touch controls to navigate your car through the impossible tracks."
                },
                {
                  question: "Can I play Impossible Car Stunt on mobile devices?",
                  answer: "Yes! Impossible Car Stunt is optimized for both desktop and mobile devices. You can enjoy the full gaming experience on your smartphone or tablet through your mobile browser, making it perfect for gaming on the go."
                },
                {
                  question: "How many levels are in Impossible Car Stunt?",
                  answer: "Impossible Car Stunt features multiple challenging levels with progressively increasing difficulty. Each level presents unique track designs, obstacles, and stunts that will test different aspects of your driving skills."
                },
                {
                  question: "What happens if I fall off the track in Impossible Car Stunt?",
                  answer: "If you fall off the track, don't worry! Impossible Car Stunt features a checkpoint system that allows you to restart from the last checkpoint you passed, rather than starting the entire level over. This makes it easier to practice difficult sections and master challenging stunts."
                },
                {
                  question: "Why is Impossible Car Stunt so popular?",
                  answer: "Impossible Car Stunt has become popular due to its perfect combination of challenging gameplay, stunning 3D graphics, realistic physics, and instant accessibility. The game offers a unique racing experience with sky-high tracks and gravity-defying stunts that you won't find in traditional racing games."
                },
                {
                  question: "Can I play Impossible Car Stunt with friends?",
                  answer: "While Impossible Car Stunt is primarily a single-player experience, you can compete with friends by comparing completion times and challenging each other to beat your best scores on different tracks."
                },
                {
                  question: "What makes Impossible Car Stunt different from other racing games?",
                  answer: "Impossible Car Stunt stands out with its unique impossible track design featuring narrow pathways suspended thousands of feet in the air, mega ramps, loops, and extreme vertical elements. The combination of realistic physics, stunning visuals, and the constant danger of falling creates an unmatched adrenaline-pumping experience."
                }
              ].map((faq, index) => (
                <details
                  key={index}
                  className={`group rounded-lg border transition-all ${
                    isDarkMode
                      ? 'bg-slate-700/20 border-slate-600/30 hover:border-orange-500/50'
                      : 'bg-slate-50 border-slate-200 hover:border-orange-500/50'
                  }`}
                >
                  <summary className={`cursor-pointer p-4 font-semibold flex items-center justify-between ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    <span className="flex items-center gap-3">
                      <span className="text-orange-500">❓</span>
                      {faq.question}
                    </span>
                    <svg
                      className="w-5 h-5 transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className={`p-4 pt-0 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {faq.answer}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <section className={`backdrop-blur-sm rounded-xl p-8 sm:p-12 border text-center ${
            isDarkMode
              ? 'bg-gradient-to-br from-orange-600/10 to-red-600/10 border-orange-500/20'
              : 'bg-gradient-to-br from-orange-50 to-red-50 border-orange-300'
          }`}>
            <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Ready for the Ultimate Challenge?
            </h2>
            <p className={`text-lg mb-8 max-w-2xl mx-auto ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
              Test your skills on the most impossible tracks ever created. Can you conquer the sky-high circuits and become the ultimate stunt driver?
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
              <p className="mb-2">© 2024 Impossible Car Stunt. All rights reserved.</p>
              <p>Experience the thrill of gravity-defying racing action - play free in your browser!</p>
            </div>
          </div>
        </footer>
      </div>
  );
}
