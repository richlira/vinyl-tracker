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

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const vinyls = await getVinyls();
  const vinyl = vinyls.find((v) => v.id === id);
  
  if (!vinyl) {
    return NextResponse.json({ error: "Vinyl not found" }, { status: 404 });
  }
  
  return NextResponse.json(vinyl);
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const data = await request.json();
  const vinyls = await getVinyls();
  
  const index = vinyls.findIndex((v) => v.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Vinyl not found" }, { status: 404 });
  }
  
  vinyls[index] = {
    ...vinyls[index],
    artist: data.artist ?? vinyls[index].artist,
    title: data.title ?? vinyls[index].title,
    year: data.year ? Number(data.year) : vinyls[index].year,
    genre: data.genre ?? vinyls[index].genre,
    coverUrl: data.coverUrl ?? vinyls[index].coverUrl,
  };
  
  await saveVinyls(vinyls);
  
  return NextResponse.json(vinyls[index]);
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const vinyls = await getVinyls();
  
  const filtered = vinyls.filter((v) => v.id !== id);
  
  if (filtered.length === vinyls.length) {
    return NextResponse.json({ error: "Vinyl not found" }, { status: 404 });
  }
  
  await saveVinyls(filtered);
  
  return NextResponse.json({ success: true });
}
