import type { Tile, Point, PathResult } from '@/types/game';

type Grid = (Tile | null)[][];

function isEmpty(grid: Grid, row: number, col: number, startEnd?: Point): boolean {
  const rows = grid.length;
  const cols = grid[0].length;
  if (row < 0 || row >= rows || col < 0 || col >= cols) return false;
  const cell = grid[row][col];
  if (startEnd && row === startEnd.row && col === startEnd.col) return true;
  return cell === null || cell.matched;
}

function canPassStraight(
  grid: Grid,
  r1: number,
  c1: number,
  r2: number,
  c2: number,
  p1: Point,
  p2: Point,
): boolean {
  if (r1 === r2) {
    const minC = Math.min(c1, c2);
    const maxC = Math.max(c1, c2);
    for (let c = minC; c <= maxC; c++) {
      if (!isEmpty(grid, r1, c, p1) && !isEmpty(grid, r1, c, p2)) return false;
    }
    return true;
  }
  if (c1 === c2) {
    const minR = Math.min(r1, r2);
    const maxR = Math.max(r1, r2);
    for (let r = minR; r <= maxR; r++) {
      if (!isEmpty(grid, r, c1, p1) && !isEmpty(grid, r, c1, p2)) return false;
    }
    return true;
  }
  return false;
}

function findDirectPath(grid: Grid, p1: Point, p2: Point): Point[] | null {
  if (p1.row === p2.row || p1.col === p2.col) {
    if (canPassStraight(grid, p1.row, p1.col, p2.row, p2.col, p1, p2)) {
      return [p1, p2];
    }
  }
  return null;
}

function findOneCornerPath(grid: Grid, p1: Point, p2: Point): Point[] | null {
  const corner1: Point = { row: p1.row, col: p2.col };
  if (
    isEmpty(grid, corner1.row, corner1.col) &&
    canPassStraight(grid, p1.row, p1.col, corner1.row, corner1.col, p1, corner1) &&
    canPassStraight(grid, corner1.row, corner1.col, p2.row, p2.col, corner1, p2)
  ) {
    return [p1, corner1, p2];
  }

  const corner2: Point = { row: p2.row, col: p1.col };
  if (
    isEmpty(grid, corner2.row, corner2.col) &&
    canPassStraight(grid, p1.row, p1.col, corner2.row, corner2.col, p1, corner2) &&
    canPassStraight(grid, corner2.row, corner2.col, p2.row, p2.col, corner2, p2)
  ) {
    return [p1, corner2, p2];
  }

  return null;
}

function findTwoCornerPath(grid: Grid, p1: Point, p2: Point): Point[] | null {
  const rows = grid.length;
  const cols = grid[0].length;

  for (let r = 0; r < rows; r++) {
    const mid1: Point = { row: r, col: p1.col };
    const mid2: Point = { row: r, col: p2.col };
    if (
      (isEmpty(grid, mid1.row, mid1.col, p1)) &&
      (isEmpty(grid, mid2.row, mid2.col, p2)) &&
      canPassStraight(grid, p1.row, p1.col, mid1.row, mid1.col, p1, mid1) &&
      canPassStraight(grid, mid1.row, mid1.col, mid2.row, mid2.col, mid1, mid2) &&
      canPassStraight(grid, mid2.row, mid2.col, p2.row, p2.col, mid2, p2)
    ) {
      return [p1, mid1, mid2, p2];
    }
  }

  for (let c = 0; c < cols; c++) {
    const mid1: Point = { row: p1.row, col: c };
    const mid2: Point = { row: p2.row, col: c };
    if (
      (isEmpty(grid, mid1.row, mid1.col, p1)) &&
      (isEmpty(grid, mid2.row, mid2.col, p2)) &&
      canPassStraight(grid, p1.row, p1.col, mid1.row, mid1.col, p1, mid1) &&
      canPassStraight(grid, mid1.row, mid1.col, mid2.row, mid2.col, mid1, mid2) &&
      canPassStraight(grid, mid2.row, mid2.col, p2.row, p2.col, mid2, p2)
    ) {
      return [p1, mid1, mid2, p2];
    }
  }

  return null;
}

export function findPath(grid: Grid, tile1: Tile, tile2: Tile): PathResult {
  const p1: Point = { row: tile1.row, col: tile1.col };
  const p2: Point = { row: tile2.row, col: tile2.col };

  if (p1.row === p2.row && p1.col === p2.col) {
    return { found: false, path: [] };
  }

  const direct = findDirectPath(grid, p1, p2);
  if (direct) return { found: true, path: direct };

  const oneCorner = findOneCornerPath(grid, p1, p2);
  if (oneCorner) return { found: true, path: oneCorner };

  const twoCorner = findTwoCornerPath(grid, p1, p2);
  if (twoCorner) return { found: true, path: twoCorner };

  return { found: false, path: [] };
}
