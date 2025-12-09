
import React from 'react';
import { FiveElementsData, TarotCardData, IChingData, TuViData, DailyAdvice } from '../types';
import { Star, Wind, Droplets, Flame, Mountain, Sparkles, CheckCircle2, XCircle, Clock, Palette, Scroll, Compass, Dices, Feather } from 'lucide-react';

// --- 1. Five Elements Chart (Mystical HUD Style) ---
export const FiveElementsChart: React.FC<{ data: FiveElementsData }> = ({ data }) => {
  const elements = [
    { label: 'Kim', value: data.kim, color: 'bg-slate-300', shadow: 'shadow-[0_0_10px_#cbd5e1]', icon: Wind },
    { label: 'Mộc', value: data.moc, color: 'bg-emerald-500', shadow: 'shadow-[0_0_10px_#10b981]', icon: Sparkles },
    { label: 'Thủy', value: data.thuy, color: 'bg-cyan-500', shadow: 'shadow-[0_0_10px_#06b6d4]', icon: Droplets },
    { label: 'Hỏa', value: data.hoa, color: 'bg-red-500', shadow: 'shadow-[0_0_10px_#ef4444]', icon: Flame },
    { label: 'Thổ', value: data.tho, color: 'bg-amber-600', shadow: 'shadow-[0_0_10px_#d97706]', icon: Mountain },
  ];
  const maxVal = Math.max(...elements.map(e => e.value));

  return (
    <div className="mystic-card p-6 rounded-2xl border border-amber-500/30 relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-2xl group-hover:bg-amber-500/10 transition-colors"></div>
      
      <h4 className="text-amber-200 font-cinzel-dec text-lg mb-6 text-center flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-amber-500/30"></span>
        Bát Tự Ngũ Hành
        <span className="h-px w-8 bg-amber-500/30"></span>
      </h4>
      
      <div className="space-y-5">
        {elements.map((el) => {
           const isDominant = el.value === maxVal;
           return (
            <div key={el.label} className="group/item">
              <div className="flex justify-between items-center mb-1.5">
                <div className={`flex items-center gap-2 font-serif font-bold ${isDominant ? 'text-amber-400' : 'text-slate-400'} group-hover/item:text-amber-200 transition-colors`}>
                   <el.icon size={14} className={isDominant ? "animate-pulse" : ""} /> {el.label}
                </div>
                <span className="text-xs font-mono text-slate-500 group-hover/item:text-slate-300">{el.value}%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800/80 rounded-full overflow-hidden border border-slate-700/50">
                <div 
                  className={`h-full ${el.color} ${isDominant ? el.shadow : ''} relative transition-all duration-1000 ease-out`} 
                  style={{ width: `${el.value}%` }}
                >
                   {isDominant && <div className="absolute inset-0 bg-white/40 animate-[shimmer_2s_infinite]"></div>}
                </div>
              </div>
            </div>
           );
        })}
      </div>
      
      <div className="mt-4 pt-4 border-t border-dashed border-amber-500/20 text-center">
        <span className="text-xs text-slate-500 uppercase tracking-widest">Nạp Âm:</span>
        <span className="ml-2 text-amber-300 font-bold font-serif italic">{data.napAm}</span>
      </div>
    </div>
  );
};

