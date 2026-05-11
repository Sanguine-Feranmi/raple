import { MoreHorizontal, Copy } from 'lucide-react';

export default function CreditCard({ type, amount, last4, expires, name }) {
  const isVisa = type === 'visa';

  return (
    <div className={`rounded-2xl p-5 h-44 relative overflow-hidden text-white flex flex-col justify-between ${
      isVisa
        ? 'bg-gradient-to-br from-blue-600 to-blue-900'
        : 'bg-gradient-to-br from-orange-400 to-yellow-500'
    }`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xl font-bold text-white">
            {amount} <span className="text-xs text-white/70 font-normal">USD</span>
          </p>
        </div>
        <button className="p-1 rounded hover:bg-white/10 transition-colors">
          <MoreHorizontal size={16} className="text-white/70" />
        </button>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <p className="text-sm font-mono tracking-widest text-white/90">**** **** **** {last4}</p>
          <button className="hover:text-white transition-colors">
            <Copy size={14} className="text-white/60" />
          </button>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] text-white/60 uppercase">Expires</p>
            <p className="text-xs text-white font-medium">{expires}</p>
          </div>
          <div className="flex items-end justify-between gap-2">
            <p className="text-xs font-semibold tracking-widest text-white uppercase">{name}</p>
            {isVisa ? (
              <span className="font-bold text-white text-lg italic">VISA</span>
            ) : (
              <div className="flex">
                <div className="w-7 h-7 rounded-full bg-red-500 opacity-80" />
                <div className="w-7 h-7 rounded-full bg-yellow-400 opacity-80 -ml-3" />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
