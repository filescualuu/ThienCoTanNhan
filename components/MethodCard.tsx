import React from 'react';
import { LucideIcon } from 'lucide-react';

interface MethodCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
  highlight?: boolean;
}

const MethodCard: React.FC<MethodCardProps> = ({ title, description, icon: Icon, onClick, highlight }) => {
  return (
    <div 
      onClick={onClick}
      className={`
        relative group cursor-pointer overflow-hidden rounded-lg border transition-all duration-500
        hover:shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:-translate-y-1
        ${highlight 
          ? 'bg-gradient-to-br from-amber-950/40 to-black border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.15)]' 
          : 'bg-slate-900/40 border-slate-700 hover:border-amber-500/40'}
      `}
    >
      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-amber-500/50"></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-amber-500/50"></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-amber-500/50"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-amber-500/50"></div>

      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity duration-700">
        <Icon size={80} strokeWidth={1} />
      </div>
      
      <div className="p-5 relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-3 mb-3">
          <div className={`p-2 rounded shadow-lg border border-amber-500/20 ${highlight ? 'bg-amber-600 text-white' : 'bg-slate-800 text-amber-500 group-hover:bg-amber-900 group-hover:text-amber-200 transition-colors'}`}>
            <Icon size={20} strokeWidth={1.5} />
          </div>
          <h3 className="text-xl font-cinzel-dec font-bold text-amber-100 tracking-wide">{title}</h3>
        </div>
        
        <p className="text-lg text-slate-400 group-hover:text-amber-100/80 leading-snug font-light italic">
          {description}
        </p>
      </div>
    </div>
  );
};

export default MethodCard;