// --- 2. Tarot Display (Card Style) ---
export const TarotSpread: React.FC<{ cards: TarotCardData[] }> = ({ cards }) => {
  return (
    <div className="my-10 relative">
      <div className="absolute inset-0 bg-amber-500/5 blur-3xl -z-10"></div>
      
      <div className="flex flex-col items-center mb-8">
        <Feather className="text-amber-500/50 w-8 h-8 mb-2" />
        <h4 className="text-center text-gold-gradient font-cinzel-dec text-xl tracking-[0.2em] uppercase">Tam Tài Chi Chiêm</h4>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="relative group perspective-1000">
             <div className="h-full bg-gradient-to-b from-[#1a1625] to-[#0f0c15] border border-amber-500/30 p-1 rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.5)] transform transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(245,158,11,0.2)]">
                <div className="h-full border border-amber-500/10 rounded-lg p-5 flex flex-col items-center text-center relative overflow-hidden">
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-amber-500/40"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-amber-500/40"></div>
                    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-amber-500/40"></div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-amber-500/40"></div>

                    <div className="text-[10px] font-bold uppercase text-amber-500/60 mb-4 tracking-[0.2em] px-2 py-1 bg-amber-950/30 rounded-full border border-amber-500/10">
                        {card.position}
                    </div>
                    
                    <div className="w-24 h-36 mb-5 border-2 border-amber-500/20 rounded bg-[#0a0a0a] flex items-center justify-center relative group-hover:border-amber-500/60 transition-colors shadow-inner">
                        <div className="absolute inset-1 border border-dashed border-amber-500/10"></div>
                        <Scroll className="text-amber-500/40 w-10 h-10 group-hover:text-amber-500 group-hover:scale-110 transition-all" strokeWidth={1} />
                    </div>
                    
                    <h5 className="text-lg font-cinzel-dec text-amber-100 mb-2 group-hover:text-amber-400 transition-colors">{card.name}</h5>
                    <p className="text-sm text-slate-400 italic font-serif leading-relaxed">"{card.keyword}"</p>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 3. I Ching Hexagram (Ancient Coin Style) ---
export const HexagramDisplay: React.FC<{ data: IChingData }> = ({ data }) => {
  return (
    <div className="my-8 relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-amber-900/0 via-amber-500/20 to-amber-900/0 blur-xl opacity-50 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="bg-[#0c0a10] p-6 md:p-8 rounded-2xl max-w-2xl mx-auto border border-amber-500/30 shadow-2xl relative overflow-hidden">
         {/* Background pattern */}
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-10 mix-blend-overlay"></div>

         <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
            {/* Hexagram Visual */}
            <div className="flex flex-col-reverse gap-2 p-6 bg-black/60 rounded-lg border border-amber-900/50 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
                {data.structure.map((line, idx) => (
                    <div key={idx} className="w-24 h-5 flex justify-between">
                        {line === 1 ? (
                            <div className="w-full h-full bg-gradient-to-b from-amber-600 to-amber-800 rounded-sm shadow-lg border-t border-amber-400/30"></div>
                        ) : (
                            <>
                                <div className="w-[42%] h-full bg-gradient-to-b from-slate-700 to-slate-900 rounded-sm shadow-lg border-t border-slate-600/30"></div>
                                <div className="w-[42%] h-full bg-gradient-to-b from-slate-700 to-slate-900 rounded-sm shadow-lg border-t border-slate-600/30"></div>
                            </>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex-1 text-center md:text-left">
               <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                   <span className="text-amber-500/40 text-xs font-bold uppercase tracking-widest">Gieo Quẻ Kinh Dịch</span>
                   <span className="h-px w-10 bg-amber-500/20"></span>
               </div>
               
               <h4 className="text-3xl md:text-4xl font-cinzel-dec text-gold-gradient mb-3">{data.name}</h4>
               <div className="text-amber-500/30 text-6xl font-cinzel-dec absolute top-2 right-4 opacity-10 select-none">
                  #{data.hexagramNumber}
               </div>
               
               <div className="bg-amber-950/20 border-l-2 border-amber-600 pl-4 py-2 pr-2 rounded-r-lg">
                   <p className="text-amber-100/90 text-lg font-serif italic">"{data.meaning}"</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- 4. Tu Vi Star ---
export const TuViDisplay: React.FC<{ data: TuViData }> = ({ data }) => {
  return (
    <div className="mystic-card p-6 rounded-2xl flex flex-col justify-center relative overflow-hidden group border border-amber-500/30">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-transparent"></div>
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity duration-1000">
            <Star size={100} className="text-amber-500 animate-spin-slow" />
        </div>
        
        <div className="relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-bold text-amber-500 uppercase tracking-widest mb-4">
               <Sparkles size={10} /> Sao Chủ Mệnh
            </div>
            
            <h3 className="text-4xl font-cinzel-dec text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-100 mb-3 drop-shadow-[0_0_10px_rgba(251,191,36,0.3)]">
                {data.mainStar}
            </h3>
            
            <div className="h-px w-2/3 mx-auto bg-gradient-to-r from-transparent via-amber-500/40 to-transparent mb-4"></div>
            
            <p className="text-slate-300 text-sm italic font-serif leading-relaxed opacity-90">
                "{data.description}"
            </p>
        </div>
    </div>
  );
};

// --- 5. Daily Advice (Scroll Style) ---
export const DailyAdviceDisplay: React.FC<{ data: DailyAdvice }> = ({ data }) => {
  return (
    <div className="mb-12">
        <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500/50"></div>
            <h4 className="text-center text-gold-gradient font-cinzel-dec text-2xl uppercase tracking-widest drop-shadow-lg">
                Thiên Cơ Hôm Nay
            </h4>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500/50"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
                { label: 'Màu Sắc', val: data.luckyColor, icon: Palette, color: 'text-pink-400' },
                { label: 'Giờ Tốt', val: data.luckyTime, icon: Clock, color: 'text-blue-400' },
                { label: 'Số Lộc', val: data.luckyNumbers || "09, 79", icon: Dices, color: 'text-amber-400', highlight: true },
                { label: 'Hướng', val: data.direction || "Đông Nam", icon: Compass, color: 'text-emerald-400' }
            ].map((item, i) => (
                <div key={i} className={`mystic-card p-4 rounded-xl text-center relative overflow-hidden group transition-all duration-300 ${item.highlight ? 'border-amber-500/50 bg-amber-900/10' : 'hover:bg-slate-800/50'}`}>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest mb-2 font-bold">{item.label}</div>
                    <div className={`font-bold text-sm md:text-base flex justify-center items-center gap-2 ${item.highlight ? 'text-amber-100 animate-pulse' : 'text-slate-200'}`}>
                        <item.icon size={16} className={item.color} /> 
                        {item.val}
                    </div>
                </div>
            ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative overflow-hidden border border-green-800/30 bg-gradient-to-br from-green-950/20 to-black rounded-2xl p-6 group hover:border-green-700/50 transition-colors">
                <div className="absolute -right-4 -top-4 text-green-500/5 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                    <CheckCircle2 size={120} />
                </div>
                <h4 className="text-green-400 font-cinzel-dec mb-4 flex items-center gap-2 text-lg border-b border-green-800/30 pb-2">
                    <CheckCircle2 size={20}/> Việc Nên Làm
                </h4>
                <ul className="space-y-3 relative z-10">
                    {data.do.map((item, i) => (
                        <li key={i} className="text-green-100/80 text-sm md:text-base flex items-start gap-3">
                            <span className="text-green-500 mt-1.5">✦</span> {item}
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className="relative overflow-hidden border border-red-800/30 bg-gradient-to-br from-red-950/20 to-black rounded-2xl p-6 group hover:border-red-700/50 transition-colors">
                <div className="absolute -right-4 -top-4 text-red-500/5 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                    <XCircle size={120} />
                </div>
                <h4 className="text-red-400 font-cinzel-dec mb-4 flex items-center gap-2 text-lg border-b border-red-800/30 pb-2">
                    <XCircle size={20}/> Việc Cần Tránh
                </h4>
                <ul className="space-y-3 relative z-10">
                    {data.dont.map((item, i) => (
                        <li key={i} className="text-red-100/80 text-sm md:text-base flex items-start gap-3">
                             <span className="text-red-500 mt-1.5">✦</span> {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    </div>
  );
};
