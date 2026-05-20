import Image from "next/image";
import Link from "next/link";
import { Game } from "../types";

export default function GameCard({ game }: { game: Game }) {
  return (
    <Link href={`/games/${game.id}`}>
      <div className="bg-white dark:bg-[#1a2332] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-slate-200 dark:border-slate-700/50 cursor-pointer h-full flex flex-col">
        <div className="relative w-full aspect-video">
          <Image
            src={game.thumbnail}
            alt={game.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-5 flex flex-col flex-grow">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 line-clamp-1">{game.title}</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2 flex-grow">{game.short_description}</p>
          <div className="flex justify-between items-center mt-auto">
            <span className="bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 text-xs px-3 py-1 rounded-full font-semibold">
              {game.genre}
            </span>
            <span className="bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300 text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1">
              {game.platform.includes('PC') ? '🖥️ PC' : '🎮 Web'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
