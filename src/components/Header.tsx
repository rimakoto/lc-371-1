import { RefreshCw, Shuffle } from 'lucide-react';

interface HeaderProps {
  remainingPairs: number;
  totalPairs: number;
  onRestart: () => void;
  onShuffle: () => void;
}

export function Header({ remainingPairs, totalPairs, onRestart, onShuffle }: HeaderProps) {
  const progress = (totalPairs - remainingPairs) / totalPairs;
  const percent = Math.round(progress * 100);

  return (
    <div className="w-full max-w-4xl mx-auto mb-6">
      <div className="bg-white/70 backdrop-blur-sm rounded-3xl shadow-cute px-6 py-5 border border-white/80">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="text-4xl animate-float-slow">🍽️</div>
            <div>
              <h1 className="font-cute text-3xl md:text-4xl bg-gradient-to-r from-coral via-orange-400 to-coral-dark bg-clip-text text-transparent leading-tight">
                美食连连看
              </h1>
              <p className="font-body text-sm text-gray-500 mt-0.5">
                找到相同的美食，连线消除吧！
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative mr-2 min-w-[140px]">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-body font-semibold text-gray-500">
                  消除进度
                </span>
                <span className="text-xs font-cute text-coral font-bold">
                  {percent}%
                </span>
              </div>
              <div className="h-2.5 bg-cream-dark rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-coral-light to-coral rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <div className="mt-1 text-center">
                <span className="text-[11px] font-body text-gray-400">
                  剩余 <span className="font-bold text-coral">{remainingPairs}</span> 对
                </span>
              </div>
            </div>

            <button
              onClick={onShuffle}
              className="group flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-br from-mint to-mint-light text-white rounded-full font-body font-bold shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-sm"
              title="打乱现有图标"
            >
              <Shuffle className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
              <span>打乱</span>
            </button>

            <button
              onClick={onRestart}
              className="group flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-br from-coral to-coral-light text-white rounded-full font-body font-bold shadow-lg hover:shadow-xl transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 text-sm"
              title="重新开局"
            >
              <RefreshCw className="w-4 h-4 group-hover:rotate-[-200deg] transition-transform duration-500" />
              <span>重开</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
