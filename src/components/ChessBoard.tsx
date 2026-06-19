"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const files = ["a", "b", "c", "d", "e", "f", "g", "h"];
const ranks = ["8", "7", "6", "5", "4", "3", "2", "1"];

const SQ_COLOR = "#f0d9b5";
const HEAT_COLOR = "#b91c1c";

const startingPieces: Record<string, string> = {
  a1: "♜", b1: "♞", c1: "♝", d1: "♛", e1: "♚", f1: "♝", g1: "♞", h1: "♜",
  a2: "♟", b2: "♟", c2: "♟", d2: "♟", e2: "♟", f2: "♟", g2: "♟", h2: "♟",
  a8: "♜", b8: "♞", c8: "♝", d8: "♛", e8: "♚", f8: "♝", g8: "♞", h8: "♜",
  a7: "♟", b7: "♟", c7: "♟", d7: "♟", e7: "♟", f7: "♟", g7: "♟", h7: "♟",
};

const RANK_LABEL_W = "1.25rem";

interface Props {
  heatBySquare: Map<string, number>;
  children?: ReactNode;
}

export function ChessBoard({ heatBySquare, children }: Props) {
  return (
    <div className="w-full select-none">
      <div className="flex items-stretch">
        <div
          className="flex flex-col justify-around"
          style={{ width: RANK_LABEL_W, flexShrink: 0 }}
        >
          {ranks.map((rank) => (
            <span
              key={rank}
              className="text-center text-[10px] font-medium leading-none text-stone-400"
            >
              {rank}
            </span>
          ))}
        </div>

        <div
          className="relative flex-1 overflow-hidden rounded-sm"
          style={{
            aspectRatio: "1 / 1",
            boxShadow:
              "0 4px 28px rgba(74,58,42,0.22), 0 1px 6px rgba(74,58,42,0.12)",
          }}
        >
          <div className="absolute inset-0 grid grid-cols-8 grid-rows-8">
            {ranks.flatMap((rank) =>
              files.map((file) => {
                const square = `${file}${rank}`;
                const rankNum = parseInt(rank);
                const isWhitePiece = rankNum <= 2;
                const heatIntensity = heatBySquare.get(square) ?? 0;
                const pieceSymbol = startingPieces[square];

                return (
                  <div
                    key={square}
                    className="relative flex items-center justify-center"
                    style={{ backgroundColor: SQ_COLOR, boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.15)" }}
                  >
                    <motion.div
                      className="absolute inset-0"
                      animate={{
                        opacity:
                          heatIntensity > 0
                            ? 0.15 + heatIntensity * 0.72
                            : 0,
                      }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                      style={{ backgroundColor: HEAT_COLOR }}
                    />
                    {pieceSymbol && (
                      <span
                        className="relative z-10 select-none text-2xl leading-none md:text-4xl"
                        style={{
                          color: isWhitePiece ? "#ffffff" : "#1c1917",
                          filter: "drop-shadow(0 1px 2px rgba(100,100,100,0.5))",
                        }}
                      >
                        {pieceSymbol}
                      </span>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {children}
        </div>
      </div>

      <div
        className="grid grid-cols-8"
        style={{ marginLeft: RANK_LABEL_W }}
      >
        {files.map((file) => (
          <span
            key={file}
            className="text-center text-[10px] font-medium leading-none text-stone-400"
          >
            {file}
          </span>
        ))}
      </div>
    </div>
  );
}
