
import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { 
  Sparkles, Moon, ChevronLeft, Star, RefreshCw, Eye, Feather, 
  Compass, Hexagon, User, CheckCircle2, Infinity, Calendar, 
  Share2, Heart, ArrowRight, Copy, Home, Sun, Download, 
  Loader2, Volume2, VolumeX, Flame, RotateCcw
} from 'lucide-react';

import { DivinationMethod, AppView, UserInput, ReadingMetadata } from './types';
import { generateReading } from './services/geminiService';
import { calculateFiveElements } from './utils/astrology';
import DonateButton from './components/DonateButton';
import { FiveElementsChart, TarotSpread, HexagramDisplay, TuViDisplay, DailyAdviceDisplay } from './components/Visualizations';

const SEPARATOR = "---PHAN_CACH---";
const BG_MUSIC_URL = "https://cdn.pixabay.com/audio/2022/08/02/audio_884fe92c21.mp3"; 
const SFX_GONG_URL = "https://cdn.pixabay.com/audio/2022/03/24/audio_78c2e6f93d.mp3";

// --- BACKGROUND COMPONENT ---
const MysticalBackground = () => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#020617]">
    {/* Deep Space Gradient */}
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-black opacity-80"></div>
    
    {/* Rotating Zodiac/Bagua Wheel (CSS Shape) */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] opacity-[0.07] animate-spin-slow">
       <svg viewBox="0 0 100 100" className="w-full h-full fill-amber-500">
          <path d="M50 0 L53 45 L98 50 L53 55 L50 100 L47 55 L2 50 L47 45 Z" />
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="2 1" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.5" fill="none" />
          <path d="M50 20 L50 10 M80 50 L90 50 M50 80 L50 90 M20 50 L10 50" stroke="currentColor" strokeWidth="0.5" />
       </svg>
    </div>
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.05] animate-spin-slower">
       <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-amber-200" strokeWidth="0.2">
          <polygon points="50 5, 95 95, 5 95" />
          <polygon points="50 95, 95 5, 5 5" />
       </svg>
    </div>

    {/* Fog/Noise Texture */}
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse"></div>
    
    {/* Vignette */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.INPUT);
  const [userData, setUserData] = useState<UserInput>({ 
    name: '',
    birthDate: '',
    birthTime: '',
    gender: undefined,
    calendarType: 'Dương lịch',
    question: ''
  });
  
  const [sections, setSections] = useState<string[]>([]);
  const [metadata, setMetadata] = useState<ReadingMetadata | null>(null);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  
  const [isMuted, setIsMuted] = useState(false);
  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const sfxRef = useRef<HTMLAudioElement | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bgMusicRef.current = new Audio(BG_MUSIC_URL);
    bgMusicRef.current.loop = true;
    bgMusicRef.current.volume = 0.2; 
    sfxRef.current = new Audio(SFX_GONG_URL);
    sfxRef.current.volume = 0.5;

    return () => {
      bgMusicRef.current?.pause();
      bgMusicRef.current = null;
      sfxRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (bgMusicRef.current) {
      isMuted ? bgMusicRef.current.pause() : bgMusicRef.current.play().catch(() => {});
    }
  }, [isMuted]);

  const toggleMusic = () => setIsMuted(!isMuted);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setUserData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (bgMusicRef.current?.paused && !isMuted) bgMusicRef.current.play().catch(() => {});
  };

  const handleReset = () => {
    setUserData({ 
        name: '',
        birthDate: '',
        birthTime: '',
        gender: undefined,
        calendarType: 'Dương lịch',
        question: ''
      });
    setSections([]);
    setMetadata(null);
    setView(AppView.INPUT);
  };

  const handleGrandReading = async () => {
    if (!userData.name || !userData.birthDate) return;
    if (sfxRef.current && !isMuted) {
       sfxRef.current.currentTime = 0;
       sfxRef.current.play().catch(() => {});
    }

    setView(AppView.LOADING);
    const steps = [
      `Lập lá số ${userData.calendarType}...`,
      "Thỉnh thần nhập quẻ...",
      "Luận giải Tứ Trụ...",
      "Soi rọi Thiên Cơ..."
    ];

    for (const step of steps) {
      setLoadingStep(step);
      await new Promise(r => setTimeout(r, 1500));
    }

    const fixedElements = calculateFiveElements(userData.name, userData.birthDate, userData.birthTime || "12:00", userData.calendarType);
    const fullResponse = await generateReading(DivinationMethod.TONG_HOP, userData, fixedElements);
    
    let parsedMetadata: ReadingMetadata | null = null;
    let contentBody = fullResponse;
    const jsonMatch = fullResponse.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch && jsonMatch[1]) {
        try {
            parsedMetadata = JSON.parse(jsonMatch[1]);
            contentBody = fullResponse.replace(jsonMatch[0], '').trim();
        } catch (e) { console.error(e); }
    }

    setMetadata(parsedMetadata);
    setSections(contentBody.split(SEPARATOR).map(s => s.trim()).filter(Boolean));
    setView(AppView.RESULT);
    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100);
  };

  const handleDownloadPDF = async () => {
    if (!resultRef.current) return;
    setIsGeneratingPDF(true);
    try {
      const canvas = await html2canvas(resultRef.current, { scale: 2, useCORS: true, backgroundColor: '#020617' });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfW = pdf.internal.pageSize.getWidth();
      const pdfH = pdf.internal.pageSize.getHeight();
      const imgH = (canvas.height * pdfW) / canvas.width;
      let heightLeft = imgH, pos = 0;

      pdf.addImage(imgData, 'PNG', 0, pos, pdfW, imgH);
      heightLeft -= pdfH;
      while (heightLeft >= 0) {
        pos = heightLeft - imgH;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, pos, pdfW, imgH);
        heightLeft -= pdfH;
      }
      pdf.save(`ThienCoTanNhan_${userData.name.replace(/\s+/g,'_')}.pdf`);
    } catch (e) { alert("Lỗi tạo PDF"); }
    finally { setIsGeneratingPDF(false); }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Master Lưu - Thiên Cơ Tán Nhân',
          text: `Luận giải thiên cơ cho ${userData.name}`,
          url: window.location.href,
        });
      } catch (error) { console.error(error); }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        alert("Đã sao chép liên kết!");
      } catch (err) { console.error(err); }
    }
  };

  const MarkdownComponents = {
    h2: ({ children }: any) => (
       <div className="relative mt-12 mb-8 py-4 text-center">
           <div className="absolute inset-0 flex items-center justify-center opacity-30">
               <div className="w-1/2 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
           </div>
           <h2 className="relative z-10 font-cinzel-dec text-2xl md:text-3xl text-gold-gradient drop-shadow-md inline-block bg-[#0a0f1c] px-6">
               {children}
           </h2>
       </div>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-xl font-marcellus text-amber-200 mt-8 mb-4 flex items-center gap-3 border-l-4 border-amber-500/50 pl-4 bg-gradient-to-r from-amber-900/10 to-transparent py-2 rounded-r-lg">
          <Flame size={18} className="text-amber-500 fill-amber-500/20"/>
          {children}
      </h3>
    ),
    p: ({ children }: any) => <p className="mb-4 text-lg leading-relaxed text-amber-50/90 font-light tracking-wide text-justify indent-8">{children}</p>,
    strong: ({ children }: any) => <strong className="text-amber-400 font-bold">{children}</strong>,
    blockquote: ({ children }: any) => (
      <blockquote className="my-8 p-6 border border-amber-500/20 bg-amber-900/10 rounded-xl relative italic text-amber-100/80 text-center">
         <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0a0f1c] px-2 text-amber-500 text-2xl">❝</span>
         {children}
         <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#0a0f1c] px-2 text-amber-500 text-2xl">❞</span>
      </blockquote>
    ),
    ul: ({ children }: any) => <ul className="mb-6 space-y-2">{children}</ul>,
    li: ({ children }: any) => (
        <li className="flex gap-3 text-lg text-amber-50/90 items-start">
            <span className="mt-1.5 text-amber-500 text-xs">✦</span>
            <span>{children}</span>
        </li>
    )
  };

  const renderDonationFooter = () => {
    // Bank info
    const bankId = 'MB';
    const accountNo = '8266668888';
    const accountName = 'PHAM NGOC LUU';
    const addInfo = 'Ung ho Master Luu';
    const qrUrl = `https://img.vietqr.io/image/${bankId}-${accountNo}-compact2.png?amount=&addInfo=${encodeURIComponent(addInfo)}&accountName=${encodeURIComponent(accountName)}`;

    return (
        <div className="mt-20 pt-10 border-t-2 border-amber-500/20 relative">
            {/* Divider decoration */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0a0f1c] px-4">
                <Heart className="w-8 h-8 text-red-500 fill-current animate-pulse" />
            </div>

            <div className="max-w-2xl mx-auto bg-gradient-to-b from-[#161221] to-[#0a0a0a] border border-amber-500/30 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
                {/* Decorative corners */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-500/40 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500/40 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-500/40 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-500/40 rounded-br-lg"></div>

                <div className="text-center mb-8">
                    <h3 className="text-2xl font-cinzel-dec text-gold-gradient font-bold mb-2">Gieo Duyên Lành</h3>
                    <div className="h-px w-32 bg-amber-500/30 mx-auto mb-4"></div>
                    <p className="text-amber-100/70 italic font-serif">
                        "Nếu quẻ bói này mang lại sự an tâm cho con, một chút tịnh tài cúng dường sẽ giúp Master Lưu duy trì thiên cơ và lan tỏa năng lượng thiện lành."
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                    <div className="p-2 bg-white rounded-lg shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500">
                        <img src={qrUrl} alt="QR Donate" className="w-40 h-40 object-contain mix-blend-multiply" />
                    </div>
                    
                    <div className="space-y-4 text-left">
                        <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-500/20">
                            <div className="text-xs text-amber-500 uppercase tracking-widest font-bold mb-1">Ngân Hàng MB Bank (Quân Đội)</div>
                            <div className="text-2xl font-mono text-white font-bold tracking-wider flex items-center gap-2">
                                {accountNo}
                                <button onClick={() => navigator.clipboard.writeText(accountNo)} className="text-amber-500/50 hover:text-amber-400 p-1">
                                    <Copy size={16} />
                                </button>
                            </div>
                            <div className="text-sm text-amber-200 font-bold uppercase mt-1">{accountName}</div>
                        </div>
                    </div>
                </div>
                
                <div className="mt-8 text-center">
                    <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-xs text-amber-400 font-bold uppercase tracking-widest">
                        Cảm Ơn Tấm Lòng Vàng
                    </span>
                </div>
            </div>
        </div>
    );
  };

  // --- SUB-RENDERERS ---
  const renderInput = () => (
    <div className="max-w-xl mx-auto pt-10 pb-20 animate-in fade-in zoom-in duration-1000">
      
      {/* HEADER LOGO */}
      <div className="flex flex-col items-center mb-12 relative group">
         <div className="w-40 h-40 relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 bg-amber-500/20 blur-[60px] rounded-full animate-pulse"></div>
            <div className="absolute inset-0 border border-amber-500/30 rounded-full animate-spin-slow"></div>
            <div className="absolute inset-2 border border-amber-500/10 rounded-full animate-spin-slower"></div>
            <div className="relative z-10 w-full h-full flex items-center justify-center">
                 <span className="font-cinzel-dec text-8xl text-gold-gradient drop-shadow-[0_0_15px_rgba(251,191,36,0.6)]">L</span>
            </div>
         </div>
         <h1 className="text-5xl md:text-6xl font-cinzel-dec text-gold-gradient text-center mb-2 tracking-wider">Master Lưu</h1>
         <div className="h-px w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mb-2"></div>
         <h2 className="text-xl md:text-2xl font-marcellus text-amber-200/80 uppercase tracking-[0.3em]">Thiên Cơ Tán Nhân</h2>
      </div>

      {/* RITUAL FORM */}
      <div className="mystic-card p-8 md:p-10 rounded-3xl relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>

        <div className="space-y-8">
           <div className="relative group">
              <label className="text-amber-500/60 text-xs font-bold uppercase tracking-widest mb-1 block pl-1">Họ và Tên</label>
              <input 
                 type="text" name="name" value={userData.name} onChange={handleInputChange} 
                 placeholder="Nhập tên của con..."
                 className="w-full bg-transparent border-b border-amber-500/30 py-3 px-2 text-2xl text-amber-100 font-cinzel-dec placeholder:text-slate-600 focus:border-amber-400 focus:outline-none focus:bg-amber-900/5 transition-all"
              />
           </div>

           <div className="grid grid-cols-2 gap-8">
              <div>
                <label className="text-amber-500/60 text-xs font-bold uppercase tracking-widest mb-1 block pl-1">Ngày Sinh</label>
                <input type="date" name="birthDate" value={userData.birthDate} onChange={handleInputChange} className="w-full bg-transparent border-b border-amber-500/30 py-2 px-2 text-lg text-amber-100 focus:border-amber-400 outline-none" />
              </div>
              <div>
                <label className="text-amber-500/60 text-xs font-bold uppercase tracking-widest mb-1 block pl-1">Giờ Sinh</label>
                <input type="time" name="birthTime" value={userData.birthTime} onChange={handleInputChange} className="w-full bg-transparent border-b border-amber-500/30 py-2 px-2 text-lg text-amber-100 focus:border-amber-400 outline-none" />
              </div>
           </div>

           {/* Custom Toggle Switch */}
           <div className="flex items-center justify-center gap-4 py-2">
              <button 
                onClick={() => setUserData(p => ({...p, calendarType: 'Dương lịch'}))}
                className={`px-4 py-2 rounded-full border border-amber-500/20 text-sm font-bold transition-all ${userData.calendarType === 'Dương lịch' ? 'bg-amber-500/20 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.2)]' : 'text-slate-500 hover:text-amber-400'}`}
              >
                <Sun size={14} className="inline mr-1"/> Dương Lịch
              </button>
              <button 
                onClick={() => setUserData(p => ({...p, calendarType: 'Âm lịch'}))}
                className={`px-4 py-2 rounded-full border border-amber-500/20 text-sm font-bold transition-all ${userData.calendarType === 'Âm lịch' ? 'bg-amber-500/20 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.2)]' : 'text-slate-500 hover:text-amber-400'}`}
              >
                <Moon size={14} className="inline mr-1"/> Âm Lịch
              </button>
           </div>

           <div>
              <label className="text-amber-500/60 text-xs font-bold uppercase tracking-widest mb-1 block pl-1">Sự Trăn Trở</label>
              <textarea 
                name="question" value={userData.question} onChange={handleInputChange} rows={2}
                placeholder="Điều gì đang làm con phiền lòng?..."
                className="w-full bg-slate-900/30 border border-amber-500/20 rounded-lg p-4 text-lg text-amber-100 italic focus:border-amber-400 outline-none resize-none shadow-inner"
              />
           </div>

           <button 
              onClick={handleGrandReading} disabled={!userData.name || !userData.birthDate}
              className="w-full group relative h-16 mt-4 overflow-hidden rounded-xl bg-gradient-to-r from-[#451d11] to-[#78350f] text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.2)] transition-all hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:scale-[1.02] disabled:opacity-50 disabled:grayscale"
           >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] opacity-30"></div>
              <div className="absolute inset-0 flex items-center justify-center gap-3">
                 <Infinity className="w-6 h-6 text-amber-400 animate-pulse" />
                 <span className="text-xl font-cinzel-dec font-bold text-gold-gradient tracking-widest uppercase">Khai Mở Thiên Cơ</span>
              </div>
              {/* Border Glow */}
              <div className="absolute inset-0 border border-amber-400/30 rounded-xl group-hover:border-amber-400/80 transition-colors"></div>
           </button>
           
           <div className="text-center">
             <span className="text-slate-500 text-xs font-serif italic">Master Lưu chỉ luận giải cho người hữu duyên</span>
           </div>
        </div>
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className="flex flex-col items-center justify-center h-[80vh] relative z-20">
       {/* Bagua Spinner Animation */}
       <div className="relative w-80 h-80 flex items-center justify-center mb-12">
          <div className="absolute inset-0 bg-amber-500/5 blur-[80px] rounded-full animate-pulse"></div>
          
          {/* Outer Ring */}
          <div className="absolute w-full h-full border border-amber-500/20 rounded-full animate-spin-slow flex items-center justify-center">
              <div className="w-[90%] h-[90%] border border-amber-500/10 rounded-full"></div>
          </div>
          
          {/* Middle Ring (Reverse) */}
          <div className="absolute w-60 h-60 border-2 border-dashed border-amber-500/30 rounded-full animate-spin-slower"></div>

          {/* Core Symbol */}
          <div className="relative z-10 animate-float">
             <div className="text-6xl text-amber-500 font-cinzel-dec drop-shadow-[0_0_15px_rgba(245,158,11,0.8)]">
                ☯
             </div>
          </div>
       </div>

       <div className="text-center space-y-4">
          <h3 className="text-3xl font-cinzel-dec text-gold-gradient animate-pulse">{loadingStep}</h3>
          <div className="w-64 h-1 bg-slate-800 rounded-full overflow-hidden mx-auto">
             <div className="h-full bg-amber-500 animate-[width_2s_ease-in-out_infinite]" style={{width: '30%'}}></div>
          </div>
       </div>
    </div>
  );

  const renderResult = () => (
    <div className="max-w-4xl mx-auto pt-4 pb-24 relative z-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
       
       {/* Top Nav */}
       <div className="sticky top-4 z-50 flex justify-between items-center bg-[#0f172a]/90 backdrop-blur-md p-2 pl-4 pr-2 rounded-full border border-amber-500/20 shadow-2xl mb-8">
          <button onClick={() => setView(AppView.INPUT)} className="flex items-center gap-2 text-amber-200 hover:text-white transition-colors">
             <ChevronLeft size={20} /> <span className="text-sm font-bold uppercase hidden sm:inline">Trở về</span>
          </button>
          <span className="font-cinzel-dec text-gold-gradient text-lg">Thiên Cơ Tán Nhân</span>
          <div className="flex gap-1">
             <button onClick={handleDownloadPDF} disabled={isGeneratingPDF} className="p-2 hover:bg-white/10 rounded-full text-amber-400 transition-colors">
                {isGeneratingPDF ? <Loader2 size={18} className="animate-spin"/> : <Download size={18}/>}
             </button>
             <button onClick={handleShare} className="p-2 hover:bg-white/10 rounded-full text-amber-400 transition-colors">
                <Share2 size={18}/>
             </button>
          </div>
       </div>

       {/* SCROLL CONTENT */}
       <div ref={resultRef} className="min-h-[80vh] relative space-y-12 pb-12">
          
          {/* Section 1: HEADER & DAILY SUMMARY */}
          <div className="mystic-card rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#fff8e1] opacity-[0.02] mix-blend-overlay pointer-events-none"></div>
              
              <div className="text-center border-b border-amber-500/20 pb-8 mb-8">
                 <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-black to-amber-950 border border-amber-500/50 flex items-center justify-center mb-4 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                    <span className="font-cinzel-dec text-4xl text-gold-gradient">L</span>
                 </div>
                 <h2 className="text-4xl font-cinzel-dec text-amber-100 mb-2">Đại Luận Giải</h2>
                 <p className="text-amber-500/60 italic font-serif text-lg">Thân chủ: {userData.name} • {metadata?.fiveElements.canChi}</p>
              </div>

              {metadata && <DailyAdviceDisplay data={metadata.daily} />}
          </div>

          {/* Section 2: DESTINY MATRIX (Five Elements & Stars) */}
          {metadata && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FiveElementsChart data={metadata.fiveElements} />
                <TuViDisplay data={metadata.tuvi} />
             </div>
          )}

          {/* Section 3: THE READING (Markdown Content) */}
          <div className="space-y-12">
              {sections.map((section, idx) => (
                  <div key={idx} className="mystic-card rounded-2xl p-8 md:p-12 relative overflow-hidden reveal-text" style={{animationDelay: `${idx * 0.2}s`}}>
                     {/* Decorative Borders for Text Sections */}
                     <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-amber-500/30"></div>
                     <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-amber-500/30"></div>
                     <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-amber-500/30"></div>
                     <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-amber-500/30"></div>

                     {/* Visual Insertions based on Index (Heuristic placement) */}
                     {idx === 1 && metadata ? (
                        <div className="mb-12"><TarotSpread cards={metadata.tarot} /></div>
                     ) : null}
                     {idx === 2 && metadata ? (
                        <div className="mb-12"><HexagramDisplay data={metadata.iching} /></div>
                     ) : null}

                     <ReactMarkdown components={MarkdownComponents}>{section}</ReactMarkdown>
                  </div>
              ))}
          </div>

          {/* Section 4: DONATE FOOTER */}
          {renderDonationFooter()}
          
          {/* Section 5: RESET BUTTON */}
          <div className="flex justify-center pt-8">
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 px-8 py-4 rounded-full border border-amber-500/30 bg-black/40 hover:bg-amber-900/40 text-amber-300 hover:text-amber-100 transition-all font-cinzel-dec font-bold text-base shadow-lg group backdrop-blur-md"
              >
                <RotateCcw size={18} className="group-hover:-rotate-180 transition-transform duration-700" /> 
                Gieo Quẻ Mới
              </button>
          </div>
       </div>

       {/* Footer Quote */}
       <div className="mt-12 text-center pb-8 opacity-60">
           <p className="text-amber-200/50 text-xs italic font-serif">
             "Vạn sự tùy duyên, tâm thành tất ứng • Master Lưu"
           </p>
       </div>
    </div>
  );

  return (
    <div className="min-h-screen text-amber-50 font-serif selection:bg-amber-900 selection:text-white">
      <MysticalBackground />
      
      {/* Sound Toggle */}
      <button onClick={toggleMusic} className="fixed top-5 right-5 z-50 p-3 rounded-full bg-black/50 border border-amber-500/30 backdrop-blur text-amber-400 hover:scale-110 transition-transform shadow-[0_0_15px_rgba(251,191,36,0.2)]">
         {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} className="animate-pulse" />}
      </button>

      <main className="container mx-auto px-4 relative z-10">
        {view === AppView.INPUT && renderInput()}
        {view === AppView.LOADING && renderLoading()}
        {view === AppView.RESULT && renderResult()}
      </main>

      <DonateButton />
    </div>
  );
};

export default App;
