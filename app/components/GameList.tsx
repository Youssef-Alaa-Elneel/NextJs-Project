"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Game } from "../types";
import GameCard from "./GameCard";

export default function GameList() {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "all";
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchGames() {
      setLoading(true);
      try {
        const res = await fetch(`/api/games?category=${category}`);
        if (res.ok) {
          const data = await res.json();
          setGames(data);
        }
      } catch (error) {
        console.error("Error fetching games:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchGames();
  }, [category]);

  if (loading) {
    return <div className="text-center text-white text-2xl py-20">Loading games...</div>;
  }

  if (!games || games.length === 0) {
    return <div className="text-center text-white text-xl py-20">No games found for this category.</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
