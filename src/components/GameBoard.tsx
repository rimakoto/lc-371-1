import { useState, useEffect, useRef } from 'react';
import type { Tile as TileType, Point } from '@/types/game';
import { Tile } from './Tile';
import { PathLine } from './PathLine';

interface GameBoardProps {
  grid: (TileType | null)[][];
  rows: number;
  cols: number;
  onTileClick: (tile: TileType) => void;
  currentPath: Point[];
  showingPath: boolean;
  shakeTileId: string | null;
}

const CELL_SIZE = 56;
const GAP = 8;
const PADDING = 20;

export function GameBoard({
  grid,
  rows,
  cols,
  onTileClick,
  currentPath,
  showingPath,
  shakeTileId,
}: GameBoardProps) {
  const [cellSize, setCellSize] = useState(CELL_SIZE);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.clientWidth - PADDING * 2;
      const availableWidth = containerWidth - GAP * (cols - 1);
      const newSize = Math.floor(availableWidth / cols);
      setCellSize(Math.min(Math.max(newSize, 40), CELL_SIZE));
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [cols]);

  const boardWidth = cols * cellSize + (cols - 1) * GAP + PADDING * 2;
  const boardHeight = rows * cellSize + (rows - 1) * GAP + PADDING * 2;

  const tiles: TileType[] = [];
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      const tile = grid[r]?.[c];
      if (tile) tiles.push(tile);
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-white/60 backdrop-blur-sm rounded-[2rem] shadow-cute p-3 sm:p-4 border border-white/70">
        <div
          ref={containerRef}
          className="relative mx-auto rounded-3xl overflow-hidden"
          style={{
            width: boardWidth,
            height: boardHeight,
            background:
              'radial-gradient(circle at 20% 20%, rgba(152, 216, 200, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 140, 105, 0.12) 0%, transparent 50%), linear-gradient(135deg, #FFFBF2 0%, #FFF8E7 50%, #FEF5D9 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'radial-gradient(circle, #FF8C69 1px, transparent 1px)',
              backgroundSize: `${cellSize / 2}px ${cellSize / 2}px`,
            }}
          />

          <PathLine
            path={currentPath}
            cellSize={cellSize}
            gap={GAP}
            padding={PADDING}
            visible={showingPath}
          />

          <div
            className="absolute inset-0"
            style={{
              padding: PADDING,
            }}
          >
            <div
              className="grid w-full h-full"
              style={{
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gridTemplateRows: `repeat(${rows}, 1fr)`,
                gap: GAP,
              }}
            >
              {Array.from({ length: rows * cols }).map((_, idx) => {
                const r = Math.floor(idx / cols) + 1;
                const c = (idx % cols) + 1;
                const tile = grid[r]?.[c];

                if (!tile) {
                  return (
                    <div
                      key={`empty-${r}-${c}`}
                      className="rounded-2xl"
                    >
                      <div className="w-full h-full rounded-2xl bg-gray-100/40 border-2 border-dashed border-gray-200/50" />
                    </div>
                  );
                }

                return (
                  <Tile
                    key={tile.id}
                    tile={tile}
                    onClick={onTileClick}
                    isShaking={tile.id === shakeTileId}
                    style={{}}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
