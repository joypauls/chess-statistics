"use client";

import { useEffect, useMemo, useState } from "react";
import {
  aggregateDestinationHeat,
  aggregateMoves,
  filterRecords,
} from "@/lib/heatmap";
import type {
  ColorFilter,
  OpeningHeatmapData,
  PieceFilter,
} from "@/lib/types";
import { ChessBoard } from "@/components/ChessBoard";
import { ArrowLayer } from "@/components/ArrowLayer";
import { FilterPanel } from "@/components/FilterPanel";

export function OpeningHeatmapBoard() {
  const [data, setData] = useState<OpeningHeatmapData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [timeClass, setTimeClass] = useState("rapid");
  const [maxPly, setMaxPly] = useState(8);
  const [color, setColor] = useState<ColorFilter>("both");
  const [piece, setPiece] = useState<PieceFilter>("all");

  useEffect(() => {
    fetch("/data/opening-heatmap.json")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load opening-heatmap.json");
        return response.json();
      })
      .then((json: OpeningHeatmapData) => setData(json))
      .catch((err: Error) => setError(err.message));
  }, []);

  const availableTimeClasses = useMemo(() => {
    if (!data) return ["rapid"];
    return [...new Set(data.records.map((r) => r.timeClass))].sort();
  }, [data]);

  const filteredRecords = useMemo(() => {
    if (!data) return [];
    return filterRecords(data.records, { timeClass, maxPly, color, piece });
  }, [data, timeClass, maxPly, color, piece]);

  const heat = useMemo(
    () => aggregateDestinationHeat(filteredRecords),
    [filteredRecords]
  );

  const moves = useMemo(
    () => aggregateMoves(filteredRecords).slice(0, 12),
    [filteredRecords]
  );

  const maxHeat = Math.max(...heat.map((h) => h.count), 1);
  const maxMove = Math.max(...moves.map((m) => m.count), 1);

  const heatBySquare = new Map(
    heat.map((h) => [h.square, h.count / maxHeat])
  );

  if (error) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-8 text-stone-800">
        <h2 className="text-xl font-semibold">No heatmap data found</h2>
        <p className="mt-2 text-sm text-stone-500">
          Create <code className="font-mono">public/data/opening-heatmap.json</code> first,
          then restart or refresh the app.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-8 text-stone-400">
        Loading opening heatmap…
      </div>
    );
  }

  return (
    <section className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-stone-400">
          Openings Heatmap
        </p>
        {/* <h2 className="mt-3 text-4xl font-bold tracking-tight text-stone-900 md:text-6xl">
          Human opening,
          <br className="hidden sm:block" />
          {" "}rendered as heat.
        </h2> */}
        <p className="mt-4 max-w-xl text-base text-stone-500">
          Common early moves shown as crimson heat and flow arrows.
          Filter by time control, depth, side, and piece type.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_272px]">
        <ChessBoard heatBySquare={heatBySquare}>
          <ArrowLayer moves={moves} maxMove={maxMove} />
        </ChessBoard>

        <FilterPanel
          timeClass={timeClass}
          availableTimeClasses={availableTimeClasses}
          maxPly={maxPly}
          color={color}
          piece={piece}
          filteredCount={filteredRecords.length}
          moveCount={moves.length}
          onTimeClassChange={setTimeClass}
          onMaxPlyChange={setMaxPly}
          onColorChange={setColor}
          onPieceChange={setPiece}
        />
      </div>
    </section>
  );
}
