"use client";

import type { ColorFilter, PieceFilter } from "@/lib/types";

const PIECE_OPTIONS: { value: PieceFilter; label: string; symbol: string }[] = [
  { value: "all", label: "All", symbol: "All" },
  { value: "P", label: "Pawns", symbol: "♟" },
  { value: "N", label: "Knights", symbol: "♞" },
  { value: "B", label: "Bishops", symbol: "♝" },
  { value: "R", label: "Rooks", symbol: "♜" },
  { value: "Q", label: "Queens", symbol: "♛" },
  { value: "K", label: "Kings", symbol: "♚" },
];

const COLOR_OPTIONS: { value: ColorFilter; label: string }[] = [
  { value: "both", label: "Both" },
  { value: "white", label: "White" },
  { value: "black", label: "Black" },
];

function PillGroup<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={[
            "rounded-full px-3 py-1 text-sm font-medium transition-colors",
            value === opt.value
              ? "bg-stone-800 text-stone-50 shadow-sm"
              : "bg-stone-100 text-stone-600 hover:bg-stone-200",
          ].join(" ")}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

interface Props {
  timeClass: string;
  availableTimeClasses: string[];
  maxPly: number;
  color: ColorFilter;
  piece: PieceFilter;
  filteredCount: number;
  moveCount: number;
  onTimeClassChange: (v: string) => void;
  onMaxPlyChange: (v: number) => void;
  onColorChange: (v: ColorFilter) => void;
  onPieceChange: (v: PieceFilter) => void;
}

export function FilterPanel({
  timeClass,
  availableTimeClasses,
  maxPly,
  color,
  piece,
  filteredCount,
  moveCount,
  onTimeClassChange,
  onMaxPlyChange,
  onColorChange,
  onPieceChange,
}: Props) {
  const timeOptions = availableTimeClasses.map((tc) => ({
    value: tc,
    label: tc.charAt(0).toUpperCase() + tc.slice(1),
  }));

  const pieceOptions = PIECE_OPTIONS.map((opt) => ({
    value: opt.value,
    label: opt.value === "all" ? "All" : opt.symbol,
  }));

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-400">
        View
      </h2>

      <div className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-stone-500">
            Time control
          </p>
          <PillGroup
            options={timeOptions}
            value={timeClass}
            onChange={onTimeClassChange}
          />
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
              Opening depth
            </p>
            <span className="rounded-full bg-stone-800 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-stone-50">
              ply {maxPly}
            </span>
          </div>
          <input
            type="range"
            min="1"
            max="12"
            value={maxPly}
            onChange={(e) => onMaxPlyChange(Number(e.target.value))}
          />
          <div className="mt-1 flex justify-between text-[10px] text-stone-400">
            <span>1</span>
            <span>12</span>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-stone-500">
            Color
          </p>
          <PillGroup
            options={COLOR_OPTIONS}
            value={color}
            onChange={onColorChange}
          />
        </div>

        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-stone-500">
            Piece
          </p>
          <PillGroup
            options={pieceOptions}
            value={piece}
            onChange={onPieceChange}
          />
        </div>
      </div>

      <div className="mt-auto border-t border-stone-100 pt-4">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold tabular-nums text-stone-900">
            {moveCount}
          </span>
          <span className="text-sm text-stone-500">
            top flow{moveCount !== 1 ? "s" : ""}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-stone-400">
          from{" "}
          <span className="font-medium text-stone-600">
            {filteredCount.toLocaleString()}
          </span>{" "}
          filtered records
        </p>
      </div>
    </div>
  );
}
