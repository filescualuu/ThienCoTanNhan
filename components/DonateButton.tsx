
import React, { useState } from 'react';
import { Heart, X, Copy } from 'lucide-react';

const DonateButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // VietQR URL generation
  const bankId = 'MB';
  const accountNo = '8266668888';
  const accountName = 'PHAM NGOC LUU'; // Uppercase usually better for QR parsers
  const addInfo = 'Ung ho Master Luu';
  const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?amount=&addInfo=${encodeURIComponent(addInfo)}&accountName=${encodeURIComponent(accountName)}`;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Đã sao chép số tài khoản!");
  };

  return (
    <>
      {/* Floating Button with Mystical Glow */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 group"
        aria-label="Donate"
      >
        <div className="absolute inset-0 bg-amber-500 rounded-full blur-[10px] opacity-40 group-hover:opacity-70 animate-pulse transition-opacity"></div>
        <div className="relative bg-gradient-to-br from-amber-600 to-amber-800 text-white rounded-full p-4 border border-amber-300 shadow-xl transition-transform transform group-hover:scale-110 group-hover:-translate-y-1">
             <Heart className="w-6 h-6 fill-current animate-pulse" />
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-white"></div>
        </div>
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 bg-black/80 text-amber-400 text-[10px] font-bold uppercase rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Gieo Duyên
        </div>
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="relative w-full max-w-md bg-[#0f172a] border border-amber-500/30 rounded-2xl shadow-[0_0_50px_rgba(245,158,11,0.2)] overflow-hidden">
            {/* Background Texture */}
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>

            {/* Header */}
            <div className="relative bg-gradient-to-r from-amber-950/80 to-slate-900 p-4 border-b border-amber-500/30 flex justify-between items-center z-10">
              <h3 className="text-xl font-cinzel-dec text-amber-200 font-bold flex items-center gap-2">
                 <Heart size={18} className="text-red-500 fill-current" /> Gieo Duyên Lành
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-amber-400/50 hover:text-amber-100 transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="relative z-10 p-6 flex flex-col items-center text-center space-y-6">
              <p className="text-amber-100/70 text-sm italic font-serif leading-relaxed">
                "Một chút tâm ý cúng dường là năng lượng thiện lành, giúp Master Lưu duy trì thiên cơ này."
              </p>

              <div className="p-3 bg-white rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] rotate-1 hover:rotate-0 transition-transform duration-500">
                <img 
                  src={qrUrl} 
                  alt="QR Code Donate" 
                  className="w-48 h-48 object-contain mix-blend-multiply"
                />
              </div>

              <div className="w-full space-y-2 text-amber-200 text-left bg-slate-900/50 p-4 rounded-lg border border-amber-500/10">
                <div className="flex justify-between items-center">
                    <span className="text-xs text-amber-500/70 uppercase font-bold">Ngân hàng</span>
                    <span className="font-bold text-sm">MB Bank (Quân Đội)</span>
                </div>
                <div className="flex justify-between items-center group cursor-pointer p-1 -mx-1 rounded hover:bg-white/5 transition-colors" onClick={() => copyToClipboard(accountNo)}>
                    <span className="text-xs text-amber-500/70 uppercase font-bold">Số tài khoản</span>
                    <div className="flex items-center gap-2">
                        <span className="font-bold text-lg font-mono tracking-wider text-amber-400">{accountNo}</span>
                        <Copy size={14} className="text-amber-500 opacity-50 group-hover:opacity-100" />
                    </div>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-xs text-amber-500/70 uppercase font-bold">Chủ tài khoản</span>
                    <span className="font-bold uppercase text-sm">Phạm Ngọc Lưu</span>
                </div>
              </div>
            </div>
            
            {/* Decorative footer line */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-600 to-transparent"></div>
          </div>
        </div>
      )}
    </>
  );
};

export default DonateButton;
