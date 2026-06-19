import type { AggregatedMove } from "@/lib/types";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

function squareCenter(square: string) {
  const file = square[0];
  const rank = square[1];
  const x = files.indexOf(file) * 12.5 + 6.25;
  const y = ranks.indexOf(rank) * 12.5 + 6.25;
  return { x, y };
}

function Arrow({
  from,
  to,
  intensity,
}: {
  from: string;
  to: string;
  intensity: number;
}) {
  const start = squareCenter(from);
  const end = squareCenter(to);

  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist === 0) return null;

  const arrowLen = 3.5;
  const shortenRatio = Math.max(0, (dist - arrowLen)) / dist;
  const tipX = start.x + dx * shortenRatio;
  const tipY = start.y + dy * shortenRatio;

  const midX = (start.x + tipX) / 2 - dy * 0.18;
  const midY = (start.y + tipY) / 2 + dx * 0.18;

  const strokeWidth = 0.5 + intensity * 2.2;
  const opacity = 0.3 + intensity * 0.65;

  return (
    <g opacity={opacity}>
      <path
        d={`M ${start.x} ${start.y} Q ${midX} ${midY} ${tipX} ${tipY}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        markerEnd="url(#chess-arrow-head)"
      />
    </g>
  );
}

export function ArrowLayer({
  moves,
  maxMove,
}: {
  moves: AggregatedMove[];
  maxMove: number;
}) {
  if (moves.length === 0) return null;

  return (
    <svg
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full text-amber-700"
      preserveAspectRatio="none"
    >
      <defs>
        <marker
          id="chess-arrow-head"
          markerWidth="4"
          markerHeight="4"
          refX="0"
          refY="2"
          orient="auto"
          markerUnits="userSpaceOnUse"
        >
          <polygon points="0,0.3 3.5,2 0,3.7" fill="currentColor" />
        </marker>
      </defs>
      {moves.map((move) => (
        <Arrow
          key={`${move.from}-${move.to}`}
          from={move.from}
          to={move.to}
          intensity={move.count / maxMove}
        />
      ))}
    </svg>
  );
}
