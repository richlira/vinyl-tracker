"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GENRES, DECADES } from "@/lib/types";

export function FilterBar({
  genre,
  decade,
  onGenreChange,
  onDecadeChange,
}: {
  genre: string;
  decade: string;
  onGenreChange: (v: string) => void;
  onDecadeChange: (v: string) => void;
}) {
  return (
    <div className="flex gap-3">
      <Select value={genre} onValueChange={onGenreChange}>
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="All Genres" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Genres</SelectItem>
          {GENRES.map((g) => (
            <SelectItem key={g} value={g}>
              {g}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={decade} onValueChange={onDecadeChange}>
        <SelectTrigger className="w-[160px]">
          <SelectValue placeholder="All Decades" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Decades</SelectItem>
          {DECADES.map((d) => (
            <SelectItem key={d} value={d}>
              {d}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
