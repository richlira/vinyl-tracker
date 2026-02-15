"use client";

import { useMemo } from "react";
import { Album } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Disc3, Music, BarChart3, TrendingUp } from "lucide-react";

export function StatsDashboard({ albums }: { albums: Album[] }) {
  const stats = useMemo(() => {
    if (albums.length === 0) {
      return { total: 0, topGenre: "N/A", topDecade: "N/A", timeline: [] };
    }

    // Most collected genre
    const genreCounts: Record<string, number> = {};
    albums.forEach((a) => {
      genreCounts[a.genre] = (genreCounts[a.genre] || 0) + 1;
    });
    const topGenre = Object.entries(genreCounts).sort(
      (a, b) => b[1] - a[1]
    )[0][0];

    // Most collected decade
    const decadeCounts: Record<string, number> = {};
    albums.forEach((a) => {
      const decade = `${Math.floor(a.year / 10) * 10}s`;
      decadeCounts[decade] = (decadeCounts[decade] || 0) + 1;
    });
    const topDecade = Object.entries(decadeCounts).sort(
      (a, b) => b[1] - a[1]
    )[0][0];

    // Timeline: albums added over time (grouped by month)
    const monthCounts: Record<string, number> = {};
    albums.forEach((a) => {
      const date = new Date(a.addedAt);
      const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
      monthCounts[key] = (monthCounts[key] || 0) + 1;
    });

    const sortedMonths = Object.keys(monthCounts).sort();
    let cumulative = 0;
    const timeline = sortedMonths.map((month) => {
      cumulative += monthCounts[month];
      return { month, count: cumulative };
    });

    return { total: albums.length, topGenre, topDecade, timeline };
  }, [albums]);

  const maxCount = Math.max(...(stats.timeline.map((t) => t.count) || [1]), 1);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Vinyls</CardTitle>
            <Disc3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Top Genre</CardTitle>
            <Music className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.topGenre}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Top Decade</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.topDecade}</div>
          </CardContent>
        </Card>
      </div>

      {stats.timeline.length > 0 && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">
              Collection Growth
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex h-48 items-end gap-1">
              {stats.timeline.map((point) => (
                <div
                  key={point.month}
                  className="group relative flex flex-1 flex-col items-center"
                >
                  <div className="absolute -top-6 hidden rounded bg-popover px-2 py-1 text-xs text-popover-foreground shadow group-hover:block">
                    {point.count} vinyls
                  </div>
                  <div
                    className="w-full rounded-t bg-primary transition-all group-hover:bg-primary/80"
                    style={{
                      height: `${(point.count / maxCount) * 100}%`,
                      minHeight: "4px",
                    }}
                  />
                  <span className="mt-1 text-[10px] text-muted-foreground">
                    {point.month.slice(5)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
