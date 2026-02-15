import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { Album } from "@/lib/types";

const DATA_FILE = path.join(process.cwd(), "data", "vinyls.json");

async function getVinyls(): Promise<Album[]> {
  try {
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveVinyls(albums: Album[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(albums, null, 2));
}

export async function GET() {
  const vinyls = await getVinyls();
  return NextResponse.json(vinyls);
}

export async function POST(request: Request) {
  const data = await request.json();
  const vinyls = await getVinyls();
  
  const album: Album = {
    id: crypto.randomUUID(),
    artist: data.artist,
    title: data.title,
    year: Number(data.year),
    genre: data.genre,
    coverUrl: data.coverUrl || `https://placehold.co/400x400/1a1a2e/FFF?text=${encodeURIComponent(data.title)}`,
    addedAt: new Date().toISOString(),
  };
  
  vinyls.push(album);
  await saveVinyls(vinyls);
  
  return NextResponse.json(album, { status: 201 });
}
