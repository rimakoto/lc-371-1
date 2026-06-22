export interface Tile {
  id: string;
  type: number;
  emoji: string;
  row: number;
  col: number;
  matched: boolean;
  selected: boolean;
  removing?: boolean;
  justMatched?: boolean;
}

export interface Point {
  row: number;
  col: number;
}

export interface PathResult {
  found: boolean;
  path: Point[];
}

export interface GameState {
  grid: (Tile | null)[][];
  rows: number;
  cols: number;
  selected: Tile | null;
  remainingPairs: number;
  isCompleted: boolean;
  currentPath: Point[];
  message: string;
  messageType: 'info' | 'error' | 'success';
  showingPath: boolean;
  shakeTile: string | null;
}

export type GameAction =
  | { type: 'SELECT_TILE'; tile: Tile }
  | { type: 'CLEAR_SELECTION' }
  | { type: 'MATCH_SUCCESS'; tile1: Tile; tile2: Tile; path: Point[] }
  | { type: 'FINISH_REMOVE' }
  | { type: 'CLEAR_PATH' }
  | { type: 'RESET_GAME'; grid: (Tile | null)[][]; remainingPairs: number }
  | { type: 'SET_MESSAGE'; message: string; messageType: 'info' | 'error' | 'success' }
  | { type: 'CLEAR_MESSAGE' }
  | { type: 'SHAKE_TILE'; id: string | null }
  | { type: 'COMPLETE' };
