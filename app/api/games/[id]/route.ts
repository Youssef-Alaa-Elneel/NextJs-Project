import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  try {
    const res = await fetch(`https://www.freetogame.com/api/game?id=${id}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch game details: ${res.status}`);
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch game details' }, { status: 500 });
  }
}
