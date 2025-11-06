export interface Game {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  image: string;
  iframeUrl: string;
  developer: string;
  addedDate: string;
  isNew: boolean;
}

export const gamesData: Game[] = [
  {
    id: "impossible-car-stunt-2022",
    title: "Impossible Car Stunt 2022",
    slug: "impossible-car-stunt-2022",
    category: "Racing & Driving",
    description: "Welcome to the world of real impossible tracks car racing games. Enjoy the real impossible track race on the endless extreme impossible tracks in the sky highs.",
    image: "/impossible-car-stunt.jpeg",
    iframeUrl: "//html5.gamedistribution.com/rvvASMiM/fe68fa1a7ec14b579db34bcb6d4e2eac/index.html?gd_sdk_referrer_url=https%3A%2F%2Fgamedistribution.com%2Fgames%2Fimpossible-car-stunt-2022&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL2dhbWVkaXN0cmlidXRpb24uY29tL2dhbWVzL2ltcG9zc2libGUtY2FyLXN0dW50LTIwMjIiLCJwYXJlbnREb21haW4iOiJnYW1lZGlzdHJpYnV0aW9uLmNvbSIsInRvcERvbWFpbiI6ImltcG9zc2libGVjYXJzdHVudC5jb20iLCJoYXNJbXByZXNzaW9uIjpmYWxzZSwibG9hZGVyRW5hYmxlZCI6dHJ1ZSwiaG9zdCI6Imh0bWw1LmdhbWVkaXN0cmlidXRpb24uY29tIiwidmVyc2lvbiI6IjEuNS4xOCJ9",
    developer: "Game Ashlar",
    addedDate: "2024-01-15",
    isNew: false
  },
  {
    id: "stunt-extreme-car-simulator",
    title: "Stunt Extreme Car Simulator",
    slug: "stunt-extreme-car-simulator",
    category: "Simulation",
    description: "Get ready to perform impossible stunts with HD cars. Enjoy driving fast cars experience on impossible tracks with several hurdles.",
    image: "/stunt-extreme-car-simulator.jpeg",
    iframeUrl: "//html5.gamedistribution.com/rvvASMiM/78cd48112e924b31bf642319f5e2ccf5/index.html?gd_sdk_referrer_url=https%3A%2F%2Fgamedistribution.com%2Fgames%2Fstunt-extreme-car-simulator&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL2dhbWVkaXN0cmlidXRpb24uY29tL2dhbWVzL3N0dW50LWV4dHJlbWUtY2FyLXNpbXVsYXRvciIsInBhcmVudERvbWFpbiI6ImdhbWVkaXN0cmlidXRpb24uY29tIiwidG9wRG9tYWluIjoiaW1wb3NzaWJsZWNhcnN0dW50LmNvbSIsImhhc0ltcHJlc3Npb24iOmZhbHNlLCJsb2FkZXJFbmFibGVkIjp0cnVlLCJob3N0IjoiaHRtbDUuZ2FtZWRpc3RyaWJ1dGlvbi5jb20iLCJ2ZXJzaW9uIjoiMS41LjE4In0%3D",
    developer: "AvariGames",
    addedDate: "2025-11-06",
    isNew: true
  },
  {
    id: "mega-ramp-stunt-cars",
    title: "Mega Ramp Stunt Cars",
    slug: "mega-ramp-stunt-cars",
    category: "Racing & Driving",
    description: "Mega Ramp Stunt Cars is an adventurous driving game. Drive your car on some tricky and dangerous track performing some impossible stunts. Choose vehicle and gear up the car to show your racing skill on those mega ramps.",
    image: "/mega-ramp-stunt-cars.jpeg",
    iframeUrl: "https://www.coolmathgameskids.com/sdk/gd/mega-ramp-stunt-cars/",
    developer: "Matrix Info Service",
    addedDate: "2025-11-06",
    isNew: true
  },
  {
    id: "crazy-stunts-3d",
    title: "Crazy Stunts 3D",
    slug: "crazy-stunts-3d",
    category: "Racing & Driving",
    description: "Get behind the wheel and conquer extreme tracks! Jump from ramps, compete with players, complete modes and unlock new cars in this action-packed 3D stunt racing game!",
    image: "/crazy-stunts-3d.jpg",
    iframeUrl: "//html5.gamedistribution.com/rvvASMiM/7003f00653b24b0686c8d448eca7083b/index.html?gd_sdk_referrer_url=https%3A%2F%2Fgamedistribution.com%2Fgames%2Fcrazy-stunts-3d&gd_zone_config=eyJwYXJlbnRVUkwiOiJodHRwczovL2dhbWVkaXN0cmlidXRpb24uY29tL2dhbWVzL2NyYXp5LXN0dW50cy0zZCIsInBhcmVudERvbWFpbiI6ImdhbWVkaXN0cmlidXRpb24uY29tIiwidG9wRG9tYWluIjoiaW1wb3NzaWJsZWNhcnN0dW50LmNvbSIsImhhc0ltcHJlc3Npb24iOmZhbHNlLCJsb2FkZXJFbmFibGVkIjp0cnVlLCJob3N0IjoiaHRtbDUuZ2FtZWRpc3RyaWJ1dGlvbi5jb20iLCJ2ZXJzaW9uIjoiMS41LjE4In0%3D",
    developer: "Mirra Games",
    addedDate: "2025-11-06",
    isNew: true
  }
];

export const categories = [
  "All",
  "Racing & Driving",
  "Simulation",
  "Adventure",
  "Casual",
  ".IO"
];

export function getGameBySlug(slug: string): Game | undefined {
  return gamesData.find(game => game.slug === slug);
}

export function getGamesByCategory(category: string): Game[] {
  if (category === "All") {
    return gamesData;
  }
  return gamesData.filter(game => game.category === category);
}

export function getNewGames(): Game[] {
  return gamesData.filter(game => game.isNew);
}

export function getLatestGames(limit: number = 4): Game[] {
  return [...gamesData]
    .sort((a, b) => new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime())
    .slice(0, limit);
}

