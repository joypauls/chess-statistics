export type Piece = "P" | "N" | "B" | "R" | "Q" | "K";
export type PieceFilter = Piece | "all";
export type ColorFilter = "white" | "black" | "both";

export type HeatmapRecord = {
  timeClass: string;
  ply: number;
  color: "white" | "black";
  piece: Piece;
  from: string;
  to: string;
  count: number;
};

export type OpeningHeatmapData = {
  metadata: {
    generatedAt: string;
    sourceFiles: string[];
    maxGames: number;
    maxPlies: number;
    processedGames: number;
    includedGames: number;
    skippedGames: number;
  };
  records: HeatmapRecord[];
};

export type AggregatedMove = {
  from: string;
  to: string;
  count: number;
};

export type SquareHeat = {
  square: string;
  count: number;
};
