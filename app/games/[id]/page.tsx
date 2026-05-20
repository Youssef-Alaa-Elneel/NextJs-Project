import Image from "next/image";
import Link from "next/link";
import { GameDetails } from "../../types";

export default async function GameDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Notice we are fetching from the external API directly in this Server Component
  // or we could fetch from our internal absolute URL if we wanted.
  const res = await fetch(`https://www.freetogame.com/api/game?id=${id}`, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  
  if (!res.ok) {
    return (
      <div className="min-h-screen bg-[#0a0f18] flex items-center justify-center">
        <h1 className="text-white text-3xl">Game not found or failed to load.</h1>
      </div>
    );
  }

  let game: GameDetails;
  try {
    const text = await res.text();
    if (text.trim().startsWith('<')) {
      throw new Error('Received HTML block page');
    }
    game = JSON.parse(text);
  } catch (error) {
    console.error("Failed to parse game details:", error);
    // Fallback mock data
    game = {
      id: Number(id),
      title: "Fallback Game Data",
      thumbnail: "https://www.freetogame.com/g/540/thumbnail.jpg",
      short_description: "Failed to load actual game data due to network blocks.",
      description: "The FreeToGame API is currently unreachable from this network.",
      game_url: "#",
      genre: "Unknown",
      platform: "Unknown",
      publisher: "Unknown",
      developer: "Unknown",
      release_date: "Unknown",
      freetogame_profile_url: "#",
      status: "Unavailable",
      screenshots: []
    };
  }

  return (
    <main className="min-h-screen bg-[#0a0f18] text-white p-8">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-block mb-8 text-blue-400 hover:text-blue-300 transition-colors">
          &larr; Back to Games
        </Link>
        
        <div className="bg-[#1a2332] rounded-2xl overflow-hidden shadow-2xl border border-slate-700/50">
          <div className="relative w-full h-[400px]">
            <Image
              src={game.thumbnail}
              alt={game.title}
              fill
              className="object-cover"
              priority
            />
          </div>
          
          <div className="p-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{game.title}</h1>
            
            <div className="flex flex-wrap gap-3 mb-8">
              <span className="bg-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full font-semibold">
                {game.genre}
              </span>
              <span className="bg-slate-700 text-slate-300 px-4 py-1.5 rounded-full font-semibold">
                {game.platform}
              </span>
              <span className="bg-green-500/20 text-green-400 px-4 py-1.5 rounded-full font-semibold">
                {game.status}
              </span>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold mb-3 border-b border-slate-700 pb-2">About</h2>
                  <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{game.description}</p>
                </div>
                
                {game.screenshots && game.screenshots.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-3 border-b border-slate-700 pb-2">Screenshots</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {game.screenshots.map((img) => (
                        <div key={img.id} className="relative aspect-video rounded-lg overflow-hidden">
                          <Image src={img.image} alt="screenshot" fill className="object-cover" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="space-y-6 bg-[#0f1624] p-6 rounded-xl border border-slate-700/50 h-fit">
                <div>
                  <h3 className="text-slate-400 text-sm font-semibold mb-1">Developer</h3>
                  <p className="font-medium">{game.developer}</p>
                </div>
                <div>
                  <h3 className="text-slate-400 text-sm font-semibold mb-1">Publisher</h3>
                  <p className="font-medium">{game.publisher}</p>
                </div>
                <div>
                  <h3 className="text-slate-400 text-sm font-semibold mb-1">Release Date</h3>
                  <p className="font-medium">{game.release_date}</p>
                </div>
                
                <a 
                  href={game.game_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-center rounded-lg font-bold transition-all shadow-lg hover:shadow-blue-500/25"
                >
                  Play Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
