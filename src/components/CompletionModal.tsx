import { useEffect, useState } from 'react';
import { RefreshCw, PartyPopper, Sparkles } from 'lucide-react';
import { FOOD_EMOJIS } from '@/utils/gridGenerator';

interface CompletionModalProps {
  visible: boolean;
  onRestart: () => void;
}

export function CompletionModal({ visible, onRestart }: CompletionModalProps) {
  const [emojiRain, setEmojiRain] = useState<
    { id: number; emoji: string; left: number; delay: number; duration: number; size: number }[]
  >([]);

  useEffect(() => {
    if (visible) {
      const items = Array.from({ length: 28 }, (_, i) => ({
        id: i,
        emoji: FOOD_EMOJIS[Math.floor(Math.random() * FOOD_EMOJIS.length)],
        left: Math.random() * 100,
        delay: Math.random() * 1.5,
        duration: 2.2 + Math.random() * 1.8,
        size: 24 + Math.random() * 28,
      }));
      setEmojiRain(items);
    } else {
      setEmojiRain([]);
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-coral/20 via-peach/20 to-mint/20 backdrop-blur-md animate-pop-in" />

      {emojiRain.map((item) => (
        <span
          key={item.id}
          className="absolute z-0 pointer-events-none select-none animate-emoji-fall"
          style={{
            left: `${item.left}%`,
            animationDelay: `${item.delay}s`,
            animationDuration: `${item.duration}s`,
            fontSize: `${item.size}px`,
          }}
        >
          {item.emoji}
        </span>
      ))}

      <div className="relative z-10 w-full max-w-md animate-modal-pop">
        <div className="bg-white rounded-[2rem] shadow-cute-hover border-4 border-white overflow-hidden">
          <div className="bg-gradient-to-br from-coral via-peach to-mint p-8 text-center relative overflow-hidden">
            <div className="absolute top-3 left-4 text-3xl animate-float-slow" style={{ animationDelay: '0s' }}>🎉</div>
            <div className="absolute top-4 right-5 text-2xl animate-float-slow" style={{ animationDelay: '0.5s' }}>⭐</div>
            <div className="absolute bottom-3 left-6 text-2xl animate-float-slow" style={{ animationDelay: '1s' }}>✨</div>
            <div className="absolute bottom-4 right-4 text-3xl animate-float-slow" style={{ animationDelay: '1.5s' }}>🎊</div>

            <div className="relative inline-block mb-3 animate-glow">
              <div className="text-7xl">🍽️</div>
              <PartyPopper className="absolute -top-2 -right-2 w-10 h-10 text-yellow-400 animate-float-slow" />
            </div>

            <h2 className="font-cute text-4xl text-white mb-2 drop-shadow-md">
              全部消除啦！
            </h2>

            <div className="inline-flex items-center gap-1.5 bg-white/90 rounded-full px-4 py-1.5 shadow-lg mb-2">
              <Sparkles className="w-4 h-4 text-coral" />
              <span className="font-body font-bold text-coral-dark text-sm">完美通关</span>
              <Sparkles className="w-4 h-4 text-coral" />
            </div>
          </div>

          <div className="p-8 text-center">
            <p className="font-cute text-2xl text-gray-700 mb-2 leading-relaxed">
              该去吃点东西了~
            </p>
            <p className="font-body text-gray-400 text-sm mb-8">
              犒劳一下辛苦消除的自己吧！🍜🍰🍓
            </p>

            <div className="flex items-center justify-center gap-2 mb-7">
              {['🍙', '🍰', '🍓', '🍔', '🍕'].map((e, i) => (
                <span
                  key={i}
                  className="text-3xl animate-float-slow"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  {e}
                </span>
              ))}
            </div>

            <button
              onClick={onRestart}
              className="group relative inline-flex items-center justify-center gap-2 w-full px-8 py-4 bg-gradient-to-br from-coral via-orange-400 to-coral-dark text-white rounded-2xl font-cute text-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 active:translate-y-0 overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <RefreshCw className="w-6 h-6 group-hover:rotate-[-200deg] transition-transform duration-500" />
              <span>再来一局</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
