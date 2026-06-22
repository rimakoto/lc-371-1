import type { Tile as TileType } from '@/types/game';

interface TileProps {
  tile: TileType;
  onClick: (tile: TileType) => void;
  isShaking: boolean;
  style: React.CSSProperties;
}

export function Tile({ tile, onClick, isShaking, style }: TileProps) {
  if (tile.matched && !tile.removing) {
    return (
      <div
        style={style}
        className="rounded-2xl"
      >
        <div className="w-full h-full rounded-2xl bg-gray-100/50 border-2 border-dashed border-gray-200/70" />
      </div>
    );
  }

  const baseClasses = `
    w-full h-full
    rounded-2xl
    flex items-center justify-center
    cursor-pointer
    select-none
    transition-all duration-200
    relative
    overflow-visible
  `;

  const stateClasses = tile.selected
    ? 'bg-gradient-to-br from-peach-light to-peach border-2 border-coral shadow-tile-selected scale-105 animate-pulse-ring'
    : 'bg-white border-2 border-white/60 shadow-tile hover:shadow-tile-selected hover:scale-[1.03] hover:border-coral-light active:scale-95';

  const animClasses = tile.removing
    ? 'animate-pop-out pointer-events-none'
    : isShaking
      ? 'animate-shake'
      : 'animate-pop-in';

  return (
    <div style={style} className="animate-pop-in">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick(tile);
        }}
        className={`${baseClasses} ${stateClasses} ${animClasses}`}
        aria-label={`美食图标 ${tile.emoji}`}
      >
        <span className="text-[min(6vw,42px)] leading-none drop-shadow-sm">
          {tile.emoji}
        </span>
        {tile.selected && (
          <div className="absolute -inset-1 rounded-2xl border-2 border-coral/40 animate-pulse pointer-events-none" />
        )}
      </button>
    </div>
  );
}
