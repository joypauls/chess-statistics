import type {
  AggregatedMove,
  ColorFilter,
  HeatmapRecord,
  PieceFilter,
  SquareHeat,
} from "@/lib/types";

type FilterOptions = {
  timeClass: string;
  maxPly: number;
  color: ColorFilter;
  piece: PieceFilter;
};

export function filterRecords(
  records: HeatmapRecord[],
  options: FilterOptions
): HeatmapRecord[] {
  return records.filter((record) => {
    if (record.timeClass !== options.timeClass) return false;
    if (record.ply > options.maxPly) return false;
    if (options.color !== "both" && record.color !== options.color) return false;
    if (options.piece !== "all" && record.piece !== options.piece) return false;
    return true;
  });
}

export function aggregateMoves(records: HeatmapRecord[]): AggregatedMove[] {
  const map = new Map<string, AggregatedMove>();

  for (const record of records) {
    const key = `${record.from}-${record.to}`;
    const existing = map.get(key);

    if (existing) {
      existing.count += record.count;
    } else {
      map.set(key, {
        from: record.from,
        to: record.to,
        count: record.count,
      });
    }
  }

  return [...map.values()].sort((a, b) => b.count - a.count);
}

export function aggregateDestinationHeat(records: HeatmapRecord[]): SquareHeat[] {
  const map = new Map<string, SquareHeat>();

  for (const record of records) {
    const existing = map.get(record.to);

    if (existing) {
      existing.count += record.count;
    } else {
      map.set(record.to, {
        square: record.to,
        count: record.count,
      });
    }
  }

  return [...map.values()].sort((a, b) => b.count - a.count);
}
