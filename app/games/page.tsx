import Filter from "../components/filter";
import GameList from "../components/GameList";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#0a0f18] p-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-600 mb-4">
            Gaming Boi
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-2xl mx-auto">
            Discover the best free-to-play games across all platforms.
          </p>
        </header>

        <Suspense fallback={<div className="text-center text-slate-900 dark:text-white">Loading filters...</div>}>
          <Filter />
          <GameList />
        </Suspense>
      </div>
    </main>
  );
}
