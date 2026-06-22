import { useReducer, useCallback, useEffect } from 'react';
import type { GameState, GameAction, Tile } from '@/types/game';
import { findPath } from '@/utils/pathFinder';
import { generateGrid, reshuffleGrid } from '@/utils/gridGenerator';

const GRID_ROWS = 6;
const GRID_COLS = 8;

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SELECT_TILE': {
      if (state.showingPath) return state;
      if (action.tile.matched) return state;
      if (!state.selected) {
        const grid = state.grid.map((row) =>
          row.map((cell) => (cell ? { ...cell, selected: cell.id === action.tile.id } : null)),
        );
        return { ...state, selected: action.tile, grid, message: '', messageType: 'info', shakeTile: null };
      }
      if (state.selected.id === action.tile.id) {
        const grid = state.grid.map((row) => row.map((cell) => (cell ? { ...cell, selected: false } : null)));
        return { ...state, selected: null, grid };
      }
      return state;
    }

    case 'CLEAR_SELECTION': {
      const grid = state.grid.map((row) => row.map((cell) => (cell ? { ...cell, selected: false } : null)));
      return { ...state, selected: null, grid, shakeTile: null };
    }

    case 'MATCH_SUCCESS': {
      const { tile1, tile2, path } = action;
      const grid = state.grid.map((row) =>
        row.map((cell) => {
          if (!cell) return null;
          if (cell.id === tile1.id || cell.id === tile2.id) {
            return { ...cell, matched: true, selected: false, removing: true, justMatched: true };
          }
          return { ...cell, selected: false };
        }),
      );
      return {
        ...state,
        grid,
        selected: null,
        currentPath: path,
        showingPath: true,
        message: '配对成功！🎉',
        messageType: 'success',
      };
    }

    case 'FINISH_REMOVE': {
      const grid = state.grid.map((row) =>
        row.map((cell) => (cell && cell.removing ? { ...cell, removing: false } : cell)),
      );
      const remaining = state.remainingPairs - 1;
      const isCompleted = remaining === 0;
      return {
        ...state,
        grid,
        remainingPairs: remaining,
        isCompleted,
        showingPath: false,
        currentPath: [],
        message: isCompleted ? '' : state.message,
      };
    }

    case 'CLEAR_PATH': {
      return { ...state, showingPath: false, currentPath: [] };
    }

    case 'RESET_GAME': {
      return {
        ...state,
        grid: action.grid,
        remainingPairs: action.remainingPairs,
        selected: null,
        isCompleted: false,
        currentPath: [],
        showingPath: false,
        message: '新的一局开始啦！找出相同的美食吧～',
        messageType: 'info',
        shakeTile: null,
      };
    }

    case 'SET_MESSAGE': {
      return { ...state, message: action.message, messageType: action.messageType };
    }

    case 'CLEAR_MESSAGE': {
      return { ...state, message: '' };
    }

    case 'SHAKE_TILE': {
      return { ...state, shakeTile: action.id };
    }

    case 'COMPLETE': {
      return { ...state, isCompleted: true };
    }

    default:
      return state;
  }
}

function createInitialState(): GameState {
  const { grid, remainingPairs } = generateGrid({ rows: GRID_ROWS, cols: GRID_COLS, foodTypes: 10 });
  return {
    grid,
    rows: GRID_ROWS,
    cols: GRID_COLS,
    selected: null,
    remainingPairs,
    isCompleted: false,
    currentPath: [],
    message: '欢迎来到美食连连看！找出相同的美食吧～',
    messageType: 'info',
    showingPath: false,
    shakeTile: null,
  };
}

export function useGameState() {
  const [state, dispatch] = useReducer(gameReducer, null, createInitialState);

  useEffect(() => {
    if (state.message) {
      const timer = setTimeout(() => dispatch({ type: 'CLEAR_MESSAGE' }), 2500);
      return () => clearTimeout(timer);
    }
  }, [state.message]);

  const selectTile = useCallback(
    (tile: Tile) => {
      if (state.showingPath) return;

      if (!state.selected) {
        dispatch({ type: 'SELECT_TILE', tile });
        return;
      }

      if (state.selected.id === tile.id) {
        dispatch({ type: 'CLEAR_SELECTION' });
        return;
      }

      if (state.selected.type !== tile.type) {
        dispatch({ type: 'SHAKE_TILE', id: tile.id });
        dispatch({
          type: 'SET_MESSAGE',
          message: '这两个不一样哦～再找找看！',
          messageType: 'error',
        });
        setTimeout(() => {
          dispatch({ type: 'SHAKE_TILE', id: null });
          dispatch({ type: 'CLEAR_SELECTION' });
        }, 500);
        return;
      }

      const result = findPath(state.grid, state.selected, tile);
      if (result.found) {
        dispatch({
          type: 'MATCH_SUCCESS',
          tile1: state.selected,
          tile2: tile,
          path: result.path,
        });
        setTimeout(() => {
          dispatch({ type: 'FINISH_REMOVE' });
        }, 650);
      } else {
        dispatch({ type: 'SHAKE_TILE', id: tile.id });
        dispatch({
          type: 'SET_MESSAGE',
          message: '路径被挡住啦～换个方式试试！',
          messageType: 'error',
        });
        setTimeout(() => {
          dispatch({ type: 'SHAKE_TILE', id: null });
          dispatch({ type: 'CLEAR_SELECTION' });
        }, 600);
      }
    },
    [state.selected, state.grid, state.showingPath],
  );

  const restart = useCallback(() => {
    const { grid, remainingPairs } = generateGrid({ rows: GRID_ROWS, cols: GRID_COLS, foodTypes: 10 });
    dispatch({ type: 'RESET_GAME', grid, remainingPairs });
  }, []);

  const shuffle = useCallback(() => {
    const newGrid = reshuffleGrid(state.grid);
    dispatch({
      type: 'RESET_GAME',
      grid: newGrid,
      remainingPairs: state.remainingPairs,
    });
    dispatch({
      type: 'SET_MESSAGE',
      message: '已重新打乱！',
      messageType: 'info',
    });
  }, [state.grid, state.remainingPairs]);

  return {
    state,
    selectTile,
    restart,
    shuffle,
  };
}
