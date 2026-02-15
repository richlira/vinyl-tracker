"use client";

import { useEffect, useState } from "react";
import { Album } from "@/lib/types";
import { VinylCard } from "@/components/VinylCard";
import { VinylForm } from "@/components/VinylForm";
import { StatsDashboard } from "@/components/StatsDashboard";
import { FilterBar } from "@/components/FilterBar";
import { DarkModeToggle } from "@/components/DarkModeToggle";
import { Disc3, Loader2 } from "lucide-react";

export default function Home() {
  const [vinyls, setVinyls] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [genreFilter, setGenreFilter] = useState("all");
  const [decadeFilter, setDecadeFilter] = useState("all");

  const fetchVinyls = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/vinyls");
      const data = await res.json();
      setVinyls(data);
    } catch (error) {
      console.error("Failed to fetch vinyls:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVinyls();
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/vinyls/${id}`, { method: "DELETE" });
      setVinyls((prev) => prev.filter((v) => v.id !== id));
    } catch (error) {
      console.error("Failed to delete vinyl:", error);
    }
  };

  // Filter vinyls
  const filteredVinyls = vinyls.filter((vinyl) => {
    const matchesGenre = genreFilter === "all" || vinyl.genre === genreFilter;
    const matchesDecade =
      decadeFilter === "all" ||
      `${Math.floor(vinyl.year / 10) * 10}s` === decadeFilter;
    return matchesGenre && matchesDecade;
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Disc3 className="h-6 w-6" />
              </div>
              <h1 className="text-2xl font-bold tracking-tight">Vinyl Collection</h1>
            </div>
            <div className="flex items-center gap-3">
              <DarkModeToggle />
              <VinylForm onAdd={fetchVinyls} />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <StatsDashboard albums={vinyls} />

        <div className="mt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-semibold tracking-tight">
              Your Collection
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                ({filteredVinyls.length} {filteredVinyls.length === 1 ? "vinyl" : "vinyls"})
              </span>
            </h2>
            <FilterBar
              genre={genreFilter}
              decade={decadeFilter}
              onGenreChange={setGenreFilter}
              onDecadeChange={setDecadeFilter}
            />
          </div>

          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : filteredVinyls.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center text-center">
              <Disc3 className="h-16 w-16 text-muted-foreground/40" />
              <p className="mt-4 text-lg text-muted-foreground">
                {vinyls.length === 0
                  ? "Your collection is empty"
                  : "No vinyls match your filters"}
              </p>
              {vinyls.length === 0 && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Click &quot;Add Vinyl&quot; to start your collection
                </p>
              )}
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredVinyls.map((vinyl) => (
                <VinylCard
                  key={vinyl.id}
                  album={vinyl}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
