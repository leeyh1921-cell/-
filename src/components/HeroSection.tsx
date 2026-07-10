import React from 'react';
import { Award, Star, Clock, MapPin, ChevronDown } from 'lucide-react';
import { RESTAURANT_INFO, IMAGES } from '../data';

interface HeroSectionProps {
  onOpenReservation: () => void;
  onExploreMenu: () => void;
}

export default function HeroSection({ onOpenReservation, onExploreMenu }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center bg-[#F7F4F0] pt-24 border-b border-black/5 overflow-hidden font-sans"
    >
      {/* Main Grid Layout */}
      <div className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
        
        {/* Column 1: Side Vertical Text Accent (Desktop Only) */}
        <div className="hidden lg:flex lg:col-span-1 border-r border-black/5 flex-col justify-end pb-16 items-center">
          <div className="rotate-180 [writing-mode:vertical-lr] text-[10px] uppercase tracking-[0.5em] text-[#8C7B6D] font-sans font-bold">
            ESTABLISHED 2024 • BUSAN SEODONG
          </div>
        </div>

        {/* Column 2: Content Narrative Panel */}
        <div className="col-span-1 lg:col-span-6 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-12 lg:py-0 space-y-8 animate-fade-in">
          
          {/* Artistic Tag */}
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.3em] text-[#8C7B6D] block font-sans font-bold">
              Traditional & Contemporary
            </span>
            <div className="inline-flex items-center gap-1.5 text-[10px] text-stone-500 uppercase tracking-widest mt-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>부산 서동 찐 단골 검증 • Naver 평점 4.9점대 보양 명가</span>
            </div>
          </div>

          {/* Premium Typographic Headings */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-7xl font-light tracking-tight text-[#1A1A1A] leading-[1.1] sm:leading-[1.15]">
            정성의 깊이,<br />
            <span className="italic font-serif text-[#8C7B6D] ml-6 sm:ml-12">고담정</span>의 품격
          </h1>

          {/* Core Description */}
          <p className="text-sm sm:text-base leading-relaxed text-stone-600 max-w-lg font-sans">
            부산 금정구 서동의 유서 깊은 골목길 안, <br />
            매일 새벽 공수받는 100% 자연산 생선만을 곱게 갈아 약재와 달여낸 어탕국수부터, 
            국산 들기름의 은은한 고소함을 담은 수제 메밀막국수까지. 
            속 편하고 격조 높은 보양 미식을 편안하게 마주해 보세요.
          </p>

          {/* Elegant Buttons Block */}
          <div className="pt-6 flex flex-wrap items-center gap-6">
            <button
              onClick={onOpenReservation}
              className="px-8 py-4 bg-[#1A1A1A] text-white text-xs uppercase tracking-widest font-bold hover:bg-[#333] transition-colors shadow-sm duration-300 cursor-pointer"
            >
              Book Your Table
            </button>
            <button
              onClick={onExploreMenu}
              className="text-xs uppercase tracking-widest text-[#8C7B6D] font-bold border-b border-[#8C7B6D] pb-1.5 hover:text-[#1A1A1A] hover:border-[#1A1A1A] transition-all cursor-pointer"
            >
              View Daily Menu
            </button>
          </div>

          {/* Additional Quick Badges for Mobile */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-black/5 lg:hidden">
            <div className="text-xs">
              <span className="text-[10px] text-[#8C7B6D] uppercase block font-bold mb-1">정기휴무</span>
              <span className="text-stone-700 font-semibold">{RESTAURANT_INFO.closedDays}</span>
            </div>
            <div className="text-xs">
              <span className="text-[10px] text-[#8C7B6D] uppercase block font-bold mb-1">문의전화</span>
              <span className="text-stone-700 font-semibold font-sans">{RESTAURANT_INFO.phone}</span>
            </div>
          </div>

        </div>

        {/* Column 3: Styled Image Frame & Details Panel Overlay */}
        <div className="col-span-1 lg:col-span-5 relative min-h-[400px] lg:min-h-0 bg-[#E8E4DF] border-t lg:border-t-0 lg:border-l border-black/5 flex flex-col justify-between">
          
          {/* Main Visual Frame */}
          <div className="absolute inset-0 bg-[#E8E4DF] overflow-hidden">
            <img
              src={IMAGES.tableSetting}
              alt="고담정 정성 상차림 한 상"
              className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-all duration-700 opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            
            {/* Image Details Caption */}
            <div className="absolute top-6 left-6 text-white font-sans text-xs z-10 hidden sm:block">
              <div className="text-[9px] uppercase tracking-widest opacity-75 mb-0.5">Featured Plate</div>
              <div className="font-serif italic text-sm text-amber-200">Signature Eotang & Side course</div>
            </div>
          </div>

          {/* Overlapping Details Panel Card */}
          <div className="absolute bottom-0 right-0 bg-[#FAF9F6] p-8 sm:p-10 w-full lg:max-w-md shadow-[-20px_-20px_60px_rgba(0,0,0,0.03)] border-t lg:border-l border-black/5 z-10 font-sans">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-[9px] uppercase tracking-widest text-[#8C7B6D] font-bold mb-2">Location</div>
                <div className="text-xs text-[#1A1A1A] leading-relaxed font-semibold">
                  {RESTAURANT_INFO.address.split(' ').slice(1, 4).join(' ')} <br />
                  <span className="text-stone-500 font-normal text-[11px]">서동역 1번 출구 도보 5분</span>
                </div>
              </div>
              <div>
                <div className="text-[9px] uppercase tracking-widest text-[#8C7B6D] font-bold mb-2">Inquiry</div>
                <div className="text-xs text-[#1A1A1A] leading-relaxed font-semibold font-sans">
                  {RESTAURANT_INFO.phone} <br />
                  <span className="text-stone-500 font-normal text-[11px]">배달 및 단체석 사전문의</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-black/5 flex justify-between items-center">
              <div className="text-[10px] text-stone-500 uppercase tracking-widest font-bold">
                Open 11:00 — 21:00
              </div>
              <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1 border border-emerald-100">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[9px] uppercase tracking-wider font-bold text-emerald-800">Reservations Open</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Subtle Bottom Accent Decorative Line */}
      <div className="absolute bottom-6 left-[10%] hidden lg:flex items-center gap-4 text-[10px] uppercase tracking-widest text-stone-400 font-sans">
        <span>Gourmet Table</span>
        <span>/</span>
        <span>Heritage Ingredients</span>
        <span>/</span>
        <span>Natural Vitality</span>
      </div>
    </section>
  );
}
