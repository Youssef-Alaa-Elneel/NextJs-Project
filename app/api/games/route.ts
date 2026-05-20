import { NextResponse } from 'next/server';

const mockGames = [
  {
    id: 540,
    title: "Overwatch 2",
    thumbnail: "https://www.freetogame.com/g/540/thumbnail.jpg",
    short_description: "A hero-focused first-person team shooter from Blizzard Entertainment.",
    game_url: "https://www.freetogame.com/open/overwatch-2",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "Activision Blizzard",
    developer: "Blizzard Entertainment",
    release_date: "2022-10-04",
    freetogame_profile_url: "https://www.freetogame.com/overwatch-2"
  },
  {
    id: 516,
    title: "PUBG: BATTLEGROUNDS",
    thumbnail: "https://www.freetogame.com/g/516/thumbnail.jpg",
    short_description: "Get into the action in one of the longest running battle royale games PUBG Battlegrounds.",
    game_url: "https://www.freetogame.com/open/pubg",
    genre: "Shooter",
    platform: "PC (Windows)",
    publisher: "KRAFTON, Inc.",
    developer: "KRAFTON, Inc.",
    release_date: "2022-01-12",
    freetogame_profile_url: "https://www.freetogame.com/pubg"
  }
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  
  let url = 'https://www.freetogame.com/api/games';
  if (category && category !== 'all') {
    url += `?category=${category}`;
  }

  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
    
    const text = await res.text();
    if (text.trim().startsWith('<')) {
       // It's likely an HTML block page
       throw new Error('Received HTML instead of JSON');
    }
    
    const data = JSON.parse(text);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Fetch games error:', error);
    // Fallback to mock data if the network is blocked
    let filtered = mockGames;
    if (category && category !== 'all') {
      filtered = mockGames.filter(g => g.genre.toLowerCase() === category.toLowerCase());
    }
    return NextResponse.json(filtered);
  }
}
