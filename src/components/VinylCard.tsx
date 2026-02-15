"use client";

import { Album } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2, Disc3 } from "lucide-react";

export function VinylCard({
  album,
  onDelete,
}: {
  album: Album;
  onDelete: (id: string) => void;
}) {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-square bg-muted">
        {album.coverUrl ? (
          <img
            src={album.coverUrl}
            alt={`${album.title} by ${album.artist}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <Disc3 className="h-16 w-16 text-muted-foreground/40" />
          </div>
        )}
        <Button
          variant="destructive"
          size="icon"
          className="absolute top-2 right-2 h-8 w-8 opacity-0 transition-opacity group-hover:opacity-100"
          onClick={() => onDelete(album.id)}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
      <CardContent className="p-4">
        <h3 className="truncate font-semibold">{album.title}</h3>
        <p className="truncate text-sm text-muted-foreground">{album.artist}</p>
        <div className="mt-2 flex items-center gap-2">
          <Badge variant="secondary">{album.genre}</Badge>
          <span className="text-xs text-muted-foreground">{album.year}</span>
        </div>
      </CardContent>
    </Card>
  );
}
