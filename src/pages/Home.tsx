import { Info, AlertCircle, CheckCircle2 } from 'lucide-react';
import { Header } from '@/components/Header';
import { GameBoard } from '@/components/GameBoard';
import { CompletionModal } from '@/components/CompletionModal';
import { useGameState } from '@/hooks/useGameState';

export default function Home() {
  const { state, selectTile, restart, shuffle } = useGameState();
  const totalPairs = (state.rows * state.cols) / 2;

  const messageIcon = () => {
    switch (state.messageType) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-mint shrink-0" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-coral shrink-0" />;
      default:
        return <Info className="w-4 h-4 text-sky-400 shrink-0" />;
    }
  };

  const messageBg = () => {
    switch (state.messageType) {
      case 'success':
        return 'bg-mint/20 border-mint/40';
      case 'error':
        return 'bg-coral/15 border-coral/40';
      default:
        return 'bg-sky-400/15 border-sky-400/30';
    }
  };

  const messageText = () => {
    switch (state.messageType) {
      case 'success':
        return 'text-emerald-700';
      case 'error':
        return 'text-rose-600';
      default:
        return 'text-sky-700';
    }
  };

  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse at top left, rgba(255, 211, 182, 0.5) 0%, transparent 50%), radial-gradient(ellipse at top right, rgba(199, 184, 234, 0.35) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(152, 216, 200, 0.4) 0%, transparent 55%), linear-gradient(180deg, #FFFBF2 0%, #FFF8E7 40%, #FFF5E6 100%)',
        }}
      />

      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-coral/10 blur-3xl pointer-events-none" />
      <div className="absolute top-40 -right-24 w-96 h-96 rounded-full bg-mint/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-peach/30 blur-3xl pointer-events-none" />

      <div className="absolute top-20 left-[8%] text-5xl opacity-30 animate-float-slow select-none pointer-events-none" style={{ animationDelay: '0s' }}>🍙</div>
      <div className="absolute top-32 right-[10%] text-4xl opacity-30 animate-float-slow select-none pointer-events-none" style={{ animationDelay: '0.8s' }}>🍰</div>
      <div className="absolute bottom-24 left-[6%] text-4xl opacity-30 animate-float-slow select-none pointer-events-none" style={{ animationDelay: '1.4s' }}>🍓</div>
      <div className="absolute bottom-40 right-[7%] text-5xl opacity-30 animate-float-slow select-none pointer-events-none" style={{ animationDelay: '2s' }}>🍔</div>
      <div className="absolute top-1/2 left-[4%] text-3xl opacity-25 animate-float-slow select-none pointer-events-none" style={{ animationDelay: '0.4s' }}>🍕</div>
      <div className="absolute top-[55%] right-[5%] text-3xl opacity-25 animate-float-slow select-none pointer-events-none" style={{ animationDelay: '1.2s' }}>🍣</div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Header
          remainingPairs={state.remainingPairs}
          totalPairs={totalPairs}
          onRestart={restart}
          onShuffle={shuffle}
        />

        <GameBoard
          grid={state.grid}
          rows={state.rows}
          cols={state.cols}
          onTileClick={selectTile}
          currentPath={state.currentPath}
          showingPath={state.showingPath}
          shakeTileId={state.shakeTile}
        />

        <div className="w-full max-w-4xl mx-auto mt-5">
          <div
            className={`rounded-2xl border-2 px-5 py-3 flex items-start gap-3 transition-all duration-500 ${
              state.message
                ? `${messageBg()} opacity-100 translate-y-0`
                : 'bg-transparent border-transparent opacity-0 -translate-y-2 pointer-events-none'
            }`}
          >
            <div className="pt-0.5">{messageIcon()}</div>
            <div className="flex-1 min-w-0">
              <p className={`font-body font-semibold text-sm sm:text-base ${messageText()}`}>
                {state.message || '　'}
              </p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-4xl mx-auto mt-4">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-body text-gray-500">
            <div className="flex items-center gap-1.5">
              <span className="text-lg">💡</span>
              <span>点击两个相同的美食图标</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg">↪️</span>
              <span>连线路径最多允许 2 个转弯</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg">🎯</span>
              <span>消除所有配对即可通关</span>
            </div>
          </div>
        </div>
      </div>

      <CompletionModal visible={state.isCompleted} onRestart={restart} />
    </div>
  );
}
