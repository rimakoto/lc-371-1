import type { Tile } from '@/types/game';

export const FOOD_EMOJIS = ['🍙', '🍰', '🍓', '🍔', '🍕', '🍜', '🍣', '🍩', '🎂', '🍪', '🍎', '🍇'];

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface GridOptions {
  rows: number;
  cols: number;
  foodTypes?: number;
}

export function generateGrid(options: GridOptions): {
  grid: (Tile | null)[][];
  remainingPairs: number;
} {
  const { rows, cols, foodTypes = 8 } = options;
  const totalCells = rows * cols;
  const pairsNeeded = totalCells / 2;

  if (totalCells % 2 !== 0) {
    throw new Error('Total cells must be even');
  }

  const emojis = FOOD_EMOJIS.slice(0, foodTypes);
  const types: number[] = [];

  for (let i = 0; i < pairsNeeded; i++) {
    const type = i % emojis.length;
    types.push(type, type);
  }

  const shuffledTypes = shuffle(types);

  const innerGrid: Tile[][] = [];
  let idx = 0;

  for (let r = 0; r < rows; r++) {
    const row: Tile[] = [];
    for (let c = 0; c < cols; c++) {
      const type = shuffledTypes[idx];
      row.push({
        id: `tile-${r}-${c}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        type,
        emoji: emojis[type],
        row: r + 1,
        col: c + 1,
        matched: false,
        selected: false,
      });
      idx++;
    }
    innerGrid.push(row);
  }

  const paddedRows = rows + 2;
  const paddedCols = cols + 2;
  const grid: (Tile | null)[][] = [];

  for (let r = 0; r < paddedRows; r++) {
    const row: (Tile | null)[] = [];
    for (let c = 0; c < paddedCols; c++) {
      if (r === 0 || r === paddedRows - 1 || c === 0 || c === paddedCols - 1) {
        row.push(null);
      } else {
        row.push(innerGrid[r - 1][c - 1]);
      }
    }
    grid.push(row);
  }

  return { grid, remainingPairs: pairsNeeded };
}

export function reshuffleGrid(grid: (Tile | null)[][]): (Tile | null)[][] {
  const rows = grid.length;
  const cols = grid[0].length;
  const innerRows = rows - 2;
  const innerCols = cols - 2;

  const activeTiles: Tile[] = [];
  const positions: { row: number; col: number }[] = [];

  for (let r = 1; r <= innerRows; r++) {
    for (let c = 1; c <= innerCols; c++) {
      const tile = grid[r][c];
      if (tile && !tile.matched) {
        activeTiles.push({ ...tile });
        positions.push({ row: r, col: c });
      }
    }
  }

  const shuffledTiles = shuffle(activeTiles);

  const newGrid: (Tile | null)[][] = grid.map((row) => row.map((cell) => (cell ? { ...cell } : null)));

  for (let r = 1; r <= innerRows; r++) {
    for (let c = 1; c <= innerCols; c++) {
      const tile = newGrid[r][c];
      if (tile && !tile.matched) {
        newGrid[r][c] = null;
      }
    }
  }

  positions.forEach((pos, i) => {
    const tile = shuffledTiles[i];
    newGrid[pos.row][pos.col] = {
      ...tile,
      row: pos.row,
      col: pos.col,
      id: `tile-${pos.row}-${pos.col}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
  });

  return newGrid;
}
